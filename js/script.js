/* ===== EDIT THESE ===== */
const CFG={
  name:"NANDHINI <3",
  start:"2025-01-08T00:00:00",
  album:"https://drive.google.com/",
  note:"So yea .... I wanted to be your first wish on this naal. But due to some emergency I couldn't. But I want you to know that you are the most important person in my life and I love you so much. Happy PORANDHAA NAAL <3",

  // CHAPTER 4 — photos are optional. Use photos: [] for text-only memories.
  timeline:[
    {date:"31 OCT 2025",title:"OUR FIRST PHOTO YAYYY",text:"Chennai runs? more like destiny runs.",icon:"heart",photos:["images/timeline/1.jpeg"]},
    {date:"12 NOV 2025",title:"The day we first for soooo long",text:"This day, we texted alot about interest and N4 shi anol (ykwim).",icon:"tulip",photos:["images/timeline/2.jpeg"]},
    {date:"04 JAN 2026",title:"The first unofficial date?",text:"Yesh, IIT, long walk, long talks, and unfinished chess match.",icon:"heart",photos:["images/timeline/3.jpeg","images/timeline/4.jpeg"]},
    {date:"12 FEB 2026",title:"Couple photoss ahh?",text:"Titanium & Recharge, onna suthuna timesss",icon:"poppy",photos:["images/timeline/5.jpeg"]},
    {date:"04 MAR 2026",title:"Expect the unexpected",text:"Unna vida na Height DHANNN.",icon:"cat",photos:["images/timeline/6.jpeg"]},
    {date:"15 MAR 2026",title:"First. Secret. Date.",text:"First time we diteched the gng, and yes first time me grabbing yo waist-.",icon:"heart",photos:["images/timeline/7.jpeg"]},
    {date:"27 MAR 2026",title:"First RECHARGEEEE :)",text:" When my mum asked me to show photos of the culturals, legit this is the only photo i had. (still proud)",icon:"tulip",photos:["images/timeline/8.jpeg"]},
    {date:"15 APR 2026",title:"MIME",text:"Mime where i groped you for the first time.",icon:"poppy",photos:["images/timeline/9.jpeg"]},
    {date:"21 APR 2026",title:"First time you getting caught (even before rel)",text:"Crave. Praveen veetu vada. Kavaya home chase. Tears.",icon:"cat",photos:["images/timeline/10.jpeg"]},
    {date:"02 JUN 2026",title:"*coughs* last goodbye ",text:"Didn't know you fell for me that easily eheheheh, all the innocence gone after ts.",icon:"heart",photos:["images/timeline/11.jpeg"]},
    {date:"20 JUL 2026",title:"FIRST DATEE (TINY TOTS)",text:"Okay, what was that. After all the chaos, two souls combined as one. Nexus Mall Fire exit. No words. Peaceful evening coffee date . Mallipoo",icon:"tulip",photos:["images/timeline/12.jpeg","images/timeline/13.jpeg","images/timeline/14.jpeg"]},
    {date:"07 AUG 2026",title:"First ice cream date? (i wonder what else we ate) ",text:"Ice cream shop and mottta maadi i wont foreget.",icon:"cat",photos:["images/timeline/15.jpeg","images/timeline/15.a.jpeg"]},
    {date:"08 AUG 2026",title:"Veetuku vandha first day ",text:"Let the history speak *coughs*.",icon:"poppy",photos:["images/timeline/16.jpeg"]},
    {date:"09 AUG 2026",title:"First beach date",text:"Mt first short beach date with my kanmani <3.",icon:"heart",photos:["images/timeline/17.jpeg"]},
    {date:"16 AUG 2026",title:"Officialy marking our roles",text:"We knew we defenitly gonna fuck this club anyways.",icon:"tulip",photos:["images/timeline/18.jpeg"]},
    {date:"24 AUG 2026",title:"First ONAMMM",text:"Yes, theres my azhagu kothamli, drapped in onam saree. All i see is my loml ;)",icon:"poppy",photos:["images/timeline/19.jpeg","images/timeline/20.jpeg","images/timeline/21.jpeg","images/timeline/22.jpeg","images/timeline/23.jpeg"]},
    {date:"09 SEP 2026",title:"Uhmmmm..",text:"Great start for the month i'd say",icon:"cat",photos:["images/timeline/24.jpeg"]},
    {date:"11 OCT 2026",title:"My birthday. (TOO SPECIAL)",text:"I wont forget this day. Cuz this is teh first time im actually celebratingmy bday and idk im too emotional when im typing thing. Just one word. Thank you <3 ily",icon:"poppy",photos:["images/timeline/25.jpeg","images/timeline/26.jpeg"]},
    {date:"04 NOV 2026",title:"Another date?",text:"This day was soo chaos, we had the good part and the bad one too (i mean the powerbank) It was maja we went window shopping and yeah same fire exit ;). Arjitha akka cameo and many more but we were too high focusing on each other while we msised lott of our stuff ;_)",icon:"tulip",photos:["images/timeline/27.jpeg","images/timeline/28.jpeg"]},
    {date:"12 FEB 2026",title:"The Date. (pt: i forogr)",text:"First solo car ride. Trip to kovalam. Maja day of my life ngl, bro the car was kinda hot, so is the passenger princess",icon:"heart",photos:["images/timeline/29.jpeg","images/timeline/30.jpeg"]}
  ],

  // CHAPTER 5 — favourite photos, separate from timeline photos.
  favourites:[
    {image:"images/favourites/b1.jpeg",caption:"My favourite smile ♥"},
    {image:"images/favourites/b2.jpeg",caption:"One of my happiest days"},
    {image:"images/favourites/b3.jpeg",caption:"Us, being us"},
    {image:"images/favourites/b4.jpeg",caption:"A moment I wish I could relive"},
    {image:"images/favourites/b5.jpeg",caption:"Somehting that speaks to my heart"},
    {image:"images/favourites/b6.jpeg",caption:"Fav hoomans"},
    {image:"images/favourites/b7.jpeg",caption:"A night i can never forget"},
    {image:"images/favourites/b8.jpeg",caption:"A moment I wish it could become true"},
    
  ],

  // CHAPTER 5 — put your MP3 in the audio folder and update this path.
  song:{
    title:"Untill I Found You",
    artist:"Stephen Sanchez",
    file:"audio/your-song.mp3",
    message:"I chose this song because ... just listen mf ♥"
  }
};
/* ====================== */
const $=s=>document.querySelector(s);
const bgMusic = $('#bgMusic');
bgMusic.volume = 0.45;
const PAL={r:'#e53935',k:'#2b2b2b',g:'#5cb85c',p:'#ff9ec4',P:'#ff5c9a',o:'#f0a04b',w:'#fff6f0',h:'#ff4d79',n:'#f48fb1'};
const S={
poppy:["..rr.rr..",".rrrrrrr.",".rrrkrrr.",".rrrrrrr.","..rr.rr..","....g....","....g....","..g.g....","..ggg....","....g...."],
tulip:[".p.ppp.p.",".ppPpppp.",".ppppppp.","..ppppp..","....g....","..g.g.g..","...ggg...","....g...."],
cat:["oo......oo","oooooooooo","ookooookoo","ooooppoooo",".oowwwwoo.",".oooooooo.",".owoooowo.",".oo....oo."],
heart:[".hh.hh.","hhhhhhh","hhhhhhh","hhhhhhh",".hhhhh.","..hhh..","...h..."]};
function spr(rows,sc,map){const c=document.createElement('canvas');c.width=rows[0].length;c.height=rows.length;c.style.width=c.width*sc+'px';c.style.height=c.height*sc+'px';const x=c.getContext('2d');rows.forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch!='.'){x.fillStyle=(map&&map[ch])||PAL[ch];x.fillRect(i,j,1,1)}}));return c}
const CATS=[null,{o:'#3a3440',w:'#6b6475'},{o:'#f4f0f0',w:'#ffd6e7'}];
function tree(sc){let sd=7;const R=()=>(sd=sd*16807%2147483647)/2147483647;const c=document.createElement('canvas');c.width=22;c.height=26;c.style.width=22*sc+'px';c.style.height=26*sc+'px';const x=c.getContext('2d');
x.fillStyle='#6b4630';x.fillRect(10,12,2,14);x.fillRect(8,20,2,2);x.fillRect(12,17,3,2);
const cols=['#ffb7d5','#ff9ec4','#ffd3e6','#ffe6f0'];
for(let j=0;j<16;j++)for(let i=0;i<22;i++){const dx=(i-11)/10.5,dy=(j-7)/7.5;if(dx*dx+dy*dy<1&&R()>.13){x.fillStyle=cols[R()*4|0];x.fillRect(i,j,1,1)}}return c}
function deco(id,items){const e=$(id);items.forEach(it=>{let n;if(it=='tree')n=tree(6);else if(it.startsWith('cat')){n=spr(S.cat,5,CATS[+it[3]||0])}else n=spr(S[it],6);e.append(n)})}
deco('#d1',['poppy','tree','cat','tulip','cat1','tree','poppy']);
deco('#d2',['tulip','cat2','poppy']);deco('#d3',['poppy','tulip','tree','cat']);
deco('#d5',['poppy','tulip','cat1','heart','tree']);deco('#d6',['tree','poppy','cat1','tulip','tree']);deco('#d7',['cat','tulip','poppy','cat2','heart']);
$('#s1').append(spr(S.cat,8));
$('#nm').textContent='♥ '+CFG.name+' ♥';
$('#albumBtn').href=CFG.album;
/* timeline — photos are optional */
CFG.timeline.forEach(t=>{
  const d=document.createElement('div');d.className='it';
  const p=document.createElement('div');p.className='panel timeline-panel';
  const icon=document.createElement('div');icon.className='memory-icon';icon.append(spr(S[t.icon]||S.heart,5));
  const w=document.createElement('div');w.className='memory-copy';
  const title=document.createElement('b');title.textContent=t.title;
  const date=document.createElement('small');date.textContent=t.date;
  const description=document.createElement('div');description.textContent=t.text;
  w.append(title,date,description);p.append(icon,w);
  if(Array.isArray(t.photos)&&t.photos.length){
    const strip=document.createElement('div');strip.className='memory-photos';
    t.photos.forEach((src,i)=>addPhotoCard(strip,src,`${t.title} · photo ${i+1}`));
    p.append(strip);
  }else{
    const noPhoto=document.createElement('div');noPhoto.className='no-photo-note';
    noPhoto.textContent='✿ A memory kept in the heart ✿';p.append(noPhoto);
  }
  d.append(p);$('#tl').append(d);
});

