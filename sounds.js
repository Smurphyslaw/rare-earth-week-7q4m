(()=>{
const rate=44100,quarter=typeof window!=='undefined'&&window.PACE||700;
if(typeof window!=='undefined')window.ringQuarter=quarter;
function render(mode,hits,action='ring',ends=false){
const bright=mode==='alloy',ring=action==='ring';
const _2c=new Float32Array(Math.ceil(rate*(ring?quarter*4/1000+1.7:action==='first'?2.6:action==='seat'?3:action==='count'?hits[1]/1000+.6:.19)));
function voice(at,f,end,slide,attack,decay,level,harm=.08){
let _2d=0;
for(let i=Math.round(at*rate),j=0;i<_2c.length;i++,j++){
const t=j/rate;if(t>decay*10)break;
_2d+=2*Math.PI/rate*(end+(f-end)*Math.exp(-t/slide));
const e=(1-Math.exp(-t/attack))*Math.exp(-t/decay);
_2c[i]+=level*e*(Math.sin(_2d)+harm*Math.sin(2*_2d+.12)*Math.exp(-t/.018));
}
}
function press(at,weight){
voice(at,594,176,.006,.0008,.019,.34*weight);
voice(at,1580,800,.002,.00035,.004,.11*weight);
voice(at+.003,210,135,.012,.003,.026,.17*weight)
}
if(action==='first'){[[0,98,.20],[.02,196,.17],[.05,293.66,.13],[.09,392,.10]].forEach(([at,hz,l])=>{voice(at,hz*.985,hz,.02,.022,.42,l,.10)});return _2c}
if(action==='count'){const [to,ms]=hits,n=Math.round(11+8*to/5000),T=ms*.93/1000;
for(let i=0;i<=n;i++){const x=i/n,t=.012+T*(.46*x+.54*Math.pow(x,2.4)),v=to*(1-Math.pow(1-Math.min(1,t*1000/ms),3.6)),hz=392*Math.pow(2,v/5000);voice(t,hz*1.45,hz,.004,.0008,.02,.27,.10)}return _2c}
if(action==='seat'){const s=hits[0],G=[[0,293.66,.17],[.05,392,.15],[.10,493.88,.13],[.15,587.33,.11]],V=[[[0,277.18,.13]],G.slice(0,1),G.slice(0,2),G.slice(0,3),[[0,196,.06],...G]];
V[5]=[...V[4],...[[392,.12],[523.25,.12],[659.26,.10]].map(([h,l],i)=>[.55+i*.05,h,l]),...[[293.66,.12],[493.88,.12],[587.33,.11],[783.99,.09]].map(([h,l],i)=>[1.1+i*.06,h,l])];
(V[s]||[]).forEach(([t,hz,l])=>voice(t,hz*.985,hz,.02,.016,.16+Math.min(4,s)*.065,l,.10));return _2c}
if(!ring){press(0,action==='pick'?.54:.72);return _2c}
let k=0;
hits.forEach((hit,j)=>{
const t=(j+1)*quarter/1000;
if(!hit&&ends&&j===hits.length-1){voice(t,176,164.8,.03,.008,.10,.26,.12);voice(t,82.4,82.4,.02,.010,.12,.12,.2);voice(t+.23,139,130.8,.05,.012,.23,.25,.10);voice(t+.23,65.4,65.4,.02,.016,.26,.13,.2);return}
if(!hit){voice(t,315,161,.004,.001,.017,.095);return}
const hz=[196,233.08,293.66,392][k++];
const last=k===4;
voice(t,hz*.84,hz,.009,.003,last?.13:.078,.32,.125);
voice(t,hz*2.6,hz*2,.004,.001,.018,.071);
voice(t+.002,165,hz*.5,.014,.004,last?.15:.07,.16);
if(last){
voice(t+.029,292,293.66,.014,.025,.115,.133);
voice(t+.037,195,196,.014,.027,.127,.137);
if(bright){
voice(t,651,587.33,.005,.002,.059,.083);
voice(t,372,293.66,.004,.002,.079,.089);
}
}
});
return _2c;
}
if(typeof window==='undefined'){module.exports=render;return}
let arc=null,mode=new URLSearchParams(location.search).get('sounds')||'glide';
const cache=new Map();
function play(action,hits=[],ends=false){
const ctx=audio();if(!ctx||document.hidden)return;
const key=mode+action+hits.map(Number).join(action==='ring'?'':'-')+(ends?'.':'');
if(!cache.has(key)){
const data=render(mode,hits,action,ends),buf=ctx.createBuffer(1,data.length,rate);
buf.copyToChannel(data,0);cache.set(key,buf)
}
const src=ctx.createBufferSource(),gain=ctx.createGain();src.buffer=cache.get(key);
src.connect(gain);gain.connect(_11.out);src.onended=()=>{src.disconnect();gain.disconnect()};
const start=ctx.currentTime+.02;
src.start(start);window.heard=key;
if(action==='count')tally=()=>{gain.gain.setTargetAtTime(0,ctx.currentTime,.012);src.stop(ctx.currentTime+.08)};
if(action==='ring')arc=()=>{gain.gain.setTargetAtTime(0,ctx.currentTime,.006);src.stop(ctx.currentTime+.04)};
const origin=performance.now()+20;
return ()=>{
const now=performance.now(),stamp=ctx.getOutputTimestamp?.();
if(ctx.state!=='running')return now-origin;
if(stamp?.performanceTime>0 && stamp.contextTime>0 && Math.abs(now-stamp.performanceTime)<200)
return 1000*(stamp.contextTime-start)+now-stamp.performanceTime;
return 1000*(ctx.currentTime-start-(ctx.outputLatency||0)-(ctx.baseLatency||0));
};
}
window.cancelArc=()=>{arc?.();arc=null;_2e()};let tally=null;const _2e=()=>{try{tally?.()}catch(e){}tally=null};
window.soundArc=(kind,hits,begin,ends)=>{window.cancelArc();mode=kind;let clock;try{clock=play('ring',hits,ends)}finally{begin(clock)}};
_17.start=_17.lock=()=>play('pick');_17.page=()=>play('page');
_17.first=()=>play('first');_17.count=(to,ms)=>{_2e();if(to>=100)play('count',[to,ms])};_17.seat=s=>play('seat',[s]);_17.tick=_17.stamp=_17.miss=()=>{};
document.querySelector('#btn-sound')?.addEventListener('click',()=>{if(!_11.on)window.cancelArc()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)window.cancelArc()})
})();
