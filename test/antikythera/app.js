import {render,translateDial,zodiac,english} from './model.js'
if('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js')
const $=id=>document.getElementById(id),canvas=$('view'),days=$('days'),tabs=[...document.querySelectorAll('nav button')]
const chapters=[
 ['The diver’s find','In 1900, a sponge diver surfaced off Antikythera holding a bronze arm. Below him lay a ship full of statues. Among the finds raised by 1901 was a corroded lump that hid a machine like this one.',0],
 ['Teeth in the bronze','In Athens in 1902, a toothed wheel caught an archaeologist’s eye. Who had made gears this fine over 2,000 years ago? The maker’s name is still unknown. Press play to watch the teeth pass motion from wheel to wheel.',1],
 ['An X-ray through time','Prising the bronze apart could destroy it. In 2005, researchers used X-ray scans to look inside. They could count teeth and read hidden Greek letters. The inscriptions offered something like an instruction manual.',1],
 ['A sky you could turn','Imagine planning a journey by moonlight. Turn the crank until the silver Moon points opposite the gold Sun. That’s a full moon. Bring them together again and a lunar month has passed, about 29½ days.',0],
 ['Keeping the seasons','Twelve lunar months fall about eleven days short of a year. How could a festival stay in season? Follow the upper spiral. Its 235 months fit almost exactly into 19 years, with room for seven extra months.',2],
 ['A shadow returns','The lower spiral counts 223 lunar months. After that interval, the Sun, Earth and Moon return to a similar alignment. Ancient marks flagged possible eclipses. Whether you could see one depended on where you stood.',2],
 ['The missing two thirds','Only about a third survives, in 82 fragments. Inscriptions describe five planets, but much of their machinery is lost. Researchers still debate how it all fitted. The coloured beads show one proposed arrangement. Use Model notes to compare alternatives.',0]
]
let chapter=0,angle=-.41,tilt=.14,zoom=1,mode=0,playing=false,last=0,speed=1,flight=0
import {options,setEvidence,identify} from './model.js'
import {labels} from './evidence.js'
let evidence=false,filter=-1
const keys=[...$('keyBar').children]
const definitions=[
 'Some of this component survives. The model fills in missing sections.',
 'Surviving mechanisms or inscriptions support these missing parts.',
 'The original arrangement is uncertain. This is one possible design.'
]
function explainPart(part){
 const box=$('evidenceNote')
 if(!part){
  box.removeAttribute('data-level')
  box.textContent=mode===0?($('hasPlanets').checked?'Parts of the outer scales survive. The five planetary rings show one proposed layout.':'Parts of the outer scales survive. The Sun and Moon hands are reconstructed.'):mode===1?['Many wheels survive in part. The planetary drive is a proposal.','The lunar pin and slot survive. Some connecting gears are inferred.','The front gear layout is a proposal based on planetary periods.'][layer]:inspecting>=0?['Part of the Games dial survives in fragment B. Its hand is inferred.','Part of the Exeligmos dial survives in fragment A. Its hand is inferred.','The 76-year period is recorded. A separate dial is hypothetical.'][inspecting]:($('hasCall').checked?'The Games and Exeligmos dials survive in part. The Callippic dial is proposed.':'Parts of both spirals and both small dials survive.')
  return
 }
 const [level,name,description]=part
 const head=document.createElement('strong')
 head.textContent=labels[level]+(name?' · '+name:'')
 box.dataset.level=level
 box.replaceChildren(head,document.createTextNode(' — '+description))
}
function updateEvidence(next=-1){
 filter=next
 $('evidence').setAttribute('aria-checked',evidence)
 $('keyBar').hidden=$('evidenceNote').hidden=!evidence
 $('readingLine').hidden=evidence
 keys.forEach((b,i)=>b.setAttribute('aria-pressed',i===filter))
 setEvidence(evidence,filter)
 updateHint()
 paint()
}
$('evidence').onclick=()=>{evidence=!evidence;updateEvidence()}
keys.forEach((b,i)=>b.onclick=()=>updateEvidence(i===filter?-1:i))
function updateHint(){
 if(evidence){
  explainPart(filter<0?null:[filter,'',definitions[filter]])
  $('hint').textContent=filter<0?'Tap a part to identify it · Tap a colour to focus':'Tap the selected colour again to show all'
 }else $('hint').textContent=inspecting>=0?'Tap the dial for its explanation · Main hand hidden':mode===1?'Drag to rotate · Pinch to zoom':'Tap a dial to explore · Drag to rotate · Pinch to zoom'
}

