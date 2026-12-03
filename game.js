let J=null;
function initJoy(){const j=$('#joy'),k=j.firstChild,m=e=>{const r=j.getBoundingClientRect(),h=r.width/2;let vx=e.clientX-r.left-h,vy=e.clientY-r.top-h;const d=Math.hypot(vx,vy);if(d>h){vx*=h/d;vy*=h/d}J=[vx/h,vy/h];k.style.transform=`translate(${vx}px,${vy}px)`};
j.onpointerdown=e=>{j.setPointerCapture(e.pointerId);m(e)};j.onpointermove=e=>{if(J)m(e)};j.onpointerup=j.onpointercancel=()=>{J=null;k.style.transform=''}}
function feed(t){const d=document.createElement('div');d.textContent=t;$('#feed').appendChild(d);setTimeout(()=>d.remove(),4000)}
const $=s=>document.querySelector(s),pick=a=>a[Math.floor(Math.random()*a.length)],sh=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const NM=['Mira','Kai','Zayn','Nyla'],CL={Mira:'#3fb8a8',Kai:'#4a6fa5',Zayn:'#e9c46a',Nyla:'#f4a6c8'};
const RL={Navigator:'🧭',Engineer:'🔧',Diver:'🤿',Technician:'💻'};
const SY=['⚓','🐙','🔱','🐚','⭐','🦀'],RM=['Control Room','Engine Room','Storage Room','Bridge','Mess Hall','Cargo Hold'];
const TM=[0,150,130,120,100],PN=['','The First Choice','The Same Place','The Coin Challenge','The Final Map'];
let S={ph:0,coins:5,role:'',gh:[],run:false,t:0};
const say=h=>{$('#sub').style.display='none';$('#main').innerHTML=h};
function toast(m){const e=$('#toast');e.textContent=m;e.style.display='block';clearTimeout(toast.i);toast.i=setTimeout(()=>e.style.display='none',2600)}
function hud(){const m=Math.floor(S.t/60),s=String(S.t%60).padStart(2,'0');
$('#hud').innerHTML=(S.ph?`<span>Phase ${S.ph}/4</span><span>🧍 ${4-S.gh.length}/4 alive</span>`:'')+`<span>🪙 ${S.coins}</span>`+(S.role?`<span>${RL[S.role]} ${S.role}</span>`:'')+NM.map(n=>`<span class="chip" style="border-color:${CL[n]}">${S.gh.includes(n)?'👻 ':''}${n}</span>`).join('')+(S.run?`<span class="t ${S.t<20?'warn':''}">⏱ ${m}:${s}</span>`:'')}
function hintHTML(){const o=S.ok,p=S.ph,g=S.gh;
if(p==1)return `🪧 Wall plaque: “The true route is marked ${o}.”`;
if(p==2)return S.hint>0?`<span class="ghost">👻: “Check the storage room. The real map is marked ${o}!”</span>`:`<span class="ghost">👻: …the ghost’s voice fades away. Remember what you heard!</span>`;
if(p==3)return `${S.partner}: “I remember it now. The true map is marked ${o}.”`;
return `<span class="ghost">👻: “There is a hidden route near the control room. It is the ${o} map!”</span>`}
setInterval(()=>{if(!S.run)return;S.t--;if(S.ph==2&&S.hint>0){S.hint--;const h=$('#hint');if(h)h.innerHTML=hintHTML()}
if(S.t<=0){S.run=false;S.t=0;hud();say(`<div class="card"><h2>💨 Out of oxygen!</h2><p>The clock never waits… but you can try again.</p><p><b>One more try. Keep moving.</b></p><button onclick="retry()">Bounce back (retry Phase ${S.ph})</button></div>`);return}hud()},1000);
function retry(){S.coins=S.c0;S.role=S.r0;phase(S.ph)}
function start(){S={ph:0,coins:5,role:'',gh:[],run:false,t:0,bad:pick(Object.keys(RL))};hud();
say(`<div class="card"><h2>Scene 1: The Arrival</h2><p>An abandoned submarine rests on the ocean floor. Four friends wake up in an old control room.</p>
<p class="say"><b>Zayn:</b> Okay, where exactly are we?<br><b>Kai:</b> That’s what we’re about to find out.<br><b>Nyla:</b> Look! There’s a monitor.</p>
<p class="say ghost">👻: “Welcome, explorers. I’ve been expecting you.”</p>
<div class="env" onclick="this.classList.toggle('open')"><div class="bk"></div><div class="ltr">“Four entered. Four phases await. Find the right way forward. Remember, the clock never waits.”</div><div class="fr"></div><div class="fl"></div><div class="sl"></div></div>
<p><b>You are Mira.</b> Kai, Zayn and Nyla are your friends. Find the right map, reach the special rock, vote, and help everyone escape. Wrong maps send you back to the start. Ghosts can still help you!</p>
<p class="sys">SYSTEM: PHASE ONE BEGINS.</p><button onclick="roles()">Begin</button></div>`)}
function roles(){say(`<div class="card"><h2>Phase 1: The First Choice</h2><p>Choose your role. It will matter in Phase Three!</p><div class="grid">`+Object.keys(RL).map(r=>`<button onclick="setRole('${r}')">${RL[r]}<br>${r}</button>`).join('')+`</div></div>`)}
function setRole(r){S.role=r;const safe=pick(Object.keys(RL).filter(x=>x!=S.bad));hud();
say(`<div class="card"><h2>${RL[r]} ${r}</h2><p>You received 5 coins and a private message:</p><p class="say"><i>“In Phase Three, the <b>${safe}</b> role will be safe.”</i></p><p>Keep it in mind. Coins can buy things later!</p><button onclick="phase(1)">Start exploring</button></div>`)}
function phase(n){soloHint.k='';feed('PHASE '+n+': '+PN[n]+' - GO!');S.ph=n;S.t=TM[n];S.c0=S.coins;S.r0=S.role;S.run=true;S.hint=10;S.rc=n!=3;S.known=0;S.held=[];S.seen=[];S.cp=false;S.x=100;S.y=90;S.a=.6;S.pt=0;S.go=false;S.sent=0;S.rock=Math.floor(Math.random()*6);B={};
S.partner=NM.find(x=>x!='Mira'&&!S.gh.includes(x));const k=n==4?2:3,sy=sh(SY).slice(0,k);S.ok=sy[0];
S.items=sh(sy.map(m=>({m})).concat([{c:2},{c:1},{c:1},{},{},{}]).slice(0,6));hud();explore()}
function explore(){hud();if(!S.rc)return gate();
say(`<div class="card"><h2>Phase ${S.ph}: ${PN[S.ph]}</h2>`+(S.ph==2?'<p>The submarine looks the same, but everything has moved!</p>':'')+(S.cp?'<p class="sys">You are back at the starting checkpoint. The timer keeps running!</p>':'')+`<div id="hint" class="say">${hintHTML()}</div></div>
<div class="card"><b>Walk around the submarine!</b> <b>You see through your own eyes!</b> Move with the joystick, drag on the screen to look around (up and down too), tap ⟲ to turn around (or use W A S D, and the left and right arrow keys to turn). Your oxygen mask supplies the air: when the clock runs out, so does your oxygen (top of the screen). Walk up to a crate and wait a moment to search it.${S.go?"<br>✅ Map followed! Find the glowing special rock 🪨":""}</div>
<div class="card"><b>Your maps</b> (pick one to follow):<br>`+(S.held.length?S.held.map(m=>`<button class="b" onclick="follow('${m}')">🗺 Follow map ${m}</button>`).join(''):'<i>No maps yet. Walk around to find them!</i>')+`</div>`)}
let B={},K={},T=null,lt=0;
const WL=[[196,0,204,70],[196,110,204,250],[196,290,204,360],[396,0,404,70],[396,110,404,250],[396,290,404,360],[0,176,80,184],[120,176,280,184],[320,176,480,184],[520,176,600,184]];
const hit=(x,y)=>x<12||x>588||y<12||y>348||WL.some(r=>x+10>r[0]&&x-10<r[2]&&y+10>r[1]&&y-10<r[3]);
const IP=i=>[i%3*200+(i%2?60:140),Math.floor(i/3)*180+(i%2?130:50)],RP=()=>[S.rock%3*200+150,Math.floor(S.rock/3)*180+120],RC=i=>[i%3*200+100,Math.floor(i/3)*180+90];
function buildSub(){if($('#cv'))return;$('#sub').innerHTML='<canvas id="cv" width="600" height="360" style="width:100%;touch-action:none;display:block" tabindex="0"></canvas><div id="joy"><i></i></div><div id="hi" onclick="showHint()">💡</div><div id="hn"></div><div id="ta" onclick="turnAround()">⟲</div>';initJoy();
const c=$('#cv'),p=e=>{const r=c.getBoundingClientRect();T=[(e.clientX-r.left)*600/r.width,(e.clientY-r.top)*360/r.height]};
c.onpointerdown=e=>{c.focus();c.setPointerCapture(e.pointerId);LK0=e.clientX;LK1=e.clientY};c.onpointermove=e=>{if(LK0!=null){S.a+=(e.clientX-LK0)*.016;S.pt=Math.max(-120,Math.min(120,(S.pt||0)+(LK1-e.clientY)*1.4));LK0=e.clientX;LK1=e.clientY}};c.onpointerup=c.onpointercancel=()=>LK0=null}
const _ex=explore;explore=function(){_ex();if(S.rc){$('#sub').style.display='block';buildSub()}};
addEventListener('keydown',e=>{if(S.run&&/^(w|a|s|d|q|e|Arrow.*)$/.test(e.key)){K[e.key]=1;e.preventDefault()}});addEventListener('keyup',e=>{delete K[e.key]});
function interact(dt){let nr=-1;for(let i=0;i<6;i++){if(S.seen.includes(i))continue;const[ix,iy]=IP(i);if(Math.hypot(S.x-ix,S.y-iy)<38){nr=i;break}}
if(nr<0)S.sr=null;else{if(!S.sr||S.sr.i!=nr)S.sr={i:nr,p:0};S.sr.p+=dt;if(S.sr.p>=1.2){const it=S.items[nr];S.seen.push(nr);S.sr=null;if(it.m){S.held.push(it.m);toast('You found a map: '+it.m);explore()}else if(it.c){S.coins+=it.c;hud();toast('+'+it.c+' coins!')}else toast('Nothing in here.')}}
if(S.go&&!S.sent){const[rx,ry]=RP();if(Math.hypot(S.x-rx,S.y-ry)<26){S.sent=1;S.run=false;hud();say(`<div class="card"><h2>✅ You reached the special rock!</h2><p>It glows as you touch it.</p><button onclick="done()">Press the special rock</button></div>`)}}}
function frame(t){requestAnimationFrame(frame);const dt=Math.min(.05,(t-lt)/1000||0);lt=t;const c=$('#cv');if(!c||!S.run||$('#sub').style.display!='block')return;
const fw=(K.w||K.ArrowUp?1:0)-(K.s||K.ArrowDown?1:0)+(J?-J[1]:0),sd=(K.d?1:0)-(K.a?1:0)+(J?J[0]:0);S.a+=((K.ArrowRight?1:0)-(K.ArrowLeft?1:0))*2*dt;
S.pt=Math.max(-120,Math.min(120,(S.pt||0)+((K.q?1:0)-(K.e?1:0))*160*dt));if(S.tt>0){const q=Math.min(S.tt,8*dt);S.a+=q;S.tt-=q}const cs=Math.cos(S.a),sn=Math.sin(S.a);let vx=cs*fw-sn*sd,vy=sn*fw+cs*sd;const l=Math.hypot(vx,vy);if(l>1){vx/=l;vy/=l}
const nx=S.x+vx*110*dt,ny=S.y+vy*110*dt;if(!hit(nx,S.y))S.x=nx;if(!hit(S.x,ny))S.y=ny;
NM.slice(1).forEach(x=>{let b=B[x];if(!b){b={x:100,y:90,r:0,p:[]};B[x]=b}
if(!b.p.length){const r=b.r,o=[];if(r%3>0)o.push(r-1);if(r%3<2)o.push(r+1);o.push(r>2?r-3:r+3);const nb=pick(o);b.p=[Math.abs(nb-r)==1?[Math.max(nb,r)%3*200,Math.floor(r/3)*180+90]:[r%3*200+100,180],RC(nb)];b.r=nb}
const q=b.p[0],ex=q[0]-b.x,ey=q[1]-b.y,d=Math.hypot(ex,ey);if(d<4)b.p.shift();else{b.x+=ex/d*55*dt;b.y+=ey/d*55*dt}});
interact(dt);if(S.run)render(t)}
let PV={},FC={};
const LK={Mira:{sk:'#b9825a',hr:'#2b1a12',tp:'#2f8f8a',bt:'#d9c7a3',s:1},Kai:{sk:'#d9a77a',hr:'#1a1a22',tp:'#1d2f55',bt:'#2a7f7f',s:1},Zayn:{sk:'#e3b48a',hr:'#4a3320',tp:'#e9c46a',bt:'#34527a',s:.88},Nyla:{sk:'#f0c4a0',hr:'#f48fb1',tp:'#8e7cc3',bt:'#3d3d5c',s:.96}};
function crate(g,x,y,o){g.fillStyle='#5b4630';g.fillRect(x-17,y-12,34,26);g.fillStyle=o?'#2b2013':'#7a5d3e';g.fillRect(x-14,y-9,28,o?8:10);g.fillStyle='#caa05a';g.fillRect(x-17,y+2,34,3);
if(o){g.fillStyle='#7a5d3e';g.fillRect(x-17,y-22,34,6)}else{g.fillStyle='#e9c46a';g.fillRect(x-3,y-2,6,5)}}
function person(g,x,y,n,fc,mv,gh,sr,t,ux,uy){const k=LK[n],w=mv?Math.sin(t/70):0,c=gh?'#9ad8ff':null;g.save();g.translate(x,y+16);g.scale(k.s,k.s);g.globalAlpha=gh?.5:1;
g.fillStyle='#0006';g.beginPath();g.ellipse(0,0,12,4,0,0,7);g.fill();g.lineCap='round';
g.strokeStyle=c||k.bt;g.lineWidth=5;[[-1,w],[1,-w]].forEach(([d,a])=>{g.beginPath();g.moveTo(d*3,-14);g.lineTo(d*3+a*8,-1);g.stroke()});
const arm=(d,a)=>{g.strokeStyle=c||k.tp;g.lineWidth=4;g.beginPath();g.moveTo(d*7,-30);g.lineTo(sr?fc*10+Math.sin(t/60+d)*5:d*8+a*7,sr?-22+Math.sin(t/50)*3:-17);g.stroke()};
arm(-1,-w);g.fillStyle=c||k.tp;g.fillRect(-7,-33,14,20);arm(1,w);
g.fillStyle=c||k.sk;g.beginPath();g.arc(0,-41,8,0,7);g.fill();g.fillStyle=c||k.hr;g.beginPath();g.arc(0,-43,8.5,Math.PI,0);g.fill();
if(n=='Mira'){g.lineWidth=4;g.strokeStyle=c||k.hr;g.beginPath();g.moveTo(-fc*7,-42);g.quadraticCurveTo(-fc*11+w*2,-30,-fc*8+w*3,-20);g.stroke()}
else if(n=='Kai'){g.beginPath();g.arc(-fc,-52,4,0,7);g.fill()}
else if(n=='Zayn'){[-6,-2,2,6].forEach(d=>{g.beginPath();g.moveTo(d-2,-48);g.lineTo(d+(d>0?3:-3),-55);g.lineTo(d+2,-48);g.fill()})}
else{g.fillRect(-8,-45,16,5);g.fillStyle=c||'#fff';g.beginPath();g.arc(fc*5,-48,2,0,7);g.fill()}
g.fillStyle='#111';[-2.5,2.5].forEach(e=>{g.beginPath();g.arc(e+ux*2.5,-40+uy*1.5,1.3,0,7);g.fill()});
g.fillStyle=c||'#2f4050';g.fillRect(-5,-38,10,5);g.fillStyle=c||'#5a6b78';g.fillRect(-fc*9-3,-34,6,16);g.strokeStyle=c||'#2f4050';g.lineWidth=1.5;g.beginPath();g.moveTo(-3,-34);g.quadraticCurveTo(-fc*8,-30,-fc*7,-26);g.stroke();g.restore()}
const RECTS=WL.concat([[0,0,600,8],[0,352,600,360],[0,0,8,360],[592,0,600,360]]),D=428,FOV=Math.atan(300/D);let ZB=[],LK0=null,LK1=0;
function cast(px,py,dx,dy){let best=1e9,sd=0;for(const r of RECTS){let tn=-1e9,tf=1e9,s=0,ok=1;
if(Math.abs(dx)>1e-9){const a=(r[0]-px)/dx,b=(r[2]-px)/dx,lo=Math.min(a,b),hi=Math.max(a,b);if(lo>tn){tn=lo;s=0}if(hi<tf)tf=hi}else if(px<r[0]||px>r[2])ok=0;
if(Math.abs(dy)>1e-9){const a=(r[1]-py)/dy,b=(r[3]-py)/dy,lo=Math.min(a,b),hi=Math.max(a,b);if(lo>tn){tn=lo;s=1}if(hi<tf)tf=hi}else if(py<r[1]||py>r[3])ok=0;
if(ok&&tn<=tf&&tn>0&&tn<best){best=tn;sd=s}}return[best,sd]}
function view(g,t,px,py,a,sp){const W=600,H=360;const hz=180+(view.pt||0);g.globalAlpha=1;let gr=g.createLinearGradient(0,0,0,hz);gr.addColorStop(0,'#06121e');gr.addColorStop(1,'#12304a');g.fillStyle=gr;g.fillRect(0,0,W,Math.max(0,hz));
gr=g.createLinearGradient(0,hz,0,H);gr.addColorStop(0,'#0e2233');gr.addColorStop(1,'#24485c');g.fillStyle=gr;g.fillRect(0,hz,W,H);
for(let c=0;c<300;c++){const ra=a+Math.atan((c*2+1-W/2)/D),r=cast(px,py,Math.cos(ra),Math.sin(ra)),pd=Math.max(1,r[0]*Math.cos(ra-a));ZB[c]=pd;const h=Math.min(H*3,50*D/pd),sh=Math.max(.25,1-pd/520)*(r[1]?.8:1);g.fillStyle='rgb('+((42*sh)|0)+','+((143*sh)|0)+','+((130*sh)|0)+')';g.fillRect(c*2,hz-h/2,2,h)}
sp.map(o=>{const dx=o.x-px,dy=o.y-py;let df=Math.atan2(dy,dx)-a;df=Math.atan2(Math.sin(df),Math.cos(df));o.df=df;o.pd=Math.hypot(dx,dy)*Math.cos(df);return o}).filter(o=>Math.abs(o.df)<FOV+.3&&o.pd>6).sort((u,v)=>v.pd-u.pd).forEach(o=>{const sx=W/2+Math.tan(o.df)*D,k=D/o.pd,c=Math.max(0,Math.min(299,sx/2|0));if(o.pd>ZB[c])return;g.save();g.translate(sx,hz+25*k);g.scale(k*.8,k*.8);o.draw(g);g.restore()});g.globalAlpha=1}
function ov(g,px,py,a,sp,sr){g.globalAlpha=1;g.fillStyle='#fff';g.fillRect(298,178,4,4);
if(sr){g.fillStyle='#000a';g.fillRect(240,290,120,10);g.fillStyle='#ffd23f';g.fillRect(240,290,120*Math.min(1,sr.p/1.2),10);g.font='13px sans-serif';g.fillStyle='#fff';g.textAlign='center';g.fillText('Searching…',300,284)}
const m=.2,ox=478,oy=282;g.fillStyle='#000a';g.fillRect(ox-4,oy-4,128,80);g.fillStyle='#2a8f82';WL.forEach(r=>g.fillRect(ox+r[0]*m,oy+r[1]*m,Math.max(1,(r[2]-r[0])*m),Math.max(1,(r[3]-r[1])*m)));g.strokeStyle='#2a8f82';g.lineWidth=1;g.strokeRect(ox,oy,120,72);
sp.forEach(o=>{if(o.c){g.fillStyle=o.c;g.beginPath();g.arc(ox+o.x*m,oy+o.y*m,3,0,7);g.fill()}});
g.fillStyle='#ffd23f';g.beginPath();g.arc(ox+px*m,oy+py*m,3.5,0,7);g.fill();g.strokeStyle='#ffd23f';g.beginPath();g.moveTo(ox+px*m,oy+py*m);g.lineTo(ox+(px+Math.cos(a)*26)*m,oy+(py+Math.sin(a)*26)*m);g.stroke()}
const RK=(t,o)=>({draw:g=>{g.globalAlpha=.6+.4*Math.sin(t/200);g.font='40px sans-serif';g.textAlign='center';g.fillText('🪨✨',0,-10)}});
const PS=(x,gh,mv,t,c,emo)=>g=>{person(g,0,-16,x,FC[x]||1,mv,gh,false,t,0,0);g.globalAlpha=1;g.textAlign='center';g.font='bold 13px sans-serif';g.fillStyle='#fff';g.fillText(x,0,-68);if(emo){g.font='24px sans-serif';g.fillText(emo,0,-86)}};
function subShape(g){g.fillStyle='#46565e';g.beginPath();g.ellipse(0,0,150,42,0,0,7);g.fill();g.fillStyle='#3a484f';g.fillRect(-32,-70,64,36);g.fillRect(8,-92,4,24);g.fillRect(8,-92,18,4);
g.fillStyle='#6b4a2f';g.globalAlpha=.5;[[-90,18,30,8],[40,22,40,7],[-20,-10,25,6]].forEach(r=>{g.beginPath();g.ellipse(r[0],r[1],r[2],r[3],0,0,7);g.fill()});g.globalAlpha=1;
g.fillStyle='#14343f';g.strokeStyle='#8aa';g.lineWidth=2;[-100,-70,-40,-10,20].forEach(x=>{g.beginPath();g.arc(x,-6,6,0,7);g.fill();g.stroke()});
g.fillStyle='#2f3b41';g.fillRect(-164,-14,12,28);g.strokeStyle='#2c6b4a';g.lineWidth=3;g.beginPath();g.moveTo(-20,-34);g.quadraticCurveTo(-26,-10,-18,14);g.stroke();
g.fillStyle='#02080c';g.beginPath();g.ellipse(110,12,14,18,0,0,7);g.fill();g.fillStyle='rgba(95,211,194,.35)';g.beginPath();g.ellipse(110,12,9,13,0,0,7);g.fill();g.strokeStyle='#8aa';g.lineWidth=3;g.beginPath();g.ellipse(110,12,14,18,0,0,7);g.stroke()}
function sceneIn(g,p,e,bub,now){const W=600,H=360;let gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#0b3a5c');gr.addColorStop(1,'#04121f');g.fillStyle=gr;g.fillRect(0,0,W,H);
const z=.5*Math.pow(28,e),fx=300+110*e,fy=225+12*e;g.save();g.translate(W/2,H/2);g.scale(z,z);g.translate(-fx,-fy);
g.fillStyle='#16302f';g.fillRect(-2000,290,4000,2000);g.fillStyle='#1d3b3a';[[100,300,60],[520,305,90],[-80,310,70],[700,300,80]].forEach(r=>{g.beginPath();g.ellipse(r[0],r[1],r[2],18,0,0,7);g.fill()});
g.save();g.translate(300,225);subShape(g);g.restore();g.strokeStyle='#2c6b4a';g.lineWidth=4;[150,470,540].forEach((x,i)=>{g.beginPath();g.moveTo(x,296);g.quadraticCurveTo(x+12*Math.sin(now/600+i),270,x,245);g.stroke()});g.restore();
g.fillStyle='rgba(120,220,255,.07)';[80,220,380,520].forEach(x=>{g.beginPath();g.moveTo(x,0);g.lineTo(x+60,0);g.lineTo(x+200,H);g.lineTo(x+120,H);g.fill()});
g.fillStyle='rgba(200,240,255,.5)';bub.forEach(b=>{b.y-=b.s*.6;if(b.y<-5)b.y=H+5;g.beginPath();g.arc(b.x+Math.sin(now/500+b.r)*4,b.y,b.r,0,7);g.fill()});
const ga=Math.max(0,(p-.78)/.22);g.fillStyle='rgba(95,211,194,'+ga*.9+')';g.fillRect(0,0,W,H);g.fillStyle='rgba(0,0,0,'+(p>.97?(p-.97)/.03:0)+')';g.fillRect(0,0,W,H)}
function sceneOut(g,p,e,bub,now){const W=600,H=360;let gr;
if(p<.5){const q=p/.5;gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#2fb7c9');gr.addColorStop(1,'#0a3552');g.fillStyle=gr;g.fillRect(0,0,W,H);
g.fillStyle='rgba(180,240,255,.08)';[60,240,420].forEach(x=>{g.beginPath();g.moveTo(x,0);g.lineTo(x+70,0);g.lineTo(x+180,H);g.lineTo(x+90,H);g.fill()});
g.save();g.translate(300,300+q*q*520);g.scale(.45,.45);subShape(g);g.restore();
g.fillStyle='rgba(220,250,255,.6)';bub.forEach(b=>{b.y-=b.s*3;if(b.y<-5)b.y=H+5;g.beginPath();g.arc(b.x+Math.sin(now/400+b.r)*5,b.y,b.r+1,0,7);g.fill()})}
else{const q=(p-.5)/.5;gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#7fd3ff');gr.addColorStop(1,'#e8f7ff');g.fillStyle=gr;g.fillRect(0,0,W,H);
g.fillStyle='#ffe27a';g.beginPath();g.arc(480,60,30,0,7);g.fill();
const sy=190+Math.max(0,1-q*2)*180;gr=g.createLinearGradient(0,sy,0,H);gr.addColorStop(0,'#3bb8c8');gr.addColorStop(1,'#12607a');g.fillStyle=gr;g.fillRect(0,sy,W,H-sy);
g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();for(let x=0;x<=W;x+=10)g.lineTo(x,sy+Math.sin(x/20+now/300)*3);g.stroke();
const by=290+(1-Math.min(1,q*1.4))*120;g.fillStyle='#e8d29a';g.beginPath();g.moveTo(0,H);g.lineTo(0,by);g.quadraticCurveTo(300,by-36,W,by);g.lineTo(W,H);g.fill();
if(q>.45){['Mira','Kai','Zayn','Nyla'].forEach((n,i)=>{const px=190+i*72,py=by+8;g.save();g.translate(px,py);g.scale(.9,.9);person(g,0,0,n,i<2?1:-1,false,false,false,now,0,0);g.restore()})}
g.fillStyle='rgba(255,255,255,'+Math.max(0,.8-q*3)+')';g.fillRect(0,0,W,H)}
g.fillStyle='rgba(0,0,0,'+(p>.96?(p-.96)/.04:0)+')';g.fillRect(0,0,W,H)}
function cine(kind,cb){const o=$('#cin');if(o)o.remove();const d=document.createElement('div');d.id='cin';d.style.cssText='position:fixed;inset:0;background:#000;z-index:50;display:flex;flex-direction:column;align-items:center;justify-content:center';
d.innerHTML='<canvas width="600" height="360" style="width:100%;max-width:720px"></canvas><div id="cap" style="color:#fff;font-style:italic;min-height:3em;padding:10px;text-align:center;font-size:1.1em"></div><button id="skp" style="position:absolute;top:14px;right:14px">Skip ▶</button>';document.body.appendChild(d);
const g=d.querySelector('canvas').getContext('2d'),cap=d.querySelector('#cap'),T0=performance.now(),DUR=kind=='in'?10000:9000,TX=kind=='in'?['An abandoned submarine rests on the ocean floor.','The camera slowly approaches its entrance…','Inside, four friends wake up in an old control room.']:['A soft aqua light shines through the opening.','The camera follows them as they reach the ocean surface…','…and they arrive on land, together.'];
let dn=0,raf;const bub=[...Array(40)].map(()=>({x:Math.random()*600,y:Math.random()*360,r:1+Math.random()*3,s:.3+Math.random()})),fin=()=>{if(dn)return;dn=1;cancelAnimationFrame(raf);d.remove();cb&&cb()};
d.querySelector('#skp').onclick=fin;
const fr=now=>{const p=Math.min(1,(now-T0)/DUR);cap.textContent=TX[Math.min(2,(p*3)|0)];(kind=='in'?sceneIn:sceneOut)(g,p,p*p*(3-2*p),bub,now);if(p>=1)setTimeout(fin,300);else raf=requestAnimationFrame(fr)};raf=requestAnimationFrame(fr)}
function mask(g,t){const W=600,H=360;let r=g.createRadialGradient(300,180,120,300,180,360);r.addColorStop(0,'rgba(0,0,0,0)');r.addColorStop(1,'rgba(0,10,20,.75)');g.fillStyle=r;g.fillRect(0,0,W,H);
g.strokeStyle='#1a232c';g.lineWidth=26;g.beginPath();g.moveTo(40,70);g.quadraticCurveTo(300,-10,560,70);g.lineTo(580,290);g.quadraticCurveTo(300,380,20,290);g.closePath();g.stroke();
g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=3;g.stroke();g.fillStyle='rgba(220,245,255,'+(.05+.05*Math.sin(t/900))+')';g.fillRect(0,0,W,H);
g.fillStyle='#232e38';g.beginPath();g.moveTo(220,360);g.quadraticCurveTo(300,288,380,360);g.fill();g.fillStyle='#3a4a58';[245,355].forEach(x=>{g.beginPath();g.arc(x,346,12,0,7);g.fill()})}
function oxy(g,p,t){p=Math.max(0,Math.min(1,p));const lo=p<.2;g.globalAlpha=lo?.6+.4*Math.sin(t/120):1;g.fillStyle='#000a';g.fillRect(238,16,124,16);g.fillStyle=lo?'#e33':p<.5?'#ffb020':'#3fd0b0';g.fillRect(240,18,120*p,12);g.font='bold 11px sans-serif';g.textAlign='center';g.fillStyle='#fff';g.fillText('O₂ '+Math.round(p*100)+'%',300,44);g.globalAlpha=1}
function render(t){const g=$('#cv').getContext('2d'),sp=[];
for(let i=0;i<6;i++){const[x,y]=IP(i),o=S.seen.includes(i);sp.push({x,y,draw:g=>crate(g,0,-12,o)})}
if(S.go){const[x,y]=RP();sp.push({x,y,draw:RK(t).draw})}
NM.slice(1).forEach(x=>{const b=B[x];if(!b)return;const pv=PV[x]||[b.x,b.y],mv=Math.hypot(b.x-pv[0],b.y-pv[1])>.2;if(Math.abs(b.x-pv[0])>.1)FC[x]=b.x>pv[0]?1:-1;PV[x]=[b.x,b.y];sp.push({x:b.x,y:b.y,c:CL[x],draw:PS(x,S.gh.includes(x),mv,t,0,'')})});
view.pt=S.pt||0;view(g,t,S.x,S.y,S.a,sp);mask(g,t);ov(g,S.x,S.y,S.a,sp,S.sr);oxy(g,S.t/TM[S.ph],t)}
function turnAround(){S.tt=Math.PI}
function beep(){try{const a=new(window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator(),g=a.createGain();o.connect(g);g.connect(a.destination);o.frequency.value=880;g.gain.value=.08;o.start();setTimeout(()=>{o.stop();a.close()},180)}catch(e){}}
function showHint(){toast($('#hi').className=='on'?'A hint just arrived! Read it at the top.':'No hint right now. Remember what you heard!')}
function soloHint(){const hi=$('#hi'),hn=$('#hn');if(!hi)return;const a=S.run&&((S.ph==2&&S.hint>0)||(S.ph==4&&S.t>TM[4]-10));hi.className=a?'on':'';
if(a){hn.style.display='block';hn.innerHTML=hintHTML();if(soloHint.k!=S.ph){soloHint.k=S.ph;feed('💡 A ghost sent a hint!');beep()}}else hn.style.display='none'}
setInterval(soloHint,500);
requestAnimationFrame(frame);
function follow(m){if(m==S.ok){S.go=true;S.sent=0;toast('Correct map! Find the glowing special rock 🪨');explore()}else{S.held=S.held.filter(x=>x!=m);S.cp=true;S.x=100;S.y=90;S.a=.6;S.pt=0;S.go=false;toast('INCORRECT MAP. RETURNING TO STARTING CHECKPOINT.');explore()}}
function gate(){const bad=S.known;say(`<div class="card"><h2>Phase 3: The Coin Challenge</h2><p class="sys">SYSTEM: YOUR FIRST CHOICES WILL NOW BE TESTED.</p><p>A flooded hall blocks the way. Only ${S.partner} and you remain active. Three roles survive, one does not.</p><p>Your role: <b>${RL[S.role]} ${S.role}</b></p>`+
(bad?`<p><b>${bad}</b> is unsuitable! ${S.coins>=3?'You can buy another role for 3 coins:':'Not enough coins (need 3).'}</p>`+Object.keys(RL).filter(r=>r!=bad&&r!=S.role).map(r=>`<button ${S.coins<3?'disabled':''} onclick="buy('${r}')">Buy ${RL[r]} ${r} (3 🪙)</button>`).join(''):`<button onclick="test()">Test my role</button>`)+`</div>`)}
function test(){if(S.role==S.bad){S.known=S.bad;toast('Your role is wrong!');gate()}else{S.rc=true;S.known=0;toast('Your role works! Challenge passed.');explore()}}
function buy(r){S.coins-=3;S.role=r;S.rc=true;S.known=0;toast('You bought '+r+'. Challenge passed!');explore()}
function done(){const p=S.ph;if(p==4)return end();if(p==3){const pc=Math.max(0,S.coins-1-Math.floor(Math.random()*3));S.gh.push(S.partner);hud();feed(S.partner+' became a ghost 👻');
return say(`<div class="card"><h2>Phase 3 complete</h2><p class="sys">SYSTEM: COIN BALANCES WILL DETERMINE THE FINAL PLAYER.</p><p>Mira: 🪙 ${S.coins}<br>${S.partner}: 🪙 ${pc}</p><p class="sys">SYSTEM: MIRA ADVANCES TO PHASE FOUR.</p><p class="say ghost"><b>${S.partner}:</b> Mira, we’re all counting on you. Don’t give up!</p><button onclick="phase(4)">Enter the final phase</button></div>`)}
const c=NM.filter(x=>x!='Mira'&&!S.gh.includes(x));say(`<div class="card"><h2>Phase ${p} complete: cast your vote</h2><p>Who should become a ghost? Ghosts can float through walls and give clues.</p>`+c.map(n=>`<button style="background:${CL[n]};color:#000" onclick="vote('${n}')">Vote ${n}</button>`).join('')+`</div>`)}
function vote(v){const c=NM.filter(x=>x!='Mira'&&!S.gh.includes(x)),V={};c.forEach(n=>V[n]=0);V[v]++;
c.forEach(b=>V[pick(c.filter(x=>x!=b))]++);const mx=Math.max(...Object.values(V)),top=c.filter(n=>V[n]==mx),o=top.includes(v)?v:top[0];S.gh.push(o);hud();feed(o+' became a ghost 👻');
say(`<div class="card"><h2>Votes</h2><p>${c.map(n=>`${n}: ${V[n]}`).join(' · ')}</p><p class="sys">${o} received the most votes and becomes a friendly translucent blue ghost 👻</p><p class="say ghost">👻: “You have not finished playing. You simply have a different role now.”</p><button onclick="phase(${S.ph+1})">Next phase</button></div>`)}
function end(){S.run=false;S.gh=[];hud();say(`<div class="card"><h2>Scene 6: The Team Escapes</h2><p>The submarine door slowly opens. <span class="sys">SYSTEM: FINAL CHALLENGE COMPLETE.</span></p><p>A soft aqua light shines through. The ghosts transform back. All four friends reunite and swim to the surface and onto land.</p>
<p class="say"><b>Kai:</b> I think I’ve had enough maps for one lifetime.<br><b>Zayn:</b> I still want to know who built that submarine!<br><b>Nyla:</b> Maybe that’s a mystery for another day.</p><p>Everyone laughs.</p><p class="sys">SYSTEM: TEAM SUCCESS. ALL PLAYERS HAVE ESCAPED.</p><div class="win">🏆<br>BOUNCE BACK!<small>SQUAD ESCAPED · #1</small></div><p><b>One more try. Keep moving.</b></p><p>THE END</p><button onclick="begin()">Play again</button></div>`)}
const _end=end;end=function(){S.run=false;hud();cine('out',_end)};
function begin(){cine('in',start)}
begin();
