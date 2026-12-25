(()=>{
const rate=44100,quarter=390;
if(typeof window!=='undefined')window.ringQuarter=quarter;
function render(mode,hits,action='ring'){
 const bright=mode==='alloy',ring=action==='ring';
 const pcm=new Float32Array(Math.ceil(rate*(ring?quarter*4/1000+.88:.19)));
 // Brief, asymmetric pressure envelope and a bend into the resonant body.
 function voice(at,f,end,slide,attack,decay,level,harm=.08){
  let phase=0;
  for(let i=Math.round(at*rate),j=0;i<pcm.length;i++,j++){
   const t=j/rate;if(t>decay*10)break;
   phase+=2*Math.PI/rate*(end+(f-end)*Math.exp(-t/slide));
   const e=(1-Math.exp(-t/attack))*Math.exp(-t/decay);
   pcm[i]+=level*e*(Math.sin(phase)+harm*Math.sin(2*phase+.12)*Math.exp(-t/.018));
  }
 }
 function press(at,weight){
  voice(at,594,176,.006,.0008,.019,.34*weight);
  voice(at,1580,800,.002,.00035,.004,.11*weight);
  voice(at+.003,210,135,.012,.003,.026,.17*weight)
 }
 if(!ring){press(0,action==='pick'?.54:.72);return pcm}

 let k=0;
 hits.forEach((hit,j)=>{
  const t=(j+1)*quarter/1000;
  if(!hit){voice(t,315,161,.004,.001,.017,.095);return}
  const hz=[196,233.08,293.66,392][k++];
  const last=k===4;
  voice(t,hz*.84,hz,.009,.003,last?.083:.046,.32,.125);
  voice(t,hz*2.6,hz*2,.004,.001,.018,.071);
  voice(t+.002,165,hz*.5,.014,.004,last?.102:.045,.16);
  if(last){
    voice(t+.029,292,293.66,.014,.025,.115,.133);
    voice(t+.037,195,196,.014,.027,.127,.137);
    if(bright){
      voice(t,651,587.33,.005,.002,.059,.083);
      voice(t,372,293.66,.004,.002,.079,.089);
    }
  }
 });
 return pcm;
}
if(typeof window==='undefined'){module.exports=render;return}
let arc=null,mode=new URLSearchParams(location.search).get('sounds')||'glide';
const cache=new Map();
function play(action,hits=[]){
 const ctx=audio();if(!ctx||document.hidden)return;
 const key=mode+action+hits.map(Number).join('');
 if(!cache.has(key)){
  const data=render(mode,hits,action),buf=ctx.createBuffer(1,data.length,rate);
  buf.copyToChannel(data,0);cache.set(key,buf)
 }
 const src=ctx.createBufferSource(),gain=ctx.createGain();src.buffer=cache.get(key);
 src.connect(gain);gain.connect(SND.out);src.onended=()=>{src.disconnect();gain.disconnect()};
 const start=ctx.currentTime+.02;
 src.start(start);window.heard=key;
 if(action==='ring')arc=()=>{gain.gain.setTargetAtTime(0,ctx.currentTime,.006);src.stop(ctx.currentTime+.04)};
 // Estimate the playhead at the speakers, correcting for device buffering.
 const origin=performance.now()+20;
 return ()=>{
   const now=performance.now(),stamp=ctx.getOutputTimestamp?.();
   if(ctx.state!=='running')return now-origin;
   if(stamp?.performanceTime>0 && stamp.contextTime>0 && Math.abs(now-stamp.performanceTime)<200)
     return 1000*(stamp.contextTime-start)+now-stamp.performanceTime;
   return 1000*(ctx.currentTime-start-(ctx.outputLatency||0)-(ctx.baseLatency||0));
 };
}
window.cancelArc=()=>{arc?.();arc=null};
window.soundArc=(kind,hits,begin)=>{window.cancelArc();mode=kind;let clock;try{clock=play('ring',hits)}finally{begin(clock)}};
sfx.start=sfx.lock=()=>play('pick');sfx.page=()=>play('page');
sfx.tick=sfx.stamp=sfx.miss=()=>{};
document.querySelector('#btn-sound')?.addEventListener('click',()=>{if(!SND.on)window.cancelArc()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)window.cancelArc()})
})();

