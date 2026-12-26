// Game rules
function randomIndex(n) {
  const range=2**32, limit=range-range%n, buf=new Uint32Array(1);
  do crypto.getRandomValues(buf); while(buf[0]>=limit);
  return buf[0]%n;
}
const pick=list=>list[randomIndex(list.length)];
const maxSpies=count=>Math.floor((count-1)/2);
const clean=text=>text.normalize('NFC').replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g,'').trim().replace(/\s+/gu,' ');
const key=text=>clean(text).toLowerCase();
// A custom card keeps the author's spelling in either language.
function customCard(word,hint,known){
  if(hint)return [word,word,hint,hint];
  if(known)return [word,word,known[2],known[3]];
  // For unfamiliar words, give a verifiable clue without guessing their meaning.
  const parts=word.split(' ').length;
  if(parts>1)return [word,word,`በ${parts} ቃላት ይነገራል`,`A phrase of ${parts} words.`];
  const letters=[...key(word)];
  if(letters.length>2 && letters[0]===letters.at(-1))
    return [word,word,'መጀመሪያና መጨረሻው አንድ ፊደል ነው','It starts and ends the same way.'];
  if(letters.some((letter,i)=>letter===letters[i+1]))
    return [word,word,'አንድ ፊደል ተከታትሎ ይደገማል','Two identical characters sit together.'];
  if(new Set(letters).size<letters.length)
    return [word,word,'አንድ ፊደል በሌላ ቦታ ይደገማል','A character appears in different places.'];
  return [word,word,`በ${letters.length} የተለያዩ ፊደላት ይጻፋል`,`Length: ${letters.length}. No repeated characters.`];
}
function customDeck(text){
  const known=new Map();
  for(const card of allDeck.words){
    known.set(key(card[0]),card);
    known.set(key(card[1]),card);
  }
  const unique=new Map();
  for(const part of text.split(/[,፣፤;\r\n]+/)){
    const [raw,...rest]=part.split('|');
    const word=clean(raw),hint=clean(rest.join('|'));
    if(!word)continue;
    if(word.length>40)return {error:'long'};
    if(hint.length>48 || key(hint).includes(key(word)))return {error:'hint'};
    const id=key(word);
    unique.set(id,customCard(word,hint,known.get(id)));
  }
  const words=[...unique.values()];
  return words.length<2?{error:'few'}:{words};
}

// The Amharic name stays stable across languages and across All and individual decks.
function drawCard(words,used){
  let fresh=words.filter(card=>!used.has(key(card[0])));
  if(!fresh.length){
    // Refill only the exhausted pool. Avoid a repeat at the cycle boundary.
    const last=[...used].at(-1);
    for(const card of words)used.delete(key(card[0]));
    fresh=words.filter(card=>key(card[0])!==last);
  }
  const card=pick(fresh.length?fresh:words);
  used.add(key(card[0]));
  return card;
}
class Game {
  constructor(names,count,words,used=new Set(),lang='am') {
    if(names.length<3||names.length>20||names.some(n=>!clean(n)||n.length>20)||new Set(names.map(key)).size!==names.length)throw Error('Invalid players');
    if(!Number.isInteger(count)||count<1||count>maxSpies(names.length))throw Error('Invalid imposter count');
    if(!words.length)throw Error('Empty deck');
    this.names=names.slice();
    this.alive=names.map((_,id)=>id);
    this.spies=new Set();
    const pool=this.alive.slice();
    while(this.spies.size<count)this.spies.add(pool.splice(randomIndex(pool.length),1)[0]);
    const card=drawCard(words,used);
    const i=lang==='am'?0:1;
    this.word=card[i];
    this.hint=card[i+2];
    this.turn=0;
    this.round=0;
    this.winner=null;
    this.eliminated=[];
  }
  get current(){return this.alive[this.turn]}
  get remaining(){return this.alive.filter(id=>this.spies.has(id)).length}
  nextCard(){
    if(++this.turn===this.alive.length)this.discuss();
  }
  discuss(){
    this.round++;
    this.starter=pick(this.alive);
    this.runoff=false;
    this.candidates=this.alive.slice();
    this.turn=0;
    this.totals=new Map(this.candidates.map(id=>[id,0]));
  }
  vote(id){
    if(this.turn>=this.alive.length||!this.candidates.includes(id)||id===this.current)throw Error('Invalid vote');
    this.totals.set(id,this.totals.get(id)+1);
    return ++this.turn===this.alive.length;
  }
  resolve(){
    if(this.turn!==this.alive.length)throw Error('Ballots incomplete');
    const top=Math.max(...this.totals.values());
    const tied=this.candidates.filter(i=>this.totals.get(i)===top);
    this.totals.clear();
    if(tied.length>1){
      if(this.runoff)return {type:'deadlock',tied,top};
      this.runoff=true;
      this.turn=0;
      this.candidates=tied;
      this.totals=new Map(tied.map(i=>[i,0]));
      return {type:'runoff',tied,top};
    }
    const out=tied[0];
    this.alive=this.alive.filter(i=>i!==out);
    this.eliminated.push(out);
    if(!this.remaining)this.winner='group';
    else if(this.remaining*2>=this.alive.length)this.winner='spies';
    return {type:'out',out,top};
  }
}
