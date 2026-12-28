
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

// All apps in the repo share one localStorage (about 5 MB in total), so every key gets this app's prefix.
const APP = 'small-talk-killer';
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} },
};
const installed = matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches || navigator.standalone === true;

// Connection banner: the app needs the internet, so say so plainly instead of failing silently.
const netBar = document.getElementById('net');
const showNet = () => { netBar.hidden = navigator.onLine; };
addEventListener('online', showNet); addEventListener('offline', showNet); showNet();
// Text-to-speech with the phone's own voices. Uses `store` from app.js.
const synth = window.speechSynthesis;
let voices = [], speechRun = 0;
const loadVoices = () => { voices = synth?.getVoices() || []; };
if (synth) { loadVoices(); synth.addEventListener?.('voiceschanged', loadVoices); }   // voices arrive late
function pickVoice(lang) {
  const want = lang.toLowerCase(), saved = store.get('voice');
  const m = voices.filter(v => v.lang.toLowerCase().replace('_', '-').startsWith(want));
  return m.find(v => v.name === saved) || m.find(v => v.localService) || m[0] || null;
}
function chunks(text, max = 180) {   // Chrome stops long utterances after ~15 s, so speak sentence by sentence
  const out = [];
  for (const s of text.match(/[^.!?…]+[.!?…]*/g) || []) {
    let cur = '';
    for (const w of s.trim().split(/\s+/)) {
      if (cur && (cur + ' ' + w).length > max) { out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w;
    }
    if (cur) out.push(cur);
  }
  return out;
}
function stopSpeaking() { speechRun++; synth?.cancel(); }
// Resolves when finished (or stopped), so a game can wait for a line before moving on.
function speak(text, { lang = document.documentElement.lang, rate = store.get('rate', 1), pitch = 1 } = {}) {
  if (!synth || store.get('muted', false)) return Promise.resolve();
  stopSpeaking(); if (!voices.length) loadVoices();
  const run = speechRun, voice = pickVoice(lang);
  return chunks(text).reduce((p, part) => p.then(() => run !== speechRun ? null : new Promise(done => {
    const u = new SpeechSynthesisUtterance(part);
    u.lang = voice?.lang || lang; if (voice) u.voice = voice; u.rate = rate; u.pitch = pitch;
    const t = setTimeout(done, 2000 + part.length * 120 / rate);   // onend doesn't always fire on Android
    u.onend = u.onerror = () => { clearTimeout(t); done(); };
    synth.speak(u);
  })), Promise.resolve());
}
// iPhones only allow speech that starts from a tap: unlock it on the first one.
addEventListener('pointerdown', () => synth?.speak(new SpeechSynthesisUtterance('')), { once: true });
addEventListener('pagehide', stopSpeaking);
document.addEventListener('visibilitychange', () => { if (document.hidden) stopSpeaking(); });
// Share button. Adapt the text line (score) and the panel's wording to the app; see "Share button" in SKILL.md.
const GAME_URL = new URL('./', location.href).href.replace(/[?#].*$/, '');
const onComputer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
let recap = null;

async function share() {
  const text = `${q.textContent} — Small Talk Killer · ${GAME_URL}`;
  const blob = recap ? await recap.catch(() => null) : null;
  const file = blob && new File([blob], 'small-talk-killer.png', { type: 'image/png' });
  if (onComputer()) return sharePanel(file, text);
  try {
    if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text });
    if (navigator.share) return await navigator.share({ title: 'Small Talk Killer', text, url: GAME_URL });
  } catch (e) { if (e?.name === 'AbortError') return; }
  sharePanel(file, text);
}

function sharePanel(file, text) {
  document.querySelector('#sharePanel')?.close();
  const src = file && URL.createObjectURL(file), d = document.createElement('dialog');
  d.id = 'sharePanel'; d.setAttribute('aria-label', t('Share','Condividi'));
  d.innerHTML = `<header><h2>Share</h2><button type="button" data-a="close" aria-label="Close">✕</button></header>
    ${src ? `<img src="${src}" alt="Picture to share">` : ''}
    <textarea readonly rows="3" aria-label="Text to share"></textarea>
    <div>${src ? '<button type="button" data-a="img">Copy picture</button>' : ''}<button type="button" data-a="txt">Copy text + link</button>${src ? '<button type="button" data-a="save">Download picture</button>' : ''}${navigator.share ? '<button type="button" data-a="more">More…</button>' : ''}</div>
    <p role="status">${src ? 'Copy the picture and paste it (Ctrl+V, ⌘V on a Mac) into a chat or an email. Then do the same with the text and link.' : 'Copy the text and paste it into a chat or an email.'}</p>`;
  if(it){
    d.querySelector('h2').textContent='Condividi'
    const words={img:'Copia immagine',txt:'Copia testo e link',save:'Scarica immagine',more:'Altro…'}
    d.querySelectorAll('div button').forEach(b=>b.textContent=words[b.dataset.a])
    d.querySelector('p').textContent='Copia e incolla la carta e il link in un messaggio.'
  }
  const box = d.querySelector('textarea'), say = t => { d.querySelector('[role=status]').textContent = t; };
  box.value = text;
  const save = () => { const a = document.createElement('a'); a.href = src; a.download = file.name; document.body.append(a); a.click(); a.remove(); };
  d.onclose = () => { d.remove(); if (src) setTimeout(() => URL.revokeObjectURL(src), 5000); };
  d.onclick = async e => {
    if (e.target === d) return d.close();
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'close') d.close();
    if (a === 'img') try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': file })]); say(t('Picture copied. Now paste it into your chat.','Immagine copiata.')); } catch { save(); say(t("Picture downloaded instead.","Immagine scaricata.")); }
    if (a === 'txt') try { await navigator.clipboard.writeText(text); say(t('Text and link copied.','Testo e link copiati.')); } catch { box.select(); say(t('Text selected: press Ctrl+C to copy it.','Premi Ctrl+C per copiare il testo.')); }
    if (a === 'save') { save(); say(t('Picture downloaded.','Immagine scaricata.')); }
    if (a === 'more') try { await navigator.share(file && navigator.canShare?.({ files: [file] }) ? { files: [file], text } : { title: 'Small Talk Killer', text, url: GAME_URL }); } catch {}
  };
  document.body.append(d); d.showModal(); d.querySelector('div button').focus();
}
import {art} from './art.js'
import {decks} from './questions.js'
const $=s=>document.querySelector(s)
const q=$('#q'), card=$('article'), panel=$('#prefs'), voice=$('#voice')
const lang=$('#lang'), mute=$('#mute'), buzz=$('#buzz')
let it=store.get('language',0), group=1, mood=0, spicy=false, deep=0, index=0
const t=(a,b)=>it?b:a
const names=()=>t(['Just us','Friends','Family','Total strangers'],['Solo noi','Amici','Famiglia','Sconosciuti'])
const moods=()=>t(['Ridiculous','Deep','Curious'],['Assurde','Profonde','Curiose'])
const colors=['#ff682f','#ba9aff','#99de89']
const key=()=> (spicy?'s':String(group))+mood
const current=()=>key()+'-'+index+'-'+deep
const saved=new Set(store.get('saved',[]))
const bags=store.get('order',{})
lang.value=it
mute.checked=store.get('muted',false)
buzz.checked=store.get('buzz',true)
const label=(el,value)=>{el.title=value;el.setAttribute('aria-label',value)}
const speaker=voice.innerHTML
let speaking=false, run=0, lock
async function wake(){
  if(!speaking || document.hidden)return
  try{const l=await navigator.wakeLock.request('screen');if(speaking)lock=l;else l.release()}catch{}
}
function stop(){
  run++;speaking=false;stopSpeaking();lock?.release();voice.innerHTML=speaker
  label(voice,t('Read aloud','Leggi'))
}
voice.onclick=async()=>{
  if(speaking)return stop()
  const id=++run
  speaking=true;wake();voice.textContent='■';label(voice,t('Stop','Ferma'))
  try{await speak(q.textContent)}finally{if(run===id)stop()}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
function fit(){
  const box=$('#space')
  let n=Math.min(66,Math.floor(box.clientWidth*.155))
  do {q.style.fontSize=n--+'px'} while(n>13&&(q.scrollHeight>box.clientHeight-5||q.scrollWidth>box.clientWidth))
}
new ResizeObserver(fit).observe($('#space'))
function nav(id,list,active){
  const root=$(id)
  if(!root.children.length) list.forEach((_,i)=>{
    const b=document.createElement('button')
    if(id==='#moods')b.style.setProperty('--c',colors[i])
    b.onclick=()=>{
      if(id==='#who'){if(group===i)return;group=i;spicy=false}
      else {if(i===mood)return;mood=i}
      nextCard()
    }
    root.append(b)
  })
  Array.from(root.children).forEach((b,i)=>{b.textContent=list[i];b.setAttribute('aria-pressed',active===i)})
}
function draw(){
  stop()
  document.documentElement.lang=it?'it':'en'
  netBar.textContent=t("You're offline. All cards still work.",'Sei offline. Tutte le carte funzionano.')
  nav('#who',names(),group);nav('#moods',moods(),mood)
  $('#spice').hidden=group!==0
  $('#spice').textContent='🌶 '+t('Spicy · 18+','Piccanti · 18+')+(spicy?' ✓':'')
  $('#spice').setAttribute('aria-pressed',spicy)
  $('#stack').style.setProperty('--card',colors[mood])
  $('#stack').style.setProperty('--back',colors[(mood+1)%3])
  $('#art').innerHTML=art[mood]
  $('#tag').textContent=(deep?t('Follow-up','Approfondisci'):moods()[mood])+' ✦'
  q.textContent=decks[key()][index][2*it+deep]
  $('#next').textContent=t('Next topic →','Altra carta →')
  $('#dig').textContent=deep?t('← Original','← Inizio'):t('Dig deeper','Approfondisci')
  label($('#settings'),t('Settings and saved cards','Impostazioni e preferiti'))
  label($('#share'),t('Share','Condividi'))
  voice.hidden=!synth||mute.checked
  markState();fit()
  recap=picture(q.textContent,mood,$('#tag').textContent)
}
function markState(){
  const on=saved.has(current())
  $('#mark').setAttribute('aria-pressed',on)
  label($('#mark'),on?t('Unsave','Rimuovi'):t('Save card','Salva carta'))
}
function flip(vertical=false){
  if(buzz.checked)navigator.vibrate?.(15)
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    card.animate([{transform:vertical?'translateY(14px)':'translateX(16px) rotate(2deg)',opacity:.45},{transform:'none',opacity:1}],{duration:210})
}
function nextCard(first=false){
  const k=key(), n=decks[k].length
  const bag=bags[k]??={left:[]}
  if(!bag.left.length){
    bag.left=Array.from({length:n},(_,i)=>i)
    for(let j=n-1;j>0;j--){
      const a=Math.floor(Math.random()*(j+1))
      ;[bag.left[j],bag.left[a]]=[bag.left[a],bag.left[j]]
    }
    if(first&&bag.last===undefined)bag.left.push(...bag.left.splice(bag.left.indexOf(0),1))
    if(bag.left.at(-1)===bag.last)bag.left.unshift(bag.left.pop())
  }
  index=bag.last=bag.left.pop()
  bag.left.unshift(index)
  store.set('order',bags);deep=0;draw();if(!first)flip()
}
$('#mark').onclick=()=>{
  if(saved.has(current()))saved.delete(current());else saved.add(current())
  store.set('saved',[...saved]);markState()
}
$('#spice').onclick=()=>{spicy=!spicy;nextCard()}
$('#dig').onclick=()=>{deep=1-deep;draw();flip(true)}
$('#next').onclick=()=>nextCard()
$('#share').onclick=share
let start
card.onpointerdown=e=>{
  if(e.target.closest('button')||!e.isPrimary)return
  start=e;card.setPointerCapture(e.pointerId)
}
card.onpointercancel=()=>{start=null}
card.onpointerup=e=>{
  if(!start||e.pointerId!==start.pointerId)return
  const x=Math.abs(e.clientX-start.clientX),y=Math.abs(e.clientY-start.clientY)
  start=null
  if(Math.max(x,y)>40)x>y?nextCard():$('#dig').click()
}
document.onkeydown=e=>{
  if($('dialog[open]'))return
  if(['ArrowLeft','ArrowRight'].includes(e.key))nextCard()
  if(['ArrowUp','ArrowDown'].includes(e.key))$('#dig').click()
}
function preferences(){
  $('#prefs h2').textContent=t('Settings','Impostazioni')
  $('#prefs h3').textContent=t('Saved cards','Preferiti')
  label($('#close'),t('Close','Chiudi'))
  mute.previousElementSibling.textContent=t('Mute read-aloud','Disattiva lettura')
  buzz.previousElementSibling.textContent=t('Vibration','Vibrazione')
  const list=$('#saved')
  list.replaceChildren()
  for(const item of saved){
    const [k,i,d]=item.split('-')
    if((k[0]==='s'?!spicy:Number(k[0])!==group)||!decks[k]?.[i])continue
    const btn=document.createElement('button')
    btn.textContent=decks[k][i][2*it+Number(d)]
    btn.onclick=()=>{spicy=k[0]==='s';mood=+k[1];index=+i;deep=+d;panel.close();draw()}
    list.append(btn)
  }
  if(!list.children.length)list.textContent=t('Tap the bookmark to save a card for this group.','Tocca il segnalibro per salvare una carta per questo gruppo.')
}
$('#settings').onclick=()=>{stop();preferences();panel.showModal()}
$('#close').onclick=()=>panel.close()
lang.onchange=()=>{it=+lang.value;store.set('language',it);draw();preferences()}
mute.onchange=()=>{store.set('muted',mute.checked);draw()}
buzz.onchange=()=>store.set('buzz',buzz.checked)
async function picture(text,m,tag){
  const c=document.createElement('canvas'),ctx=c.getContext('2d')
  c.width=1080;c.height=1350
  ctx.fillStyle=colors[m];ctx.fillRect(0,0,c.width,c.height)
  ctx.fillStyle='#14120f';ctx.font='bold 46px Arial';ctx.fillText(tag.toUpperCase(),66,100)
  let lines=[]
  for(let size=128;size>=60;size-=4){
    ctx.font='900 '+size+'px Arial';lines=['']
    for(const word of text.split(' ')){
      const line=(lines.at(-1)+' '+word).trim()
      if(ctx.measureText(line).width>950)lines.push(word);else lines[lines.length-1]=line
    }
    if(size*lines.length<=625){lines.forEach((l,i)=>ctx.fillText(l,62,164+size*(i+0.8),950));break}
  }
  const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(art[m])
  try{await img.decode();ctx.drawImage(img,140,790,800,423)}catch{}
  ctx.font='900 52px Arial';ctx.fillText('Small Talk Killer',64,1280)
  return new Promise(resolve=>c.toBlob(resolve))
}
nextCard(true)
window.appStarted=true
