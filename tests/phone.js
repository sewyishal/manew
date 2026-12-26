// Native Chrome headless. DevTools uses anonymous pipes, no network listener.
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {spawn}=require('node:child_process');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'manew-check-'));
const browser=spawn(process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',
 ['--headless','--remote-debugging-pipe','--disable-background-networking','--disable-sync','--disable-component-update','--no-first-run','--no-default-browser-check','--disable-extensions','--disable-gpu','--no-pings','--host-resolver-rules=MAP * ~NOTFOUND','--user-data-dir='+temp,'about:blank'],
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
async function shot(name){
 await js('document.fonts.ready.then(()=>true)');
 await sleep(110);
 const output=await send('Page.captureScreenshot',{format:'png'});
 fs.writeFileSync(path.join(__dirname,name+'.png'),Buffer.from(output.data,'base64'));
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
 await shot('mobile');
 await size(1366,768,false);await shot('wide');
 await size(320,568);await shot('small');
 // Exercise the delivered file with native touch events, including a real hold.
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
 const measured=new Set();
 async function holdCard(release,check){
   const {x,y}=await js("(()=>{const b=document.querySelector('.card');b.scrollIntoView({block:'center'});const r=b.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()");
   await touch('touchStart',x,y);
   if(release==='quick'){
     await sleep(45);await touch('touchEnd');
     assert(await js('!seen && !hold'));return;
   }
   await sleep(370);
   const spy=await js('game.spies.has(game.current)');
   assert(await js('!!document.querySelector(".card.open")'),'hold failed');
   assert.equal(await js('document.querySelector(".front strong").innerText'),await js(spy?'noWord()':'game.word'));
   assert(await js('document.querySelectorAll(".card").length===1'));
   const hint=await js('document.querySelector(".hint bdi")?.textContent??null');
   assert.equal(hint,spy?await js('game.hint'):null);
   if(spy){
     assert(hint);
     assert.equal(await js('document.querySelector(".hint b").textContent'),await js("t('ፍንጭ','Hint')"));
     assert(await js('!document.querySelector(".front").innerText.includes(game.word)'));
     assert(await js('document.querySelector(".card").getAttribute("aria-label").includes(game.hint)'));
     const lang=await js('lang');
     if(!measured.has(lang)&&await js('innerWidth===320 && innerHeight===568')){
       // Re-use the real imposter face to measure each localized hint on a small screen.
       const clipped=await js(`(()=>{
         const face=document.querySelector('.front'),text=face.querySelector('.hint bdi');
         const original=text.textContent;
         const bad=allDeck.words.map(w=>w[lang==='am'?2:3]).concat(['W'.repeat(48)]).filter(hint=>{
           text.textContent=hint;
           return face.scrollHeight>face.clientHeight+1 || face.scrollWidth>face.clientWidth+1;
         });
         text.textContent=original;
         return bad;
       })()`);
       assert.deepEqual(clipped,[]);
       measured.add(lang);
     }
   }
   assert(await js('document.querySelector(".front").scrollHeight<=document.querySelector(".front").clientHeight+1'),'front overflow');
   if(check)await shot((spy?'spy':'word')+(await js('innerWidth')===320?'-small':''));
   if(release==='blur')await js('window.dispatchEvent(new Event("blur"))');
   await touch(release==='cancel'?'touchCancel':'touchEnd');
   assert(await js('!document.querySelector(".front,.hint") && !hold'),'card still exposed');
   assert(await js('!document.querySelector(".card").getAttribute("aria-label").includes(game.hint)'));
 }
 async function ballot(votes,shots){
   for(const [i,v] of votes.entries()){
     await verify('handoff');
     assert(await js('selection===null&&!document.querySelector(".candidates")'));
     if(i===0&&shots)await shot('handoff');
     await tap('ballot');
     await verify('ballot');
     assert(await js(`!document.querySelector('[data-act="choose"][data-id="'+game.current+'"]')`));
     await tap('choose',v);
     if(i===0&&shots){
       await shot('ballot');
       await js('window.dispatchEvent(new Event("blur"))');
       await verify('handoff');
       await tap('ballot');await tap('choose',v);
     }
     await tap('cast');
   }
   await verify('counted');
   await tap('resolve');
 }
 async function begin(){
   await verify('ready');
   await tap('startClock');await verify('discussion');
   await tap('pause');assert(await js('interval===0'));
   await tap('resume');assert(await js('interval>0'));
 }
 await tap('rules');await shot('rules');await tap('close');
 await tap('settings');await shot('settings');
 await js("document.querySelector('[data-act=duration][data-delta=\"-30\"]').click()");
 await tap('haptics');await tap('sound');await tap('en');await tap('close');
 await tap('play');await verify('players');await shot('setup-small');
 await tap('edit',0);await put('name','Aster');await tap('save');
 await tap('add');await put('name','ASTER');await tap('save');
 assert(await js('dialog.open && !!dialog.querySelector(".error").textContent'));
 await put('name','Abel');await tap('save');
 await tap('remove',1);await tap('remove',1);
 await tap('categories');await shot('decks-small');
 await tap('deck',7);await put('custom','Blue, blue');await tap('deal');await verify('categories');
 await put('custom','Blue | Blue sky, Red');await tap('deal');await verify('categories');
 assert(await js('!!document.querySelector(".custom .error").textContent'));
 await put('custom','Coffee, <cinnamon>');await tap('deal');await verify('card');await shot('card-small');
 await holdCard('quick');
 for(let i=0;i<3;i++){await holdCard(['blur','cancel','end'][i],true);await tap('nextCard')}
 await begin();await shot('timer-small');
 await js("deadline=Date.now()-1;tick()");await tap('extend');
 assert(await js('interval>0&&remainingMs<=60000'));
 await tap('vote');
 const bad=await js('[...game.spies][0]');
 await ballot([0,1,2].map(i=>i===bad?(i+1)%3:bad),true);
 await verify('results');assert.equal(await js('game.winner'),'group');await shot('result-small');
 const last=await js('game.word');await tap('replay');await verify('card');assert.notEqual(await js('game.word'),last);
 await tap('exit');await tap('home');
 await size(390,844);
 await tap('language');await tap('play');await shot('setup');
 for(let i=0;i<2;i++){await tap('add');await put('name',['መቅደስ','ኤልያስ'][i]);await tap('save')}
 await js("document.querySelector('[data-act=spies][data-delta=\"1\"]').click()");
 await tap('categories');await shot('decks');await tap('deck',1);await tap('deal');
 await shot('card');
 for(let i=0;i<5;i++){await holdCard('end',true);await tap('nextCard')}
 await begin();await shot('timer');await tap('vote');
 await ballot([1,0,3,4,2],false);await verify('summary');assert.equal(await js('outcome.type'),'runoff');await shot('tie');
 await tap('vote');await ballot([1,0,3,4,2],false);assert.equal(await js('outcome.type'),'deadlock');
 await tap('againDiscuss');await begin();await tap('vote');
 const target=await js('game.alive.find(i=>!game.spies.has(i))');
 await ballot([0,1,2,3,4].map(i=>i===target?(i+1)%5:target),false);
 await verify('results');assert.equal(await js('game.winner'),'spies');await shot('result');
 console.log('Mobile games completed: English 320x568, Amharic 390x844.');
 await tap('play');
 for(let i=5;i<20;i++){
   await tap('add');await put('name','P'+i);await tap('save');
 }
 await verify('players');assert(await js('names.length===20 && document.querySelector("[data-act=add]").disabled'));
 await tap('edit',0);await put('name','W'.repeat(20));await tap('save');
 await tap('categories');await tap('deck',7);
 await put('custom','W'.repeat(40)+','+'ማ'.repeat(40));
 await tap('deal');
 await size(320,568);
 await verify('card');
 await shot('long');
 await holdCard('end',false);
 await tap('exit');await tap('home');await tap('play');
 await size(360,740);
 await tap('categories');await tap('deck',0);await shot('categories');
 for(const h of [568,600,640,646,660,667,700,708,720,740,771,774,790,810,812,828,844,932,936]){
  await size(h<600?320:375,h);
  assert(await js('document.querySelector(".deck:last-child").getBoundingClientRect().bottom<=document.querySelector(".actions").getBoundingClientRect().top+1'),'last category hidden at '+h);
 }
 await tap('back');await tap('back');
 await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
 await size(430,932);await sleep(650);await shot('tall');
 await size(768,1024);await shot('tablet');
 await size(390,844);await js('location.reload()');await sleep(900);
 const {x,y}=await js("(()=>{const b=document.querySelector('[data-act=play]').getBoundingClientRect();return {x:b.x+b.width/2,y:b.y+b.height/2}})()");
 await touch('touchStart',x,y);await sleep(80);await touch('touchEnd');await sleep(420);
 await verify('players');await shot('default-setup');
 await tap('categories');await sleep(410);await shot('default-categories');
 await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
 await size(375,667);
 await tap('back');await tap('add');await put('name','Kidist');await tap('save');
 await js("document.querySelector('[data-act=spies][data-delta=\"1\"]').click()");
 await tap('categories');await tap('deck',6);await tap('deal');
 for(let i=0;i<5;i++){await holdCard('end',false);await tap('nextCard')}
 for(let i=0;i<2;i++){
   await begin();await tap('vote');
   const votes=await js('(()=>{const out=game.alive.find(id=>game.spies.has(id));return game.alive.map(id=>id===out?game.alive.find(j=>j!==out):out)})()');
   await ballot(votes,false);
   if(i===0){
     await verify('summary');await shot('out');
     await tap('againDiscuss');assert(await js('game.round===2 && game.alive.length===4 && game.remaining===1'));
   }
 }
 await verify('results');assert.equal(await js('game.winner'),'group');
 console.log('375x667: two imposters voted out over two rounds.');
 // All must stay selected across replays, with shared private hints and fresh draws.
 await tap('home');
 for(const language of ['am','en']){
   if(await js('lang')!==language)await tap('language');
   await size(320,568);
   await tap('play');await tap('categories');
   assert(await js('document.querySelector(".decks > button").dataset.id==="all"'));
   assert(await js('document.querySelector(".decks > button small").textContent.startsWith(String(allDeck.words.length))'));
   await tap('deck','all');await tap('deal');
   const seen=new Set();
   for(let deal=0;deal<2;deal++){
     if(deal)await tap('replay');
     await verify('card');
     const [word,hint]=await js('[game.word,game.hint]');
     assert(!seen.has(word));seen.add(word);
     assert(await js('category===allDeck && allDeck.words.some(c=>c[lang==="am"?0:1]===game.word && c[lang==="am"?2:3]===game.hint)'));
     let imposters=0;
     for(let i=0;i<5;i++){
       const spy=await js('game.spies.has(game.current)');
       if(spy){
         imposters++;
         assert.equal(await js('game.hint'),hint);
       }
       await holdCard(spy?(imposters===1?'blur':'cancel'):'end',false);
       await tap('nextCard');
     }
     assert.equal(imposters,2);
     await begin();await tap('vote');
     const innocent=await js('game.alive.find(i=>!game.spies.has(i))');
     await ballot([0,1,2,3,4].map(i=>i===innocent?(i+1)%5:innocent),false);
     await verify('results');
     assert(await js('!document.querySelector(".hint") && !app.innerText.includes(game.hint)'));
   }
   await tap('home');
 }
 assert.equal(measured.size,2);
 console.log('All deck: two complete deals per language with two imposters. All hints fit at 320x568.');
 assert.deepEqual(errors,[]);
 console.log('Passed');
}
const watchdog=setTimeout(()=>{console.error('Render timeout',errors);browser.kill();process.exitCode=1},60000);
run().catch(e=>{console.error(e,errors);process.exitCode=1}).finally(()=>{
 clearTimeout(watchdog);send('Browser.close').catch(()=>{});
});
browser.on('exit',code=>{ if(code)console.error('Chrome exit',code);clearTimeout(watchdog);
 try{fs.rmSync(temp,{recursive:true,force:true,maxRetries:4})}catch(e){console.warn(e.message)}
});