/* reusable Polaroid photo card with a friendly placeholder if no image exists yet */
function addPhotoCard(container,src,caption){
  const card=document.createElement('figure');card.className='photo-card';
  const frame=document.createElement('div');frame.className='photo-frame';
  const img=document.createElement('img');img.src=src;img.alt=caption||'A favourite memory';img.loading='lazy';
  img.addEventListener('error',()=>{
    img.remove();const placeholder=document.createElement('div');placeholder.className='photo-placeholder';
    placeholder.innerHTML='<span>📷</span><small>ADD YOUR PHOTO</small>';frame.append(placeholder);
  },{once:true});
  img.addEventListener('click',()=>openPhoto(src,caption));
  frame.append(img);
  const cap=document.createElement('figcaption');cap.textContent=caption||'A little favourite ♥';
  card.append(frame,cap);container.append(card);
}
function openPhoto(src,caption){
  let viewer=document.querySelector('.photo-lightbox');
  if(!viewer){
    viewer=document.createElement('div');viewer.className='photo-lightbox';
    viewer.innerHTML='<button class="lightbox-close" aria-label="Close">×</button><img alt=""><p></p>';
    document.body.append(viewer);
    viewer.addEventListener('click',e=>{if(e.target===viewer||e.target.classList.contains('lightbox-close'))viewer.classList.remove('show')});
  }
  viewer.querySelector('img').src=src;viewer.querySelector('p').textContent=caption||'';viewer.classList.add('show');
}

