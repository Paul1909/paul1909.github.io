// Original recorded soundtrack, plus layered real-time sound design.
export class Sound {
 constructor(){this.music=null;this.track='';this.m=.65;this.s=.8;this.ctx=null;this.lastBird=0;this.step=0;this.enabled=true;this.paused=false;}
 start(){if(!this.ctx){try{this.ctx=new (window.AudioContext||window.webkitAudioContext)();this.bus=this.ctx.createGain();this.bus.gain.value=this.s;this.comp=this.ctx.createDynamicsCompressor();this.comp.threshold.value=-15;this.bus.connect(this.comp).connect(this.ctx.destination);this.noise=this.ctx.createBuffer(1,this.ctx.sampleRate*2,this.ctx.sampleRate);const a=this.noise.getChannelData(0);let v=0;for(let i=0;i<a.length;i++){v=.45*v+.55*(Math.random()*2-1);a[i]=v;}}catch{}}this.ctx?.resume().catch(()=>{});if(this.music&&!this.paused)this.music.play().catch(()=>{});}
 volumes(m,s){this.m=m;this.s=s;if(this.music)this.music.volume=m*.72;if(this.bus)this.bus.gain.setTargetAtTime(s,this.ctx.currentTime,.04);}
 theme(name){if(name===this.track)return;this.track=name;const old=this.music;const a=new Audio('./audio/'+name+'.ogg');a.loop=true;a.volume=0;this.music=a;if(this.ctx&&!this.paused)a.play().catch(()=>{});let i=0;const timer=setInterval(()=>{i++;a.volume=Math.min(1,i/12)*this.m*.72;if(old)old.volume=Math.max(0,1-i/12)*this.m*.72;if(i>=12||this.music!==a){clearInterval(timer);old?.pause();}},45);}
 pause(v){this.paused=v;if(v){this.music?.pause();this.ctx?.suspend().catch(()=>{});}else{this.start();}}
 tone(freq,end,dur,vol=.12,type='sine',delay=0){if(!this.ctx||this.paused)return;const c=this.ctx,t=c.currentTime+delay,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(Math.max(20,freq),t);o.frequency.exponentialRampToValueAtTime(Math.max(20,end),t+dur);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(this.bus);o.start(t);o.stop(t+dur+.03);}
 hiss(dur,freq,end,vol=.1,delay=0,type='bandpass'){if(!this.ctx||this.paused)return;const c=this.ctx,t=c.currentTime+delay,b=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();f.type=type;f.frequency.setValueAtTime(freq,t);f.frequency.exponentialRampToValueAtTime(end,t+dur);f.Q.value=.8;b.buffer=this.noise;b.loop=true;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.013);g.gain.exponentialRampToValueAtTime(.0001,t+dur);b.connect(f).connect(g).connect(this.bus);b.start(t,Math.random());b.stop(t+dur+.02);}
 play(k){switch(k){
 case 'zap':this.hiss(.25,4300,190,.27);this.tone(880,160,.18,.09,'sawtooth');this.tone(100,45,.3,.19);for(let i=0;i<3;i++)this.hiss(.055,6500,1200,.11,i*.035);break;
 case 'crown':this.tone(950,420,.12,.08,'triangle');this.tone(1540,670,.2,.045,'sine',.03);this.hiss(.13,2500,400,.08);break;
 case 'tail':this.hiss(.19,1600,140,.25);this.tone(170,70,.14,.18,'triangle');break;
 case 'wind':this.hiss(.55,300,1200,.23);this.hiss(.75,1800,280,.13,.05);this.tone(130,70,.35,.045);break;
 case 'shield':this.tone(280,660,.36,.095,'triangle');this.tone(700,1350,.35,.04,'sine',.07);this.hiss(.2,2600,750,.1);break;
 case 'hit':this.tone(115,42,.19,.18,'triangle');this.hiss(.13,260,90,.18);break;
 case 'hurt':this.tone(230,90,.26,.17,'triangle');this.hiss(.18,500,170,.13);break;
 case 'jump':this.tone(210,540,.24,.065,'triangle');this.hiss(.13,500,1300,.06);break;
 case 'water':this.hiss(.55,1700,220,.26);this.tone(170,75,.35,.06);break;
 case 'laser':this.tone(1100,130,.15,.08,'triangle');this.hiss(.08,3500,900,.045);break;
 case 'torpedo':this.hiss(.53,2600,180,.32);this.tone(95,37,.5,.24,'triangle');break;
 case 'boom':this.hiss(.72,1300,70,.35);this.tone(82,25,.64,.26);this.hiss(.3,4500,500,.08,.06);break;
 case 'key':case 'chest':{const tones=k==='key'?[659,880,1175]:[392,523,659,784,1047];tones.forEach((n,i)=>{this.tone(n,n*1.005,.36,.10,'triangle',i*.085);this.tone(n*2,n*2,.22,.025,'sine',i*.085);});break;}
 case 'door':this.hiss(.48,150,60,.21);this.tone(118,48,.42,.15,'triangle');this.tone(450,220,.21,.09,'triangle',.35);break;
 case 'step':this.hiss(.105,450+Math.random()*350,170,.065);break;
 case 'bird':this.tone(1650,2500,.12,.025,'sine');this.tone(2100,1350,.16,.02,'sine',.14);break;
 case 'secret': [523,784,1047,1319].forEach((n,i)=>this.tone(n,n,.55,.065,'sine',i*.1));break;
 case 'alarm':this.tone(440,420,.24,.08,'square');this.tone(400,380,.24,.06,'square',.29);break;
 case 'win':[392,523,659,784,1047].forEach((n,i)=>this.tone(n,n,.7,.1,'triangle',i*.14));break;
 }}
 update(dt,moving,jungle){if(moving){this.step+=dt;if(this.step>.28){this.step=0;this.play('step');}}if(jungle){this.lastBird+=dt;if(this.lastBird>4+Math.random()*4){this.lastBird=0;this.play('bird');}}}
}
