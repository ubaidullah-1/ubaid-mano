(()=>{
const C=CONFIG,I=C.images,[u,m]=C.nicknames,$=s=>document.querySelector(s),main=$('main'),root=document.documentElement;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const setCalm=v=>{calm=v;root.classList.toggle('calm',v);$('#calm').setAttribute('aria-pressed',v);$('#calm').textContent=v?'More motion':'Less motion'};
const add=(cls,html)=>{const s=document.createElement('section');s.className=cls;s.innerHTML=html;main.append(s);return s};
const icons={chat:'💬 ✨',letter:'✉️',warm:'🌹',nikah:'۞'};
C.chapters.forEach(c=>{
 const art=c.look=='ring'?'<div class="space"></div>':c.look=='sunrise'?'<div class="sun"></div>':`<div class="icon" aria-hidden="true">${icons[c.look]||'✨'}</div>`;
 const body=`${art}<div class="date">${c.date}</div><h2>${c.title}</h2><p>${c.text}</p>`;
 add(c.look,c.look=='nikah'?`<div class="space"></div><div class="card">${body}</div>`:body);
});
const dp=add('dp',`<h2>THE DP I PUT UP FOR YOU</h2><p>${C.handsLine}</p><div class="photo"><img src="${I.ubaid}" alt="Our hands holding each other"></div><div class="dpring" role="img" aria-label="The same photo as a profile picture"></div><p>${C.dp}</p>`);
dp.querySelector('.dpring').style.backgroundImage=`url("${I.ubaid}")`;
const meet=(n,src,t)=>add('meet',`<h2>MEET ${n.toUpperCase()}</h2><div class="photo portrait"><img src="${src}" alt="${n}"></div><p>${t}</p>`);
meet(u,I.ubaid,C.meetUbaid);meet(m,I.mano,C.meetMano);
const both=`${u} &amp; ${m}`.toUpperCase();
add('together',`<div class="pair"><img src="${I.ubaid}" alt="${u}"><img src="${I.mano}" alt="${m}"></div><h1>${both}</h1><p>Two souls. One forever.</p>`);
const shots=[[I.hands,'Our hands'],[I.mano,'My favourite smile'],[I.ubaid,u],[I.mano2,'My '+m]];
const gal=add('gallery',`<h2>Our memory gallery</h2><p>Swipe, then tap a photo.</p><div class="strip">${shots.map(([s,t],i)=>`<button class="polaroid" data-i="${i}"><img src="${s}" alt="${t}" loading="lazy">${t}</button>`).join('')}</div>`);
let at=0,x0=0;const v=$('#viewer');
const view=i=>{at=(i+shots.length)%shots.length;v.querySelector('img').src=shots[at][0];v.querySelector('p').textContent=shots[at][1]};
gal.querySelectorAll('.polaroid').forEach(p=>{
 p.onclick=()=>{view(+p.dataset.i);v.showModal()};
 p.onpointermove=e=>{if(calm)return;const r=p.getBoundingClientRect();p.style.transform=`perspective(600px) rotateY(${((e.clientX-r.left)/r.width-.5)*14}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*14}deg)`};
 p.onpointerleave=p.onpointercancel=()=>p.style.transform='';
});
v.querySelectorAll('button').forEach(b=>b.onclick=()=>+b.dataset.d?view(at+ +b.dataset.d):v.close());
v.ontouchstart=e=>x0=e.touches[0].clientX;
v.ontouchend=e=>{const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)view(at+(d<0?1:-1))};

const ny=add('newyear',`<h2>Goodbye 2026</h2><div class="big" aria-live="polite">2026</div><p></p><button>Start the countdown</button>`);
const big=ny.querySelector('.big'),say=ny.querySelector('p'),go=ny.querySelector('button');
let boom=0;
go.onclick=async()=>{
 go.hidden=true;big.textContent='2026';
 for(const t of C.goodbye){say.textContent=t;await sleep(2000)}
 say.textContent='';big.style.transition='opacity 2s';big.style.opacity=0;await sleep(2200);big.style.opacity=1;
 for(const n of [3,2,1]){big.textContent=n;await sleep(1000)}
 big.textContent='HELLO 2027!';big.style.fontSize='clamp(2.4rem,11vw,6rem)';say.textContent=`Another year. Another chapter. Still you and me.`;
 boom=Date.now()+7000;go.textContent='Play again';go.hidden=false;
};
const env=add('post',`<h2>A letter for ${m}</h2><div class="env"><div class="flap"></div></div><p></p><button aria-expanded="false">Open the letter</button><div class="paper"><p>${C.letter}</p></div>`);
env.querySelector('button').onclick=e=>{const o=env.classList.toggle('open');e.target.textContent=o?'Close the letter':'Open the letter';e.target.setAttribute('aria-expanded',o)};
const end=add('end',`<h1>${both}</h1><h2>FOREVER LOVE</h2><p>2026 was our memory.\n2027 is our next chapter.\nForever is our dream.</p><p class="big" style="font-size:1.8rem">Happy New Year, ${m} ❤️</p><p>May Allah keep us together in love, faith and happiness.\nAmeen.</p><button>Watch our story again</button>`);
end.querySelector('button').onclick=()=>scrollTo(0,0);

// intro
const intro=$('#intro');document.body.classList.add('locked');
intro.innerHTML=C.intro.map((t,i)=>`<p style="animation-delay:${i*3.2}s">${t}</p>`).join('')+`<div style="animation-delay:9.6s"><div class="big">2026</div><p>A YEAR FULL OF MEMORIES</p></div><div class="last" style="animation-delay:12.8s"><h1>${both}</h1><p>FOREVER LOVE ❤️</p><p>Two hearts. One beautiful journey. A love story that continues forever.</p><button>ENTER OUR WORLD</button></div>`;
const skip=document.createElement('button');skip.textContent='Skip intro';skip.style.cssText='position:absolute;top:16px;right:16px;opacity:1;animation:none';intro.append(skip);
skip.onclick=()=>{intro.querySelectorAll(':scope>p,:scope>div').forEach(e=>e.style.display=e.className=='last'?'':'none');const l=intro.querySelector('.last');l.style.animation='none';l.style.opacity=1;skip.hidden=true};

// music
const song=$('#song'),vol=$('#vol');song.src=C.audio;let fade;
const fadeTo=(to,then)=>{clearInterval(fade);fade=setInterval(()=>{const d=to-song.volume;if(Math.abs(d)<.03){song.volume=to;clearInterval(fade);then&&then()}else song.volume+=Math.sign(d)*.02},80)};
const play=()=>{song.volume=0;song.play().then(()=>{fadeTo(+vol.value);$('#music').textContent='♫ Pause'}).catch(()=>$('#music').textContent='♫ Play')};
intro.querySelector('.last button').onclick=()=>{play();intro.remove();document.body.classList.remove('locked');$('#controls').hidden=false;scrollTo(0,0)};
$('#music').onclick=()=>song.paused?play():fadeTo(0,()=>{song.pause();$('#music').textContent='♫ Play'});
vol.oninput=()=>{clearInterval(fade);song.volume=vol.value};
$('#calm').onclick=()=>setCalm(!calm);setCalm(calm);

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');if(e.target==end&&!song.paused)fadeTo(vol.value*.4)}}),{threshold:.2});
main.querySelectorAll('section').forEach(s=>io.observe(s));
if(window.gsap&&window.ScrollTrigger&&!calm){gsap.registerPlugin(ScrollTrigger);main.querySelectorAll('h2').forEach(h=>gsap.from(h,{y:30,opacity:0,duration:1.2,scrollTrigger:{trigger:h,start:'top 90%'}}))}

// petals and fireworks
const fx=$('#fx'),g=fx.getContext('2d');let W,H,sparks=[];
const petals=Array.from({length:18},()=>[Math.random(),Math.random(),Math.random()*6,4+Math.random()*5]);
const size=()=>{W=fx.width=innerWidth;H=fx.height=innerHeight};addEventListener('resize',size);size();
// 3D: stars everywhere, rings for the promise and Nikah chapters
let three;
try{
 const r=new THREE.WebGLRenderer({canvas:$('#sky'),alpha:true,antialias:true}),sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,1,.1,100);cam.position.z=10;
 r.setPixelRatio(Math.min(devicePixelRatio,1.5));
 const pts=new Float32Array(900).map(()=>(Math.random()-.5)*30),geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pts,3));
 const stars=new THREE.Points(geo,new THREE.PointsMaterial({color:0xf3d9a0,size:.05}));sc.add(stars,new THREE.AmbientLight(0xffe8c0,.7));
 const l=new THREE.PointLight(0xffffff,1);l.position.set(3,4,6);sc.add(l);
 const gold=new THREE.MeshStandardMaterial({color:0xe8c070,metalness:.6,roughness:.25}),ring=()=>new THREE.Mesh(new THREE.TorusGeometry(.75,.09,24,90),gold);
 const a=ring(),b=ring(),gem=new THREE.Mesh(new THREE.OctahedronGeometry(.22),new THREE.MeshStandardMaterial({color:0xffffff,metalness:.3,roughness:.05}));gem.position.y=.95;a.add(gem);sc.add(a,b);
 const rs=()=>{r.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};addEventListener('resize',rs);rs();
 three=t=>{
  let sec=null;for(const s of main.querySelectorAll('.ring,.nikah')){const q=s.getBoundingClientRect();if(q.top<H&&q.bottom>0)sec=s}
  a.visible=b.visible=!!sec;
  if(sec){const n=sec.classList.contains('nikah'),top=sec.querySelector(n?':scope>.space':'.space').getBoundingClientRect(),y=(.5-(top.top+top.height/2)/H)*8.28;
   a.position.set(n?-.45:0,y,0);b.position.set(.45,y,0);b.visible=n;a.rotation.y=calm?.4:t/1400;b.rotation.y=calm?-.4:-t/1700}
  if(!calm)stars.rotation.y=t/60000;r.render(sc,cam);
 };
}catch(e){console.log('3D '+e.message);$('#sky').style.background='radial-gradient(#3a0d1e,#14060d)';main.querySelectorAll('.ring>.space,.nikah>.space').forEach(s=>{s.textContent='💍';s.style.cssText='font-size:5rem;height:auto'})}
const loop=t=>{
 three&&three(t);g.clearRect(0,0,W,H);
 if(!calm){
  const white=[...main.querySelectorAll('.nikah')].some(s=>{const q=s.getBoundingClientRect();return q.top<H/2&&q.bottom>H/2});
  g.fillStyle=white?'#ffffffd0':'#d9577690';
  for(const p of petals){p[1]=(p[1]+.0007)%1.05;g.beginPath();g.ellipse(p[0]*W+Math.sin(t/1500+p[2])*30,p[1]*H-10,p[3],p[3]*.55,p[2]+t/2000,0,7);g.fill()}
  if(Date.now()<boom&&Math.random()<.05){const x=Math.random()*W,y=Math.random()*H*.6,h=Math.random()*60+10;for(let i=0;i<50;i++){const an=i/50*6.28,s=1+Math.random()*3;sparks.push([x,y,Math.cos(an)*s,Math.sin(an)*s,60,h])}}
  sparks=sparks.filter(k=>k[4]-->0);
  for(const k of sparks){k[0]+=k[2];k[1]+=k[3];k[3]+=.04;g.fillStyle=`hsla(${k[5]},90%,70%,${k[4]/60})`;g.fillRect(k[0],k[1],3,3)}
 }
 requestAnimationFrame(loop);
};requestAnimationFrame(loop);
})();
