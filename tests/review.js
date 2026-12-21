// Native Chrome headless. DevTools uses anonymous pipes, no network listener.
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {spawn}=require('node:child_process');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'manew-check-'));
const browser=spawn(process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',
 ['--headless','--mute-audio','--remote-debugging-pipe','--disable-background-networking','--disable-sync','--disable-component-update','--no-first-run','--no-default-browser-check','--disable-extensions','--disable-gpu','--no-pings','--host-resolver-rules=MAP * ~NOTFOUND','--user-data-dir='+temp,'about:blank'],
 {stdio:['ignore','ignore','pipe','pipe','pipe'],windowsHide:true});
let seq=0,buf='',session,results=new Map(),errors=[];
browser.stdio[4].setEncoding('utf8');
browser.stdio[4].on('data',chunk=>{
 let parts=(buf+chunk).split('\0');buf=parts.pop();
 for(const part of parts){
   const msg=JSON.parse(part);
   if(msg.method==='Runtime.exceptionThrown') errors.push(msg.params.exceptionDetails.exception?.description);
   if(!msg.id)continue;
   const {resolve,reject}=results.get(msg.id);
   results.delete(msg.id);
   msg.error?reject(new Error(JSON.stringify(msg.error))):resolve(msg.result);
 }
});
function send(method,params={}){
 return new Promise((resolve,reject)=>{
   results.set(++seq,{resolve,reject});
   browser.stdio[3].write(JSON.stringify({id:seq,sessionId:session,method,params})+'\0');
 });
}
const sleep=ms=>new Promise(res=>setTimeout(res,ms));
async function js(expression){
 const r=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});
 if(r.exceptionDetails)throw new Error(r.exceptionDetails.exception.description);
 return r.result.value;
}
async function size(width,height,mobile=true){
 await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile});
}
async function run(){
 const {targetId}=await send('Target.createTarget',{url:'about:blank'});
 session=(await send('Target.attachToTarget',{targetId,flatten:true})).sessionId;
 await send('Runtime.enable');
 await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
 await send('Emulation.setTouchEmulationEnabled',{enabled:true});
 await size(390,844);
 await send('Page.navigate',{url:pathToFileURL(path.resolve(__dirname,'../index.html')).href});
 for(let i=0;i<80 && !await js("!!document.querySelector('.home')");i++)await sleep(60);
 assert.deepEqual(errors,[]);
 const read=expr=>js(expr);
 const query=act=>'[data-act="'+act+'"]';
 const tap=async(act,id)=>{
   const selector=query(act)+(id==null?'':'[data-id="'+id+'"]');
   assert(await js(`(()=>{const b=document.querySelector('${selector}');if(!b||b.disabled)return false;b.click();return true})()`),selector);
 };
 const verify=async name=>{
   assert.equal(await read('screen'),name);
   assert(await read('document.documentElement.scrollWidth<=innerWidth'),'horizontal overflow on '+name);
   assert.deepEqual(errors,[]);
 };
 const put=(id,value)=>js(`(()=>{const input=document.querySelector('#${id}');input.value=${JSON.stringify(value)};input.dispatchEvent(new Event("input",{bubbles:true}))})()`);
 const touch=async(type,x,y)=>send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchStart'?[{x,y}]:[]});

 const out=path.resolve(__dirname,'../Review/screens');
 for(const locale of ['am','en']){
   const dir=path.join(out,locale);
   fs.mkdirSync(dir,{recursive:true});
   const manifest=[];
   const labels=locale==='am'?['ሳራ','አቤል','ሐና','ዳዊት','መቅደስ','ናትናኤል']:['Sara','Abel','Hana','Dawit','Mekdes','Natnael'];
   const shot=async(number,title,slug)=>{
     await js('document.fonts.ready.then(()=>true)');
     await sleep(80);
     assert.deepEqual(errors,[]);
     const state=await js('screen');
     await verify(state);
     const filename=String(number).padStart(2,'0')+'-'+slug+'.png';
     const {data}=await send('Page.captureScreenshot',{format:'png',fromSurface:true});
     const png=Buffer.from(data,'base64');
     assert.equal(png.readUInt32BE(16),390);assert.equal(png.readUInt32BE(20),844);
     fs.writeFileSync(path.join(dir,filename),png);
     manifest.push({number,title,filename,state});
   };
   async function hold(step){
     const {x,y}=await js('(()=>{const r=document.querySelector(".card").getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()');
     await touch('touchStart',x,y);await sleep(365);
     assert(await js('!!document.querySelector(".card.open")'));
     if(step){
       const spy=await js('game.spies.has(game.current)');
       await shot(step,spy?'Imposter reveal':'Secret word reveal',spy?'imposter':'secret-word');
     }
     await touch('touchEnd');
     assert(await js('!document.querySelector(".front") && !hold'));
   }
   async function cards(show=false){
     const count=await js('game.alive.length');
     for(let i=0;i<count;i++){
       if(show&&i===0)await shot(13,'Private card handoff','face-down');
       if(show&&i===1)await shot(16,'Next player','next-card');
       await hold(show&&i<2?(i===0?14:17):0);
       if(show&&i===0)await shot(15,'Release to hide','release');
       if(show&&i===count-1)await shot(18,'Last card covered','last-card');
       await tap('nextCard');
     }
     await verify('ready');
   }
   async function vote(target,phase){
     const alive=await js('game.alive.slice()');
     const votes=target==='tie'?[1,2,1,2,1,2]:alive.map(id=>id===target?alive.find(x=>x!==id):target);
     await tap('vote');
     for(const [i,v] of votes.entries()){
       await verify('handoff');
       if(phase==='first'&&i===0)await shot(25,'Private voting handoff','voter');
       if(phase==='first'&&i===1)await shot(28,'Phone passes on','next-voter');
       if(phase==='runoff'&&i===0)await shot(31,'Runoff handoff','runoff-handoff');
       await tap('ballot');
       if(phase==='first'&&i===0)await shot(26,'Choose a suspect','ballot');
       await tap('choose',v);
       if(phase==='first'&&i===0)await shot(27,'Selection before locking','selected');
       if(phase==='runoff'&&i===0)await shot(32,'Tied candidates only','runoff-ballot');
       await tap('cast');
     }
     await verify('counted');
     if(phase==='first')await shot(29,'All votes are in','counted');
     await tap('resolve');
   }
   async function eliminate(isSpy){
     await tap('startClock');
     const target=await js('game.alive.find(id=>game.spies.has(id)==='+isSpy+')');
     await vote(target);
   }
   if(locale==='en'){
     await send('Page.reload');
     await sleep(350);
     for(let i=0;i<80 && !await js("!!document.querySelector('.home')");i++)await sleep(60);
     await tap('language');
   }
   assert.equal(await js('lang'),locale);
   await shot(1,'Home','home');
   await tap('rules');
   await shot(2,'How to play','rules');
   if(await js('dialog.scrollHeight > dialog.clientHeight+1')){
     await js('dialog.scrollTop=dialog.scrollHeight');
     await shot(3,'Winning rules','rules-end');
     await tap('close');
   }else{
     await tap('close');await tap('sound');await shot(3,'Sound muted','muted');await tap('sound');
   }
   await tap('settings');await shot(4,'Settings','settings');await tap('close');
   await tap('play');await shot(5,'Player setup','players');
   for(let i=0;i<4;i++){
     await tap('edit',i);await put('name',labels[i]);
     if(i===0)await shot(6,'Edit a name','edit');
     await tap('save');
   }
   await tap('add');await put('name',labels[4]);await shot(7,'Add a player','add');
   await tap('save');await tap('add');await put('name',labels[0]);await tap('save');
   await shot(8,'Duplicate name warning','duplicate');
   await put('name',labels[5]);await tap('save');
   await js('document.querySelectorAll("[data-act=spies]")[1].click();window.scrollTo(0,0)');
   await shot(9,'Six players, two imposters','roster');
   await tap('categories');await shot(10,'Word decks','categories');
   await tap('deck',7);await put('custom',locale==='am'?'ቡና፣ ቡና':'Coffee, coffee');await tap('deal');
   await js('window.scrollTo(0,document.body.scrollHeight)');await shot(11,'Custom word warning','validation');
   await put('custom',locale==='am'?'ቡና፣ ጀበና፣ መሶብ፣ እንጀራ፣ ክራር፣ ማሲንቆ':'Coffee, Jebena, Mesob, Injera, Krar, Masenqo');
   await js('document.activeElement.blur(); window.scrollTo(0,document.body.scrollHeight)');
   await shot(12,'Custom word list','custom');
   await tap('deck',0);await tap('deal');
   // Pick a real deal with contrasting first and second roles for the walkthrough.
   for(let tries=0;tries<64&&await js('game.spies.has(0) || !game.spies.has(1)');tries++){
     await tap('exit');await tap('home');await tap('play');await tap('categories');await tap('deal');
   }
   assert(await js('!game.spies.has(0)&&game.spies.has(1)'));
   await cards(true);
   await shot(19,'Random starting player','starter');
   await tap('startClock');
   await js('deadline=Date.now()+113000;tick()');await shot(20,'Discussion in progress','discussion');
   await tap('pause');await shot(21,'Paused','paused');
   await tap('resume');await js('deadline=Date.now()+7000;tick()');await shot(22,'Final seconds','urgent');
   await js('deadline=Date.now()-1;tick()');await shot(23,'Time is up','time-up');
   await tap('extend');await shot(24,'One extra minute','extended');
   await vote('tie','first');await shot(30,'Tied vote','tie');
   await vote('tie','runoff');await shot(33,'Second tie, no exit','deadlock');
   await tap('againDiscuss');await shot(34,'Fresh clues, same word','next-round');
   await eliminate(false);await shot(35,'Innocent player out','innocent');
   await tap('againDiscuss');await eliminate(true);await shot(36,'One imposter left','caught');
   await tap('againDiscuss');await eliminate(true);await verify('results');
   assert.equal(await js('game.winner'),'group');await shot(37,'Group victory','group-wins');
   await tap('replay');await shot(38,'Replay with a new deal','replay');await cards();
   await eliminate(false);await tap('againDiscuss');await eliminate(false);await verify('results');
   assert.equal(await js('game.winner'),'spies');await shot(39,'Imposters win','imposters-win');
   await tap('play');await tap('remove',5);await tap('remove',4);await tap('remove',3);
   await shot(40,'Back to three players','three');
   await tap('categories');await tap('deck',1);await tap('deal');await cards();await eliminate(false);
   await verify('results');assert.equal(await js('game.winner'),'spies');await shot(41,'Solo imposter wins','solo');
   await tap('replay');await tap('exit');await shot(42,'End game confirmation','end-game');
   assert.equal(manifest.length,42);
   assert.equal(new Set(manifest.map(s=>s.number)).size,42);
   assert.equal(new Set(manifest.map(s=>s.state)).size,11);
   fs.writeFileSync(path.join(dir,'list.json'),JSON.stringify(manifest,null,2));
   console.log(locale,'Captured',manifest.length,'screens and states');
 }
}
const watchdog=setTimeout(()=>{console.error('Render timeout',errors);browser.kill();process.exitCode=1},145000);
run().catch(e=>{console.error(e,errors);process.exitCode=1}).finally(()=>{
 clearTimeout(watchdog);send('Browser.close').catch(()=>{});
});
browser.on('exit',code=>{ if(code)console.error('Chrome exit',code);clearTimeout(watchdog);
 try{fs.rmSync(temp,{recursive:true,force:true,maxRetries:4})}catch(e){console.warn(e.message)}
});
