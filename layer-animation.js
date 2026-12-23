/* Conceptual layer stack: no spatial coordinates or measured values.
   Replace the illustrative renderer with actual exported GEE layer images
   when the original results are available. */
(() => {
const canvas=document.querySelector('#layer-stack');if(!canvas)return;
const c=canvas.getContext('2d'),range=document.querySelector('#layer-progress'),play=document.querySelector('#play-layers');
const stages=[
['Límite municipal','Área de estudio y referencia espacial.','#83bca9','Área'],
['FRP máximo','Composición térmica de septiembre de 2024.','#d36135','FRP'],
['Hotspots fuertes','Selección exploratoria de FRP superior a 10 MW.','#eaa57d','Hotspots'],
['Vectores de hotspots','Conversión de agrupaciones raster en polígonos.','#e6e6d7','Vectores'],
['Buffer de 2 km','Construcción de una zona candidata alrededor de los focos.','#83bca9','Buffer'],
['Sentinel-2 · Antes','Mosaico RGB del periodo previo de referencia.','#83bca9','RGB previo'],
['Sentinel-2 · Después','Mosaico RGB del periodo posterior de referencia.','#b6ac78','RGB posterior'],
['Falso color SWIR','Composición de bandas B12, B8 y B4.','#d36135','SWIR'],
['dNBR','Cambio del NBR entre los dos periodos.','#d36135','dNBR'],
['Área candidata','Selección de píxeles con dNBR superior a 0,40.','#a24936','Área candidata'],
['NDWI','Identificación exploratoria de agua y otros píxeles afines.','#83bca9','NDWI'],
['Área candidata depurada','Aplicación de la máscara de agua; validación pendiente.','#e68155','Resultado candidato']
];
let target=1,shown=1,tick=0,last=0,w=0,h=0;
let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;
const buttons=document.querySelector('#layer-list');
stages.forEach((stage,i)=>{const b=document.createElement('button');b.type='button';b.innerHTML='<i aria-hidden="true"></i><span></span>';b.style.setProperty('--lc',stage[2]);b.querySelector('span').textContent=stage[3];b.setAttribute('aria-label',stage[0]);b.addEventListener('click',()=>{setPlaying(false);select(i+1)});buttons.append(b)});
function select(n){target=Math.max(1,Math.min(stages.length,n));range.value=target;const stage=stages[target-1];document.querySelector('#active-count').textContent=String(target).padStart(2,'0')+' / 12';document.querySelector('#active-layer').textContent=stage[0];document.querySelector('#active-description').textContent=stage[1];document.querySelector('#layer-count').textContent=target+'/12';[...buttons.children].forEach((b,i)=>{b.classList.toggle('on',i<target);b.classList.toggle('current',i===target-1);b.setAttribute('aria-pressed',String(i===target-1))});tick=0;}
function setPlaying(value){playing=value;play.textContent=value?'Pausar':'Reproducir';play.setAttribute('aria-label',value?'Pausar animación':'Reproducir animación');tick=0;}
range.addEventListener('input',()=>{setPlaying(false);select(Number(range.value))});play.addEventListener('click',()=>setPlaying(!playing));setPlaying(playing);select(1);
function resize(){let dpr=Math.min(devicePixelRatio||1,2);w=canvas.clientWidth;h=canvas.clientHeight;canvas.width=w*dpr;canvas.height=h*dpr;c.setTransform(dpr,0,0,dpr,0,0);}
resize();window.addEventListener('resize',resize);
const boundary=[[40,42],[77,23],[145,38],[179,23],[246,49],[261,88],[238,108],[255,142],[199,166],[148,154],[112,177],[68,151],[42,112],[56,84]];
const patches=[[[91,73],[113,60],[132,67],[139,89],[118,106],[91,93]],[[184,93],[207,84],[221,101],[210,122],[191,121],[176,112]],[[145,117],[160,106],[177,119],[169,137],[152,141],[137,130]]];
const centers=[[116,82],[201,106],[156,125]];
function path(points){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath()}
function poly(points,fill,stroke,lw=1){path(points);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}}
function river(stroke,lw){c.beginPath();c.moveTo(14,154);c.bezierCurveTo(92,87,144,191,179,116);c.bezierCurveTo(196,66,247,86,287,26);c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}
function circles(r,fill,stroke,lw=1){centers.forEach(([x,y])=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.lineWidth=lw;c.strokeStyle=stroke;c.stroke()}})}
function pixels(colors,seed,opacity,mask=false){c.save();path(boundary);c.clip();c.globalAlpha*=opacity;for(let y=15;y<180;y+=9){for(let x=24;x<274;x+=9){const v=Math.sin(x*.13+y*.075+seed)+Math.cos(y*.19-x*.05+seed);if(mask&&!centers.some(([cx,cy])=>Math.hypot(x-cx,y-cy)<34))continue;c.fillStyle=colors[Math.max(0,Math.min(colors.length-1,Math.floor((v+2)/4*colors.length)))];c.fillRect(x,y,8.8,8.8)}}c.restore()}
function layer(i,alpha,s,x,y){
c.save();c.globalAlpha=alpha;c.transform(s,.39*s,-.64*s,.53*s,x,y);const col=stages[i][2];
c.fillStyle=i===0?'#405744':'rgba(47,64,52,.44)';c.fillRect(0,0,300,200);c.strokeStyle=col+'a9';c.lineWidth=1.35;c.strokeRect(.6,.6,298.8,198.8);
c.save();c.globalAlpha*=.13;c.strokeStyle='#b6ccba';c.lineWidth=.5;for(let g=20;g<300;g+=20){c.beginPath();c.moveTo(g,0);c.lineTo(g,200);c.stroke()}for(let g=20;g<200;g+=20){c.beginPath();c.moveTo(0,g);c.lineTo(300,g);c.stroke()}c.restore();
poly(boundary,i===0?'#44674f55':null,'#83bca977',.8);
switch(i){
case 0: for(let r=12;r<100;r+=11){c.beginPath();c.ellipse(143,100,r*1.5,r*.56,.08,0,Math.PI*2);c.strokeStyle='#83bca957';c.lineWidth=.7;c.stroke()}river('#a4cebc',1.4);poly(boundary,null,'#a6d7c3',2);break;
case 1:pixels(['#483b2e','#7b4831','#a24936','#d36135','#eeb18b'],1,.95,true);circles(7,'#f79c65','#ffe2bf',1);break;
case 2:circles(12,'#d3613566','#ffc394',2);circles(3,'#ffe4c8',null);break;
case 3:patches.forEach(p=>poly(p,'#f4eddf30','#f4eddf',2));break;
case 4:circles(34,'#83bca933','#a4e4cd',1.9);break;
case 5:pixels(['#344f3a','#4c674b','#74906a','#8c9a6c','#acb48b'],2,.87);river('#a8c6b9',2.5);break;
case 6:pixels(['#3b4e34','#536a45','#7a8258','#a99a74','#c0ab8b'],2,.82);patches.forEach(p=>poly(p,'#705e4ca9','#af907155',1));river('#a8c6b9',2.5);break;
case 7:pixels(['#344a40','#3e6855','#768a61','#b56f49','#d99564'],3,.83);patches.forEach(p=>poly(p,'#d361356f','#ebb18b',1));break;
case 8:pixels(['#50634b','#98a57c','#d2b27c','#d36135','#a24936'],1,.93,true);break;
case 9:patches.forEach(p=>poly(p,'#a24936c9','#f7b69a',1.8));break;
case 10:river('#83bca9bd',13);river('#c2e8d7',1.7);break;
case 11:patches.slice(0,2).forEach(p=>poly(p,'#d36135de','#ffc5a8',2.4));river('#83bca97a',2);break;
}
c.restore();}
function draw(ms){
if(!w||!h){requestAnimationFrame(draw);return}const dt=Math.min(64,last?ms-last:16);last=ms;if(playing){tick+=dt;if(tick>1900){select(target===12?1:target+1)}}if(matchMedia('(prefers-reduced-motion: reduce)').matches)shown=target;else shown+=(target-shown)*Math.min(1,dt/210);if(Math.abs(shown-target)<.006)shown=target;
c.clearRect(0,0,w,h);const s=Math.min(w/535,(h-80)/305),dx=w/2-86*s,depth=Math.min(10*s,9.2),total=shown-1;const centerY=(h-72)/2+total*depth/2;const y=centerY-(300*.39+200*.53)*s/2;
c.save();c.strokeStyle='#83bca918';c.lineWidth=1;for(let k=0;k<6;k++){c.beginPath();c.moveTo(w*.12+k*w*.17,8);c.lineTo(w*.12+k*w*.17,h-44);c.stroke()}c.restore();
for(let i=0;i<12;i++){const fraction=Math.max(0,Math.min(1,shown-i));if(fraction<.005)continue;const top=i===Math.ceil(shown)-1;layer(i,fraction*(top?1:.83),s,dx,y-i*depth)}
requestAnimationFrame(draw)}
requestAnimationFrame(draw);
})();