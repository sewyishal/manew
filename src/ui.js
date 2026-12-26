'use strict';
const app = document.querySelector('#app'), dialog = document.querySelector('#dialog');
const logo = document.querySelector('#wordmark').innerHTML;
const art = document.querySelector('#table').innerHTML;
let lang='am', sound=true, haptics=true, duration=180;
const t=(am,en)=> lang==='am'?am:en;
const circle=(action,image,title,extra='')=>`<button class="round" data-act="${action}" aria-label="${title}" title="${title}" ${extra}>${icon(image)}</button>`;
const primary=(action,label,image='',extra='')=>`<button class="primary" data-act="${action}" ${extra}>${label}${image?icon(image):''}</button>`;
function home(){
 return `<div class="tools">
   <button class="language" data-act="language" aria-label="${t('Switch to English','ወደ አማርኛ ቀይር')}">${icon('globe')}${t('EN','አማ')}</button>
   ${circle('sound',sound?'sound':'quiet',sound?t('ድምፅ አጥፋ','Mute'):t('ድምፅ አብራ','Unmute'))}
   ${circle('settings','gear',t('ቅንብሮች','Settings'))}
 </div>
 <section class="home">
   <div class="stack" style="gap:0;width:100%"><h1 class="logo" aria-label="ማነው?">${logo}</h1><div class="subtitle">WHO IS IT?</div></div>
   <div class="hero">${art}</div>
   <div class="playbox stack">
     ${primary('play','<i class="gem"></i>'+icon('play')+t('ጨዋታ ጀምር','Start game')+'<i class="gem"></i>')}
     <button data-act="rules" class="how">${icon('book')}${t('እንዴት ይጫወታል?','How to play')}</button>
   </div>
   <div class="row facts"><span>${icon('people')}${t('3–20 ተጫዋቾች','3–20 players')}</span><i></i><span>${icon('clock')}${t('5–10 ደቂቃ','5–10 min')}</span></div>
 </section>`;
}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const person=id=>'<bdi'+(game.names[id].length>12?' class="wide-name"':'')+'>'+esc(game.names[id])+'</bdi>';
const nameAt=i=>names[i]||t('ተጫዋች ','Player ')+(i+1);
const tag=(title)=>`<div class="tag">${title}</div>`;
const textBtn=(action,label,image='',extra='')=>`<button class="text" data-act="${action}" ${extra}>${image?icon(image):''}${label}</button>`;
const actions=inside=>`<div class="actions stack">${inside}</div>`;
const playerCount=()=>t('ተጫዋቾች','Players');
const spyCount=()=>t('አስመሳዮች','Imposters');
const noWord=()=>t('አስመሳይ','Imposter');
const secret=()=>t('ሚስጥራዊ ቃል','Secret word');
const timeLabel=()=>t('የውይይት ጊዜ','Discussion time');
const clockText=sec=>String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');
const limitName=20;
let screen='home',names=['','','',''],spies=1,category=allDeck,custom='',game=null,outcome=null;
let selection=null,seen=false,editing=null,audioCtx;
const usedWords=new Set();
function feedback(type='tap'){
 if(haptics && navigator.vibrate)navigator.vibrate(type==='tap'?9:24);
 if(!sound)return;
 try {
   if(!audioCtx)audioCtx=new (window.AudioContext||window.webkitAudioContext)();
   if(audioCtx.state==='suspended')audioCtx.resume().catch(()=>{});
   const notes=type==='end'?[392,493.88,587.33,783.99]:type==='clock'?[659.25,523.25,659.25]:[type==='tap'?370:523.25];
   notes.forEach((hz,i)=>{
     const at=audioCtx.currentTime+i*.105,osc=audioCtx.createOscillator(),gain=audioCtx.createGain();
     osc.type='sine';osc.frequency.value=hz;
     gain.gain.setValueAtTime(.0001,at);
     gain.gain.exponentialRampToValueAtTime(.065,at+.008);
     gain.gain.exponentialRampToValueAtTime(.0001,at+(notes.length>1?.38:.095));
     osc.connect(gain).connect(audioCtx.destination);osc.start(at);osc.stop(at+.4);
   });
 }catch{/* Audio support is optional. */}
}
function bar(){
 const setup=['players','categories'].includes(screen);
 const left=setup?circle('back','back',t('ተመለስ','Back')):circle('exit','close',t('ጨዋታውን አቁም','End game'));
 const right=setup?circle('settings','gear',t('ቅንብሮች','Settings')):circle('sound',sound?'sound':'quiet',sound?t('ድምፅ አጥፋ','Mute'):t('ድምፅ አብራ','Unmute'));
 return `<header>${left}<div class="mini" aria-label="ማነው?">${logo}</div>${right}</header>`;
}
function title(label,sub=''){
 return `<div class="heading"><h1>${label}</h1>${sub?'<p>'+sub+'</p>':''}</div>`;
}
function progress(label,number,total){
 return `<div class="progress"><div class="spread">${label}<span>${number} / ${total}</span></div><div><i style="width:${number/total*100}%"></i></div></div>`;
}
function counter(act,value,min,max,step=1){
 return `<div class="row count">${circle(act,'minus',t('ቀንስ','Decrease'),'data-delta="-'+step+'" '+(value<=min?'disabled':''))}<strong>${step===1?value:clockText(value)}</strong>${circle(act,'plus',t('ጨምር','Increase'),'data-delta="'+step+'" '+(value>=max?'disabled':''))}</div>`;
}
function players(){
 return `${title(playerCount(),t('ከ3 እስከ 20 ተጫዋቾች ያስገቡ።','Add 3–20 players. Tap a name to edit it.'))}
 <div class="spread setting"><div>${spyCount()}<small>${t('ከፍተኛው','Maximum')} ${maxSpies(names.length)}</small></div>${counter('spies',spies,1,maxSpies(names.length))}</div>
 <div class="spread label">${playerCount()}<span>${names.length} / 20</span></div>
 <div class="roster">${names.map((n,i)=>`<div class="row">
 <button class="edit" data-act="edit" data-id="${i}"><i class="num">${i+1}</i><bdi>${esc(nameAt(i))}</bdi>${icon('pen')}</button>
 ${circle('remove','close',t('አስወግድ ','Remove ')+esc(nameAt(i)),'data-id="'+i+'" '+(names.length<=3?'disabled':''))}
 </div>`).join('')}</div>
 ${textBtn('add',t('ተጫዋች ጨምር','Add player'),'plus',names.length===20?'disabled':'')}
 ${actions(primary('categories',t('ቀጥል','Continue'),'next'))}`;
}
function openEditor(id){
 editing=id;
 const adding=id===names.length;
 modal(adding?t('ተጫዋች ጨምር','Add player'):t('ስም አስተካክል','Edit name'),
 `<label for="name">${t('የተጫዋች ስም','Player name')}</label>
 <input id="name" type="text" enterkeyhint="done" maxlength="${limitName}" placeholder="${esc(nameAt(id))}" value="${esc(names[id]||'')}" autocomplete="off" spellcheck="false" dir="auto">
 <p class="error" role="alert"></p>${primary('save',adding?t('ጨምር','Add'):t('አስቀምጥ','Save'),'check')}`);
 const field=dialog.querySelector('input');field.focus();field.select();
}
function savePlayer(){
 const name=clean(dialog.querySelector('input').value);
 const error=dialog.querySelector('.error');
 if(!name||name.length>limitName)return error.textContent=t('እባክዎ ስም ያስገቡ።','Enter a name.');
 if(names.some((_,i)=>i!==editing&&key(nameAt(i))===key(name)))return error.textContent=t('ይህ ስም ተይዟል።','That name is taken.');
 names[editing]=name;
 dialog.close();render();
 document.querySelector('[data-act="edit"][data-id="'+editing+'"]').scrollIntoView({block:'nearest'});
}
function deckButton(deck,id){
 const total=deck.words.length;
 return `<button class="deck" data-act="deck" data-id="${id}" aria-pressed="${deck===category}">${print(deck===customCategory?'custom':id)}<span>${deck[lang]}${total?`<small>${total} ${t('ቃላት','words')}</small>`:''}</span>${icon('check')}</button>`;
}
function categories(){
 return `${title(t('የቃላት ምድብ','Word decks'),t('አንድ ምድብ ይምረጡ።','Choose one category.'))}
 <div class="decks">${deckButton(allDeck,'all')}${decks.map(deckButton).join('')}</div>
 ${category===customCategory?`<div class="custom"><label for="custom">${t('ቢያንስ 2 ቃላት በኮማ ወይም በአዲስ መስመር ይለዩ። ፍንጭ ለመጨመር «ቃል | ፍንጭ» ብለው ይጻፉ።','Enter at least 2 words, separated by commas or new lines. To add a hint, use word | hint.')}</label>
 <textarea id="custom" dir="auto" maxlength="4000" rows="3" spellcheck="false" autocomplete="off" placeholder="${t('ጀበና | ከሙቀት ጋር ይያያዛል፣ አክሱም','Jebena | Think of warmth, Aksum')}">${esc(custom)}</textarea><p role="alert" class="error"></p></div>`:''}
 ${actions(primary('deal',t('ካርዶችን አከፋፍል','Deal cards'),'next'))}`;
}
function deal(){
 let words=category.words;
 if(category===customCategory){
   const parsed=customDeck(custom);
   if(parsed.error){
     const messages={
       few:t('ሁለት የተለያዩ ቃላት ያስገቡ።','Enter at least two different words.'),
       long:t('እያንዳንዱ ቃል ከ40 ፊደላት አይብለጥ።','Keep each entry to 40 characters or fewer.'),
       hint:t('ፍንጩ ከ48 ፊደላት አይብለጥ። ቃሉን በፍንጩ ውስጥ አይጻፉ።','Use up to 48 characters for a hint and leave out the answer.')
     };
     app.querySelector('.error').textContent=messages[parsed.error];
     app.querySelector('textarea').focus();return;
   }
   words=parsed.words;
 }
 game=new Game(names.map((_,i)=>nameAt(i)),spies,words,usedWords,lang);
 seen=false;outcome=null;
 go('card');
}
function card(){
 const i=game.turn;
 return `${progress(t('ሚስጥራዊ ካርድ','Secret card'),i+1,names.length)}
 <div class="center cardcenter">
 ${tag(t('ስልኩን ለዚህ ተጫዋች ይስጡ','Pass the phone to'))}
 <h1>${person(game.current)}</h1>
 <button class="card" data-act="hold" aria-label="${t('ካርዱን ተጭነው ይያዙ','Press and hold the card')}"><span class="cardback"><i>?</i>${seal}<i>?</i></span></button>
 <p class="prompt">${icon('lock')}${t('ለማየት ካርዱን ተጭነው ይያዙ።','Hold the card to peek. Release to hide.')}</p>
 </div>
 ${actions(primary('nextCard',i===names.length-1?t('ወደ ውይይት','Go to discussion'):t('ቀጣይ ተጫዋች','Next player'),'next',seen?'':'disabled'))}`;
}
let hold=null;
function beginHold(btn,pointer){
 if(hold||screen!=='card'||dialog.open)return;
 hold={btn,pointer,timer:setTimeout(()=>{
   const spy=game.spies.has(game.current);
   const front=document.createElement('span');
   front.className='front'+(spy?' spy':'');
   front.innerHTML=icon('eye')+`<span>${spy?t('የእርስዎ ሚና','Your role'):secret()}</span><strong>${spy?noWord():'<bdi>'+esc(game.word)+'</bdi>'}</strong><small>${spy?t('ቃሉን ይገምቱ። እንዳይጠረጠሩ ይጠንቀቁ!','Blend in and try to guess the word.'):t('ቃሉን ሳይናገሩ ፍንጭ ይስጡ።','Give a clue without saying the word.')}</small>`;
   if(spy){
     const hint=document.createElement('span');
     hint.className='hint';
     hint.innerHTML=`<b>${t('ፍንጭ','Hint')}</b><bdi>${esc(game.hint)}</bdi>`;
     front.append(hint);
   }
   btn.append(front);
   btn.classList.add('open');
   const word=front.querySelector('strong');
   let size=parseFloat(getComputedStyle(word).fontSize);
   while((front.scrollHeight>front.clientHeight||word.offsetHeight>front.clientHeight*.52||word.scrollWidth>word.clientWidth)&&size>14){
     word.style.fontSize=--size+'px';
   }
   btn.setAttribute('aria-label',front.innerText);
   seen=true;
   feedback('reveal');
 },300)};
 btn.classList.add('holding');
 app.querySelector('[data-act="nextCard"]').disabled=true;
}
function cover(){
 if(!hold)return;
 const {btn,timer}=hold;
 hold=null;
 clearTimeout(timer);
 btn.querySelector('.front')?.remove();
 btn.classList.remove('open','holding');
 btn.setAttribute('aria-label',t('ካርዱን ተጭነው ይያዙ','Press and hold the card'));
 const next=app.querySelector('[data-act="nextCard"]');
 if(next)next.disabled=!seen;
}
document.addEventListener('pointerdown',e=>{
 const btn=e.target.closest('[data-act="hold"]');
 if(!btn||e.button!==0||!e.isPrimary)return;
 e.preventDefault();
 btn.setPointerCapture(e.pointerId);beginHold(btn,e.pointerId);
});
for(const type of ['pointercancel','pointerup','lostpointercapture'])document.addEventListener(type,e=>{if(hold?.pointer===e.pointerId)cover()});
document.addEventListener('contextmenu',e=>{if(e.target.closest('.card'))e.preventDefault()});
document.addEventListener('keydown',e=>{
 if(dialog.open&&e.key==='Enter'&&e.target.id==='name'&&!e.isComposing){e.preventDefault();savePlayer();return}
 if(e.target.dataset.act==='hold'&&[' ','Enter'].includes(e.key)){
   e.preventDefault();if(!e.repeat)beginHold(e.target,'key');
 }else if(hold)cover();
});
document.addEventListener('keyup',e=>{if(hold?.pointer==='key'&&[' ','Enter'].includes(e.key))cover()});
let remainingMs=0, deadline=0, interval=0;
function stopTimer(){
 clearInterval(interval);interval=0;deadline=0;
}
function startDiscussion(){
 stopTimer();remainingMs=duration*1000;
 go('discussion');
}
function timerControls(){
 return remainingMs>0?textBtn(interval?'pause':'resume',interval?t('አቁም','Pause'):t('ቀጥል','Resume'),interval?'pause':'play'):
 textBtn('extend',t('1 ደቂቃ ጨምር','Add a minute'),'plus');
}
function tick(){
 remainingMs=Math.max(0,deadline-Date.now());
 const timer=app.querySelector('.clock');
 timer.querySelector('strong').textContent=clockText(Math.ceil(remainingMs/1000));
 timer.style.setProperty('--arc',Math.min(1,remainingMs/(duration*1000))*360+'deg');
 timer.classList.toggle('urgent',remainingMs<=10000);
 if(!remainingMs){
   stopTimer();
   feedback('clock');
   app.querySelector('.timer-actions').innerHTML=timerControls();
   app.querySelector('.clock small').textContent=t('ጊዜው አልቋል','Time’s up');
 }
}
function toggleTimer(){
 if(interval){tick();stopTimer()}
 else if(remainingMs>0){
   deadline=Date.now()+remainingMs;
   interval=setInterval(tick,180);
 }
 app.querySelector('.timer-actions').innerHTML=timerControls();
}
function discussion(){
 const ready=screen==='ready';
 return `<div class="center">
 ${tag(t('ውይይት','Discussion')+' · '+t('ዙር ','Round ')+game.round)}
 <div class="clock" style="--arc:360deg"><strong>${clockText(duration)}</strong><small>${t('ደቂቃ','minutes')}</small></div>
 ${tag(t('የመጀመሪያ ፍንጭ የሚሰጠው','First clue goes to'))}
 <h1>${person(game.starter)}</h1>
 <p>${t('በተራ አንድ አንድ ፍንጭ ስጡ። ቃሉን አትናገሩ! ከዚያም ማን እንደጠረጠራችሁ ተወያዩ።','Take turns giving one clue each. Don’t say the word! Then discuss who you suspect.')}</p>
 ${ready?'':'<div class="timer-actions">'+timerControls()+'</div>'}
 </div>
 ${actions(ready?primary('startClock',t('ውይይት ጀምር','Start discussion'),'play'):primary('vote',t('ድምፅ ስጡ','Start voting'),'vote'))}`;
}
const voteTitle=()=>game.runoff?t('ድጋሚ ድምፅ መስጠት','Runoff vote'):t('ሚስጥራዊ ድምፅ','Secret vote');
function handoff(){
 return `${progress(voteTitle(),game.turn+1,game.alive.length)}
 <div class="center">${seal}
 ${tag(t('ስልኩን ለዚህ ተጫዋች ይስጡ','Pass the phone to'))}
 <h1>${person(game.current)}</h1>
 <p>${t('ድምፅዎን በሚስጥር ይስጡ። ሌሎች ወደ ስልኩ አይመልከቱ።','Only this player should look at the screen.')}</p></div>
 ${actions(primary('ballot',t('ዝግጁ ነኝ','I’m ready'),'lock'))}`;
}
function ballot(){
 return `${tag(voteTitle())}
 ${title(t('አስመሳዩ ማነው?','Who is the imposter?'),person(game.current)+' · '+t('አንድ ተጫዋች ይምረጡ።','Pick one suspect.'))}
 <div class="candidates">${game.candidates.filter(id=>id!==game.current).map(id=>`<button data-act="choose" data-id="${id}" aria-pressed="${selection===id}"><i class="num">${id+1}</i>${person(id)}${icon('check')}</button>`).join('')}</div>
 ${actions(primary('cast',t('ድምፅ ስጥ','Lock in vote'),'lock',selection===null?'disabled':''))}`;
}
function counted(){
 return `<div class="center">${seal}
 ${title(t('ሁሉም ድምፅ ሰጥተዋል','All votes are in'),t('አሁን ሁሉም ወደ ስልኩ ይመልከቱ።','Everyone can look at the screen now.'))}
 </div>${actions(primary('resolve',t('ውጤቱን አሳይ','Show results'),'eye'))}`;
}
function summary(){
 const {type,out,tied,top}=outcome;
 if(type==='out')return `<div class="center">
 ${tag(t('ከጨዋታው የወጣው','Voted out')+' · '+top+' '+t('ድምፅ',top===1?'vote':'votes'))}
 ${seal}<h1>${person(out)}</h1><h2 class="accent">${game.spies.has(out)?noWord():t('አስመሳይ አይደለም','Innocent')}</h2>
 <p>${t('የቀሩ አስመሳዮች','Imposters left')} · ${game.remaining}<br>${t('የወጣ ተጫዋች ፍንጭም ሆነ ድምፅ አይሰጥም።','Eliminated players stay silent and sit out the vote.')}</p>
 </div>${actions(primary('againDiscuss',t('ቀጣይ ዙር','Next round'),'next'))}`;
 const revote=type==='runoff';
 return `<div class="center">
 ${tag(t('እያንዳንዳቸው','Tied at')+' '+top+' '+t('ድምፅ',top===1?'vote':'votes'))}
 <h1>${revote?t('እኩል ድምፅ','It’s a tie'):t('አሁንም እኩል ነው','Still tied')}</h1>
 <h2 class="accent">${tied.map(person).join(' · ')}</h2>
 <p>${revote?t('ሁሉም በጨዋታው ያሉ ተጫዋቾች ከእነዚህ ስሞች መካከል እንደገና ይምረጡ።','Everyone still playing votes again. Choose only from the tied players.'):t('ማንም አይወጣም። በአዲስ ፍንጭ ቀጣዩን ዙር ይጀምሩ።','Nobody is out. Give fresh clues, then vote again.')}</p></div>
 ${actions(primary(revote?'vote':'againDiscuss',revote?t('እንደገና ምረጡ','Start runoff'):t('ቀጣይ ዙር','Next round'),'next'))}`;
}
function results(){
 const group=game.winner==='group',single=game.spies.size===1;
 const won=group?t('ቡድኑ አሸነፈ!','The group wins!'):single?t('አስመሳዩ አሸነፈ!','The imposter wins!'):t('አስመሳዮቹ አሸነፉ!','The imposters win!');
 return `<div class="center finale">
 ${tag(t('የመጨረሻ ውጤት','Final result'))}<h1>${won}</h1>
 <div class="portrait">${art}</div>
 <p>${t('ከጨዋታው የወጣው','Voted out')} · ${person(outcome.out)} · ${outcome.top} ${t('ድምፅ',outcome.top===1?'vote':'votes')}</p>
 <section class="result">
 <div>${single?noWord():spyCount()}<h2>${[...game.spies].map(person).join(' · ')}</h2></div>
 <div>${secret()}<h2><bdi>${esc(game.word)}</bdi></h2></div>
 </section>
 <p>${group?t('ሁሉም አስመሳዮች ተገኝተዋል።','All imposters have been found.'):t('የቀሩት አስመሳዮች ቁጥር ከሌሎቹ ጋር እኩል ሆኗል ወይም በልጧል።','The remaining imposters equal or outnumber the other players.')}</p></div>
 ${actions(primary('replay',t('እንደገና ተጫወቱ','Play again'),'redo')+`<div class="row">${textBtn('play',t('አስተካክል','Change setup'),'pen')}${textBtn('home',t('ዋና ገጽ','Home'),'home')}</div>`)}`;
}
function modal(heading,content){
 dialog.innerHTML=`<div class="spread"><h2 id="modalTitle">${heading}</h2>${circle('close','close',t('ዝጋ','Close'))}</div>${content}`;
 if(!dialog.open)dialog.showModal();
}
function settings(){
 const toggle=(act,status,label)=>`<div class="spread">${label}<button role="switch" aria-label="${label}" aria-checked="${status}" data-act="${act}"><i></i></button></div>`;
 modal(t('ቅንብሮች','Settings'),`
 <div class="setting spread">${t('ቋንቋ','Language')}<div class="row switch"><button data-act="am" aria-pressed="${lang==='am'}">አማርኛ</button><button data-act="en" aria-pressed="${lang==='en'}">English</button></div></div>
 <div class="setting spread">${timeLabel()}${counter('duration',duration,30,600,30)}</div>
 ${toggle('sound',sound,t('ድምፅ','Sound'))}
 ${toggle('haptics',haptics,t('ንዝረት','Vibration'))}
 ${primary('close',t('ተከናውኗል','Done'),'check')}`);
}
function rules(){
 const steps=[
 [t('ስልኩን አቀባብሉ','Pass the phone'),t('ከ3 እስከ 20 ተጫዋቾች ተሰብሰቡ። የአስመሳዮችን ብዛትና የቃላት ምድብ ምረጡ። እያንዳንዳችሁ ካርዳችሁን ተጭናችሁ በመያዝ ብቻችሁን እዩ። ስትለቁት ይደበቃል።','Gather 3–20 players. Pick the number of imposters and a deck. Hold your card in private, then release it to hide your role.')],
 [t('ፍንጭ ስጡ','Give a clue'),t('ከአስመሳዮቹ በቀር ሁሉም አንድ ቃል ያያሉ። በዕጣ ከተመረጠው ተጫዋች ጀምራችሁ ቃሉን ሳትናገሩ በተራ ፍንጭ ስጡ። አስመሳዮቹ በካርዳቸው ላይ የሚታየውን ፍንጭ ተጠቅመው ቃሉን ይገምቱ።','Everyone gets the same word except the randomly chosen imposters. Begin with the player shown. Take turns giving one clue without saying the word. Imposters, use your private hint to bluff!')],
 [t('ተወያዩና ምረጡ','Discuss and vote'),t('ማንን እንደጠረጠራችሁ ተወያዩ። ስልኩን እያቀባበላችሁ በሚስጥር ድምፅ ስጡ። ለራስ መምረጥ አይቻልም። ብዙ ድምፅ ያገኘ ተጫዋች ይወጣል። እኩል ከሆነ ከተስተካከሉት መካከል እንደገና ምረጡ። አሁንም እኩል ከሆነ ማንም አይወጣም።','Discuss your suspicions. Vote privately, once each. No self-votes. The player with the most votes leaves the game and stays silent. If tied, everyone still playing votes again among the leaders. A second tie eliminates nobody.')],
 [t('ማን ያሸንፋል?','Who wins?'),t('ሁሉም አስመሳዮች ሲገኙ ቡድኑ ያሸንፋል። የቀሩት አስመሳዮች ቁጥር ከሌሎቹ ጋር እኩል ሲሆን ወይም ሲበልጥ አስመሳዮቹ ያሸንፋሉ። እስከዚያ ድረስ በዚያው ቃል ጨዋታውን ቀጥሉ።','The group wins by eliminating every imposter. Imposters win as soon as they equal or outnumber the other remaining players. Otherwise, play another round with the same word.')]
 ];
 modal(t('እንዴት ይጫወታል?','How to play'),steps.map(([a,b],i)=>`<section class="step"><h3><i class="num">${i+1}</i>${a}</h3><p>${b}</p></section>`).join('')+primary('close',t('ገብቶኛል','Got it'),'check'));
}
const views={home,players,categories,card,ready:discussion,discussion,handoff,ballot,counted,summary,results};
function render(animate=false){
 document.documentElement.lang=lang;
 app.innerHTML=screen==='home'?home():`<section class="page page-${screen} ${animate?'enter':''}">${bar()}${views[screen]()}</section>`;
}
function go(next){
 cover();stopTimer();
 if(dialog.open)dialog.close();
 screen=next;selection=null;
 if(next==='home'||next==='players'){game=null;outcome=null}
 render(true);app.focus({preventScroll:true});window.scrollTo(0,0);
}
function privacy(){
 cover();
 if(screen==='ballot'&&!dialog.open)go('handoff');
}
window.addEventListener('blur',privacy);
window.addEventListener('pagehide',privacy);
document.addEventListener('visibilitychange',()=>{if(document.hidden)privacy()});
function normalizeNames(){
 // A renumbered default name may collide with a name entered by hand.
 const used=new Set(names.filter(Boolean).map(key));
 names=names.map((name,i)=>{
   if(name)return name;
   const standard=nameAt(i);
   if(!used.has(key(standard)))return '';
   let n=2;
   while(used.has(key(standard+' ('+n+')')))n++;
   const replacement=standard+' ('+n+')';
   used.add(key(replacement));
   return replacement;
 });
}
function language(value){
 lang=value;normalizeNames();render();
 if(dialog.open)settings();
}
document.addEventListener('input',e=>{
 if(e.target.id==='custom'){custom=e.target.value;app.querySelector('.error').textContent=''}
 if(e.target.id==='name')dialog.querySelector('.error').textContent='';
});
document.addEventListener('click',e=>{
 const button=e.target.closest('button[data-act]');
 if(!button||button.disabled||!button.isConnected)return;
 const {act,id,delta}=button.dataset;
 const idx=Number(id);
 if(act==='hold'||hold)return;
 if(act!=='sound'&&act!=='haptics')feedback();
 switch(act){
 case 'home':go('home');break;
 case 'play':go('players');break;
 case 'back':go(screen==='players'?'home':'players');break;
 case 'settings':settings();break;
 case 'language':language(t('en','am'));break;
 case 'am':case 'en':language(act);break;
 case 'sound':
   sound=!sound;
   if(sound)feedback();
   if(dialog.open)settings();
   else{
     button.innerHTML=icon(sound?'sound':'quiet');
     button.title=sound?t('ድምፅ አጥፋ','Mute'):t('ድምፅ አብራ','Unmute');
     button.setAttribute('aria-label',button.title);
   }
   break;
 case 'haptics':haptics=!haptics;feedback();settings();break;
 case 'duration':duration=Math.min(600,Math.max(30,duration+Number(delta)));settings();break;
 case 'rules':rules();break;
 case 'close':dialog.close();break;
 case 'exit':
   if(screen==='results'){go('home');break}
   privacy();
   modal(t('ጨዋታው ይቁም?','End this game?'),`<p>${t('የዚህ ጨዋታ ውጤት አይቀመጥም።','This game’s progress will be lost.')}</p>${primary('home',t('ጨዋታውን አቁም','End game'))}${textBtn('close',t('ተመለስ','Cancel'))}`);break;
 case 'spies':spies=Math.max(1,Math.min(maxSpies(names.length),spies+Number(delta)));render();break;
 case 'edit':openEditor(idx);break;
 case 'add':if(names.length<20)openEditor(names.length);break;
 case 'save':savePlayer();break;
 case 'remove':
   if(names.length>3){names.splice(idx,1);spies=Math.min(spies,maxSpies(names.length));normalizeNames();render()}
   break;
 case 'categories':go('categories');break;
 case 'deck':
   category=id==='all'?allDeck:decks[idx];render();
   if(category===customCategory)app.querySelector('.custom').scrollIntoView({block:'center'});
   else app.querySelector('[aria-pressed=true]').scrollIntoView({block:'nearest'});
   break;
 case 'deal':case 'replay':deal();break;
 case 'nextCard':
   if(!seen)break;
   seen=false;game.nextCard();
   go(game.round?'ready':'card');break;
 case 'startClock':startDiscussion();toggleTimer();break;
 case 'pause':case 'resume':toggleTimer();break;
 case 'extend':remainingMs=60000;app.querySelector('.clock small').textContent=t('ደቂቃ','minutes');toggleTimer();tick();break;
 case 'vote':go('handoff');break;
 case 'ballot':go('ballot');break;
 case 'choose':
   selection=idx;
   app.querySelectorAll('[data-act="choose"]').forEach(b=>b.setAttribute('aria-pressed',b===button));
   app.querySelector('[data-act="cast"]').disabled=false;
   break;
 case 'cast':if(selection!==null)go(game.vote(selection)?'counted':'handoff');break;
 case 'resolve':
   outcome=game.resolve();
   if(game.winner)feedback('end');
   go(game.winner?'results':'summary');break;
 case 'againDiscuss':game.discuss();go('ready');break;
 }
});
render();