/* Chapter 5 — favourite photos */
CFG.favourites.forEach((photo,i)=>addPhotoCard($('#favouriteGallery'),photo.image,photo.caption||`Favourite memory ${i+1}`));

/* Chapter 5 — song dedication */
$('#songTitle').textContent=CFG.song.title;
$('#songArtist').textContent=CFG.song.artist;
$('#songMessage').textContent=CFG.song.message;
$('#dedicationAudio').src=CFG.song.file;
/* reveal + typewriter + music switching */
let typed=false;
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('on')}),{threshold:.3}).observe&&document.querySelectorAll('.it').forEach(el=>new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)el.classList.add('on')}),{threshold:.3}).observe(el));
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!typed){typed=true;let i=0;const t=$('#type');const f=()=>{t.firstChild&&t.removeChild(t.firstChild);t.prepend(CFG.note.slice(0,++i));if(i<CFG.note.length)setTimeout(f,55)};f()}}),{threshold:.5}).observe($('#msg'));
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)setTrack(e.target.dataset.track,e.target.dataset.name)}),{threshold:.55}).observe&&document.querySelectorAll('section').forEach(s=>new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)setTrack(s.dataset.track,s.dataset.name)}),{threshold:.55}).observe(s));
/* timer */
function tick(){let d=Date.now()-new Date(CFG.start).getTime();if(d<0)d=0;$('#days').textContent=Math.floor(d/864e5);$('#h').firstChild.textContent=Math.floor(d/36e5)%24;$('#m').firstChild.textContent=Math.floor(d/6e4)%60;$('#s').firstChild.textContent=Math.floor(d/1e3)%60}
setInterval(tick,1000);tick();
/* chiptune music */
const T={hero:{b:110,l:[0,4,7,12,11,7,4,7,5,9,12,9,7,4,2,null],r:[0,5,7,4]},
msg:{b:76,l:[7,null,4,null,5,null,2,null,4,null,0,null,2,null,-1,null],r:[0,-3,-5,-7]},
timer:{b:120,l:[0,0,7,7,9,9,7,null,5,5,4,4,2,2,0,null],r:[0,5,0,7]},
story:{b:95,l:[4,7,9,7,12,9,7,4,2,5,7,5,9,7,5,2],r:[0,-3,5,2]},
favs:{b:82,l:[0,4,7,11,9,7,4,2,0,4,7,12,11,9,7,4],r:[0,-3,5,2]},
cake:{b:132,l:[12,null,9,12,16,null,14,12,9,null,7,9,12,null,7,null],r:[0,5,7,0]}};
let AC,cur,iv,step=0,muted=false,hold=false;
function note(f,ty,d,v){if(!AC)return;const o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(v,AC.currentTime);g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+d);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+d)}
const fr=s=>523.25*Math.pow(2,s/12);
function setTrack(n, label) {
    cur = n;
    $('#np').textContent = '♪ ' + label;
    clearInterval(iv);
}// Background music mute / unmute
$('#mute').onclick = () => {
    muted = !muted;

    bgMusic.muted = muted;
    $('#dedicationAudio').muted = muted;

    $('#mute').textContent = muted ? '♪ OFF' : '♪ ON';
};

