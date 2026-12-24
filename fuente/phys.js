// ===== Física compartida (juego + verificador): la misma para todos =====
const PHYS={VMAX:640,DT:1/120,TMAX:9,GOALR:30,STARR:26,PORTR:26,CAPR:8,K:1200};
function orbitPos(o,t){return[o[0]+o[2]*Math.cos(o[4]*t+o[5]),o[1]+o[2]*Math.sin(o[4]*t+o[5])]}
function goalPos(L,t){const g=L.g;if(g.p!=null){const p=L.P[g.p],a=g.a*Math.PI/180;return[p[0]+Math.cos(a)*(p[2]+22),p[1]+Math.sin(a)*(p[2]+22)]}
  if(g.R!=null)return orbitPos([g.cx,g.cy,g.R,0,g.w,g.ph],t);return[g.x,g.y]}
function planetGM(p){return p[4]!=null?p[4]:PHYS.K*p[2]*p[2]}
function Flight(L,ang,pow,have){const a=ang*Math.PI/180;
  this.L=L;this.x=L.s[0]+Math.cos(a)*34;this.y=L.s[1]+Math.sin(a)*34;this.vx=Math.cos(a)*pow*PHYS.VMAX;this.vy=Math.sin(a)*pow*PHYS.VMAX;
  this.got=new Set(have||[]);this.t=0;this.cool=0;this.res=null}
// avanza un paso; devuelve lista de eventos ['star',i] ['portal'] o null
Flight.prototype.step=function(){const L=this.L,dt=PHYS.DT;let x=this.x,y=this.y,ev=null;
  const P=L.P||[],H=L.H||[],A=L.A||[],M=L.M||[],T=L.T||[],S=L.st||[];
  let ax=0,ay=0;
  for(const p of P){const dx=p[0]-x,dy=p[1]-y,d2=Math.max(dx*dx+dy*dy,p[2]*p[2]);const f=planetGM(p)/d2/Math.sqrt(d2);ax+=dx*f;ay+=dy*f}
  for(const h of H){const dx=h[0]-x,dy=h[1]-y,d2=Math.max(dx*dx+dy*dy,900);const f=h[2]/d2/Math.sqrt(d2);ax+=dx*f;ay+=dy*f}
  this.vx+=ax*dt;this.vy+=ay*dt;x+=this.vx*dt;y+=this.vy*dt;this.t+=dt;const t=this.t;
  const[gx,gy]=goalPos(L,t);
  if((gx-x)**2+(gy-y)**2<PHYS.GOALR**2){this.x=x;this.y=y;this.res='goal';return ev}
  for(let i=0;i<S.length;i++)if(!this.got.has(i)&&(S[i][0]-x)**2+(S[i][1]-y)**2<PHYS.STARR**2){this.got.add(i);(ev=ev||[]).push(['star',i])}
  if(this.cool>0)this.cool-=dt;else{outer:for(const q of T){for(const[ex,ey,tx,ty]of[[q[0],q[1],q[2],q[3]],[q[2],q[3],q[0],q[1]]]){if((ex-x)**2+(ey-y)**2<PHYS.PORTR**2){(ev=ev||[]).push(['portal',ex,ey,tx,ty]);x=tx;y=ty;this.cool=.45;break outer}}}}
  this.x=x;this.y=y;
  for(const s of A)if((s[0]-x)**2+(s[1]-y)**2<(s[2]+PHYS.CAPR)**2){this.res='crash';return ev}
  for(const m of M){const[mx,my]=orbitPos(m,t);if((mx-x)**2+(my-y)**2<(m[3]+PHYS.CAPR)**2){this.res='crash';return ev}}
  for(const p of P)if((p[0]-x)**2+(p[1]-y)**2<(p[2]+PHYS.CAPR-2)**2){this.res='crash';return ev}
  for(const h of H)if((h[0]-x)**2+(h[1]-y)**2<22*22){this.res='hole';return ev}
  if(x<-260||x>1540||y<-260||y>980){this.res='lost';return ev}
  if(t>=PHYS.TMAX)this.res='time';
  return ev};
function simulate(L,ang,pow,o){o=o||{};const f=new Flight(L,ang,pow,o.have);const path=o.record?[[f.x,f.y]]:null;let n=0;const tmax=o.tmax||PHYS.TMAX;
  while(!f.res&&f.t<tmax){const ev=f.step();n++;if(path){if(ev)for(const e of ev)if(e[0]==='portal')path.push(null);if(n%3===0||ev)path.push([f.x,f.y])}}
  if(path)path.push([f.x,f.y]);return{res:f.res||'time',stars:f.got,path,t:f.t,x:f.x,y:f.y}}
if(typeof module!=='undefined')module.exports={PHYS,simulate,goalPos,orbitPos,planetGM,Flight};
