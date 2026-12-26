const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const context=vm.createContext({crypto});
for(const file of ['game','words'])vm.runInContext(fs.readFileSync(path.join(__dirname,'../src/'+file+'.js'),'utf8'),context);
const {Game,maxSpies,decks,customDeck,customCategory,allDeck}=vm.runInContext('({Game,maxSpies,decks,customDeck,customCategory,allDeck})',context);
const standard=decks.filter(d=>d!==customCategory);
let total=0;
for (const deck of standard){
 for (let i=0;i<2;i++){
  const words=deck.words.map(pair=>pair[i]);
  assert.equal(new Set(words).size,words.length);
  assert(words.every(w=>w&&w.length<40));
 }
 total+=deck.words.length;
}
const combined=allDeck.words;
assert.equal(combined.length,total);
assert.deepEqual(combined,standard.flatMap(d=>d.words));
for(const i of [0,1]){
  assert.equal(new Set(combined.map(w=>w[i])).size,total);
  assert.equal(new Set(combined.map(w=>w[i+2])).size,total);
  for(const card of combined){
    const hint=card[i+2];
    assert(hint && hint.trim()===hint && hint.length<=48);
    assert.match(hint,i===0?/[\u1200-\u135a]/:/[a-z]/i);
    assert(!hint.toLowerCase().includes(card[i].toLowerCase()),card[i]);
  }
}
const future={am:'ሙከራ',en:'Future',words:[['አዲስ','New','ገና የመጣ','Just arrived.']]};
decks.push(future);
assert(allDeck.words.includes(future.words[0]));
decks.pop();
assert.deepEqual(Array.from(customDeck(' A, a, ሰላም፣ሰላም\nB').words,w=>w[0]),['a','ሰላም','B']);
const custom=customDeck('እንጀራ፣ Coffee, Sunrise | A fresh start, ሰላም').words;
assert.equal(custom[0][2],combined.find(w=>w[0]==='እንጀራ')[2]);
assert.equal(custom[1][3],combined.find(w=>w[1]==='Coffee')[3]);
assert.equal(custom[2][3],'A fresh start');
assert.match(custom[3][2],/[\u1200-\u135a]/);
assert(!allDeck.words.some(c=>c[0]==='Sunrise'));
assert.equal(customDeck('Bank | river bank, Cloud').error,'hint');
assert.equal(customDeck('A | '+'x'.repeat(49)+', B').error,'hint');
assert.equal(customDeck('A,A').error,'few');
assert.equal(customDeck('first,'+'x'.repeat(41)).error,'long');
const names=n=>Array.from({length:n},(_,i)=>'P'+i);
for(const [n,count] of [[1,1],[2,1],[21,1],[4,2],[3,0],[20,10]])assert.throws(()=>new Game(names(n),count,['x']));
assert.throws(()=>new Game([' A','a','B'],1,['x']));
// Deal every deck to exhaustion twice, switching languages across the same history.
for(const deck of [allDeck,...standard,{words:custom}]){
 const pool=deck.words,used=new Set();
 let previous;
 for(let pass=0;pass<2;pass++){
   const seen=new Set();
   for(let i=0;i<pool.length;i++){
     const lang=i%2;
     const g=new Game(names(5),2,pool,used,lang?'en':'am');
     const pair=pool.find(c=>c[lang]===g.word);
     assert(pair);
     assert.equal(g.hint,pair[lang+2]);
     assert.notEqual(pair,previous);
     assert(!seen.has(pair));
     seen.add(pair);previous=pair;
   }
   assert.equal(seen.size,pool.length);
 }
}
const shared=new Set();
const first=new Game(names(3),1,standard[0].words,shared,'en');
const priorCard=standard[0].words.find(c=>c[1]===first.word);
for(let i=1;i<total;i++){
 const g=new Game(names(3),1,combined,shared);
 assert.notEqual(g.word,priorCard[0]);
}
assert.equal(shared.size,total);
function ready(n,k){
 const g=new Game(names(n),k,combined.slice(0,2),new Set([combined[0][0]]));
 assert.equal(g.word,combined[1][0]);assert.equal(g.hint,combined[1][2]);assert.equal(g.spies.size,k);
 for(let i=0;i<n;i++){assert.equal(g.current,i);g.nextCard()}
 assert.equal(g.round,1);
 assert.throws(()=>g.vote(g.current));assert.throws(()=>g.resolve());
 return g;
}
let rounds=0;
for(let n=3;n<=20;n++){
 for(let k=1;k<=maxSpies(n);k++){
  for(const group of [true,false]){
   const g=ready(n,k),{word,hint}=g;
   while(!g.winner){
    assert(g.alive.includes(g.starter));
    assert.equal(g.word,word);assert.equal(g.hint,hint);
    const out=g.alive.find(i=>g.spies.has(i)===group);
    for(const i of g.alive){
     assert.equal(g.current,i);
     g.vote(i===out?g.alive.find(x=>x!==out):out);
    }
    assert.equal(g.resolve().out,out);
    assert(!g.alive.includes(out));
    if(!g.winner)g.discuss();
    rounds++;
   }
   assert.equal(g.winner,group?'group':'spies');
  }
 }
}
const tied=ready(4,1);
for(const v of [1,0,1,0])tied.vote(v);
assert.equal(tied.resolve().type,'runoff');
assert.throws(()=>tied.vote(3));
for(const v of [1,0,1,0])tied.vote(v);
assert.equal(tied.resolve().type,'deadlock');
tied.discuss();assert.equal(tied.alive.length,4);assert.equal(tied.candidates.length,4);
console.log(total+' words with bilingual hints, '+rounds+' elimination rounds. All, single and custom deck cycles, validation, replay and ties passed.');