import {M,Y,observed,sector,small,games,roman,calendar,glyphs,planets,skyAt} from './cycles.js'
let inspecting=-1,layer=0
const yearCount=d=>Math.floor(d/Y+1e-8)
function lineAt(d){
 const n=Math.floor(d/M+1e-8),year=yearCount(d)
 const yr=d>=76*Y-1e-6?'76 yr complete':'Year '+(year+1)
 $('day').textContent=mode===2?yr+' · '+Math.floor(d).toLocaleString('en')+' d':'Day '+Math.floor(d).toLocaleString('en')
 $('day').parentElement.firstChild.textContent=mode===2?'':'Turn the crank '
 const line=$('readingLine')
 if(evidence)return
 if(mode===0){
  const phase=skyAt(d).phase
  line.innerHTML=$('hasPlanets').checked?planets.map(([name,,,color])=>'<span class="bead" style="background:#'+color.toString(16)+'"></span>'+name).join(''):'Moon · '+Math.round(50-50*Math.cos(phase*2*Math.PI))+'% illuminated'
 }else if(mode===1){
  line.innerHTML=['Combined gear trains · schematic','Calendar, eclipses & lunar pin and slot','Proposed epicyclic trains · UCL 2021'][layer]
 }else if(inspecting<0){
  const {m,extra}=calendar[n%235],mark=glyphs[n%223+1]
  line.innerHTML='<strong>Metonic '+(n%235+1)+'</strong> · '+roman[m]+(extra?' II':'')+' &nbsp; <strong>Saros '+(n%223+1)+'</strong> · '+(mark?({'Σ':'Lunar','Η':'Solar','ΣΗ':'Lunar + solar'})[mark]+(observed.has(n%223+1)?'':' (model)'):'—')
 }else{
  const j=sector(inspecting,d)
  line.innerHTML=[
   '<strong>Games · year '+(j+1)+'</strong> &nbsp; <span lang="grc">'+games[j][0]+'</span><br>'+games[j][1]+(j===3?' · last reading uncertain':''),
   '<strong>Exeligmos · Saros '+(j+1)+' of 3</strong> &nbsp; '+['Blank · no correction','Η · add 8 hours','ΙϚ · add 16 hours'][j]+'<br>Applies to the engraved eclipse hour.',
   '<strong>Callippic · proposed</strong> · block '+(j+1)+' of 4<br>Years '+(19*j+1)+'–'+(19*j+19)+' of the 76-year cycle'
  ][inspecting]
 }
}
function setupChoices(){
 const el=$('choices');el.replaceChildren()
 function choice(title,run,on=false){
  const b=document.createElement('button');b.textContent=title;b.onclick=run;b.setAttribute('aria-pressed',on);el.append(b)
 }
 if(mode===1){
  ;['All gears','Rear train','Front train'].forEach((title,i)=>{
   if(i!==2||$('hasPlanets').checked)choice(title,()=>{layer=i;options({gears:i});setupChoices();paint()},layer===i)
  })
 }
 if(mode===2){
  if(inspecting>=0)choice('All dials',()=>view(2,true))
  small.forEach(({name},i)=>{
   if(i!==2||$('hasCall').checked)choice(name+(i===2?' ?':''),()=>inspect(i),inspecting===i)
  })
 }
 $('stepDial').hidden=inspecting<0
 $('stepDial').textContent=['Next year →','Next Saros →','Next block →'][inspecting]||''
 updateHint()
}
$('stepDial').onclick=()=>{
 if(playing)toggle()
 const span=[Y,223*M,19*Y][inspecting]
 const target=span*(Math.floor(+days.value/span+1e-8)+1)
 days.value=target>=76*Y-1e-6?0:target
 paint()
}
function inspect(i){
 cancelAnimationFrame(flight)
 inspecting=i;options({inspect:i});angle=Math.PI;tilt=0;zoom=1
 setupChoices();paint()
}
for(const id of ['hasCall','hasPlanets','calendarRing'])$(id).onchange=()=>{
 layer=0
 options({callippic:$('hasCall').checked,planetary:$('hasPlanets').checked,calendarDays:+$('calendarRing').value,gears:0})
 view(mode,true)
}
function paint(){
 const d=+days.value
 lineAt(d)
 render(angle,tilt,zoom,mode,d)
}
function view(i,instant=false){
 mode=i;inspecting=-1;options({inspect:-1});setupChoices();$('language').hidden=i!==0;tabs.forEach((b,j)=>{b.classList.toggle('active',j===i);b.setAttribute('aria-pressed',j===i)})
 const target=[-.41,-.28,Math.PI][i],start=angle,delta=Math.atan2(Math.sin(target-angle),Math.cos(target-angle)),y=tilt,z=zoom,t=performance.now()
 cancelAnimationFrame(flight)
 function move(now){
 const f=instant||matchMedia('(prefers-reduced-motion: reduce)').matches?1:Math.min(1,(now-t)/550),e=f*f*(3-2*f)
 angle=start+delta*e;tilt=y+([.14,.12,0][i]-y)*e;zoom=z+(1-z)*e;paint()
 if(f<1)flight=requestAnimationFrame(move)}
 move(t)
}
function read(i){
 chapter=i;preview(i);const [title,text,face]=chapters[i]
 $('num').textContent='THE STORY   /   0'+(i+1)+' OF 07'
 $('dots').innerHTML=chapters.map((_,j)=>'<i class="'+(j<=i?'on':'')+'"></i>').join('')
 document.querySelector('article h2').textContent=title;$('story').textContent=text
 $('prev').disabled=!i;$('next').textContent=i===6?'Start again ↺':'Next chapter →'
 view(face,i===0)
}
tabs.forEach((b,i)=>b.onclick=()=>view(i))
$('prev').onclick=()=>read(chapter-1);$('next').onclick=()=>read((chapter+1)%7)
$('info').onclick=()=>$('notes').showModal();$('closeNotes').onclick=()=>$('notes').close()
function changeZoom(k){cancelAnimationFrame(flight);zoom=Math.max(.65,Math.min(3.5,zoom*k));paint()}
$('plus').onclick=()=>changeZoom(1.2);$('minus').onclick=()=>changeZoom(1/1.2);$('reset').onclick=()=>view(mode)
const fingers=new Map(),dist=()=>{const [a,b]=fingers.values();return Math.hypot(a.x-b.x,a.y-b.y)}
canvas.onpointerdown=e=>{cancelAnimationFrame(flight);canvas.setPointerCapture(e.pointerId);fingers.set(e.pointerId,e)}
canvas.onlostpointercapture=e=>fingers.delete(e.pointerId)
canvas.onpointermove=e=>{
 const prev=fingers.get(e.pointerId);if(!prev)return
 const old=fingers.size===2&&dist();fingers.set(e.pointerId,e)
 if(old)return changeZoom(dist()/old)
 if(inspecting>=0)return
 angle+=(e.x-prev.x)*.012;tilt=Math.max(-1.55,Math.min(1.55,tilt+(e.y-prev.y)*.01));paint()}
