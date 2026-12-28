// Generated WebAudio effects only — no music files, no external assets.
let ctx=null,muted=false;
export const setMuted=v=>{muted=!!v};
export const isMuted=()=>muted;
function ac(){if(muted)return null;try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();
 if(ctx.state==='suspended')ctx.resume();return ctx}catch{return null}}
function tone(freq,dur=.12,type='sine',gain=.12,when=0,slide=0){
 const a=ac();if(!a)return;const t=a.currentTime+when;
 const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(freq,t);
 if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,freq+slide),t+dur);
 g.gain.setValueAtTime(gain,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
 o.connect(g).connect(a.destination);o.start(t);o.stop(t+dur+.02);
}
function noise(dur=.25,gain=.15,filterFreq=3000,when=0){
 const a=ac();if(!a)return;const t=a.currentTime+when;
 const buf=a.createBuffer(1,a.sampleRate*dur,a.sampleRate),d=buf.getChannelData(0);
 for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);
 const src=a.createBufferSource();src.buffer=buf;
 const f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=filterFreq;
 const g=a.createGain();g.gain.value=gain;
 src.connect(f).connect(g).connect(a.destination);src.start(t);
}
export const sfx={
 click:()=>tone(1200,.05,'square',.05),
 key:()=>{noise(.035,.08,4200);tone(700+Math.random()*500,.03,'square',.03)},
 success:()=>{[523,659,784,1047].forEach((f,i)=>tone(f,.22,'sine',.14,i*.09))},
 badge:()=>{[392,523,659,784,1047,1319].forEach((f,i)=>tone(f,.3,'triangle',.15,i*.1))},
 error:()=>tone(180,.25,'sawtooth',.1,0,-70),
 sewing:()=>{for(let i=0;i<6;i++){noise(.04,.12,2600,i*.07);tone(320,.04,'square',.06,i*.07)}},
 welding:()=>{noise(.5,.2,5200);noise(.35,.14,7000,.12)},
 motor:()=>{tone(70,.8,'sawtooth',.1,0,160);tone(140,.8,'square',.05,0,220)},
 hammer:()=>{noise(.09,.22,900);tone(160,.12,'sine',.18,0,-60)},
 scan:()=>{[880,1175,1568].forEach((f,i)=>tone(f,.12,'sine',.1,i*.1))},
 water:()=>noise(.6,.1,1200),
 steam:()=>noise(.7,.08,5000),
 forklift:()=>{tone(110,.5,'sawtooth',.08,0,60);tone(880,.12,'sine',.07,.45)},
 sort:()=>{tone(660,.1,'triangle',.12);tone(990,.14,'triangle',.12,.09)},
};
