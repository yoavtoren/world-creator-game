import{_n as e,n as t,vn as n}from"./three.module-Dx5H-5c3.js";var r=Math.sqrt(3),i=Math.sqrt(5);.5*(r-1),(3-r)/6;var a=1/3,o=1/6;(i-1)/4,(5-i)/20;var s=e=>Math.floor(e)|0,c=new Float64Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]);function l(e=Math.random){let t=u(e),n=new Float64Array(t).map(e=>c[e%12*3]),r=new Float64Array(t).map(e=>c[e%12*3+1]),i=new Float64Array(t).map(e=>c[e%12*3+2]);return function(e,c,l){let u,d,f,p,m=(e+c+l)*a,h=s(e+m),g=s(c+m),_=s(l+m),v=(h+g+_)*o,y=h-v,b=g-v,x=_-v,S=e-y,C=c-b,w=l-x,T,E,D,O,k,A;S>=C?C>=w?(T=1,E=0,D=0,O=1,k=1,A=0):S>=w?(T=1,E=0,D=0,O=1,k=0,A=1):(T=0,E=0,D=1,O=1,k=0,A=1):C<w?(T=0,E=0,D=1,O=0,k=1,A=1):S<w?(T=0,E=1,D=0,O=0,k=1,A=1):(T=0,E=1,D=0,O=1,k=1,A=0);let j=S-T+o,M=C-E+o,N=w-D+o,P=S-O+2*o,F=C-k+2*o,I=w-A+2*o,L=S-1+3*o,R=C-1+3*o,z=w-1+3*o,B=h&255,V=g&255,H=_&255,U=.6-S*S-C*C-w*w;if(U<0)u=0;else{let e=B+t[V+t[H]];U*=U,u=U*U*(n[e]*S+r[e]*C+i[e]*w)}let W=.6-j*j-M*M-N*N;if(W<0)d=0;else{let e=B+T+t[V+E+t[H+D]];W*=W,d=W*W*(n[e]*j+r[e]*M+i[e]*N)}let G=.6-P*P-F*F-I*I;if(G<0)f=0;else{let e=B+O+t[V+k+t[H+A]];G*=G,f=G*G*(n[e]*P+r[e]*F+i[e]*I)}let K=.6-L*L-R*R-z*z;if(K<0)p=0;else{let e=B+1+t[V+1+t[H+1]];K*=K,p=K*K*(n[e]*L+r[e]*R+i[e]*z)}return 32*(u+d+f+p)}}function u(e){let t=new Uint8Array(512);for(let e=0;e<256;e++)t[e]=e;for(let n=0;n<255;n++){let r=n+~~(e()*(256-n)),i=t[n];t[n]=t[r],t[r]=i}for(let e=256;e<512;e++)t[e]=t[e-256];return t}var d=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},f=d,p=l(d(11)),m=l(d(23)),h=l(d(37)),g=(e,t,n,r,i,a)=>{let o=0,s=.5;for(let c=0;c<a;c++)o+=s*e(t*i,n*i,r*i),i*=2.03,s*=.5;return o},_=(e,t,n,r,i)=>{let a=0,o=.55,s=1;for(let c=0;c<i;c++){let i=1-Math.abs(m(e*r,t*r,n*r)),c=i*i*s;a+=o*c,s=Math.min(1,c*1.6),r*=2.1,o*=.5}return a},v=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},y=(t,n)=>{let r=t*Math.PI/180,i=n*Math.PI/180;return new e(Math.cos(r)*Math.sin(i),Math.sin(r),Math.cos(r)*Math.cos(i))},b={meadow:y(6,4),village:y(-7,-17),lagoon:y(-20,12),reef:y(-29,9.2),vent:y(-45,6),volcano:y(27,38),peak:y(33,-22),desert:y(-6,58),forest:y(17,-48),shore:y(-15,2),glacier:y(72,0),isle:y(-44,-20)},x=y(4,4),S=y(11,-26),C=[[b.village,.215],[x,.15],[y(-.5,-10),.1],[y(9,-31),.05],[y(14,19),.03],[y(11,25),.03],[y(8,20),.03],[y(17,13),.03],[y(14,24.5),.09],[y(14,47),.09]],w=t=>{let n=new e(0,1,0).cross(S).normalize(),r=S.clone().cross(n),i=.2+.018*Math.sin(t*3+1);return S.clone().addScaledVector(n,Math.cos(t)*i*1.25).addScaledVector(r,Math.sin(t)*i).normalize()},T=(e,t,n)=>{let[r,i]=[Math.cos(n),Math.cos(t)];return t=>v(r,i,t.dot(e))},E={meadow:T(b.meadow,.12,.72),forest:T(b.forest,.08,.62),desert:T(b.desert,.08,.6),volcano:T(b.volcano,.05,.5),village:T(b.village,.19,.35),glacier:T(b.glacier,.1,.55),isle:T(b.isle,.02,.2),lagoon:T(b.lagoon,.04,.27),shelf:T(b.reef,.1,.22),basin:T(b.vent,.11,.21),dry:T(b.desert,.18,.46),woods:T(b.forest,.2,.55),glade:T(b.meadow,.1,.5),flat:T(b.village,.175,.29)},D=y(27,-48),O=y(43,12),k=D.clone().cross(O).normalize(),A=D.clone().add(O).normalize(),j=(()=>{let t=d(5);return Array.from({length:46},()=>{let n=t()*2-1,r=t()*6.283,i=Math.sqrt(1-n*n),a=new e(i*Math.cos(r),n,i*Math.sin(r)),o=.05+t()**3*.26;return{c:a,r:o,far:Math.cos(1.7*o)}})})();function M(e){let{x:t,y:n,z:r}=e,i=g(h,t,n,r,1.7,3)*.28,a=g(h,t+5.2,n,r,1.7,3)*.28,o=g(p,t+i,n+a,r,1.25,5),s=o*.95-.18;s+=.52*E.meadow(e),s+=.45*E.forest(e),s+=.42*E.desert(e),s+=.36*E.volcano(e),s+=.32*E.village(e),s+=.38*E.glacier(e),s+=.34*E.isle(e),s-=.62*E.lagoon(e);let c=Math.exp(-((Math.asin(e.dot(k))/.13)**2))*v(.55,.9,e.dot(A));s+=c*.3;let l=E.shelf(e);s+=(-.31+.46*(n-b.reef.y)-s)*l;let u=E.basin(e);s+=(-.47+.75*(n-b.vent.y)-s)*u;let d=_(t+i*.3,n+a*.3,r,2.7,5),f=c*(.35+d*1.05)+.16*v(.15,.5,o)*d,y=Math.acos(Math.min(1,e.dot(b.volcano)))/.235,x=y<1?(1-y)**1.55*(1+.09*m(t*9,n*9,r*9)*v(.12,.5,y)):0;y<.17&&(x=Math.min(x,.66-.16*(1-(y/.17)**2)));let S=E.dry(e)*v(-.05,.12,s),C=0;if(S>0){let e=t*21+n*7+h(t*2.6,n*2.6,r*2.6)*2.4,i=e/6.283-Math.floor(e/6.283);C=S*(i<.72?i/.72:(1-i)/.28)*(.55+.45*p(t*5,n*5,r*5))}let w=0;for(let t of j){let n=e.dot(t.c);if(n<=t.far)continue;let r=Math.acos(Math.min(1,n))/t.r;r<1.7&&(w+=t.r*(r<1?(r*r-1)*1.15+.28*v(.7,1,r):.28*(1-v(1,1.7,r))))}let T=E.glade(e);return{cont:s,mount:f,volc:x,dune:C,crater:w,rough:g(m,t,n,r,6.5,4)*(1-.75*Math.max(l,u)),desert:S,forest:Math.max(E.woods(e),T>0?.55*T*v(-.1,.35,h(t*3.3,n*3.3,r*3.3)):0),flat:E.flat(e)}}var N=()=>({sea:0,mountains:0,volcano:0,lava:0,sand:0,green:0,flowers:0,forest:0,pines:0,palms:0,snow:0,clouds:0,air:.12,erosion:0,rain:0,power:0,algae:0}),P=[`sea`,`mountains`,`volcano`,`sand`,`erosion`],F={...N(),sea:1,mountains:1,volcano:1,sand:1,erosion:1},I=e=>-1.35+1.35*e.sea;function L(e,t){let n=e.cont,r=n>0?.62*Math.tanh(n*1.5):-.16*v(0,.12,-n)-1.05*v(.08,.6,-n);return r+=e.rough*(.045+.1*v(.1,.5,n))*(1-e.flat*.9)*(1-e.desert*.7),r=r*(1-e.flat)+.17*e.flat,r+=e.crater*2.1*(1-t.erosion),r+=e.mount*1.62*t.mountains*(1-e.flat),r+=e.volc*2.9*t.volcano,r+=e.dune*.14*t.sand,r}var R=new e,z=(e,t)=>L(M(R.copy(e).normalize()),t),B=.5,V=.15,H=[[[.35,-.08],[.85,-.3],[1.45,-.36],[2.15,-.62]],[[.04,.35],[.12,.95],[.34,1.5],[.72,2.05]],[[-.35,.06],[-.95,.22],[-1.5,.12],[-2.1,.3]],[[-.1,-.35],[-.22,-.95],[-.08,-1.5],[-.3,-2]]],U=b.village,W=new e(0,1,0).cross(U).normalize(),G=U.clone().cross(W).normalize(),K=H.flatMap(e=>e.slice(1).map((t,n)=>[...e[n],...t])),q=(e,t)=>U.clone().multiplyScalar(10).addScaledVector(W,e).addScaledVector(G,t).normalize(),J=e=>{let t=10/Math.max(.2,e.dot(U));return[e.dot(W)*t,e.dot(G)*t]};function Y(e,t){let n=Math.hypot(e,t)-B;for(let[r,i,a,o]of K){let s=a-r,c=o-i,l=Math.min(1,Math.max(0,((e-r)*s+(t-i)*c)/(s*s+c*c)));n=Math.min(n,Math.hypot(e-r-s*l,t-i-c*l)-V)}return n}var ee={uStreet:{value:0},uSeg:{value:K.map(e=>new n(...e))},uBare:{value:[new n(0,1,0,0),new n(0,1,0,0)]},uVil:{value:[U.clone(),W.clone(),G.clone()]}},te=`
uniform float uStreet; uniform vec4 uSeg[${K.length}]; uniform vec3 uVil[3]; uniform vec4 uBare[2];
float bare(vec3 P,float n){ vec3 u=normalize(P); float k=0.; for(int i=0;i<2;i++) if(uBare[i].w>.001) k=max(k,smoothstep(1.,.62,length(u-uBare[i].xyz)*10./uBare[i].w+(n-.5)*.7)); return k; }
float street(vec3 P){ vec3 u=normalize(P); vec2 p=vec2(dot(u,uVil[1]),dot(u,uVil[2]))*10./max(.2,dot(u,uVil[0])); float d=length(p)-${B};
  for(int i=0;i<${K.length};i++){ vec2 a=uSeg[i].xy, b=uSeg[i].zw-a, q=p-a; d=min(d,length(q-b*clamp(dot(q,b)/dot(b,b),0.,1.))-${V}); } return d; }
`,X=`#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {`;{let e=t.lights_fragment_begin,n=e.indexOf(X),r=e.indexOf(`RE_Direct( directLight`,n);if(n<0||r<0)throw Error(`three: directional lights`);t.lights_fragment_begin=`${e.slice(0,r)}#if UNROLLED_LOOP_INDEX > 0\nif ( directLight.color != vec3( 0. ) )\n#endif\n${e.slice(r)}`}var ne=t.lights_fragment_begin.replace(X,X.replace(`NUM_DIR_LIGHTS`,`1`)),re=t.lights_fragment_maps.replace(`irradiance += getIBLIrradiance`,`if ( envMapIntensity > 0. ) irradiance += getIBLIrradiance`).replace(/vec3 iblRadiance = ([^;]+);/g,`vec3 iblRadiance = vec3( 0. ); if ( envMapIntensity > 0. ) iblRadiance = $1;`).replace(`clearcoatRadiance += getIBLRadiance`,`if ( envMapIntensity > 0. ) clearcoatRadiance += getIBLRadiance`),ie=`#define THIN(m) (-(m).z/(projectionMatrix[1][1]*1300.))
`,Z={uTime:{value:0},uSun:{value:new e(.45,.42,.78).normalize()},uSea:{value:8.65},uClouds:{value:0},uAir:{value:.12},uVol:{value:null},uPower:{value:0},uRain:{value:0},uAlgae:{value:0},uFocus:{value:new e},uPeek:{value:0},uFoot:{value:Array.from({length:6},()=>new n(0,0,0,0))},uClear:{value:new n(0,0,0,0)},uFond:{value:0},uInside:{value:0},uMoon:{value:new n(-.4,.5,-.77,0)},uDip:{value:0},uFrom:{value:3.5},uHaze:{value:1},uGloom:{value:0},uOver:{value:0},uStar:{value:0},uFlare:{value:[0,1,2,3].map(()=>new n(0,0,0,1))},uFlareC:{value:[0,1,2,3].map(()=>new e)},uLamp:{value:Array.from({length:12},()=>new e(0,0,0))},uLampOn:{value:0}},Q=`
uniform float uTime,uSea,uClouds,uAir,uPower,uRain,uInside,uAlgae,uDip,uHaze,uGloom,uFrom,uOver; uniform vec3 uSun; uniform vec4 uMoon; uniform vec4 uFlare[4]; uniform vec3 uFlareC[4]; uniform vec3 uLamp[12]; uniform float uLampOn; uniform highp sampler3D uVol; uniform vec4 uClear; uniform float uFond;
/* כל דגימה מסובבת בזווית אחרת, אחרת רואים את רשת הטקסטורה */
const mat3 RA=mat3(.36,.48,-.8,-.8,.6,0.,.48,.64,.6); const mat3 RB=mat3(-.28,.96,0.,.768,.224,.6,.576,.168,-.8);
float vol(vec3 p){ return texture(uVol,RA*p).r; }
float vol2(vec3 p){ return texture(uVol,RB*p).r; }
float ridge(vec3 p){ return texture(uVol,RB*p).g; }
/* כמה אור יום מגיע למקום הזה על הכדור */
float dayAt(vec3 up){ return smoothstep(-.18,.3,dot(up,uSun)); }
/* אור הלילה: שמיים כחולים כהים, כמו האור שהקרקע מקבלת באותה שעה. בלעדיו גביש וזכוכית היו שחורים בלילה */
vec3 nightSky(float day){ return vec3(.022,.038,.082)*(1.+(1.8+2.4*uInside)*(1.-day)); }
vec3 sunTint(vec3 up){ float e=dot(up,uSun); return mix(vec3(1.,.95,.86),mix(vec3(1.,.36,.12),vec3(1.,.95,.86),smoothstep(-.02,.42,e)),.25+.75*smoothstep(.1,.6,uAir))*(1.-.93*uGloom)*(1.-.80*uOver); }
/* השמיים כשעומדים על הקרקע: פיזור ריילי ומי בקירוב אנליטי. האופק נמוך מגובה העיניים, כי הכוכב קטן */
vec3 daySky(vec3 d,vec3 up){ float e=dot(up,uSun), mu=dot(d,uSun); float el=max(0.,(dot(d,up)-uDip)/(1.-uDip));
  vec3 bR=mix(vec3(.052,.128,.315),vec3(.235,.150,.062),uHaze), bM=mix(vec3(.047,.044,.041),vec3(.17,.12,.07),uHaze); vec3 b=bR+bM; float m=1./(el*.92+.075), ms=1./(max(e,-.02)*.95+.09);
  vec3 ext=1.-exp(-b*m), sun=exp(-b*ms*(.62-.42*el))*smoothstep(-.24,.10,e); float g=1.5376-1.52*mu;
  /* כשהשמש נמוכה האור עובר דרך הרבה אוזון, והוא בולע ירוק וצהוב: לכן הדמדומים כחולים וסגולים ולא חומים */
  sun*=exp(-vec3(.017,.062,.002)*max(0.,ms-1.2)*(1.-uHaze)); /* השמש כבר מתחת לאופק: רק הצד שלה עוד זוהר, והצד השני הוא השעה הכחולה */ sun*=mix(1.,smoothstep(-.75,.9,mu),smoothstep(.10,-.08,e));
  vec3 c=(bR*(.055+.055*mu*mu)+bM*.034/(g*sqrt(g)))/b*ext*sun*17.; c+=ext*mix(vec3(.05,.085,.22),vec3(.13,.21,.36),smoothstep(-.02,.4,e))*smoothstep(-.26,.2,e)*.85; c=max(vec3(0.),mix(vec3(dot(c,vec3(.2,.7,.1))),c,1.2));
  /* לפני החמצן: אובך אורגני מתאן, כמו בטיטאן. אפרסק באופק, ורוד עשן למעלה, וזהב סביב השמש */
  if(uHaze>.001){ float h=exp(-el*3.); vec3 w=mix(vec3(.50,.325,.335),vec3(1.02,.665,.405),h)*mix(vec3(.92,.50,.46),vec3(1.),smoothstep(-.02,.42,e)); w+=vec3(.62,.33,.12)*(pow(max(0.,mu),5.)*.42+pow(max(0.,mu),40.)*.5)*smoothstep(-.1,.1,e); c=mix(c,w*smoothstep(-.24,.32,e)+c*.12,uHaze*.94); }
  /* שמיים מעוננים: אפור קריר, בהיר יותר למעלה */ if(uOver>.001) c=mix(c,vec3(.285,.298,.318)*(.80+.34*el)*smoothstep(-.22,.34,e),smoothstep(0.,.72,uOver)*.97);
  return mix(c,vec3(.035,.026,.020)+c*.10,uGloom)*uAir; }
/* אובך המרחק: הרים רחוקים מתערבבים בשמיים */
float airlight(float d){ return (1.-exp(-max(0.,d-uFrom)*.034))*uInside*uAir; }
/* פיצוצים, מדורות ופנסי רחוב מאירים את מה שסביבם */
vec3 nearLight(vec3 p,vec3 n){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ if(uFlareC[i].x<=0.) continue; vec3 d=uFlare[i].xyz-p; float r=uFlare[i].w, l=length(d); if(l>r*3.) continue; float q=l/r; c+=uFlareC[i]*(max(0.,dot(n,d/l))*.85+.15)/(.24+q*q*8.)*smoothstep(3.,1.,q)*.34; } c/=1.+max(c.r,max(c.g,c.b))*.16;
  if(uLampOn>.001){ float dk=1.-dayAt(normalize(p)); if(dk>.01){ vec3 s=vec3(0.); for(int i=0;i<12;i++){ vec3 d=uLamp[i]-p; float l2=dot(d,d); if(l2>.8) continue; float l=sqrt(l2); s+=vec3(1.,.60,.26)*(max(0.,dot(n,d/l))*.9+.1)/(.012+l2*2.2)*smoothstep(.85,.2,l)*.15; } c+=s*uLampOn*dk; } }
  return c; }
float cloudDensity(vec3 d){
  if(uClouds<.01) return 0.;
  vec3 q=d*1.15+vec3(uTime*.0035,0.,uTime*.0022);
  vec3 w=texture(uVol,RA*q*.7+.3).rgb-.5;
  float cover=mix(.74,.47,uClouds); float n=vol(q+w*.22)*.62; if(n+.38<cover) return 0.;
  n+=vol2(q*2.6+w*.3)*.27+vol(q*7.1)*.11;
  return smoothstep(cover,cover+.16,n);
}
/* מי שמסתכלים עליו: כמו מחזיר אור בידי צלם. הצל עליו רך יותר, ומים סביבו צלולים. 0–1 */
float fond(vec3 p){ if(uFond<.01) return 0.; vec3 d=p-uClear.xyz; float r=uClear.w*2.4+.08; return uFond*exp(-dot(d,d)/(r*r)); }
/* מים בולעים קודם אדום, אחר כך ירוק */
vec3 underwater(vec3 c,float r){ float d=max(0.,uSea-r); return c*exp(-d*vec3(3.4,.95,.62)); }
float caustic(vec3 p){ float a=ridge(p*1.35+vec3(uTime*.03,0.,uTime*.021)); float b=ridge(p*1.7-vec3(0.,uTime*.027,uTime*.018)+.4); return pow(max(0.,min(a,b)*1.55),5.); }
/* רשת האור שהגלונים מטילים על הקרקעית: ממרחק גדולה ורכה, מקרוב דקה ומהירה */
float dapple(vec3 p){ float c=caustic(p), k=smoothstep(9.,2.2,length(cameraPosition-p)); if(k<.01) return c; vec3 w=(texture(uVol,RA*p*2.1+uTime*.01).rgb-.5)*.09; float a=ridge(p*5.3+w+vec3(uTime*.085,0.,uTime*.06)), b=ridge(p*6.9-w-vec3(0.,uTime*.075,uTime*.055)+.7); return mix(c,c*.45+pow(max(0.,min(a,b)*1.6),6.)*.85,k); }
`,ae=`${te}
uniform float uGreen,uForest,uSnow,uLava;
float grassMaskN(vec3 P,float H,float hS,float slope,vec4 bio,float nB,float nC,float nD){
  float alt=1.-smoothstep(.62,1.15,H+nB*.3); float edge=nB*.55+nC*.3+nD*.15; vec3 u=normalize(P);
  float cold=smoothstep(.62,.92,abs(u.y)+nB*.1-.05)*1.4+smoothstep(.95,1.5,H+nB*.45-.2); float snow=smoothstep(.35,.6,cold*uSnow)*smoothstep(.62,.36,slope+nC*.1);
  return smoothstep(.0,.16,uGreen*1.25-edge)*alt*smoothstep(.03,.09,hS-nC*.03)*smoothstep(.34,.17,slope+nC*.07-.03)*(1.-smoothstep(.12,.4,bio.x+nB*.2-.1))*(1.-smoothstep(.1,.22,bio.z*uLava+bio.z*.4))*(1.-snow)*(bio.w>.01&&uStreet>.01?1.-uStreet*(1.-smoothstep(-.02,.05,street(P)+(nD-.5)*.06)):1.)*(1.-bare(P,nD)); }
float grassMask(vec3 P,float H,float hS,float slope,vec4 bio){ return grassMaskN(P,H,hS,slope,bio,vol2(P*.42),vol(P*1.7),vol2(P*6.1)); }
vec3 grassTintN(vec3 P,vec4 bio,float nA,float nC,float nD){
  vec3 c=mix(vec3(.060,.105,.022),vec3(.175,.215,.052),nC*.55+nA*.45); c=mix(c,vec3(.29,.25,.085),smoothstep(.50,.78,nA)*.6); c=mix(c,vec3(.036,.068,.022),bio.y*uForest*.7); return c*(.74+.46*nD); }
vec3 grassTint(vec3 P,vec4 bio){ return grassTintN(P,bio,vol(P*.11),vol(P*1.7),vol2(P*6.1)); }
`,oe=(e,t=`vec3(1.25,1.2,.55)`)=>`#include <lights_physical_pars_fragment>
        void RE_Direct_Leaf(const in IncidentLight L,const in vec3 gp,const in vec3 gn,const in vec3 gv,const in vec3 gc,const in PhysicalMaterial m,inout ReflectedLight r){ RE_Direct_Physical(L,gp,gn,gv,gc,m,r); float b=saturate(-dot(gn,L.direction)*.7+.3), g=pow(saturate(dot(-gv,L.direction)),5.); r.directDiffuse+=L.color*BRDF_Lambert(m.diffuseColor*${t})*(${e})*(b*.62+g*1.5); }
        #undef RE_Direct
        #define RE_Direct RE_Direct_Leaf`;function se(e,t=!1){let n=e.userData.role;n?n.set(n.x,1,+!!t):e.userData.worldly&&(e.defines={...e.defines,STAR:1,...t?{LEAFY:1}:{}})}var $=e=>{let t=5381;for(let n=0;n<e.length;n++)t=Math.imul(t,33)^e.charCodeAt(n)|0;return`${(t>>>0).toString(36)}.${e.length}`};function ce(t,n={}){let r=n.studio!==void 0,i=new e(+!!n.studio,0,0);r?t.userData.role=i:t.userData.worldly=!0;let a=r?`if(uRole.x<.5)`:``;t.onBeforeCompile=e=>{Object.assign(e.uniforms,Z,n.uniforms,r?{uRole:{value:i}}:null),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\nvarying vec3 vWp;\n${n.vhead??``}`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>\n${n.vnormal??``}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\n${n.vertex??``}`).replace(`#include <project_vertex>`,`#include <project_vertex>
        { vec4 wq=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          wq=instanceMatrix*wq;
        #endif
        vWp=(modelMatrix*wq).xyz; }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\nvarying vec3 vWp;\n${r?`uniform vec3 uRole;`:``}\n${Q}\n${n.fhead??``}`).replace(`#include <lights_fragment_begin>`,r?`#include <lights_fragment_begin>`:ne).replace(`#include <lights_fragment_maps>`,r?re:`#include <lights_fragment_maps>`).replace(`#include <lights_physical_pars_fragment>`,n.leaf?oe(n.leaf):`#include <lights_physical_pars_fragment>`).replace(`#include <color_fragment>`,`#include <color_fragment>\nfloat rW=length(vWp); vec3 upW=vWp/rW;\n${n.color??``}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>\n${n.rough??``}`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>\n${n.metal??``}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>\n${n.normal??``}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>\n${n.emissive??``}`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        ${a}{ float day=dayAt(upW); vec3 nW=inverseTransformDirection(normal,viewMatrix); float hemi=dot(nW,upW)*.5+.5;
          float eS=dot(upW,uSun); vec3 skyC=mix(vec3(.045,.042,.05),mix(vec3(.27,.20,.23),vec3(.19,.31,.53),smoothstep(-.02,.38,eS))*mix(vec3(1.),vec3(1.35,.86,.44),uHaze),uAir)*(1.-.62*uGloom); skyC=mix(skyC,vec3(.40,.44,.50)*uAir*(1.-.62*uGloom),uOver*.9);
          /* אור שחוזר מהקרקע המוארת, ומכיוון השמש השמיים בהירים יותר */
          vec3 gndC=vec3(.17,.135,.09)*(.25+.95*smoothstep(-.05,.5,eS))*(1.-.75*uGloom); float side=dot(nW,normalize(uSun-upW*eS+1e-4))*(1.-hemi*hemi); 
          vec3 amb=(mix(gndC,skyC,hemi)+vec3(.10,.085,.07)*max(0.,side)*uAir)*(.012+1.12*day)+vec3(.022,.038,.082)*(.4+.6*hemi)*(1.+(1.8+2.4*uInside)*(1.-day));
          vec3 vN=normalize(cameraPosition-vWp); 
          ${r?`#if 1`:`#ifdef STAR`}
          /* חיה כהה מקבלת יותר, בהירה כמעט לא: הצורה מתגלה בלי לשטוף את הצבע */
          float fo=fond(vWp)${r?`*uRole.y`:``}, ink=1.-smoothstep(.015,.20,dot(material.diffuseColor,vec3(.333))); amb=amb*(1.+.45*fo)+fo*(.3+.7*max(0.,dot(nW,vN)))*(.45+1.1*ink)*(vec3(.17,.157,.14)*day+vec3(.012,.018,.034)*(1.-day));
          #endif
          /* למתכת אין צבע משלה באור מפוזר: כל מה שרואים בה הוא השתקפות של שמיים, קרקע ושמש, צבועה בצבע המתכת */
          reflectedLight.indirectDiffuse=amb*material.diffuseContribution;
          { vec3 rf=reflect(-vN,nW); float fr=pow(saturate(1.-dot(nW,vN)),5.); float gl=1.-material.roughness; float re=smoothstep(-.25,.55,dot(rf,upW));
            vec3 env=mix(gndC*.8,mix(vec3(.62,.74,.88),vec3(.16,.32,.66),smoothstep(.3,1.,re))*uAir,re)*day*mix(vec3(1.),sunTint(upW),.4)+vec3(.012,.018,.035);
            reflectedLight.indirectSpecular=reflectedLight.indirectSpecular*(.05+.95*day)+env*(material.specularColorBlended+(1.-material.specularColorBlended)*fr*gl)*gl*gl*.9;
            // אור מאחור של צלם: שפה דקה שמפרידה חיה כהה מהצל שמאחוריה. על עלים הוא היה נראה כמו כפור
            ${r?`#if 1`:`#if defined(STAR) && !defined(LEAFY)`}
            reflectedLight.indirectSpecular+=fo*(.12+.88*ink)${r?`*(1.-uRole.z)`:``}*pow(saturate(1.-dot(nW,vN)),3.)*(.25+.75*hemi)*(vec3(.17,.19,.21)*day+vec3(.03,.045,.08)*(1.-day));
            #endif
            }
          #ifdef REEF
          float shade=1.;
          #else
          float shade=1.-.62*cloudDensity(normalize(upW+uSun*.07));
          #endif
          vec3 tint=sunTint(upW)*shade*smoothstep(-.08,.06,dot(upW,uSun));
          /* בלילה אותו אור הוא הירח */
          tint=mix(tint,vec3(.40,.54,.92)*.21*uMoon.w*smoothstep(.12,-.12,dot(upW,uSun)),step(.001,uMoon.w));
          reflectedLight.directDiffuse*=tint; reflectedLight.directSpecular*=tint; reflectedLight.directDiffuse+=nearLight(vWp,nW)*(material.diffuseContribution+material.specularColorBlended*material.metalness*.5); }`).replace(`#include <opaque_fragment>`,`${a} if(rW<uSea){ float caus=dapple(vWp)*dayAt(upW)*exp(-(uSea-rW)*1.6); outgoingLight+=outgoingLight*caus*2.2; outgoingLight=underwater(outgoingLight,mix(rW,uSea,fond(vWp)*.72)); }
        ${n.last??``}
        ${a} if(uInside>.01){ vec3 vd=vWp-cameraPosition; float dl=length(vd); float fg=airlight(dl); outgoingLight=mix(outgoingLight,daySky(vd/dl,normalize(cameraPosition)),fg*.82); }
        #ifdef SEA_LIFE
        /* מצויר אחרי הים: ככל שהיצור עמוק יותר, המים מכסים אותו */
        { float dw=max(0.,uSea-rW)/max(.3,dot(upW,normalize(cameraPosition-vWp)));
        /* מי שמביטים בו מקרוב, ומי שממש לידו, אטומים לגמרי (craft/wet.ts) */
        float fw=smoothstep(0.,.35,fond(vWp));
        #ifdef VEIL
        /* רק השכבה הקרובה נצבעת, ולכן היא אטומה כמו שתיים: הדופן הקרובה של הזרוע והדופן הרחוקה */
        diffuseColor.a=1.-(1.-diffuseColor.a)*(1.-diffuseColor.a);
        #endif
        diffuseColor.a*=exp(-dw*2.3*(1.-fw)); }
        #endif
        /* בשפה של עלה דק הצבע נמדד מחוץ לעלה ויכול לצאת שלילי, ואז רואים נקודה שחורה */
        outgoingLight=max(outgoingLight,vec3(0.));
        #include <opaque_fragment>`)};let o=`world:${$([r,n.vhead,n.vnormal,n.vertex,n.fhead,n.color,n.rough,n.metal,n.normal,n.emissive,n.last,n.leaf].join(`|`))}`;return t.customProgramCacheKey=()=>o,t}export{M as C,f as D,w as E,I as O,N as S,L as T,F as _,$ as a,P as b,B as c,V as d,J as f,x as g,C as h,Q as i,H as l,q as m,ie as n,se as o,Y as p,Z as r,ce as s,ae as t,ee as u,b as v,z as w,y as x,S as y};