canvas.onwheel=e=>{e.preventDefault();changeZoom(Math.exp(-e.deltaY*.001))}
canvas.onkeydown=e=>{if(inspecting>=0||!e.key.startsWith('Arrow'))return;e.preventDefault();angle+=(e.key==='ArrowRight')*.15-(e.key==='ArrowLeft')*.15;tilt+=(e.key==='ArrowDown')*.15-(e.key==='ArrowUp')*.15;paint()}
let tick
function loop(now){
 if(!playing)return
 days.value=(+days.value+Math.max(0,Math.min(200,now-last))*.003*speed)%Number(days.max)
 last=now;paint();tick=requestAnimationFrame(loop)}
function toggle(){
 playing=!playing;$('play').textContent=playing?'Ⅱ':'▶︎';$('play').setAttribute('aria-label',playing?'Pause time':'Play time')
 cancelAnimationFrame(tick);if(playing){last=performance.now();tick=requestAnimationFrame(loop)}}
$('play').onclick=toggle
$('speed').onclick=()=>{speed=speed===1?10:speed===10?100:1;$('speed').textContent=speed+'×'}
days.oninput=()=>{if(playing)toggle();paint()}
$('send').onclick=()=>{
 const c=document.createElement('canvas');c.width=canvas.width;c.height=canvas.height
 const a=c.getContext('2d');a.fillStyle='#0b2329';a.fillRect(0,0,c.width,c.height);a.drawImage($('sky'),0,0,c.width,c.height);a.drawImage(canvas,0,0)
 recap=new Promise(r=>c.toBlob(r));share()}
