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
function customDeck(text){
  const unique=new Map();
  for(const part of text.split(/[,፣፤;\r\n]+/)){
    const word=clean(part);
    if(!word)continue;
    if(word.length>40)return {error:'long'};
    unique.set(key(word),word);
  }
  const words=[...unique.values()];
  return words.length<2?{error:'few'}:{words};
}
class Game {
  constructor(names,count,words,previous) {
    if(names.length<3||names.length>20||names.some(n=>!clean(n)||n.length>20)||new Set(names.map(key)).size!==names.length)throw Error('Invalid players');
    if(!Number.isInteger(count)||count<1||count>maxSpies(names.length))throw Error('Invalid imposter count');
    if(!words.length)throw Error('Empty deck');
    this.names=names.slice();
    this.alive=names.map((_,id)=>id);
    this.spies=new Set();
    const pool=this.alive.slice();
    while(this.spies.size<count)this.spies.add(pool.splice(randomIndex(pool.length),1)[0]);
    const fresh=words.filter(w=>w!==previous);
    this.word=pick(fresh.length?fresh:words);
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
