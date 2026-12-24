const col=(x,y0,y1,step,r,skip)=>{const a=[];for(let y=y0;y<=y1;y+=step)if(!(skip&&skip(y)))a.push([x,y,r]);return a};
const row=(y,x0,x1,step,r,skip)=>{const a=[];for(let x=x0;x<=x1;x+=step)if(!(skip&&skip(x)))a.push([x,y,r]);return a};
const ring=(cx,cy,R,n,r,gapA,gapW)=>{const a=[];for(let i=0;i<n;i++){const t=i/n*Math.PI*2;let d=Math.atan2(Math.sin(t-gapA),Math.cos(t-gapA));if(gapW&&Math.abs(d)<gapW)continue;a.push([Math.round(cx+R*Math.cos(t)),Math.round(cy+R*Math.sin(t)),r])}return a};
const LEVELS_SRC=[
{n:'¡Primer lanzamiento!',w:1,s:[150,520],P:[[640,760,150,'tierra']],g:{x:1110,y:430}},
{n:'Rodea la Tierra',w:1,s:[150,360],P:[[620,360,95,'tierra']],g:{x:1120,y:360}},
{n:'La casita nevada',w:1,s:[160,170],P:[[930,470,85,'hielo']],A:[[520,120,26]],g:{p:0,a:200}},
{n:'Doble curva',w:1,s:[140,170],P:[[470,390,70,'tierra'],[880,240,60,'marte']],g:{x:1150,y:570}},
{n:'Lluvia de asteroides',w:1,s:[140,600],A:col(560,150,600,50,20),P:[[860,250,60,'luna']],g:{x:1130,y:580}},
{n:'La corona mágica',w:2,s:[140,360],A:col(700,30,700,44,21),T:[[430,170,1000,560]],P:[[1130,640,45,'luna']],g:{x:1160,y:440}},
{n:'Asteroides bailarines',w:2,s:[140,560],P:[[700,360,70,'luna']],M:[[700,360,160,20,1.1,0],[700,360,160,20,1.1,Math.PI]],g:{x:1140,y:180}},
{n:'Portal lunar',w:2,s:[150,150],P:[[640,430,90,'luna']],T:[[330,580,1060,110]],A:[[960,300,24],[1030,350,24],[1100,400,24],[1170,450,24]],g:{p:0,a:15}},
{n:'La casa de la Luna',w:2,s:[150,600],P:[[760,330,100,'luna']],M:[[760,330,180,22,-1,0]],g:{p:0,a:-60}},
{n:'Slalom de lunas',w:2,s:[140,560],P:[[450,210,60,'luna'],[800,520,60,'luna']],A:col(1000,430,700,46,20),gAuto:[1060,380,1230,660,.15]},
{n:'Estación en órbita',w:3,s:[140,360],P:[[800,360,75,'marte']],g:{cx:800,cy:360,R:175,w:.8,ph:Math.PI}},
{n:'Tres mundos',w:3,s:[120,360],P:[[640,160,60,'marte'],[460,520,60,'hielo'],[820,520,60,'tierra']],g:{x:640,y:390}},
{n:'El Planeta Caramelo',w:3,s:[150,620],P:[[620,330,125,'caramelo']],A:[[1000,250,24],[1000,320,24],[1060,200,24]],g:{x:1150,y:120}},
{n:'El túnel',w:3,s:[130,600],A:[...row(250,300,1000,46,22),...row(470,300,1000,46,22)],P:[[1150,360,60,'marte']],T:[[1150,620,200,360]],g:{x:560,y:360}},
{n:'Al otro lado',w:3,s:[140,560],P:[[600,300,105,'caramelo']],gAuto:[920,200,1160,560,.35],ringAround:{R:110,n:16,r:18,gap:.6}},
{n:'El agujero negro',w:4,s:[150,600],H:[[640,330,9e6]],g:{x:1130,y:600}},
{n:'Órbita del agujero',w:4,s:[140,600],H:[[700,330,9e6]],g:{cx:700,cy:330,R:190,w:-.9,ph:0}},
{n:'Honda gravitacional',w:4,s:[150,160],H:[[600,420,1.3e7]],A:row(380,30,380,44,21),g:{x:330,y:610}},
{n:'Portal al vacío',w:4,s:[140,360],H:[[760,360,8e6]],T:[[420,150,1120,600]],A:col(560,60,660,46,21,y=>y>110&&y<200),g:{x:1150,y:140}},
{n:'¡El trineo de Papá Noel!',w:4,s:[130,600],H:[[560,300,6e6],[1000,620,5e6]],T:[[330,140,1180,90]],gAuto:[820,200,1120,520,.4],ringAround:{R:140,n:22,r:18,gap:.5,mov:88},santa:1},
];
if(typeof module!=='undefined')module.exports={LEVELS_SRC};