new ResizeObserver(()=>{
 const c=$('sky'),a=c.getContext('2d'),w=c.width=c.clientWidth*2,h=c.height=c.clientHeight*2
 a.translate(w/2,h/2)
 for(let j=0;j<330;j++){a.fillStyle='rgba(255,229,175,'+Math.random()*.6+')';a.beginPath();a.arc(w*(Math.random()-.5),h*(Math.random()-.5),Math.random()*2,0,7);a.fill()}
 for(let r of [.41,.435,.55]){a.strokeStyle='#e4be782f';a.setLineDash(r===.435?[3,9]:[]);a.beginPath();a.arc(0,0,Math.min(w,h)*r,0,7);a.stroke()}
 paint()
}).observe(canvas)
// Selected readings from the ancient text, separate from the reconstructed dial.
const studies=[
 ['Front dial and star calendar','https://archive.nyu.edu/handle/2451/71597'],
 ['Planetary inscriptions','https://discovery.ucl.ac.uk/id/eprint/10124374/'],
 ['Games and eclipse signs','https://doi.org/10.1038/nature07130'],
 ['Front cover vocabulary','https://www.antikythera-mechanism.gr/sites/default/files/amrp/documents/Athens_2006_Conference_Booklet.pdf'],
 ['Egyptian month names','https://bhi.co.uk/wp-content/uploads/2020/12/BHI-Antikythera-Mechanism-Evidence-of-a-Lunar-Calendar.pdf']
]
const plates=[
 ['The three main fragments','B, A and C in the museum case, from left to right. The bronze in the middle is the same piece you’ll see from both sides in this tour.',
 'The front carried a calendar of events in the sky. Here is one restored line, with spaces added. The letters are too small to read in this wide view.',
 [['ΤΑΥΡΟΣ ΑΡΧΕΤΑΙ ΑΝΑΤΕΛΛΕΙΝ','Taurus begins to rise.']],0],
 ['Fragment A · front','Look for the four spokes crossing the big wheel. A single turn of this wheel set several different cycles in motion.',
 'The back cover described the display on the other side of the machine. Two of its words help explain what the gears moved.',
 [['ΚΥΚΛΟΣ','circle or ring'],['ΣΦΑΙΡΙΟΝ','small sphere, a marker on the display']],1],
 ['Fragment G · front cover','Look for fine rows of lettering on the upper half. This thin piece came away from Fragment C during cleaning.',
 'The front cover described planets changing direction against the stars. These are terms from the text, given in dictionary form.',
 [['ΣΤΗΡΙΓΜΟΣ','station, when a planet appears to pause'],['ΔΙΑΣΤΗΜΑ','interval or distance'],['ΑΠΟΚΑΤΑΣΤΑΣΙΣ','return to a starting position']],3],
 ['Fragment C · the scales','Follow the two curved bands at the top left. The inner scale gave zodiac signs. The outer scale used Egyptian month names written in Greek.',
 'Only parts of these names survive. The English forms below give the names as pronounced, since they are calendar names.',
 [['ΠΑΧΩΝ','Pachon, the ninth Egyptian month'],['ΠΑΥΝΙ','Payni, the tenth Egyptian month']],4],
 ['Fragment B · the calendar','Trace the curved tracks in the lower half. Inside the upper calendar spiral, a smaller dial followed a four-year festival cycle.',
 'Scans revealed names of athletic festivals. The dial also numbered the years, using letters for numbers.',
 [['ΟΛΥΜΠΙΑ','Olympic Games'],['ΙΣΘΜΙΑ','Isthmian Games'],['ΝΕΜΕΑ','Nemean Games'],['ΠΥΘΙΑ','Pythian Games'],['LΔ','fourth year (Δ stands for four)']],2],
 ['Fragment F · eclipses','This piece preserves part of the lower spiral. The bronze is so corroded that the eclipse records are much easier to study in scans.',
 'The engraver saved space with abbreviated signs. The full words below explain the signs used across the eclipse dial.',
 [['Σ · ΣΕΛΗΝΗ','Moon, marking a lunar eclipse'],['Η · ΗΛΙΟΣ','Sun, marking a solar eclipse'],['ΩΡ · ΩΡΑ','hour, written as joined letters before the time']],2],
 ['Fragment A · reverse','Compare this surface with the exposed spokes in photo 2. The two faces belong to a single mass of corroded bronze.',
 'One phrase in the back cover text suggests how the Sun appeared on the lost front display. Look for the gold ball on the model.',
 [['ΧΡΥΣΟΥΝ ΣΦΑΙΡΙΟΝ','a little golden sphere']],1]
]
const meanings=['ram','bull','twins','crab','lion','maiden','scales','scorpion','archer','goat-horned one','water bearer','fish']
const list=rows=>'<ul>'+rows.map(([gr,en])=>'<li><span lang="grc">'+gr+'</span> — '+en+'</li>').join('')+'</ul>'
$('signs').innerHTML='These are the labels chosen for the reconstruction. The original ring survives only in part.'+list(zodiac.map((gr,j)=>[gr,english[j]+' · '+meanings[j]]))
let translated=false,photoIndex=0
$('language').onclick=()=>{
 translated=!translated;translateDial(translated);paint()
 $('language').setAttribute('aria-pressed',translated)
 $('language').textContent=translated?'English → Greek':'Greek → English'
}
function preview(i){
 $('photo').querySelector('img').src='plate'+(i+1)+'.webp'
 $('photo').querySelector('strong').textContent=plates[i][0]
}
function magnify(on){
 $('magnify').setAttribute('aria-pressed',on)
 $('size').textContent=on?'Zoom out':'Zoom in'
 $('magnify').setAttribute('aria-label',on?'Reduce photograph':'Enlarge photograph')
 $('viewport').scrollTo(0,0)
}
function showPhoto(i){
 photoIndex=(i+7)%7
 const n=photoIndex,[title,caption,note,rows,study]=plates[n]
 $('plateNo').textContent='ATHENS  /  PHOTO '+(n+1)+' OF 7'
 $('plateTitle').textContent=title
 $('original').src='plate'+(n+1)+'.webp';$('original').alt=caption
 $('caption').textContent=caption
 $('reading').innerHTML=note+list(rows)
 $('key').open=n===3
 const name=n?'Antikythera_Fragment_'+['','A','G','C','B','F','A'][n]+'_'+(n===6?'(Back)':'(Front)')+'.webp':'Fragments_of_the_Antikythera_Mechanism.jpg'
 const license=n===6?'by-sa/4.0':n?'by/4.0':'by/2.0'
 const link=(url,label)=>'<a href="'+url+'" target="_blank" rel="noopener">'+label+'</a>'
 $('credits').innerHTML='National Archaeological Museum, Athens<br>'+link('https://commons.wikimedia.org/wiki/File:'+name,n?'Logg Tandy':'Therese Clutario')+' · '+link('https://creativecommons.org/licenses/'+license+'/','CC '+license.toUpperCase().replace('/',' '))+' · Web copy resized or compressed.<br>Selected readings, with damaged text restored where possible. '+link(studies[study][1],studies[study][0])
 magnify(false)
 if(!$('gallery').open)$('gallery').showModal()
 $('gallery').scrollTop=0
}
$('photo').onclick=()=>{if(playing)toggle();showPhoto(chapter)}
$('older').onclick=()=>showPhoto(photoIndex-1)
$('newer').onclick=()=>showPhoto(photoIndex+1)
$('size').onclick=$('magnify').onclick=()=>magnify($('magnify').getAttribute('aria-pressed')!=='true')
$('dismiss').onclick=()=>$('gallery').close()
read(0)

import {dialAt} from './model.js'
import {openGuide} from './guide.js'
function explain(topic){
 if(playing)toggle()
 openGuide(topic,+days.value,(face,d)=>{
  const selected=inspecting
  days.value=d
  view(face,true)
  if(face===2&&selected>=0)inspect(selected)
 })
}
$('guide').onclick=()=>explain(inspecting>=0?3:mode===2?(chapter===5?2:1):0)
let tap
canvas.addEventListener('pointerdown',e=>{tap=fingers.size===1?e:null})
canvas.addEventListener('pointermove',e=>{if(tap&&Math.hypot(tap.x-e.x,tap.y-e.y)>7)tap=null})
canvas.addEventListener('pointerup',e=>{
 if(tap&&tap.pointerId===e.pointerId&&evidence){
  const part=identify(e.x,e.y)
  if(part&&filter>=0&&part[0]!==filter)updateEvidence()
  explainPart(part)
 }else if(tap&&tap.pointerId===e.pointerId&&mode!==1){
  const hit=dialAt(e.x,e.y)
  if(inspecting>=0)explain(3);else if(hit>=3)inspect(hit-3);else if(hit>=0)explain(hit)
 }
 tap=null
})
