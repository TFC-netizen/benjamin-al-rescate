const {simulate,PHYS}=require('./phys.js');const {LEVELS_SRC}=require('./levels_src.js');
const only=process.argv[2]?process.argv[2].split(',').map(Number):null;
const AST=0.5,PST=0.01;
const ring=(cx,cy,R,n,r,gapA,gapW)=>{const a=[];for(let i=0;i<n;i++){const t=i/n*Math.PI*2;let d=Math.atan2(Math.sin(t-gapA),Math.cos(t-gapA));if(gapW&&Math.abs(d)<gapW)continue;a.push([Math.round(cx+R*Math.cos(t)),Math.round(cy+R*Math.sin(t)),r])}return a};
function arcPts(path){const pts=[],acc=[];let brk=false;for(const q of path){if(!q){brk=true;continue}if(!pts.length){pts.push(q);acc.push(0)}else{acc.push(acc[acc.length-1]+(brk?0:Math.hypot(q[0]-pts[pts.length-1][0],q[1]-pts[pts.length-1][1])));pts.push(q)}brk=false}return{pts,acc,len:acc[acc.length-1]}}
function at(ap,f){const L=ap.len*f;let i=ap.acc.findIndex(v=>v>=L);if(i<0)i=ap.pts.length-1;return ap.pts[i].map(Math.round)}
function clearOf(L,x,y){for(const p of L.P||[])if(Math.hypot(p[0]-x,p[1]-y)<p[2]+40)return false;for(const a of [...(L.A||[])])if(Math.hypot(a[0]-x,a[1]-y)<a[2]+34)return false;
  for(const h of L.H||[])if(Math.hypot(h[0]-x,h[1]-y)<70)return false;for(const t of L.T||[])if(Math.hypot(t[0]-x,t[1]-y)<55||Math.hypot(t[2]-x,t[3]-y)<55)return false;
  if(Math.hypot(L.s[0]-x,L.s[1]-y)<110)return false;if(x<40||x>1240||y<90||y>690)return false;return true}
const out=[],sols=[];
LEVELS_SRC.forEach((L0,idx)=>{if(only&&!only.includes(idx+1))return;const L=JSON.parse(JSON.stringify(L0));L.st=[];
  if(L0.gAuto){const[x0,y0,x1,y1,qg]=L0.gAuto;const C=30;L.g={x:-9999,y:-9999};const cells=new Map();
    for(let a=0;a<360;a+=1)for(let p=.2;p<=1.0001;p+=.02){const r=simulate(L,a,+p.toFixed(2),{record:true});const seen=new Set();let prev=null;
      for(const q of r.path){if(!q){prev=null;continue}if(q[0]>=x0&&q[0]<=x1&&q[1]>=y0&&q[1]<=y1){const k=Math.floor(q[0]/C)+','+Math.floor(q[1]/C);
        if(!seen.has(k)){seen.add(k);let c=cells.get(k);if(!c){c={n:0,dx:0,dy:0};cells.set(k,c)}c.n++;if(prev){const d=Math.hypot(q[0]-prev[0],q[1]-prev[1])||1;c.dx+=(q[0]-prev[0])/d;c.dy+=(q[1]-prev[1])/d}}}prev=q}}
    const cand=[...cells.entries()].map(([k,c])=>{const[i,j]=k.split(',').map(Number);return{x:i*C+C/2,y:j*C+C/2,...c}}).filter(c=>c.n>=10&&clearOf(L,c.x,c.y)).sort((a,b)=>b.n-a.n);
    if(!cand.length){console.log('L'+(idx+1),'gAuto: sin celdas');return}
    const c=cand[Math.min(cand.length-1,Math.floor(cand.length*qg))];L.g={x:c.x,y:c.y};
    if(L0.ringAround){const R=L0.ringAround;const ga=Math.atan2(-c.dy,-c.dx);L.A=[...(L.A||[]),...ring(c.x,c.y,R.R,R.n,R.r,ga,R.gap)];if(R.mov)L.M=[...(L.M||[]),[c.x,c.y,R.mov,18,1.3,0]];L.gap=ga}
    delete L.gAuto;delete L.ringAround}
  const grid=new Map();const hits=[],misses=[];let n=0;
  for(let a=0;a<360;a+=AST)for(let p=.2;p<=1.0001;p+=PST*2){n++;const r=simulate(L,a,+p.toFixed(2),{record:true});const k=a+'|'+p.toFixed(2);grid.set(k,r.res);
    if(r.res==='goal')hits.push({a,p:+p.toFixed(2),path:r.path,t:r.t});else if(r.path.length>40)misses.push({a,p:+p.toFixed(2),path:r.path})}
  const good=h=>{let c=0;for(const[da,dp]of[[AST,0],[-AST,0],[0,PST*2],[0,-PST*2]]){const k=((h.a+da+360)%360)+'|'+(h.p+dp).toFixed(2);if(grid.get(k)==='goal')c++}return c>=3};
  const rob=hits.filter(good).map(h=>({...h,ap:arcPts(h.path)}));
  rob.sort((x,y)=>y.ap.len-x.ap.len);
  const q=L0.q!=null?L0.q:(L0.w===1?.55:L0.w===2?.4:.25);
  let chosen=null;
  for(let i=Math.floor(rob.length*q);i<rob.length&&!chosen;i++){const h=rob[i];const fr=[[.28,.33,.38,.24,.2,.42,.16],[.52,.57,.47,.62,.44,.66,.4],[.78,.83,.73,.88,.7,.92,.68]];const st=[];
    for(const fs of fr){let ok=null;for(const f of fs){const[x,y]=at(h.ap,f);if(clearOf(L,x,y)&&st.every(s=>Math.hypot(s[0]-x,s[1]-y)>110)){ok=[x,y];break}}if(!ok)break;st.push(ok)}
    if(st.length===3)chosen={h,st}}
  if(!chosen){console.log('L'+(idx+1),L.n,'NO ROUTE robust=',rob.length,'hits=',hits.length);return}
  L.st=chosen.st;
  if(L0.split){ // la tercera estrella en una ruta que NO entrega
    const cand=misses.map(m=>({...m,ap:arcPts(m.path)})).filter(m=>m.ap.len>500).sort((a,b)=>b.ap.len-a.ap.len);
    for(const m of cand){const[x,y]=at(m.ap,.6);if(clearOf(L,x,y)&&L.st.slice(0,2).every(s=>Math.hypot(s[0]-x,s[1]-y)>220)){L.st[2]=[x,y];break}}}
  // estadísticas
  let full=0,goal=0,star=[0,0,0];
  for(let a=0;a<360;a+=AST)for(let p=.2;p<=1.0001;p+=PST*2){const r=simulate(L,a,+p.toFixed(2));if(r.res==='goal'){goal++;if(r.stars.size===3)full++}for(const s of r.stars)star[s]++}
  console.log(('L'+(idx+1)).padEnd(4),L.n.padEnd(28),'goal%',(goal/n*100).toFixed(2).padStart(6),' 3★+goal%',(full/n*100).toFixed(3).padStart(7),' star%',star.map(s=>(s/n*100).toFixed(2)).join('/'),' route len',Math.round(chosen.h.ap.len),'sol',chosen.h.a,chosen.h.p);
  delete L.q;delete L.split;out.push(L);sols.push({a:chosen.h.a,p:chosen.h.p});
});
require('fs').writeFileSync(__dirname+'/levels.json',JSON.stringify(out));require('fs').writeFileSync(__dirname+'/sols.json',JSON.stringify(sols));
