const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const context=vm.createContext({crypto});
for(const file of ['game','words'])vm.runInContext(fs.readFileSync(path.join(__dirname,'../src/'+file+'.js'),'utf8'),context);
const {Game,maxSpies,decks,customDeck}=vm.runInContext('({Game,maxSpies,decks,customDeck})',context);
let total=0;
for (const deck of decks.slice(0,-1)){
 for (let i=0;i<2;i++){
  const words=deck.words.map(pair=>pair[i]);
  assert.equal(new Set(words).size,words.length);
  assert(words.every(w=>w&&w.length<40));
 }
 total+=deck.words.length;
}
assert.deepEqual([...customDeck(' A, a, ሰላም፣ሰላም\nB').words],['a','ሰላም','B']);
assert.equal(customDeck('A,A').error,'few');
assert.equal(customDeck('first,'+'x'.repeat(41)).error,'long');
const names=n=>Array.from({length:n},(_,i)=>'P'+i);
for(const [n,count] of [[1,1],[2,1],[21,1],[4,2],[3,0],[20,10]])assert.throws(()=>new Game(names(n),count,['x']));
assert.throws(()=>new Game([' A','a','B'],1,['x']));
function ready(n,k){
 const g=new Game(names(n),k,['first','second'],'first');
 assert.equal(g.word,'second');assert.equal(g.spies.size,k);
 for(let i=0;i<n;i++){assert.equal(g.current,i);g.nextCard()}
 assert.equal(g.round,1);
 assert.throws(()=>g.vote(g.current));assert.throws(()=>g.resolve());
 return g;
}
let rounds=0;
for(let n=3;n<=20;n++){
 for(let k=1;k<=maxSpies(n);k++){
  for(const group of [true,false]){
   const g=ready(n,k);
   while(!g.winner){
    assert(g.alive.includes(g.starter));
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
console.log(total+' paired words, '+rounds+' elimination rounds. Validation, replay and ties passed.');