// Start website and background music
$('#go').onclick = () => {
    AC = new (window.AudioContext || window.webkitAudioContext)();
    AC.resume();

    $('#start').hidden = true;

    cur = null;
    setTrack('hero', 'Chapter 1 · Hello');

    bgMusic.play().catch(err => {
        console.log('Background music could not autoplay:', err);
    });
};
/* cake */
function mk(){const c=$('#candles');c.innerHTML='';for(let i=0;i<5;i++){const d=document.createElement('button');d.className='candle';d.setAttribute('aria-label','candle');d.innerHTML='<i class="f"></i>';d.onclick=()=>out(d);c.append(d)}}
function out(d){if(d.classList.contains('off'))return;d.classList.add('off');note(900,'square',.1,.05);if(!document.querySelector('.candle:not(.off)'))win()}
function win(){$('#wish').hidden=false;confetti();sing()}
$('#blow').onclick=()=>{if(!AC)return;document.querySelectorAll('.candle').forEach((d,i)=>setTimeout(()=>out(d),i*140))};
$('#relight').onclick=()=>{mk();$('#wish').hidden=true};mk();
/* confetti */
const cv=$('#conf'),cx=cv.getContext('2d');let P=[];
function rs(){cv.width=innerWidth;cv.height=innerHeight}addEventListener('resize',rs);rs();
function confetti(){const cl=['#ff9ec4','#ffd54f','#fff','#ff5c9a','#8ee08e','#9ad7ff'];for(let i=0;i<160;i++)P.push({x:innerWidth/2,y:innerHeight*.55,vx:(Math.random()-.5)*16,vy:-Math.random()*16-4,s:6+Math.random()*6|0,c:cl[i%6]});if(P.length==160)loop()}
function loop(){cx.clearRect(0,0,cv.width,cv.height);P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.45;cx.fillStyle=p.c;cx.fillRect(p.x|0,p.y|0,p.s,p.s)});P=P.filter(p=>p.y<cv.height+20);if(P.length)requestAnimationFrame(loop);else cx.clearRect(0,0,cv.width,cv.height)}
/* falling petals bg */
const bg=$('#bg'),bx=bg.getContext('2d');function rb(){bg.width=innerWidth;bg.height=innerHeight}addEventListener('resize',rb);rb();
const pe=Array.from({length:45},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,v:.6+Math.random()*1.2,s:6+(Math.random()*2|0)*3,p:Math.random()*6,c:['#ffb7d5','#ff9ec4','#ffd3e6'][Math.random()*3|0]}));
(function f(){bx.clearRect(0,0,bg.width,bg.height);pe.forEach(p=>{p.y+=p.v;p.p+=.03;p.x+=Math.sin(p.p)*.8+.3;if(p.y>bg.height)p.y=-10;if(p.x>bg.width)p.x=0;bx.fillStyle=p.c;bx.fillRect(p.x|0,p.y|0,p.s,p.s*.7|0)});requestAnimationFrame(f)})();
/* cursor */
const cu=$('#cur');cu.append(spr(S.heart,3));
function petal(x,y,big){const d=document.createElement('div');d.className='pt';d.style.left=x+'px';d.style.top=y+'px';d.style.background=['#ffb7d5','#ff9ec4','#fff','#ff5c9a'][Math.random()*4|0];document.body.append(d);requestAnimationFrame(()=>{d.style.transform='translate('+((Math.random()-.5)*(big?120:40))+'px,'+(big?(Math.random()-.7)*120:30+Math.random()*40)+'px)';d.style.opacity=0});setTimeout(()=>d.remove(),950)}
addEventListener('pointermove',e=>{cu.style.transform='translate('+(e.clientX-10)+'px,'+(e.clientY-10)+'px)';if(Math.random()<.5)petal(e.clientX,e.clientY)});
addEventListener('pointerdown',e=>{for(let i=0;i<10;i++)petal(e.clientX,e.clientY,1)});
