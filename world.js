
const _9b=(()=>{
const cv=document.createElement('canvas');cv.id='sky';cv.setAttribute('aria-hidden','true');document.body.prepend(cv);
const css=document.createElement('style');css.textContent='html:root{background:#0a1430}body.demo,body{background:none!important}#sky{position:fixed;inset:0;width:100%;height:100lvh;z-index:-1;pointer-events:none;display:block}';document.head.append(css);
const gl=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'low-power',preserveDrawingBuffer:!!window.probe}),mq_=matchMedia('(prefers-reduced-motion:reduce)'),still={get matches(){return document.documentElement.classList.contains('calm')}};
const _9c=`#version 300 es
precision highp float;precision highp int;
uniform vec2 R,C,P,Fs;uniform vec4 A,Ht,Hv;uniform vec2 Wf;uniform float G,S,T,V,U,W,Q,Hk,L,Pk,Wt,Wn,Wo;uniform int Wa[34],Wb[34];uniform sampler2D N,F;uniform float Zc,Cl,Nm,Fb,Dr,Px,Pr,Fl,Py;uniform sampler2D D;out vec4 o;
const float TAU=6.28318531;
const vec3 INK=vec3(.030,.068,.150),NAVY=vec3(.043,.090,.188),SEA=vec3(.090,.251,.498),PALE=vec3(.52,.68,.90),CREAM=vec3(.929,.898,.827),GOLD=vec3(.980,.745,.160),RED=vec3(.90,.17,.26);
float rnd(vec2 p){return texelFetch(N,ivec2(mod(floor(p),256.)),0).r;}
float noi(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(rnd(i),rnd(i+vec2(1,0)),f.x),mix(rnd(i+vec2(0,1)),rnd(i+1.),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*noi(p);p=mat2(1.62,1.2,-1.2,1.62)*p+7.3;a*=.5;}return s/.9375;}
// 0 behind the words, 1 well clear of them
float clear(vec2 x){vec2 d=max(A.xy-x,x-A.zw);return smoothstep(-6.,Cl,length(max(d,0.))+min(max(d.x,d.y),0.));}
float glyph(int c,vec2 u){return textureLod(F,(vec2(c%16,c/16)+clamp(u,.03,.97))/vec2(16.,8.),0.).r;}
int quarter(vec2 p){return p.x>=0.?(p.y<0.?0:1):(p.y<0.?3:2);}
vec3 grain(vec3 c){return c+(rnd(gl_FragCoord.xy)-.5)/255.;}
`;
const _9d=[
`void main(){vec2 x=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/S,p=x-C;float r=length(p),q=clear(x);
vec3 lift=mix(SEA,mix(vec3(.08,.30,.46),vec3(.26,.22,.44),clamp(Q-1.,0.,1.)),clamp(Q,0.,1.));
vec3 bg=mix(INK,lift,.80*exp(-pow(r/(G*2.35),2.)));bg=mix(NAVY*.92,bg,.35+.65*q);
float h=19.,r0=G+27.,k=floor((r-r0)/h);vec3 c=bg;
if(k>=0.){float rm=r0+(k+.5)*h,odd=mod(k,2.)*2.-1.,ang=atan(p.x,-p.y)-V*(1.25/(1.+k*.06))+T*.011*odd+k*.37;ang=mod(ang,TAU);
float front=Wt*1250.,near=front-r+G;bool now=near>0.;float len=now?Wn:Wo,unit=len+2.,n=floor(TAU*rm/11.5);if(len>0.)n=max(unit,floor(n/unit+.5)*unit);
float f=ang/TAU*n,i=floor(f);vec2 u=vec2(fract(f),1.-fract((r-r0)/h));
vec2 at=rm*vec2(sin(ang),-cos(ang));float d=fbm(at*.0065+vec2(T*.035,k*.02)),wave=smoothstep(.36,.74,d);
int g;float b;
if(len>0.){int m=int(mod(i,unit));g=m<int(len)?(now?Wa[m]:Wb[m]):(m==int(len)?14:0);b=.20+.62*wave;}
else{g=int[8](0,14,14,26,13,13,11,10)[int(clamp(wave*8.,0.,7.))];b=.12+.55*wave;}
float flip=(1.-smoothstep(0.,120.,abs(near-60.)))*step(Wt,3.);
if(flip>.02&&(Wn>0.||Wo>0.)){if(rnd(vec2(i,k)+floor(T*16.)*3.)<flip)g=33+int(rnd(vec2(i+9.,k+floor(T*16.)))*25.9);b=max(b,.95*flip);}
if(rnd(vec2(i,k*7.))<W*1.5-.12){g=13;b=mix(b,.75,W);}
vec3 ink=mix(PALE,CREAM,smoothstep(.3,.9,b));ink=mix(ink,GOLD,.85*flip*step(.5,Wn));
int s=quarter(p);float hv=Hv[s]*Hk,hr=Ht[s]*1150.-(r-G);
if(hv!=0.&&hr>0.){float edge=1.-smoothstep(0.,190.,hr);if(hv>0.){ink=mix(ink,GOLD,.92*abs(hv));b=mix(b,min(1.,b*1.25+.12+.8*edge),hv);}else{ink=mix(ink,mix(RED,PALE,.25),.75*-hv);b=mix(b,b*.42+.55*edge,-hv);}}
float pt=Pk*exp(-dot(x-P,x-P)/9000.);b+=pt*.7;ink=mix(ink,CREAM,pt*.6);
b*=mix(.17,1.,q)*mix(1.,.55,smoothstep(G*1.4,G*4.2,r));
c=mix(bg,ink,glyph(g,u)*clamp(b,0.,1.));}
o=vec4(grain(c),1.);}`,
`void main(){vec2 x=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/S;float q=clear(x),ph=-3.55+Q*1.02;vec2 sun=C+vec2(cos(ph),sin(ph))*G*1.03;float rs=G*.50;
float day=clamp(.30+Q*.33,.2,1.);float dx=length(x-sun);
vec3 far=mix(vec3(.045,.10,.235),vec3(.075,.215,.45),day),close=mix(vec3(.20,.30,.52),vec3(.20,.47,.76),day);
vec3 bg=mix(far,close,exp(-pow(dx/(G*2.2),2.))*(.75+.25*L));
bg=mix(mix(NAVY,bg,.12),bg,q);
float g=9.;mat2 m=mat2(.7071,.7071,-.7071,.7071);vec2 y=m*x/g,ce=floor(y)+.5,cx=transpose(m)*(ce*g);float d=length(cx-sun),qc=clear(cx);
float band=.5+.5*sin(d*TAU/62.-T*.75),reach=G*(1.15+1.1*L);
float l=exp(-max(d-rs,0.)/reach)*(.24+.58*band*band);
// long flat clouds, sliding with the globe
vec2 w=vec2(cx.x*.0036-V*1.5+T*.012,cx.y*.017);float cl=smoothstep(.54,.76,fbm(w+vec2(0.,noi(w*.6)*.8)));
vec3 ink=mix(PALE*1.05,mix(CREAM,GOLD,.38),exp(-max(d-rs,0.)/(G*.9)));
l=mix(l,.30+.42*cl,cl*.85);ink=mix(ink,CREAM,cl*.9);
vec2 pp=cx-C;int s=quarter(pp);float hv=Hv[s]*Hk,hr=Ht[s]*950.-(length(pp)-G);
if(hv!=0.&&hr>0.){float e=1.-smoothstep(0.,230.,hr);if(hv>0.){l+=hv*(.16+.75*e);ink=mix(ink,GOLD,.72*hv);}else l*=1.+hv*.62*(1.-e*.4);}
float pt=Pk*exp(-dot(cx-P,cx-P)/7000.);l+=pt*.5;l*=qc;
if(d<rs)l=1.3;float rad=sqrt(clamp(l,0.,1.35))*.60,aa=.75/(g*S)*1.4,dot_=smoothstep(rad+aa,rad-aa,length(y-ce));
vec3 c=mix(bg,ink,dot_*mix(.72,.95,exp(-d/G)));
// the sun itself: solid, with a clean printed edge
vec3 gold=mix(vec3(1.,.80,.30),vec3(1.,.90,.62),day);c=mix(c,gold,smoothstep(rs+.8,rs-.8,dx)*mix(.45,1.,q));
o=vec4(grain(c),1.);}`,
`int ch(bool now,float len,float i,float k){float unit=len+2.;int m=int(mod(i,unit));if(len<.5)return mod(i+k*3.,3.)<.5?14:0;return m<int(len)?(now?Wa[m]:Wb[m]):(m==int(len)?14:0);}
void main(){vec2 x=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/S,p=x-C;float r=length(p),q=clear(x);
vec3 lift=mix(SEA,mix(vec3(.08,.30,.46),vec3(.26,.22,.44),clamp(Q-1.,0.,1.)),clamp(Q,0.,1.));
vec3 bg=mix(INK,lift,.80*exp(-pow(r/(G*2.35),2.)));bg=mix(NAVY*.92,bg,.35+.65*q);
float h=21.,r0=G+25.,k=floor((r-r0)/h);vec3 c=bg;
if(k>=0.){float rm=r0+(k+.5)*h,ang=mod(atan(p.x,-p.y)-V*(.8/(1.+k*.05))+k*.37,TAU);
// while you are still typing only the two inner rings listen; the page turns over when it is a country
bool inner=k<2.;float ln=(inner||Wf.x>.5)?Wn:0.,lo=(inner||Wf.y>.5)?Wo:0.;
float t=Wt-(rm-G)/900.,wait=0.;bool now=t>0.;float len=now?ln:lo,n=floor(TAU*rm/13.5);if(len>0.){float unit=len+2.;n=max(unit,floor(n/unit+.5)*unit);}
float f=ang/TAU*n,i=floor(f);vec2 u=vec2(fract(f),1.-fract((r-r0)/h));
int g=ch(now,len,i,k);float shade=1.,age=now?t:9.;
// each letter clacks over: two leaves fall, the second one is the right one
float leaf=(t-rnd(vec2(i,k))*.16)/.13;bool any=ln>0.||lo>0.;
if(now&&any&&leaf<2.){int mid=33+int(rnd(vec2(i+9.,k+Wt*0.))*25.9),from=leaf<1.?0:mid,to=leaf<1.?mid:g;if(ln<.5&&leaf>=1.)to=g;float a=clamp(fract(max(leaf,0.)),0.,1.),cs=abs(cos(a*3.14159))+.02;
if(leaf<0.){g=0;}
else if(u.y<.5){float v=.5-(.5-u.y)/cs;if(a<.5&&v>0.){g=from;u.y=v;shade=.55+.45*cs;}else g=to;}
else{float v=.5+(u.y-.5)/cs;if(a>.5&&v<1.){g=to;u.y=v;shade=.55+.45*cs;}else g=from;}}
vec2 at=rm*vec2(sin(ang),-cos(ang));float d=smoothstep(.34,.72,fbm(at*.0065+k*.02));
// bright as it lands, then it steps back and lets you read
float rest=len>0.?(inner?.46:.085+.13*d):.10+.10*d,lit=len>0.?.62:.24,b=mix(lit,rest,smoothstep(.55,1.9,age))*shade;
vec3 ink=mix(PALE,CREAM,smoothstep(.2,.7,b));
int s=quarter(p);float hv=Hv[s]*Hk,hr=Ht[s]-(rm-G)/900.;
if(hv!=0.&&hr>0.){float glow=1.-smoothstep(.25,1.7,hr),in_=smoothstep(0.,.18,hr);if(hv>0.){ink=mix(ink,GOLD,.95*hv*in_);b=mix(b,max(b,(inner?.72:.20+.16*d)+.55*glow),hv*in_);}else{ink=mix(ink,mix(RED,PALE,.30),.7*-hv*in_);b=mix(b,(inner?.34:.08)+.22*glow,-hv*in_);}}
if(rnd(vec2(i,k*7.))<W*.9-.12){g=13;u.y=fract(u.y);b=mix(b,.30,W);}
float pt=Pk*exp(-dot(x-P,x-P)/7000.);b+=pt*.22;
b*=mix(.10,1.,q)*mix(1.,.6,smoothstep(G*1.4,G*4.2,r));
c=mix(bg,ink,glyph(g,u)*clamp(b,0.,1.));}
o=vec4(grain(c),1.);}`,
`uniform vec3 Tr[40];
void main(){vec2 x=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/S;float q=clear(x),r0=length(x-C);
vec3 lift=mix(SEA,mix(vec3(.08,.30,.46),vec3(.27,.23,.46),clamp(Q-1.,0.,1.)),clamp(Q,0.,1.));
vec3 bg=mix(INK*1.15,lift,.86*exp(-pow(r0/(G*2.5),2.)));bg=mix(NAVY*.92,bg,.25+.75*q);
float g=25.;vec2 y=x/vec2(g,g*.866);float row=floor(y.y),off=mod(row,2.)*.5;vec2 ce=vec2(floor(y.x-off)+.5+off,row+.5)*vec2(g,g*.866),u=x-ce;float qc=clear(ce);
// at rest they lean with a slow wind that turns with the globe
vec2 w=ce*.0042+vec2(-V*.9,U*.6);float an=(noi(w+T*.05)+.5*noi(w*2.1-T*.07)-.75)*4.2-V*.55+T*.03;vec2 dir=vec2(cos(an),sin(an));
// news of where to point spreads outward, so the field turns in a wave
vec3 t0=Tr[0];float late=clamp(length(ce-t0.xy)/46.,0.,38.);int a=int(late);vec3 tr=mix(Tr[a],Tr[a+1],fract(late));vec2 to=tr.xy-ce;float dt=length(to);
float pull=tr.z*smoothstep(4.,30.,dt);dir=normalize(mix(dir,to/max(dt,1.),clamp(pull,0.,1.))+1e-4);
vec2 pp=ce-C;int s=quarter(pp);float hv=Hv[s]*Hk,hr=Ht[s]*1000.-(length(pp)-G),on=0.,edge=0.;if(hv!=0.&&hr>0.){on=abs(hv);edge=1.-smoothstep(0.,220.,hr);if(hv<0.){float sway=sin(T*2.4+rnd(ce)*TAU)*.10+edge*sin(hr*.05)*1.2;dir=normalize(mix(dir,vec2(sin(sway),cos(sway)),on*.95));}}
float near=Pk*exp(-dot(ce-P,ce-P)/15000.),size=.74+.26*near+.16*tr.z+(hv>0.?.24*on+.45*edge:-.10*on)+.10*W;size*=mix(.62,1.,qc);
vec2 v=vec2(dot(u,dir),dot(u,vec2(-dir.y,dir.x)));float len=11.*size,wid=2.9*size,e=(abs(v.x)/len+abs(v.y)/wid-1.)*wid*.93,aa=.75/S,m=smoothstep(aa,-aa,e);
vec3 north=mix(CREAM,GOLD,clamp(near*.7+.25*tr.z,0.,1.)),south=mix(SEA*1.55,PALE*.62,.35);float b=.50+.22*noi(ce*.02+T*.2)+.4*near+.12*tr.z;
if(hv>0.){north=mix(north,GOLD,on);b=mix(b,.92+.2*edge,on);}else if(hv<0.){north=mix(north,mix(RED,PALE,.18),on);b=mix(b,.42+.4*edge,on);}
b*=mix(.16,1.,qc)*mix(1.,.72,smoothstep(G*1.5,G*4.4,r0));vec3 ink=v.x>0.?north*(v.y>0.?.86:1.):south*(v.y>0.?.86:1.);
vec3 c=mix(bg,ink,m*clamp(b*(v.x>0.?1.:.85),0.,1.));c=mix(c,bg*.8+NAVY*.2,smoothstep(1.15*size+aa,1.15*size-aa,length(u))*b);
o=vec4(grain(c),1.);}`,
`uniform vec3 Sk;
int ch(bool now,float len,float i){int m=int(mod(i,len+2.));return m<int(len)?(now?Wa[m]:Wb[m]):(m==int(len)?14:0);}
int row(int x,int k){return int(texelFetch(D,ivec2(x,k),0).r*255.+.5);}
float ink_(bool now,float len,float ang,float rm,float k,float vy){
if(len<.5){int y=int(k);if(y>95)return 0.;float n=float(row(0,y)*256+row(1,y));if(n<1.)return 0.;float f=ang/TAU*n;return glyph(row(2+int(min(floor(f),n-1.)),y),vec2(fract(f),vy));}
// a true spiral: every ring holds one more name than the last (or two more, or one more every second ring), so the names line up in arms
float un=len+2.,j=max(.5,floor(TAU*21./(13.5*un)*2.+.5)*.5),wide=TAU*21./(un*j)/13.5,m=max(1.,floor((G/Zc+(G<200.?25.:36.))*j/21.+.5)+floor(j*k+.5)),f=ang/TAU*m*un,u=(fract(f)-.5)*max(1.,wide)+.5;
return u<0.||u>1.?0.:glyph(ch(now,len,floor(f)),vec2(u,vy));}
// the sky of each stop: morning blue, sea green, violet dusk, sunset, midnight
vec3 sky(float q){const vec3 k[5]=vec3[5](vec3(.090,.251,.498),vec3(.062,.290,.430),vec3(.165,.228,.500),vec3(.262,.205,.420),vec3(.110,.185,.462));int i=int(clamp(floor(q),0.,3.));return mix(k[i],k[i+1],clamp(q-float(i),0.,1.));}
void main(){vec2 x=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/S,p=x-C;float r=length(p);
// quiet behind the words: a soft curtain, fixed to the page (beside the globe on laptops, below it on phones)
float q=Px>0.?1.-smoothstep(Px-420.*min(1.,Px/900.),Px+160.,x.x):1.-smoothstep(Py-20.,Py+150.,x.y);
vec3 bg=mix(INK,Sk,.80*exp(-pow(r/(G*2.35),2.)));
// one wave for the whole answer; only the quarters that matched take the colour, with soft edges between them
float a=atan(p.x,-p.y)/TAU*4.-.5,ia=floor(a),fa=smoothstep(.36,.64,fract(a));float h0=Hv[int(mod(ia+4.,4.))],h1=Hv[int(mod(ia+5.,4.))],gw=mix(step(0.,h0),step(0.,h1),fa),am=mix(abs(h0),abs(h1),fa)*Hk,good=am*gw,bad=am*(1.-gw); // gold runs straight into red, never through white
float tw=min(min(Ht.x,Ht.y),min(Ht.z,Ht.w)),d=tw-(r-G)/430.,come=smoothstep(-.15,1.15,d),swell=come*(1.-smoothstep(.75,2.3,d));
bg=mix(bg,mix(bg,GOLD,.10),good*swell);bg=mix(bg,mix(bg,RED,.10),bad*swell);bg=mix(mix(INK,bg,.90),bg,q);
float h=21.*Zc,r0=G<200.?G+3.+11.*Zc:max(G+7.+18.*Zc,G*1.048+10.*Zc),k=floor((r-r0)/h);vec3 c=bg;
if(k>=0.){float rm=r0+(k+.5)*h,ang=mod(atan(p.x,-p.y)-V*.42-Dr+k*.37,TAU),vy=1.-fract((r-r0)/h);
float m=smoothstep(0.,1.,(Wt-(rm-G)/620.)/.85),on=mix(Wo>0.?1.:0.,Wn>0.?1.:0.,m);
float g=m<.001?ink_(false,Wo,ang,rm,k,vy):m>.999?ink_(true,Wn,ang,rm,k,vy):m<.5?ink_(false,Wo,ang,rm,k,vy)*(1.-m*2.):ink_(true,Wn,ang,rm,k,vy)*(m*2.-1.);
float near=exp(-k*.27),b=mix(.16+.10*near,.20+.42*near,on);vec3 ink=mix(PALE,CREAM,.20+.65*near);
// a bright edge rides out with the name as it spreads
float e=(rm-G)/620.+.42-Wt;b+=.24*on*exp(-e*e*16.)*exp(-k*.10);
ink=mix(ink,mix(vec3(1.,.27,.32),GOLD,gw),.94*am*come);b+=good*(come*(.09+.14*near)+swell*.24)+bad*(come*(.05+.12*near)+swell*.20);
b+=Pk*exp(-dot(x-P,x-P)/7000.)*.12;b*=mix(Fl,1.,q)*mix(1.,.85,smoothstep(G*1.4,G*4.2,r));
b*=Nm*mix(.3,1.,smoothstep(20.,104.,x.y));
c=mix(bg,ink,g*clamp(b,0.,1.));}
c=mix(c,INK,smoothstep(Fb-170.*Zc,Fb,x.y));
o=vec4(grain(c),1.);}`];
const _9e=[[.090,.251,.498],[.062,.290,.430],[.165,.228,.500],[.262,.205,.420],[.110,.185,.462]];const _9f=[4,2,0,1,3];let look=4,progs=[],U={},vao,noise,fonts=[],w=0,h=0,d=1,ok=!!gl,dirty=true,raf=0,ms=0,draws=0;
const S={V:0,U:0,W:0,Q:0,q:0,L:0,l:0,Hk:0,hk:0,Pk:0,pk:0,P:[-999,-999],word:'',was:'',wt:-1e9,wf:[0,0],ht:[-1e9,-1e9,-1e9,-1e9],hv:[0,0,0,0],hvTo:[0,0,0,0],soft:false,nm:1,rot:null,t:0,last:0,tx:0,ty:0,vx:0,vy:0,k:0,plane:null,sig:'',dr:0,vd:.012,drawn:0,rows:'',right:0,fl:.44,col:[.090,.251,.498],hist:new Float32Array(120),ht0:0};
const small=()=>innerWidth<900,zoom=()=>small()?.8:1;
function _9g(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);return s}
function build(i){if(progs[i])return progs[i];const p=gl.createProgram(),v=_9g(gl.VERTEX_SHADER,`#version 300 es
void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,0.,1.);}`),f=_9g(gl.FRAGMENT_SHADER,_9c+_9d[i]);gl.attachShader(p,v);gl.attachShader(p,f);gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error('look '+(i+1)+': '+gl.getShaderInfoLog(f));
const u={};for(let j=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);j<n;j++){const nm=gl.getActiveUniform(p,j).name;u[nm.replace('[0]','')]=gl.getUniformLocation(p,nm)}return progs[i]={p,u}}
function font(i){const z=i===4?zoom():1,CW=(i===2||i===4?13.5:11.5)*z,CH=(i===2||i===4?21:19)*z,k=1.5*d,a=Math.round(CW*k),b=Math.round(CH*k),key=i+'/'+a+'/'+b;if(fonts[i]?.key===key)return fonts[i];
const c=document.createElement('canvas');c.width=a*16;c.height=b*8;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,c.width,c.height);x.fillStyle=x.strokeStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.lineCap='round';x.lineJoin='round';
const _2z=(n,f)=>{x.save();x.beginPath();x.rect(n%16*a,(n>>4)*b,a,b);x.clip();x.translate(n%16*a+a/2,(n>>4)*b+b/2);x.fillStyle='#000';x.fillRect(-a,-b,a*2,b*2);x.fillStyle='#fff';f();x.restore()},size=(i===2||i===4?.58:.70)*b,line=(q,...p)=>{x.lineWidth=q*b;x.beginPath();p.forEach(([X,Y],j)=>x[j?'lineTo':'moveTo'](X*a,Y*b));x.stroke()};
for(let n=1;n<91;n++)_2z(n,()=>{x.fontStretch='expanded';x.font='800 '+size+'px Archivo,Arial,sans-serif';const m=x.measureText(String.fromCharCode(n+32)).width;if(m>a*.94)x.scale(a*.94/m,1);x.fillText(String.fromCharCode(n+32),0,b*.04)});
_2z(14,()=>{x.beginPath();x.arc(0,0,b*.085,0,7);x.fill()});_2z(13,()=>line(.09,[-.36,0],[.36,0]));_2z(15,()=>line(.085,[-.42,.44],[.42,-.44]));_2z(60,()=>line(.085,[-.42,-.44],[.42,.44]));_2z(92,()=>line(.085,[0,-.46],[0,.46]));
_2z(93,()=>{line(.085,[-.44,.32],[0,-.36],[.44,.32]);line(.06,[.06,-.2],[.2,.28])});_2z(94,()=>{x.lineWidth=.075*b;x.beginPath();x.arc(-a*.22,-b*.02,a*.22,.2,2.9);x.stroke();x.beginPath();x.arc(a*.22,-b*.02,a*.22,.2,2.9);x.stroke()});_2z(95,()=>{x.lineWidth=.08*b;x.beginPath();x.arc(0,b*.1,a*.3,3.3,6.1);x.stroke()});_2z(12,()=>line(.08,[-.1,.14],[.08,-.12]));_2z(79,()=>{x.beginPath();x.arc(0,0,b*.2,0,7);x.fill()});
const t=fonts[i]?.t||gl.createTexture();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);for(const [n,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,n,v);return fonts[i]={t,key}}
function start(){vao=gl.createVertexArray();gl.bindVertexArray(vao);noise=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,noise);const a=new Uint8Array(65536);let s=20270104;for(let i=0;i<65536;i++){s=Math.imul(s^s>>>15,0x2c1b3c6d)+0x9e3779b9|0;a[i]=(s^s>>>13)>>>9&255}gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,256,256,0,gl.RED,gl.UNSIGNED_BYTE,a);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);build(4)}
let _9h=null;function rows(G){const Z=zoom(),key=Math.round(G)+'/'+Z;if(S.rows===key)return;S.rows=key;
const all=Object.values(C).map(c=>c.name.normalize('NFD').replace(/[^A-Za-z .'-]/g,'').toUpperCase()).filter(n=>n.length<18).sort();if(!all.length){S.rows='';return}
let z=43;for(let i=all.length-1;i>0;i--){z=(z*1103515245+12345)&0x7fffffff;const j=z%(i+1);[all[i],all[j]]=[all[j],all[i]]}
const a=new Uint8Array(1024*96);let at=0;for(let k=0;k<96;k++){const want=Math.min(1018,Math.floor(Math.PI*2*(G+7+18*Z+(k+.5)*21*Z)/(13.5*Z)));let n=0;for(;;){const t=all[at%all.length];if(n&&Math.abs(n+t.length+2-want)>=Math.abs(n-want)||n+t.length+2>1020)break;at++;for(const c of t)a[k*1024+2+n++]=c.charCodeAt(0)-32;a[k*1024+2+n++]=14;a[k*1024+2+n++]=0}a[k*1024]=n>>8;a[k*1024+1]=n&255}
_9h=_9h||gl.createTexture();gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,_9h);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,1024,96,0,gl.RED,gl.UNSIGNED_BYTE,a);for(const n of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,n,gl.NEAREST)}
const _39=t=>{const a=new Int32Array(34);[...t].forEach((c,i)=>{if(i<34)a[i]=c.charCodeAt(0)-32});return a},ease=(a,b,dt,k)=>a+(b-a)*(1-Math.exp(-dt*k));
function _2j(b,dt,now,slow){let g=null,k=0;const id=GL.hl,ll=id&&GL.cent[id];if(S.plane){g=S.plane;k=1}else if(ll&&visible(ll)){const q=GL.proj(ll);g=[b.left+q[0],b.top+q[1]];k=.96}else if(S.pk){g=S.P;k=.72}
if(slow)k=g?k:0;if(g){if(S.k<.02){S.tx=g[0];S.ty=g[1];S.vx=S.vy=0}const n=Math.max(1,Math.ceil(dt/.008)),h=dt/n;for(let i=0;i<n;i++){S.vx+=((g[0]-S.tx)*170-S.vx*15)*h;S.vy+=((g[1]-S.ty)*170-S.vy*15)*h;S.tx+=S.vx*h;S.ty+=S.vy*h}if(slow){S.tx=g[0];S.ty=g[1]}}
S.k=ease(S.k,k,slow?9:dt,k>S.k?7:2.6);const H=S.hist;if(slow){for(let i=0;i<40;i++)H.set([S.tx,S.ty,S.k],i*3);return}
S.ht0+=dt;while(S.ht0>.016){S.ht0-=.016;H.copyWithin(3,0,117)}H.set([S.tx,S.ty,S.k],0)}
function _1g(now){raf=requestAnimationFrame(_1g);if(document.hidden||S.last&&now-S.last<4.5&&!dirty)return;const dt=Math.min(.064,(now-(S.last||now))/1000);S.last=now;
const slow=still.matches,r=GL.rot;if(S.rot){let dx=r[0]-S.rot[0];dx-=Math.round(dx/360)*360;if(slow)dx=0;{const v=dt?Math.abs(dx)/dt:0,e=Math.min(1,Math.max(0,(v-9)/26));S.V+=dx*Math.PI/180*(look===2||look===4?e*e*(3-2*e):1)}S.U+=(slow?0:r[1]-S.rot[1])*Math.PI/180;S.W=ease(S.W,dt?Math.min(1,Math.max(0,Math.abs(dx)/dt-12)/105):0,dt,9)}S.rot=[r[0],r[1]];
if(!slow)S.t+=dt;const _9i=0;for(let j=0;j<4;j++)S.hv[j]=S.soft?ease(S.hv[j],S.hvTo[j],dt,2.1):S.hvTo[j];S.nm=ease(S.nm,slow?.5:1,dt,2.4);{const v=S.q,i=Math.min(3,Math.max(0,Math.floor(v))),k=Math.min(1,Math.max(0,v-i));for(let j=0;j<3;j++)S.col[j]=ease(S.col[j],_9e[i][j]+(_9e[i+1][j]-_9e[i][j])*k,dt+_9i,3.4)}const q0=S.Q,l0=S.L,k0=S.Hk;S.Q=S.q;S.L=ease(S.L,S.l,dt+_9i,1.6);S.Hk=ease(S.Hk,S.hk,dt+_9i,S.hk?30:4.5);S.Pk=ease(S.Pk,slow?0:S.pk,dt,6);S.vd=ease(S.vd,.012,dt,1.5);if(!slow)S.dr+=dt*S.vd;
if(slow&&look!==4&&!dirty&&q0===S.Q&&Math.abs(l0-S.L)<1e-4&&Math.abs(k0-S.Hk)<1e-4)return;
const t0=performance.now(),dp=Math.min(innerWidth<700?1.75:2,devicePixelRatio||1),cw=cv.clientWidth,ch=cv.clientHeight;if(cv.width!==Math.round(cw*dp)||cv.height!==Math.round(ch*dp)){cv.width=Math.round(cw*dp);cv.height=Math.round(ch*dp)}d=dp;
const o=cv.getBoundingClientRect(),rel=r=>({left:r.left-o.left,top:r.top-o.top,right:r.right-o.left,bottom:r.bottom-o.top,width:r.width,height:r.height}),home=document.body.classList.contains('boarding'),b=rel(GL.cv.getBoundingClientRect()),a=rel(document.querySelector('#app .openSheet:not(.ghost)')?.getBoundingClientRect()||{left:0,top:0,right:0,bottom:0,width:0,height:0}),{p,u}=build(look),f=font(look),since=(x)=>slow?99:Math.min(99,(now-x)/1000);
S.box=[a.left,a.top,a.right,a.bottom];const app=document.getElementById('app').getBoundingClientRect(),col=app.left-o.left,mode=document.body.dataset.mode;S.right=app.right-o.left;S.fl=ease(S.fl,(mode==='play'||mode==='reveal'?.3:.6)*(small()?.6:1),dt+_9i,5);
if(look===4){const g=[S.V.toFixed(4),S.W.toFixed(2),S.Q.toFixed(3),S.Hk.toFixed(3),S.Pk.toFixed(2),S.Pk>.01?S.P:0,S.box.map(v=>v.toFixed(1)),b.left.toFixed(1),b.top.toFixed(1),b.width.toFixed(1),Math.min(4,since(S.wt)).toFixed(3),S.ht.map(x=>x<0?0:Math.max(-1,Math.min(6,(now-x)/1000)).toFixed(3)),home,Math.round(col),cv.width,cv.height,S.word,S.hv.map(v=>v.toFixed(2)),S.nm.toFixed(3),S.fl.toFixed(3),S.col.map(v=>v.toFixed(3)),Math.round(S.right)].join();if(g===S.sig&&!dirty&&(slow||now-S.drawn<31))return;S.sig=g;S.drawn=now;rows(GL.cv.offsetWidth/2-(window.GPAD||14))}
gl.viewport(0,0,cv.width,cv.height);gl.useProgram(p);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,noise);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,f.t);const n1=(k,v)=>u[k]&&gl.uniform1f(u[k],v),n2=(k,v)=>u[k]&&gl.uniform2f(u[k],...v),n4=(k,v)=>u[k]&&gl.uniform4f(u[k],...v);
u.N&&gl.uniform1i(u.N,0);u.F&&gl.uniform1i(u.F,1);n2('R',[cv.width,cv.height]);n1('S',dp);n2('C',[b.left+b.width/2-3,b.top+b.height/2-3]);n1('G',b.width/2-(window.GPAD||14));n4('A',S.box);n1('Zc',look===4?zoom():1);n1('Cl',small()?34:120);n1('Nm',S.nm);n1('Dr',S.dr);n1('Px',col>b.right-40?col:0);n1('Pr',S.right);u.Sk&&gl.uniform3fv(u.Sk,S.col);n1('Fl',S.fl);n1('Py',b.top+b.height-14);if(u.D){gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,_9h);gl.uniform1i(u.D,2)}n1('Fb',!small()?1e5:ch);
if(u.Tr){_2j(b,dt,now,slow);gl.uniform3fv(u.Tr,S.hist)}n1('T',S.t%2000);n1('V',S.V);n1('U',S.U);n1('W',S.W);n1('Q',S.Q);n1('L',S.L);n1('Hk',S.Hk);n1('Pk',S.Pk);n2('P',S.P);n4('Ht',S.ht.map(x=>x<0?-1:x>now&&!slow?-1:since(x)));n4('Hv',S.hv);n1('Wt',since(S.wt));n2('Wf',S.wf);n1('Wn',Math.min(34,S.word.length));n1('Wo',Math.min(34,S.was.length));u.Wa&&gl.uniform1iv(u.Wa,_39(S.word));u.Wb&&gl.uniform1iv(u.Wb,_39(S.was));
gl.drawArrays(gl.TRIANGLES,0,3);dirty=false;draws++;ms=performance.now()-t0}
addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;S.P=[e.clientX,e.clientY];S.pk=1},{passive:true});document.addEventListener('pointerleave',()=>S.pk=0);addEventListener('resize',()=>dirty=true);document.addEventListener('visibilitychange',()=>{S.last=0});
if(ok)try{start();document.fonts?.ready.then(()=>{fonts=[];dirty=true});raf=requestAnimationFrame(_1g)}catch(e){ok=false;console.error(e.message)}
if(!ok)css.textContent+='#sky{display:none}body.demo{background:radial-gradient(ellipse at 28% 45%,#17407f,#0b1730 62%)!important}';
return {mood(v){S.q=v;dirty=true},
word(t,whole){if(still.matches)t='';if(look===4&&!whole)t='';t=(t||'').normalize('NFD').replace(/[^A-Za-z .'-]/g,'').toUpperCase().trim().slice(0,34);if(t===S.word){if(whole&&!S.wf[0]){S.was='';S.wf=[1,0];S.wt=performance.now();dirty=true}return}if(t&&t===S.was&&performance.now()-S.wt<60){S.word=t;S.was='';S.wf=[1,0];S.wt=S.kept??-1e9;dirty=true;return}S.kept=S.wt;S.was=S.word;S.wf=[whole?1:0,S.wf[0]];S.word=t;S.wt=performance.now();if(t)S.vd=.34;dirty=true},
hits(a,wait,soft){dirty=true;if(!a){S.hk=0;return}const n=performance.now(),calm=still.matches,on=S.Hk>.05&&S.hk;S.hvTo=a.map(v=>v?1:-1);S.soft=!!(soft||calm);if(S.soft){if(!on)S.hv=[0,0,0,0];S.ht=[-1e5,-1e5,-1e5,-1e5].map(v=>n+v)}else S.ht=a.map((v,i)=>n+(wait?wait(i):look===4?0:-9e4));S.hk=1;S.Hk=1},
score(v){S.l=v;dirty=true},track(x,y){S.plane=x==null?null:[x,y]},look(i){if(i!=null){look=_9f[i];dirty=true}return _9f.indexOf(look)},stats:()=>({ms,draws,ok}),S}})();
