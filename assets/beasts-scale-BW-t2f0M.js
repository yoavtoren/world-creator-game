var e=[`plain`,`rings`,`saddle`,`diamond`,`zigzag`,`stripe`,`net`,`fleck`,`spot`,`bars`,`marble`,`blotch`,`band`,`croc`,`toad`,`chevron`,`gaboon`,`hour`],t=[`moist`,`smooth`,`keel`,`bead`,`croc`,`pebble`,`turtle`,`feather`],n=`
vec3 gS,gT,gA,sC; float sE,sH,sI,sX,sB;
void grads(){ vec3 X=dFdx(vO),Y=dFdy(vO),N=cross(X,Y); float q=1./max(1e-20,dot(N,N)); vec3 U=cross(Y,N)*q,V=cross(N,X)*q; gS=U*dFdx(vUv2.x)+V*dFdy(vUv2.x); gT=U*dFdx(vUv2.y)+V*dFdy(vUv2.y); gA=U*dFdx(vLen)+V*dFdy(vLen); }
vec4 pebbles(vec3 q,out vec3 m){ vec3 i=floor(q-.5); float a=9.,b=9.,d=0.; m=q; for(int k=0;k<8;k++){ vec3 c=i+vec3(float(k&1),float((k>>1)&1),float((k>>2)&1)); vec3 h=vec3(nh(c),nh(c+17.3),nh(c+5.1)); vec3 w=c+.5+(h-.5)*.7; float l=length(w-q); if(l<a){ b=a; a=l; m=w; d=h.x; } else if(l<b) b=l; } return vec4(a,b,d,0.); }
void beads(vec3 p,float fr){ vec3 m; vec4 f=pebbles(p*fr,m); sC=m/fr; sI=f.z; sE=smoothstep(.02,.30,f.y-f.x); sH=sE*(1.-f.x*f.x*.9)/fr*.5; }
/* קשקשים חופפים: הקצה האחורי של כל קשקש מונח על תחילת זה שאחריו. מחזיר מקום בתוך הקשקש, מרחק מהשפה וצל */
vec4 shingle(vec2 q,out vec2 c){ vec2 r=floor(vec2(q.x+q.y,q.y-q.x)*.5+.5); vec2 c0=vec2(r.x-r.y,r.x+r.y); float sh=9.,e=.5; vec2 d=vec2(0.); bool hit=false; c=c0;
  for(int i=0;i<6;i++){ if(hit) break; vec2 o=i==0?vec2(0.,-2.):i==1?vec2(-1.,-1.):i==2?vec2(1.,-1.):i==3?vec2(0.):i==4?vec2(-1.,1.):vec2(1.,1.); vec2 k=c0+o, v=q-k; float L=pow(pow(abs(v.x)/.96,1.65)+pow(abs(v.y)/1.17,1.65),.606); if(L<1.){ hit=true; c=k; d=v; e=1.-L; } else sh=min(sh,L-1.); }
  return vec4(d,e,sh); }
/* הקשקש שהנקודה שייכת אליו: מרכז sC, קרבה לשוליים sE, גובה sH, מספר אקראי sI */
void plate1(vec3 p){
  float st=uMk.x, R=max(2.,uMk.y), B=uMk2.y; vec3 dp=p-vO; float s=vUv2.x+dot(gS,dp), f=vLen-3.14159+dot(gA,dp), af=abs(f); sC=p; sE=1.; sH=0.; sI=.5; sB=0.;
  float px=max(fwidth(vUv2.x),fwidth(vLen)*R/B); if(px>1.6&&fwidth(vLen)>2.) px=0.; sX=1.-smoothstep(.45,1.1,px);
  float tg=vTag, lat=1.-smoothstep(.03,.10,tg), smo=smoothstep(.03,.10,tg)*(1.-smoothstep(.27,.34,tg));
  if(st<.5||st>5.5&&st<6.5||st>2.5&&st<3.5||st>4.5&&st<5.5||lat<.5){
    if(st<.5){ sX=1.; sH=(ns(p*230.)*.0006+ns(p*90.)*.0011)*(1.-smo); if(uMk2.w>.01){ vec3 m; float fr=uMk2.z; vec4 g=pebbles(p*fr,m); float big=step(.35,g.z); float w=smoothstep(.36+.1*g.z,.06,g.x)*big; vec3 m2; vec4 g2=pebbles(p*fr*2.3+3.,m2); w=max(w,smoothstep(.4,.05,g2.x)*.42); sH+=w*uMk2.w*(1.-smo)/fr*.42; sE=1.-.25*w; } return; }
    float fr=max(8.,uMk2.z)*(st>4.5?1.+uMk2.w*step(.45,tg):1.); float pb=length(vec3(fwidth(vO.x),fwidth(vO.y),fwidth(vO.z)))*fr; sX=1.-smoothstep(.4,1.,pb);
    if(st>4.5&&st<5.5){ vec3 m,m2; vec4 a=pebbles(p*fr,m), b=pebbles(p*fr*.34+9.,m2); float bg=step(.72,b.z)*smoothstep(.36,.20,b.x); sC=mix(m/fr,(m2-9.)/fr/.34,step(.5,bg)); sI=mix(a.z,b.z,step(.5,bg)); sE=mix(smoothstep(.02,.26,a.y-a.x),smoothstep(0.,.35,abs(bg-.5)*2.),bg*.8); sH=(sE*(1.-a.x*a.x)*.45*(1.-bg)+bg*(1.-b.x*b.x)*.9)/fr; }
    else beads(p,fr);
    sH*=1.-smo; sE=mix(sE,1.,smo); return; }
  if(st>3.5&&st<4.5&&af>1.0&&af<B){ float fr=max(8.,uMk2.z); beads(p,fr); return; }
  if(af<B){
    float u=B/R/max(1e-4,length(gA));
    if(st>3.5&&st<4.5){ vec2 q=vec2(f/B*R,s*.5); vec2 c=vec2(floor(q.x)+.5,floor(q.y)+.5); vec2 d=q-c; vec2 e2=.5-abs(d); sE=smoothstep(0.,.10,min(e2.x,e2.y*.9)); sH=sE*(.5+.5*smoothstep(.4,0.,abs(d.x)))*u*.8; sI=nh(vec3(c*.37,uMk2.x)); sC=p+gA*((c.x-q.x)*B/R)/max(1e-6,dot(gA,gA))+gS*((c.y-q.y)*2.)/max(1e-6,dot(gS,gS)); return; }
    vec2 q=vec2(f/B*R,s), c; vec4 g=shingle(q,c); vec2 d=g.xy; float bv=smoothstep(0.,.13,g.z); sE=1.-.85*exp(-g.w*7.); sH=bv*(.30+.70*smoothstep(-1.1,.9,d.y))*(1.-.42*d.x*d.x)*u*.36;
    if(st>1.5&&st<2.5) sH+=exp(-d.x*d.x*55.)*bv*smoothstep(-1.,-.2,d.y)*u*.17*(uMk2.w+.4);
    if(st>6.5){ float br=abs(fract((abs(d.x)*7.+d.y*6.))-.5)*2.; sH=bv*(.6+.4*d.y)*u*.22+br*u*.03-exp(-d.x*d.x*400.)*u*.05; }
    sI=nh(vec3(c*.37,uMk2.x)); sC=p+gA*((c.x-q.x)*B/R)/max(1e-6,dot(gA,gA))+gS*(c.y-q.y)/max(1e-6,dot(gS,gS)); }
  else { sB=1.; float j=floor(s), w=fract(s); sE=1.-.8*exp(-w*11.); sH=smoothstep(0.,.10,1.-w)*(.3+.7*w)*.22/max(1e-4,length(gS)); sI=nh(vec3(j*.37,3.,uMk2.x)); }
}
float bd(float w,float h,float a){ return 1.-smoothstep(h-a,h+a,abs(w)); }
/* uP: מצב, חזרות, עוצמה, וריאציה */
vec3 dress(vec3 c,vec3 p,float f,float t){
  float k=uP.x,n=uP.y,am=uP.z,x=uP.w,B=uMk2.y,af=abs(f); vec3 q=p+uMk2.x, o=c; float up=1.-smoothstep(B-.16,B+.02,af), on=smoothstep(-.004,.006,t), a=max(.03,fwidth(vUv2.y)*n*1.2); float u=t*n; if(k<.5) return c;
  if(k<1.5){ float w=fract(u+(ns(q*26.)-.5)*.07)-.5; float g=min(a,.2); if(x<.5) o=mix(o,uB,bd(w,am*.5,g*.5)); else if(x<1.5){ o=mix(o,uA,bd(w,am*.5,g*.4)); o=mix(o,uB,bd(w,am*.29,g*.4)); } else if(x<2.5){ o=mix(o,uB,bd(w,am*.5,g*.4)); o=mix(o,uA,bd(w,am*.19,g*.4)); } else { o=mix(o,uB,bd(w,am*.5,g*.4)); float w3=abs(fract((w/am+.5)*3.)-.5); o=mix(o,uA,(1.-smoothstep(.10,.16,w3))*bd(w,am*.42,g*.4)*0.+bd(abs(w)-am*.24,am*.055,g*.3)); } return mix(c,o,on); }
  if(k<2.5){ float j=floor(u); float w=(fract(u)-.5)*2.; float wob=(ns(q*22.)-.5)*.22; float L=length(vec2(w/max(.1,am),f/max(.2,x)))+wob; o=mix(o,uB,1.-smoothstep(.96,1.06,L)); o=mix(o,uC,1.-smoothstep(.70,.80,L)); float w2=(fract(u+.5)-.5)*2.; float L2=length(vec2(w2/max(.1,am*.55),(af-x-.55)/.40))+wob; o=mix(o,uB,(1.-smoothstep(.9,1.05,L2))*.9); o=mix(o,uA,bd(L-1.18,.10,.06)*.55); }
  else if(k<3.5){ float w=abs(fract(u)-.5)*2.; float D=w*1.0+af/max(.3,x)+(ns(q*40.)-.5)*.10; o=mix(o,uA,bd(D-1.0,.14,.05)); o=mix(o,uB,bd(D-.76,.14,.05)); o=mix(o,uC,(1.-smoothstep(.5,.62,D))*.85); float w2=abs(fract(u+.5)-.5)*2.; float D2=w2*1.2+abs(af-x-.45)/.42; o=mix(o,uB,(1.-smoothstep(.45,.6,D2))*.75); }
  else if(k<4.5){ float z=abs(fract(u)-.5)*4.-1.; z=clamp(z*1.35,-1.,1.); float d=abs(f-z*x); o=mix(o,uA,bd(d,am+.13,.05)*.35); o=mix(o,uB,1.-smoothstep(am-.04,am+.05,d)); vec2 g=vec2(fract(u*2.)-.5,(af-1.45)/.5); o=mix(o,uB,(1.-smoothstep(.22,.36,length(g)))*.8); }
  else if(k<5.5){ float N=max(1.,n); float g=af/B*N; float w=abs(fract(g+.5)-.5); float i=floor(g+.5); o=mix(o,uB,clamp(x,0.,1.)*up); float bw=am*.5; o=mix(o,uA,bd(w,bw,.05)*up*smoothstep(-.12,.0,t+.1)*max(step(-.5,x),step(.5,i))); if(x>1.) o=mix(o,uC,step(.5,nh(vec3(floor(p*90.))))*bd(w-.35,.13,.03)*.6*up); return o; }
  else if(k<6.5){ vec3 m; vec3 g=vec3(u,f*1.25,uMk2.x*3.); g.xy+=(vec2(ns(q*13.),ns(q*13.+5.))-.5)*.5;
    if(x<.5){ vec4 v=pebbles(g*vec3(1.,1.15,1.),m); float e=v.y-v.x; o=mix(o,uA,1.-smoothstep(.20,.30,e)); o=mix(o,uB,1.-smoothstep(.08,.13,e)); vec4 v2=pebbles(vec3(u*1.0+.5,af*2.0,7.),m); o=mix(o,vec3(.86,.82,.70),(1.-smoothstep(.10,.16,v2.x))*bd(af-1.55,.45,.1)); }
    else if(x<1.5){ vec4 v=pebbles(g*vec3(1.,.72,1.),m); float e=v.y-v.x; float bl=smoothstep(.16,.21,e)*smoothstep(.12,.34,af); o=mix(uB,c,bl); o=mix(o,uA,bl*bd(e-.22,.05,.02)*.7); o=mix(o,uB,bl*step(.35,v.z)*(1.-smoothstep(.11,.15,length(vec2(v.x,0.))))); }
    else { vec4 v=pebbles(g,m); float e=v.y-v.x; o=mix(o,uC,smoothstep(.24,.29,e)); o=mix(o,uB,bd(e-.24,.035,.02)); } }
  else if(k<7.5){ float h=sI; if(x<.5) o=mix(o,uA,step(1.-am,h)*up); else if(x<1.5) o=mix(o,uA,smoothstep(.55,.95,sE)*sX*am*up+(1.-sX)*am*.4*up); else { o=mix(o,uB,step(1.-am,h)*up); o=mix(o,uA,step(h,am*.5)*up); } }
  else if(k<8.5){ vec3 m; vec4 v=pebbles(q*n,m); float r=am*(.75+.5*v.z); float w=(ns(q*n*4.)-.5)*.05; o=mix(o,uA,(1.-smoothstep(r*1.42,r*1.55,v.x+w))*step(.5,x)*up); o=mix(o,uB,(1.-smoothstep(r-.02,r+.04,v.x+w))*up); if(x>1.5) o=mix(o,uC,(1.-smoothstep(r*.42,r*.52,v.x+w))*up); }
  else if(k<9.5){ float w0=(ns(q*vec3(9.,6.,9.))-.5)*x; float s=u+w0; float w=abs(fract(s)-.5)*2.; float wd=am*(.75+.6*ns(vec3(floor(s)*3.7,af*2.,1.))); o=mix(o,uB,bd(w,wd,max(.1,a))*mix(1.,up,.8)*mix(.6,1.,ns(q*30.))); o=mix(o,uA,bd(w-1.,.18,max(.08,a))*.45*up); }
  else if(k<10.5){ float m=fb(q*n), m2=fb(q*n*1.7+11.); o=mix(o,uA,smoothstep(.50,.60,m)*am*mix(.4,1.,up)); o=mix(o,uB,smoothstep(.55,.60,m2)*am*up); if(x>.5) o=mix(o,uC,smoothstep(.60,.66,fb(q*n*2.6+5.))*am*up); }
  else if(k<11.5){ float m=ns(q*n)*.72+ns(q*n*2.3+4.)*.28; float th=1.-am; float i=smoothstep(th-.015,th+.02,m); o=mix(o,uA,i); if(x>.5) o=mix(o,uB,bd(m-th,.035,.02)); if(x>1.5) o=mix(o,uC,smoothstep(th+.12,th+.15,m)); }
  else if(k<12.5){ float w=x+(ns(q*20.)-.5)*.16; o=mix(o,uB,(1.-smoothstep(w-.06,w+.06,af))*am); o=mix(o,uA,bd(af-w-.10,.09,.05)*am*.8); if(n>.5){ float e=(ns(q*n*9.)-.5); o=mix(o,uC,smoothstep(.2,.26,e)*(1.-smoothstep(w-.06,w+.06,af))); } }
  else if(k<13.5){ float s=u+(ns(q*8.)-.5)*x; float w=abs(fract(s)-.5)*2.; float br=ns(vec3(floor(s)*3.7,f*2.3,2.)); o=mix(o,uB,bd(w,am*(.35+.8*br),.14)*smoothstep(B+.1,B-.7,af)*.85); o=mix(o,uB,.35*(1.-smoothstep(.2,1.4,af))); }
  else if(k<14.5){ float m=fb(q*n); o=mix(o,uB,smoothstep(.52,.58,m)*am*up); o=mix(o,uA,smoothstep(.58,.62,fb(q*n*1.4+9.))*am*.8*up); if(x>.5) o=mix(o,uC,bd(f,.10,.03)*smoothstep(0.,.02,t+.1)); }
  else if(k<15.5){ float s=fract(u-af*.34*max(.2,x)+(ns(q*24.)-.5)*.16)-.5; o=mix(o,uB,bd(s,am*.5,.05)*up); o=mix(o,uA,bd(s-am*.5-.07,.07,.04)*.9*up); }
  else if(k<16.5){ float w=abs(fract(u)-.5)*2., T=(af-.52)/1.35; o=mix(o,uB,bd(af,.50,.05)); o=mix(o,uA,(1.-smoothstep(.56,.64,w+af*.25))*(1.-smoothstep(.34,.42,af))); float tr=(1.-w)-T*1.0; o=mix(o,uC,smoothstep(.0,.05,tr-.12)*smoothstep(.0,.06,T)); o=mix(o,uB,bd(tr-.06,.055,.03)*smoothstep(.0,.06,T)); o=mix(o,uA,bd(tr+.09,.05,.03)*smoothstep(.0,.06,T)*.75); }
  else { float w=abs(fract(u+(ns(q*20.)-.5)*.05)-.5); float hw=am*(.34+.42*smoothstep(.1,1.7,af)*max(.1,x)); float e=max(.02,a*.4); o=mix(o,uC,1.-smoothstep(hw+.035-e,hw+.035+e,w)); o=mix(o,uB,1.-smoothstep(hw-e,hw+e,w)); o=mix(o,c,.30*(1.-smoothstep(hw*.35,hw*.75,w))); }
  return mix(c,o,on*mix(1.,up,step(1.5,k))); }
vec3 scaly(vec3 p,vec3 c,float n){
  grads(); plate1(p); float bare=smoothstep(.5,.75,vTag); vec3 pc=mix(p,sC,step(.5,sX)); vec3 d=pc-p; float f=vLen-3.14159+dot(gA,d), t=vUv2.y+dot(gT,d); float sm=smoothstep(.03,.10,vTag)*(1.-smoothstep(.27,.36,vTag));
  vec3 o=mix(c,dress(c,pc,f,t),1.-sm); float st=uMk.x; float v=st<.5?.92+.16*n:.88+.22*sI*sX+.11*(1.-sX); o*=mix(v,1.,sm);
  float gap=(1.-sE)*sX*(1.-sm)*(st<.5?-.4:st>6.5?.45:.66)*(1.-.35*sB); o*=1.-gap; o*=.90+.2*fb(p*17.); return mix(o,c*(.9+.2*n),bare); }
float scalyBump(vec3 p){ grads(); plate1(p); float w=(1.-smoothstep(.5,.7,vTag)); return sH*uMk.z*mix(.15,1.,sX)*w+fb(p*70.)*.0007; }
`,r={clearcoat:.55,clearcoatRoughness:.28},i=e=>Math.max(0,t.indexOf(e??`smooth`)),a=t=>({skin:{a:t.a,b:t.b,c:t.c??t.b,par:[Math.max(0,e.indexOf(t.pat??`plain`)),t.n??20,t.am??.5,t.x??0],look:`scaly(p,vCol,n)`,head:n,bump:`scalyBump(p)`,fine:.0012,rough:`mix(uMk.w*(.9+.25*n),.2,smoothstep(.5,.8,vTag))`,...t.base?{base:t.base}:{}},mk:[i(t.style),t.rows??9,t.relief??1,t.rough??.42],mk2:[(t.seed??0)%97*.37,t.belly??2.35,t.bead??70,t.knob??0]});export{r as n,a as t};