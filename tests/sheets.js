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

 const parent=path.resolve(__dirname,'../Review');
 const url=pathToFileURL(path.join(parent,'index.html')).href;
 const directory=path.join(parent,'sheets');
 fs.mkdirSync(directory,{recursive:true});
 async function open(suffix,number){
   await send('Page.navigate',{url:url+suffix});
   await sleep(120);
   for(let i=0;i<100&&!await js("document.querySelectorAll('figure img').length==="+number);i++)await sleep(45);
   await js('Promise.all([...document.images].filter(im=>im.hasAttribute("src")).map(im=>im.decode().catch(()=>{throw new Error(im.src.slice(-100))}))).then(()=>true)');
   await sleep(55);
   assert.deepEqual(errors,[]);
   assert.equal(await js("document.querySelectorAll('figure img').length"),number);
 }
 async function screenshot(name){
   const {data}=await send('Page.captureScreenshot',{format:'png'});
   fs.writeFileSync(path.join(directory,name+'.png'),Buffer.from(data,'base64'));
 }
 await size(390,844);
 await open('',42);
 assert(await js("document.body.scrollWidth<=innerWidth"));
 await js("document.querySelector('[data-idx=\"13\"]').click()");
 assert(await js("document.querySelector('dialog').open"));
 await js("document.querySelector('#next').click();document.querySelector('#other').click()");
 await js('viewer.decode().then(()=>true)');
 assert(await js("viewer.src.endsWith('en/15-release.png')"));
 await js('Promise.all([...document.images].map(im=>im.decode())).then(()=>true)');
 await js("document.querySelector('#dismiss').click()");
 console.log('Verified 84 PNGs, full-screen viewing, Next and language switching');
 await size(1266,1838,false);
 for(let n=1;n<=7;n++){
   await open('?sheet='+n,6);
   const h=await js('document.body.scrollHeight');
   assert(h>=1838 && h<1875,'Unexpected sheet height '+h);
   await size(1266,h,false);
   assert(await js("[...document.querySelectorAll('figure img')].every(i=>i.clientWidth===390&&i.clientHeight===844)"));
   await screenshot('0'+n);
 }
 console.log('All seven boards captured at original resolution.');
}
const watchdog=setTimeout(()=>{console.error('Render timeout',errors);browser.kill();process.exitCode=1},60000);
run().catch(e=>{console.error(e,errors);process.exitCode=1}).finally(()=>{
 clearTimeout(watchdog);send('Browser.close').catch(()=>{});
});
browser.on('exit',code=>{ if(code)console.error('Chrome exit',code);clearTimeout(watchdog);
 try{fs.rmSync(temp,{recursive:true,force:true,maxRetries:4})}catch(e){console.warn(e.message)}
});
