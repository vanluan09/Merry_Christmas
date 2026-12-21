
const $=id=>document.getElementById(id);
// ===== Nền: đồi tuyết, rừng thông giăng đèn, đèn bokeh =====
(()=>{
 const R=(a,b)=>a+Math.random()*(b-a),P=['#ff5a5f','#ffd166','#6ec1ff','#9be37f','#fff'];
 const tree=(x,y,k,c,o)=>`<path transform="translate(${x} ${y}) scale(${k})" d="M0-6L-1-3.8H-.45L-1.3-1.9H-.6L-1.6 0H1.6L1.3-1.9H.6L1-3.8H.45Z" fill="${c}" opacity="${o}"/>`;
 let s='<path d="M0 150Q200 90 430 140T840 120T1200 135V260H0Z" fill="#101f47"/>';
 for(let x=-10;x<1210;x+=R(22,40))s+=tree(x,175,R(7,11),'#0c1a3d',.95);
 s+='<path d="M0 196Q300 160 620 192T1200 178V260H0Z" fill="#0a1534"/>';
 for(let x=0;x<1200;x+=R(55,95)){const k=R(12,19),y=R(212,222);s+=tree(x,y,k,'#06102a',1);
  for(let i=0;i<5;i++)s+=`<circle class="tw" style="animation-delay:${R(0,2.4).toFixed(2)}s" cx="${(x+R(-.8,.8)*k*(1-i*.12)).toFixed(1)}" cy="${(y-R(.4,5.3)*k).toFixed(1)}" r="1.7" fill="${P[Math.floor(R(0,5))]}"/>`}
 s+='<path d="M0 222Q300 196 620 220T1200 208V260H0Z" fill="#e6eef8"/><path d="M0 242Q320 218 650 240T1200 232V260H0Z" fill="#fff"/>';
 $('land').innerHTML=s;
 for(let i=0;i<14;i++){const d=document.createElement('div'),z=R(30,90);d.className='bk';d.style.cssText=`left:${R(0,100)}vw;width:${z}px;height:${z}px;animation-duration:${R(14,30)}s;animation-delay:${-R(0,30)}s`;document.body.appendChild(d)}
})();

// ===== Tuyết rơi nhiều lớp + sao nhấp nháy + sao băng =====
(()=>{
 const c=$('sky'),x=c.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const sp=document.createElement('canvas');sp.width=sp.height=64;const g=sp.getContext('2d').createRadialGradient(32,32,0,32,32,32);
 g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.45,'rgba(255,255,255,.75)');g.addColorStop(1,'rgba(255,255,255,0)');
 const sx=sp.getContext('2d');sx.fillStyle=g;sx.fillRect(0,0,64,64);
 let W,H,stars=[],fl=[],sh=null,t=0;
 const mk=(init)=>{const z=Math.random(),L=z<.5?0:z<.85?1:2,[s,v,a]=[[[5,9],[.4,.9],.55],[[9,17],[.9,1.6],.85],[[22,40],[1.8,3],.4]][L];
  return{L,x:Math.random()*W,y:init?Math.random()*H:-40,s:s[0]+Math.random()*(s[1]-s[0]),v:v[0]+Math.random()*(v[1]-v[0]),a,p:Math.random()*6.28}};
 function size(){const D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*D;c.height=H*D;x.setTransform(D,0,0,D,0,0);
  stars=Array.from({length:0},()=>({x:Math.random()*W,y:Math.random()*H*.7,r:Math.random()*1.3+.3,p:Math.random()*6.28}));
  fl=Array.from({length:Math.round((calm?.35:1)*Math.min(400,Math.max(150,W*H/3800)))},()=>mk(true))}
 function frame(){t+=.016;x.clearRect(0,0,W,H);x.fillStyle='#fff';
  for(const s of stars){x.globalAlpha=calm?.7:.3+.7*Math.abs(Math.sin(t*1.3+s.p));x.beginPath();x.arc(s.x,s.y,s.r,0,6.28);x.fill()}
  if(!calm){if(!sh&&false)sh={x:Math.random()*W*.8,y:Math.random()*H*.3,l:0};
   if(sh){sh.x+=11;sh.y+=5;sh.l++;const a=1-sh.l/36,gr=x.createLinearGradient(sh.x,sh.y,sh.x-90,sh.y-41);gr.addColorStop(0,`rgba(255,255,255,${a})`);gr.addColorStop(1,'rgba(255,255,255,0)');
    x.globalAlpha=1;x.strokeStyle=gr;x.lineWidth=2;x.beginPath();x.moveTo(sh.x,sh.y);x.lineTo(sh.x-90,sh.y-41);x.stroke();if(sh.l>36)sh=null}}
  const wind=Math.sin(t*.25)*.8+.3;
  for(const f of fl){const k=calm?.3:1;f.y+=f.v*k;f.x+=(wind*(1+f.L*.8)+Math.sin(t*1.1+f.p)*.5)*k;
   if(f.y>H+40||f.x>W+60||f.x<-60){Object.assign(f,mk(false));if(Math.random()<.5)f.x=Math.random()*W}
   x.globalAlpha=f.a;x.drawImage(sp,f.x,f.y,f.s,f.s)}
  requestAnimationFrame(frame)}
 addEventListener('resize',size);size();frame();
})();

// ===== Nhạc nền: file O_HOLY_NIGHT_WITH_LYRICS.mp3 (nhúng trong trang), tự phát từ lần chạm đầu tiên =====
const bgm=$('bgm');
let ac,master,wet,nz,fx;
const gate=$('gate');function hideGate(){gate.classList.add('off');setTimeout(()=>{gate.style.display='none'},950)}
const UNLOCK=['pointerdown','pointerup','click','touchend','keydown'];
function initAudio(){
 if(ac)return;
 ac=new(window.AudioContext||window.webkitAudioContext)();master=ac.createGain();const cp=ac.createDynamicsCompressor();master.connect(cp);cp.connect(ac.destination);fx=ac.createGain();fx.connect(cp);
 wet=ac.createGain();wet.gain.value=.4;const cv=ac.createConvolver(),sr=ac.sampleRate,len=Math.floor(sr*2.2),ir=ac.createBuffer(2,len,sr);
 for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.4)}
 cv.buffer=ir;wet.connect(cv);cv.connect(master);
 nz=ac.createBuffer(1,Math.floor(sr*.3),sr);const nd=nz.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1}
function startMusic(){
 try{initAudio();ac.resume()}catch(e){}
 // Cứ đang tắt thì phát lại ở mỗi lần chạm. Không để âm lượng 0: Safari có thể coi là tự phát im lặng rồi dừng nhạc.
 if(!bgm.paused)return;
 bgm.muted=false;bgm.volume=.85;
 const p=bgm.play();if(p&&p.catch)p.catch(e=>console.warn('Nhạc nền chưa phát được:',e.name,e.message));
}
function music(){startMusic()}
UNLOCK.forEach(e=>addEventListener(e,startMusic,{passive:true}));

// ===== Người nhận nhập họ tên → ghi lên thiệp, chọn thánh quan thầy =====
// k: tên gọi (từ cuối của họ tên, không dấu) dùng để nhận ra người nhận; thanh: khóa trong SAINTS
// Người không có trong danh sách sẽ nhận nội dung chung (SAINTS.ban). Thêm người mới: thêm một dòng vào PEOPLE.
const SLUG=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/gi,'d').toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
// ----- Danh sách người nhận. rel = quan hệ xưng hô (xem REL bên dưới); thanh = thánh bổn mạng (khóa trong SAINTS) -----
// mode:'chuc' = chỉ có lời chúc + động lực (không Lời Chúa, không hộp quà hồi âm); wish = lời chúc riêng in lên thiệp
const PEOPLE=[
 {ten:'Phạm Đức Văn',thanh:'giuse',rel:'bo',gift:1},
 {ten:'Sơ Ánh',thanh:'madalena',rel:'u',gift:1},
 {ten:'Đinh Thị Hạnh',thanh:'madalena',rel:'chi',gift:1},
 {ten:'Nga',thanh:'maria',rel:'chi'},
 {ten:'Ngọc',thanh:'teresa',rel:'chi'},
 {ten:'Thuỷ',thanh:'ban',rel:'chi'},
 {ten:'Vân',thanh:'maria',rel:'chi',gift:1},
 {ten:'Như',thanh:'ban',rel:'chi',gift:1},
 {ten:'Tạ Thị Trang',thanh:'teresa',rel:'em',gift:1,wish:{
   lines:['Giáng Sinh nơi xa','Vẫn ấm lòng - Bình An','Năm Mới vững bước','Mạnh Khỏe - Thuận Lợi'],
   note:'Tuy xa quê muôn dặm, nhưng bớt cãi lời anh đi nhé.'}},
 {ten:'Đào Thị Kim Thiện',thanh:'ban',rel:null,mode:'chuc',pre:'Bạn '}
];
// Cách xưng hô: disp = chữ ghi trên phong bì/thiệp; xh = cách gọi người nhận (lần đầu), xs = gọi ngắn;
// me = người gửi thiệp tự xưng khi chúc; self = người nhận tự xưng khi hồi âm; you = người nhận gọi người gửi thiệp
const REL={
 bo:{env:()=>'Bố',card:()=>'Bố',fw:()=>'Bố',who:()=>'Bố',xh:()=>'Bố',xs:()=>'Bố',me:'Con',self:'bố',you:'con'},
 u:{env:()=>'U',card:()=>'U',fw:()=>'U',who:()=>'U',xh:()=>'U',xs:()=>'U',me:'Con',self:'u',you:'con'},
 chi:{env:()=>'Chị',card:()=>'Chị',fw:()=>'Chị',who:n=>'Chị '+n,xh:n=>'chị '+n,xs:()=>'chị',me:'Em',self:'chị',you:'em'},
 em:{env:()=>'Đứa em bất trị',card:()=>'Em',fw:()=>'đứa em bất trị',who:n=>'Em '+n,xh:n=>'em ',xs:()=>'em',me:'Anh',self:'em',you:'anh'}
};
const INR_CLEAN="images/anh-14.webp";
// Nhận ra người nhận: so tên gọi (từ cuối) có giữ dấu mũ/móc (Văn ≠ Vân), bỏ qua dấu thanh (Thuỷ = Thủy)
const TONE=/[̣̀́̃̉]/g;
const KEY=t=>t.normalize('NFD').replace(TONE,'').normalize('NFC').toLowerCase().trim();
const lastWord=t=>{const w=t.trim().split(/\s+/);return w[w.length-1]||''};
PEOPLE.forEach(p=>{p.k=KEY(lastWord(p.ten))});
function findPerson(raw){
 const lw=KEY(lastWord(raw)),P=PEOPLE.find(p=>p.k===lw);
 if(P)return{P};
 const bare=SLUG(lastWord(raw)),c=PEOPLE.filter(p=>SLUG(p.k)===bare);   // gõ không dấu
 if(c.length===1)return{P:c[0]};
 if(c.length>1){const full=SLUG(raw),f=raw.trim().split(/\s+/).length>1?c.filter(p=>SLUG(p.ten)===full):[];return f.length===1?{P:f[0]}:{amb:true}}
 return{}
}
let GIFTOK=false,NAME='',R=null,MODE='',DISP='',ENV='',FW='',SH='',XH='bạn';
const titleCase=n=>n.trim().replace(/\s+/g,' ').toLowerCase().replace(/(^|\s)\S/g,m=>m.toUpperCase());
function setName(raw,P){
 NAME=titleCase(raw);SAINT=SAINTS[P?P.thanh:'ban'];
 R=P&&P.rel?REL[P.rel]:null;MODE=P&&P.mode||'';GIFTOK=!!(P&&P.gift&&P.rel);SH=lastWord(NAME);
 const pre=P&&P.pre||'';DISP=R?R.card(SH):(pre?pre+SH:NAME);ENV=R?R.env(SH):DISP;FW=R?R.fw(SH):DISP;XH=R?R.xh(SH):'bạn';
 $('nm').textContent=DISP.normalize('NFC');try{document.fonts&&document.fonts.load('700 1em "Dancing Script"',DISP+' Bố ố ế ề ạ ắ ỹ ữ ặ Ơ ơ Ư ư')}catch(e){}$('en').textContent=ENV;$('fwn').textContent='Gửi '+FW;
 $('env').style.setProperty('--efs',Math.min(7,84/(ENV.length*.52)).toFixed(2));$('nm').style.setProperty('--fs',Math.min(11,62/(DISP.length*.5)).toFixed(2));
 $('hint').textContent='Thiệp dành cho '+FW+'. Chạm vào thiệp để mở';
 // nút quà + tiêu đề hộp quà theo cách xưng hô
 $('aft').textContent='🎁 Hài nhi Giêsu gửi quà cho '+XH;
 TT.pa='Hài nhi Giêsu gửi quà cho '+XH;$('sh2').textContent=TT.pa;$('gp').textContent='Hài nhi Giêsu đang gửi quà đến cho '+XH+'…';
 if(R){$('tore').textContent='Gợi ý quà tặng '+R.you+' 🎁';TT.pb='Gợi ý quà tặng '+R.you;
  $('gpick').textContent='Hãy để vòng quay gợi ý món quà tặng '+R.you+'.';$('gsend').textContent='Gửi món quà gợi ý này cho '+R.you+' qua:'}
 // lời chúc riêng in trên thiệp (thay cho dòng chúc in sẵn)
 const w=$('wish'),im=$('inrimg');
 if(P&&P.wish){im.src=INR_CLEAN;w.innerHTML=P.wish.lines.map(l=>'<span>'+l+'</span>').join('')+(P.wish.note?'<em>'+P.wish.note+'</em>':'');w.hidden=false}
 else w.hidden=true;
}
// Link dạng ...#pham-duc-van hoặc ...#van sẽ điền sẵn họ tên (người nhận vẫn bấm "Mở thiệp")
(()=>{const h=SLUG(decodeURIComponent(location.hash.slice(1))),P=h&&PEOPLE.find(p=>SLUG(p.ten)===h||SLUG(p.k)===h);if(P)$('gname').value=P.ten})();
$('gform').addEventListener('submit',e=>{e.preventDefault();
 const raw=$('gname').value.trim();
 if(raw.length<2){$('gerr').textContent='Bạn hãy nhập họ và tên của mình nhé.';$('gname').focus();return}
 const r=findPerson(raw);
 if(r.amb){$('gerr').textContent='Bạn gõ họ và tên có dấu giúp mình nhé (ví dụ Văn hay Vân).';$('gname').focus();return}
 setName(raw,r.P);startMusic();hideGate();startShow()});
document.body.classList.add('named');

// ===== Hiệu ứng âm thanh: chuông nhà thờ, đàn hạc, hợp âm nhẹ (không dùng tiếng ồn) =====
const live=()=>ac&&fx&&ac.state==='running';
const N5={C5:523.25,E5:659.25,G5:783.99,C6:1046.5,E6:1318.5,G6:1568,C7:2093},CM=[261.63,329.63,392,523.25];
function pluck(f,t0,g,d){if(!live())return;const t=ac.currentTime+t0;for(const[m,k]of[[1,1],[2,.28],[3,.1]]){const o=ac.createOscillator(),e=ac.createGain();o.frequency.value=f*m;
 e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g*k,t+.005);e.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(e);e.connect(fx);e.connect(wet);o.start(t);o.stop(t+d+.05)}}
function bellC(f,t0,g,d){if(!live())return;const t=ac.currentTime+t0;for(const[m,k,dd]of[[.5,.5,1],[1,1,1],[1.2,.45,.8],[1.5,.3,.6],[2,.45,.5],[2.6,.15,.4],[4,.1,.25]]){const o=ac.createOscillator(),e=ac.createGain();o.frequency.value=f*m;
 e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g*k,t+.006);e.gain.exponentialRampToValueAtTime(.0008,t+d*dd);o.connect(e);e.connect(fx);e.connect(wet);o.start(t);o.stop(t+d+.05)}}
function swell(notes,t0,d,g){if(!live())return;const t=ac.currentTime+t0;notes.forEach(f=>{const o=ac.createOscillator(),e=ac.createGain();o.frequency.value=f;
 e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g,t+d*.4);e.gain.linearRampToValueAtTime(0,t+d);o.connect(e);e.connect(fx);e.connect(wet);o.start(t);o.stop(t+d+.05)})}
const harp=(t0,fs,gap,g)=>fs.forEach((f,i)=>pluck(f,t0+i*gap,g,1.2));
function paper(t0,d,f1,f2,g,q){if(!live())return;const t=ac.currentTime+t0,s=ac.createBufferSource(),b=ac.createBiquadFilter(),e=ac.createGain();s.buffer=nz;s.loop=true;b.type='bandpass';b.Q.value=q;b.frequency.setValueAtTime(f1,t);b.frequency.exponentialRampToValueAtTime(f2,t+d);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g,t+Math.min(.03,d/3));e.gain.exponentialRampToValueAtTime(.0005,t+d);s.connect(b);b.connect(e);e.connect(fx);s.start(t,Math.random()*.2);s.stop(t+d+.05)}
const rustle=(t0,n,gap,g)=>{for(let i=0;i<n;i++)paper(t0+i*gap+Math.random()*gap*.6,.05+Math.random()*.06,1500+Math.random()*2500,900+Math.random()*1800,g*(.5+Math.random()*.6),.9)};
// tiếng giấy khẽ (đã bỏ chuông/đàn hạc). Muốn tắt hẳn: xóa nội dung 3 hàm dưới.
function sfxEnv(){paper(0,.04,3200,2200,.16,1.2);paper(.3,.45,1100,2600,.07,.7);rustle(1.2,14,.1,.05)}
function sfxOpen(){paper(.1,.35,1300,2800,.06,.7);rustle(.45,6,.08,.04)}
function sfxClose(){rustle(0,5,.07,.035);paper(.3,.3,2600,1200,.05,.7)}
function sfxPack(){rustle(.9,10,.12,.04);paper(2.9,.4,2600,1200,.05,.7);paper(3.7,.04,3200,2200,.1,1.2);paper(4.6,.45,1200,2400,.04,.7)}
function sfxSpin(){pluck(N5.G5,0,.05,1.2)}
function sfxTinkle(){for(let i=0;i<6;i++)pluck(1800+Math.random()*1500,i*.1,.04,.5)}
function sfxReveal(){harp(0,[N5.C5,N5.E5,N5.G5,N5.C6,N5.E6,N5.G6],.09,.08);bellC(1046.5,.4,.08,2.2)}
function sfxSend(){pluck(N5.C6,0,.1,1.2);pluck(N5.G6,.14,.1,1.4)}

// ===== Pháo hoa mở màn, sau đó phong bì từ từ hiện ra =====
const fwc=$('fw'),fcx=fwc.getContext('2d'),calmFw=matchMedia('(prefers-reduced-motion:reduce)').matches;
let fwW=0,fwH=0,fwP=[],fwR=[],fwRun=false,fwEnd=0,fwNext=0,fwTimer=null,fwDone=true;
function fwSize(){const D=Math.min(devicePixelRatio||1,2);fwW=innerWidth;fwH=innerHeight;fwc.width=fwW*D;fwc.height=fwH*D;fcx.setTransform(D,0,0,D,0,0)}
addEventListener('resize',fwSize);fwSize();
const FWC=[[255,214,102],[255,105,105],[140,205,255],[165,240,145],[255,255,255],[255,165,70],[205,150,255]];
const fr=(a,b)=>a+Math.random()*(b-a),rgba=(c,a)=>`rgba(${c[0]},${c[1]},${c[2]},${a})`;
function sfxBoom(){paper(0,.55,520,80,.2,.5);paper(.04,.3,2600,900,.05,.8);rustle(.25,8,.07,.02)}
function fwLaunch(){const g=.16*fwH/800,ty=fr(.14,.48)*fwH;
 fwR.push({x:fr(.12,.88)*fwW,y:fwH+10,vx:fr(-.5,.5),vy:-Math.sqrt(2*g*(fwH-ty)),g,col:FWC[Math.floor(fr(0,FWC.length))],tr:[]})}
function fwBurst(x,y,col){
 const n=Math.floor(fr(110,170)),sc=Math.min(fwW,fwH)/800*fr(6,9)+1,ring=Math.random()<.15,two=Math.random()<.35,c2=FWC[Math.floor(fr(0,FWC.length))];
 for(let i=0;i<n;i++){const a=Math.random()*6.283,sp=(ring?1:Math.sqrt(Math.random()))*sc;
  fwP.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:1,dec:fr(.007,.012),col:two&&i%2?c2:col,w:fr(1.8,3)})}
 sfxBoom()}
let fwLast=0;
function fwFrame(now){
 if(!fwRun)return;
 const dt=fwLast?Math.min(3,(now-fwLast)/16.667):1;fwLast=now;
 fcx.clearRect(0,0,fwW,fwH);
 if(now<fwEnd&&now>=fwNext){fwLaunch();fwNext=now+fr(300,560)}
 fcx.globalCompositeOperation='lighter';fcx.lineCap='round';
 for(let i=fwR.length-1;i>=0;i--){const r=fwR[i];r.x+=r.vx*dt;r.y+=r.vy*dt;r.vy+=r.g*dt;r.tr.push([r.x,r.y]);if(r.tr.length>8)r.tr.shift();
  for(let j=1;j<r.tr.length;j++){fcx.strokeStyle=rgba(r.col,j/r.tr.length*.9);fcx.lineWidth=3;fcx.beginPath();fcx.moveTo(r.tr[j-1][0],r.tr[j-1][1]);fcx.lineTo(r.tr[j][0],r.tr[j][1]);fcx.stroke()}
  if(r.vy>-.6){fwBurst(r.x,r.y,r.col);fwR.splice(i,1)}}
 for(let i=fwP.length-1;i>=0;i--){const p=fwP[i];const dr=Math.pow(.985,dt);p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=dr;p.vy=p.vy*dr+.045*fwH/800*dt;p.life-=p.dec*dt;
  if(p.life<=0){fwP.splice(i,1);continue}
  const tw=p.life<.4&&Math.random()<.25?.25:1;
  fcx.beginPath();fcx.moveTo(p.x-p.vx*1.8,p.y-p.vy*1.8);fcx.lineTo(p.x,p.y);
  fcx.strokeStyle=rgba(p.col,Math.min(1,p.life)*.2*tw);fcx.lineWidth=p.w*3.4;fcx.stroke();
  fcx.strokeStyle=rgba(p.col,Math.min(1,p.life*1.4)*tw);fcx.lineWidth=p.w;fcx.stroke()}
 if(now>=fwEnd&&!fwR.length&&!fwP.length){fwRun=false;fcx.clearRect(0,0,fwW,fwH);return}
 requestAnimationFrame(fwFrame)}
function showEnvelope(){
 if(document.body.classList.contains('in'))return;
 $('envwrap').classList.add('ein');$('env').classList.add('ein');document.body.classList.add('in');
 setTimeout(()=>{$('envwrap').classList.remove('ein');$('env').classList.remove('ein')},2800)}
function endShow(){
 if(fwDone)return;fwDone=true;clearTimeout(fwTimer);fwEnd=0;
 $('fwt').classList.remove('on');$('fwskip').hidden=true;document.body.classList.remove('fw');showEnvelope()}
function startShow(){
 if(calmFw){showEnvelope();return}
 fwDone=false;fwRun=true;fwLast=0;fwP=[];fwR=[];const t=performance.now();fwEnd=t+12000;fwNext=t+500;
 document.body.classList.add('fw');$('fwskip').hidden=false;setTimeout(()=>$('fwt').classList.add('on'),600);
 setTimeout(()=>{if(fwRun&&!fwDone)for(let i=0;i<5;i++)setTimeout(()=>fwRun&&fwLaunch(),i*170)},6200);
 setTimeout(()=>{if(fwRun&&!fwDone)for(let i=0;i<9;i++)setTimeout(()=>fwRun&&fwLaunch(),i*150)},10200);
 requestAnimationFrame(fwFrame);
 fwTimer=setTimeout(endShow,14500)}
$('fwskip').addEventListener('click',endShow);

// ===== Mở phong bì =====
const envw=$('envwrap');
$('limg').src=document.querySelector('.c-fr img').src;
function openEnv(){
 if(envw.classList.contains('open'))return;
 envw.classList.add('open');touched=true;music(true);sfxEnv();
 setTimeout(()=>{document.body.classList.add('shown');envw.classList.add('gone')},2800);
 setTimeout(()=>{envw.style.display='none'},3700);
}
let dockState=0; // 0: phong bì giữa màn hình, 1: đã thu nhỏ ở góc, 2: đang phóng to
const envAct=()=>{if(dockState===1)undock();else if(dockState===0)openEnv()};
$('env').addEventListener('click',envAct);
$('env').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();envAct()}});
function placeDock(anim){
 const e=$('env');e.style.transition='none';e.style.transform='';
 const r=e.getBoundingClientRect(),tw=innerWidth<=720?104:140,s=tw/r.width,m=18;
 const tx=innerWidth-m-tw/2-(r.left+r.width/2),ty=innerHeight-m-12-r.height*s/2-(r.top+r.height/2);
 void e.offsetWidth;if(anim)e.style.transition='';
 e.style.transform=`translate(${tx}px,${ty}px) scale(${s})`;
 if(!anim)setTimeout(()=>{e.style.transition=''},50)}
addEventListener('resize',()=>{if(dockState===1)placeDock(false)});
function undock(){
 dockState=2;document.body.classList.remove('dk');
 hintEl.textContent=hintEl.dataset.h0||'';$('env').setAttribute('aria-label','Chạm để mở phong bì thiệp Giáng Sinh');
 const e=$('env');e.style.transition='';e.style.transform='';
 setTimeout(()=>{dockState=0;openEnv()},1300)}

// ===== Mở thiệp; khi đóng, thiệp xoay ra mặt sau rồi mới trở về mặt trước =====
const card=$('card');
let touched=false,busy=false;
const hintEl=$('hint'),HT={open:'Chạm vào thiệp để đóng thiệp',dock:'Chạm vào phong bì để mở và đọc lại thiệp'};
function toggle(){
 if(busy)return;
 const B=document.body.classList;
 if(!card.classList.contains('open')){if(!hintEl.dataset.h0)hintEl.dataset.h0=hintEl.textContent;card.classList.add('open');B.add('opened');hintEl.textContent=HT.open;sfxOpen();return}
 busy=true;card.classList.remove('open');B.remove('opened');sfxClose();   // 1) gấp thiệp lại
 setTimeout(packCard,1500)}                                               // 2) thiệp vào phong bì
function packCard(){
 envw.style.display='flex';envw.classList.remove('open','gone');envw.classList.add('closing');
 document.body.classList.remove('shown');sfxPack();
 setTimeout(()=>{envw.classList.remove('closing');document.body.classList.add('dk');hintEl.textContent=HT.dock;
  $('env').setAttribute('aria-label','Chạm để mở lại thiệp');dockState=1;placeDock(true);                // 3) phong bì thu nhỏ xuống góc
  setTimeout(()=>{busy=false},1400)},4500)}
card.addEventListener('click',toggle);
card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle()}});

// ===== Sau thiệp =====
const sheet=$('sheet');

$('aft').addEventListener('keydown',e=>e.stopPropagation());
$('aft').onclick=e=>{e.stopPropagation();sheet.classList.add('on');$('x').focus();if($('res').hidden){step('pa');roll()}};
const closeSheet=()=>sheet.classList.remove('on');
$('x').onclick=closeSheet;sheet.addEventListener('click',e=>{if(e.target===sheet)closeSheet()});
addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('.tab').forEach(x=>x.setAttribute('aria-selected',x===b));
 document.querySelectorAll('.pane').forEach(p=>p.classList.toggle('on',p.id===b.dataset.p))});
async function copyText(t){try{await navigator.clipboard.writeText(t);return true}catch(e){const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();return ok}}

const VERSES=[["Anh em đừng lo lắng gì cả, nhưng trong mọi hoàn cảnh, anh em cứ đem lời cầu khẩn, van xin và tạ ơn, mà giãi bày trước mặt Thiên Chúa những điều anh em thỉnh nguyện.","Pl 4,6"],["Đừng sợ, vì Ta ở với ngươi.","Is 41,10"],["Thầy để lại bình an cho anh em, Thầy ban cho anh em bình an của Thầy.","Ga 14,27"],["Tất cả những ai đang vất vả mang gánh nặng nề, hãy đến cùng tôi, tôi sẽ cho nghỉ ngơi bồi dưỡng.","Mt 11,28"],["Chúa là mục tử chăn dắt tôi, tôi chẳng thiếu thốn gì.","Tv 23,1"],["Đối với Thiên Chúa, không có gì là không thể làm được.","Lc 1,37"],["Thầy ở với anh em mọi ngày cho đến tận thế.","Mt 28,20"],["Tôi có thể làm mọi sự trong Đấng ban sức mạnh cho tôi.","Pl 4,13"],["Đây là ngày Chúa đã làm ra, nào ta hãy vui mừng hoan hỷ.","Tv 118,24"],["Thiên Chúa là tình yêu.","1 Ga 4,16"],["Thiên Chúa làm cho mọi sự đều sinh ích cho những ai yêu mến Người.","Rm 8,28"],["Anh em hãy vui luôn trong Chúa.","Pl 4,4"]];
// Gương nhân đức của thánh bổn mạng: mỗi cặp [gương, quyết tâm] ứng với câu Lời Chúa cùng số thứ tự trong VERSES (12 câu).
// Để thêm thánh bổn mạng của một người: thêm mục mới vào SAINTS (đủ 12 cặp) rồi ghi thanh:"khóa" trong THIEP của người đó.
const SAINTS={"giuse": {"ten": "Thánh Giuse", "g": [["Khi biết Mẹ Maria mang thai, Thánh Giuse bối rối nhưng không hoảng loạn; ngài âm thầm chờ đợi và cầu nguyện, rồi Chúa soi sáng cho ngài trong giấc mơ (Mt 1,19-20).", "Mỗi khi lo lắng, tôi dừng lại vài phút để cầu nguyện và phó thác trước khi quyết định."], ["Thiên thần bảo ông Giuse đừng sợ rước Maria về nhà (Mt 1,20). Ngài đã vâng theo, dù chưa hiểu hết kế hoạch của Thiên Chúa.", "Tôi dám đón nhận điều Chúa trao cho tôi, kể cả khi chưa hiểu hết."], ["Trong ngôi nhà Nazarét, Thánh Giuse ít lời nhưng luôn lặng lẽ lo cho mọi người. Sự hiền hòa của ngài giữ cho gia đình được bình an.", "Tôi nói lời dịu dàng và làm cho không khí gia đình thêm bình an."], ["Thánh Giuse là người thợ mộc cần mẫn, lao động mỗi ngày để nuôi gia đình (Mt 13,55). Ngài biết đặt mọi nhọc nhằn nơi Chúa.", "Tôi làm việc hết mình và dành thời gian cầu nguyện để Chúa nâng đỡ tôi."], ["Khi phải đưa Hài Nhi và Mẹ trốn sang Ai Cập (Mt 2,13-14), Thánh Giuse ra đi mà không biết trước điều gì chờ mình; ngài tin Chúa là Đấng chăn dắt.", "Tôi phó thác những điều bất định của năm mới trong tay Chúa."], ["Thánh Giuse tin rằng Thiên Chúa có thể làm những điều con người không tưởng nổi, và ngài đã đón Con Thiên Chúa vào gia đình mình.", "Tôi không bỏ cuộc trước điều tưởng chừng không thể, vì Chúa vẫn đang hành động."], ["Thánh Giuse ở bên Chúa Giêsu và Mẹ Maria mỗi ngày, bảo vệ và chăm sóc Hài Nhi như một người cha.", "Tôi dành thời gian hiện diện thật sự với người thân, không chỉ ở bên mà còn biết lắng nghe."], ["Thánh Giuse không nói nhiều nhưng hành động dứt khoát: nghe lời thiên thần, ngài trỗi dậy ngay trong đêm để đưa Hài Nhi và Mẹ đi (Mt 2,14).", "Tôi xin Chúa ban sức mạnh, rồi bắt tay làm ngay một điều tốt mình đã trì hoãn."], ["Cuộc sống của Thánh Giuse ở Nazarét giản dị: lao động, gia đình, cầu nguyện. Ngài sống trọn từng ngày như một hồng ân.", "Mỗi tối, tôi tạ ơn Chúa về ít nhất một điều nhỏ bé trong ngày."], ["Thánh Giuse yêu thương bằng việc làm: lo cơm áo, che chở và dạy dỗ Chúa Giêsu. Tình yêu của ngài là sự dấn thân âm thầm.", "Mỗi ngày, tôi yêu thương bằng một việc làm cụ thể, dù nhỏ."], ["Kế hoạch của Thánh Giuse nhiều lần bị đảo lộn, từ giấc mơ đầu tiên đến cuộc trốn sang Ai Cập. Ngài vẫn tin Chúa dẫn dắt mọi chuyện.", "Khi mọi sự không như ý, tôi vẫn tin Chúa đang lo liệu điều tốt hơn."], ["Sau ba ngày lo lắng tìm kiếm, Thánh Giuse và Mẹ Maria đã gặp lại Chúa Giêsu trong Đền Thờ (Lc 2,46). Niềm vui của ngài là niềm vui có Chúa.", "Tôi chọn giữ niềm vui giản dị, nhất là khi gặp khó khăn."]]}, "madalena": {"ten": "Thánh Maria Mađalêna", "g": [["Sáng sớm ngày thứ nhất trong tuần, khi trời còn tối, Maria Mađalêna đã đến mộ Chúa (Ga 20,1). Chị đến trong nước mắt, nhưng vẫn đến và tìm Người.", "Khi lo buồn, tôi không lùi lại mà đến với Chúa trong cầu nguyện, dù chỉ vài phút mỗi sáng."], ["Giữa lúc nhiều người bỏ chạy, Maria Mađalêna vẫn đứng dưới chân thập giá (Ga 19,25). Tình yêu đã giúp chị vượt qua nỗi sợ.", "Tôi dám ở lại bên người đang gặp khó khăn, thay vì quay đi vì sợ."], ["Chúa Giêsu gọi tên chị: «Maria!» và nỗi đau trong lòng chị tan đi (Ga 20,16). Được Chúa gọi đích danh là nguồn bình an sâu xa nhất.", "Mỗi tối tôi dành một phút lặng thinh để nghe Chúa gọi tên mình và đặt mọi lo toan xuống."], ["Chúa đã giải thoát Maria Mađalêna khỏi bảy quỷ (Lc 8,2). Từ ngày ấy, chị đi theo và phục vụ Người suốt đời.", "Tôi mang những gánh nặng trong lòng đến với Chúa và xin Người cho tôi một khởi đầu mới."], ["Maria Mađalêna lặng lẽ theo Chúa Giêsu và dùng của cải của mình để giúp Người (Lc 8,2-3). Chị tin tưởng đi theo vị Mục Tử.", "Tôi tin Chúa đang dẫn tôi, nên tôi bước đi bình tâm từng ngày."], ["Sau khi Chúa chết, ai cũng nghĩ mọi sự đã hết. Nhưng Maria Mađalêna là người đầu tiên gặp Chúa Phục Sinh (Ga 20,14-16). Với Chúa, tuyệt vọng cũng có thể hóa thành niềm vui.", "Trước chuyện tưởng như bế tắc, tôi nhắc mình: với Chúa, không có gì là không thể."], ["Khi khóc bên mộ trống, Maria tưởng Chúa đã mất, nhưng Người đang đứng ngay bên cạnh chị (Ga 20,14-15). Chúa vẫn ở gần hơn ta nghĩ.", "Mỗi ngày tôi nhắc mình rằng Chúa đang ở bên tôi, kể cả những lúc tôi không nhận ra."], ["Là người phụ nữ, Maria Mađalêna đã được sai đi báo tin cho các tông đồ: «Tôi đã thấy Chúa» (Ga 20,17-18). Chị được gọi là «tông đồ của các tông đồ».", "Tôi xin Chúa thêm sức để làm một điều tốt mà tôi vẫn ngại làm."], ["Từ buổi sáng Phục Sinh, Maria Mađalêna chạy đi báo tin vui (Ga 20,18). Niềm vui gặp Chúa khiến chị không thể giữ cho riêng mình.", "Mỗi sáng tôi cảm tạ Chúa vì một ngày mới và chia sẻ một lời vui với một người."], ["Maria Mađalêna yêu mến Chúa đến mức ở lại bên Người từ thập giá đến ngôi mộ (Ga 19,25; Mc 15,47). Tình yêu của chị trung thành cả khi Người đã chết.", "Tôi chọn yêu thương cụ thể: một tin nhắn thăm hỏi, một việc nhỏ giúp người khác."], ["Quá khứ nhiều đau thương của Maria Mađalêna đã trở thành chứng từ về lòng thương xót của Chúa. Vết thương được chữa lành có thể trở nên ơn ích cho người khác.", "Tôi tin những khó khăn mình đã đi qua sẽ giúp tôi biết cảm thông với người khác."], ["Nước mắt bên mộ trống đã biến thành niềm vui khi Maria nhận ra tiếng Chúa gọi tên mình (Ga 20,16). Niềm vui Phục Sinh bắt đầu từ cuộc gặp gỡ ấy.", "Mỗi tối tôi tìm một điều để tạ ơn, để giữ niềm vui trong lòng."]]}, "maria": {"ten": "Đức Mẹ Maria", "g": [["Khi thiên thần báo tin, Mẹ Maria bối rối nhưng vẫn hỏi han, lắng nghe rồi thưa: «Này tôi là nữ tỳ của Chúa» (Lc 1,26-38).", "Trước điều chưa hiểu, tôi dừng lại cầu nguyện và thưa với Chúa: xin Chúa cứ làm."], ["Thiên thần nói với Mẹ: «Đừng sợ, hỡi Maria» (Lc 1,30). Mẹ đã tin và bước vào kế hoạch của Chúa dù chưa biết hết điều sẽ xảy ra.", "Tôi can đảm thưa «xin vâng» với những việc tốt Chúa mời gọi."], ["Sau chuyến đường vất vả đến Bêlem, Mẹ sinh con nơi nghèo hèn nhưng đầy bình an (Lc 2,6-7). Bình an không đến từ nơi chốn mà từ việc có Chúa ở cùng.", "Tôi giữ cho gia đình và chính mình một không khí hiền hòa, nhất là khi mệt mỏi."], ["Mẹ Maria chịu nhiều gian nan: đường xa, trốn sang Ai Cập, lời tiên báo lưỡi gươm đâm thâu lòng Mẹ (Lc 2,35). Thế nhưng Mẹ luôn ở gần Chúa Giêsu.", "Khi mệt mỏi, tôi tìm đến Mẹ xin Mẹ cùng cầu nguyện với tôi, và nghỉ ngơi đúng lúc."], ["Trong kinh Magnificat, Mẹ hát lên rằng Đấng Toàn Năng đã làm cho Mẹ những điều cao cả (Lc 1,46-49). Mẹ nhìn đời bằng ánh mắt biết ơn và tin Chúa chăm sóc.", "Mỗi ngày tôi nhớ lại ít nhất một ơn Chúa đã ban để tạ ơn."], ["Mẹ nghe thiên thần nói «đối với Thiên Chúa, không có gì là không thể làm được» (Lc 1,37) và Mẹ đã tin. Đức tin của Mẹ mở đường cho Chúa Cứu Thế đến với thế gian.", "Tôi dám tin và dám làm một việc tốt mà tôi từng nghĩ là quá sức."], ["Mẹ Maria đứng dưới chân thập giá cùng Con (Ga 19,25) và ở giữa các tông đồ khi họ cầu nguyện (Cv 1,14). Mẹ luôn hiện diện bên những người Mẹ thương.", "Tôi ở bên người thân khi họ cần: lắng nghe và dành thời gian cho họ."], ["Tại tiệc cưới Cana, Mẹ nói với gia nhân: «Người bảo gì, các anh cứ việc làm theo» (Ga 2,5). Mẹ chỉ cho ta biết nguồn sức mạnh thật là Chúa Giêsu.", "Tôi xin Chúa sức mạnh và cố gắng sống theo một điều Người dạy trong Tin Mừng mỗi ngày."], ["Mẹ Maria vội vã lên đường thăm bà Êlisabét, và cả hai cùng vui mừng ngợi khen Chúa (Lc 1,39-56). Gặp gỡ trong yêu thương là nguồn vui lớn.", "Tôi chủ động thăm hỏi một người thân hay người bạn lâu rồi chưa gặp."], ["Mẹ đón Tình Yêu làm người nơi lòng mình, rồi ôm Hài Nhi đặt nằm trong máng cỏ (Lc 2,7). Mẹ cho ta thấy Thiên Chúa là tình yêu rất gần gũi.", "Tôi biểu lộ tình yêu bằng những cử chỉ nhỏ: một cái ôm, một lời cảm ơn."], ["Mẹ ghi nhớ mọi điều xảy ra và suy đi nghĩ lại trong lòng (Lc 2,19). Mẹ không hiểu hết, nhưng tin rằng Chúa sẽ làm nên điều tốt đẹp.", "Khi gặp chuyện khó hiểu, tôi kiên nhẫn suy niệm và phó thác thay vì vội than phiền."], ["Mẹ cất tiếng rằng linh hồn Mẹ ngợi khen Chúa và thần trí Mẹ hớn hở vui mừng vì Thiên Chúa, Đấng cứu độ (Lc 1,46-47).", "Mỗi ngày tôi hát hoặc nghe một bài thánh ca để lòng thêm vui."]]}, "teresa": {"ten": "Thánh Têrêsa Hài Đồng Giêsu", "g": [["Thánh Têrêsa Hài Đồng Giêsu (1873-1897) dạy rằng cầu nguyện là một cái nhìn đơn sơ hướng về Chúa, là tiếng reo của con tim. Không cần lời hoa mỹ.", "Tôi cầu nguyện đơn sơ bằng chính lời của mình, vài câu mỗi sáng."], ["Thánh nữ coi mình như một hài nhi bé nhỏ, tin tưởng nơi Cha trên trời nên không sợ yếu đuối của mình. Chị gọi đó là «con đường nhỏ».", "Tôi không sợ mình nhỏ bé, vì tôi có Chúa nâng đỡ."], ["Dù đau đớn vì bệnh lao trong những tháng cuối đời, Thánh Têrêsa vẫn giữ nét mặt dịu dàng và bình an với các chị em trong dòng.", "Tôi giữ nụ cười và lời nói dịu dàng, ngay cả khi tôi mệt."], ["Thánh nữ ví như em bé nhỏ không đủ sức leo cầu thang, chỉ cần giơ tay để Cha bồng lên. Chị tin vòng tay Chúa Giêsu là «chiếc thang máy» đưa mình lên trời.", "Khi kiệt sức, tôi để Chúa nâng đỡ và dám nhờ người khác giúp."], ["Thánh Têrêsa phó thác như một em bé trong vòng tay Cha, không lo lắng về tương lai. Chị tin Chúa lo liệu cho từng ngày.", "Tôi sống từng ngày: làm tốt hôm nay và phó thác ngày mai cho Chúa."], ["Cô gái trẻ ở Lisieux dám xin vào Dòng Kín khi mới 15 tuổi, và còn xin phép trực tiếp Đức Giáo Hoàng Lêô XIII (1887). Ước mơ lớn của chị đã thành nhờ lòng tin.", "Tôi dám ấp ủ một ước mơ tốt đẹp cho năm 2027 và bắt đầu bằng một bước nhỏ."], ["Thánh Têrêsa hứa sẽ dùng thiên đàng của mình để làm điều thiện dưới đất và rắc xuống «mưa hoa hồng». Chị vẫn đồng hành với ta qua lời cầu nguyện.", "Tôi tin có người đang cầu nguyện cho tôi, và tôi cũng cầu nguyện cho người khác."], ["Không làm được việc lớn, Thánh Têrêsa làm những việc nhỏ bằng tình yêu lớn: một nụ cười, một sự nhẫn nhịn, một lời tử tế.", "Hôm nay tôi chọn làm một việc nhỏ thật chu đáo vì yêu mến."], ["Thánh Têrêsa tìm niềm vui trong những điều bình dị mỗi ngày: một cái nhìn, một nụ cười hay một lời cầu nguyện.", "Tôi chú ý một điều giản dị làm mình vui mỗi ngày và nói lời cảm ơn."], ["Sau nhiều tìm kiếm, Thánh Têrêsa nhận ra ơn gọi của mình là yêu thương ngay giữa lòng Hội Thánh. Chị biến mọi việc nhỏ thành tình yêu.", "Tôi để tình yêu dẫn dắt mọi lời nói và việc làm của mình hôm nay."], ["Chị đón nhận thử thách, kể cả những ngày tối tăm trong đức tin, và tin rằng Chúa dùng cả điều nhỏ bé lẫn đau khổ để làm nên điều tốt.", "Tôi biến một khó khăn nhỏ trong ngày thành lời dâng lên Chúa, tin rằng không có gì là vô ích."], ["Dù chỉ sống 24 năm với nhiều thử thách, Thánh Têrêsa vẫn vui tươi với tâm hồn thơ ấu. Năm 1997, Giáo Hội tôn chị làm Tiến sĩ Hội Thánh.", "Tôi vui tươi với những điều bình thường và tha thứ nhanh hơn."]]}, "ban": {"ten": "", "tit": "Một điều đẹp để sống", "g": [["Khi lo lắng, nhiều người thấy nhẹ lòng hơn nhờ dừng lại, hít thở sâu và viết ra điều mình đang lo. Đôi khi chỉ cần gọi tên nỗi lo là đã vơi đi một nửa.", "Mỗi sáng tôi dành 5 phút yên tĩnh để sắp xếp suy nghĩ trước khi bắt đầu ngày mới."], ["Can đảm không phải là không sợ, mà là vẫn bước đi dù đang sợ. Mỗi bước nhỏ về phía trước đều có giá trị.", "Tôi chọn làm một việc mình vẫn trì hoãn vì sợ, bắt đầu từ bước nhỏ nhất."], ["Bình an thường đến từ những điều giản dị: một bữa cơm ấm, một lời xin lỗi chân thành, một đêm ngủ ngon.", "Tôi nói lời dịu dàng hơn với người thân và với chính mình."], ["Biết nghỉ ngơi cũng là một cách yêu thương bản thân. Người khỏe mạnh về tinh thần sẽ đi được xa hơn.", "Tôi dành một buổi tối mỗi tuần cho riêng mình, không lo việc gì."], ["Cảm giác đủ đầy đến khi ta biết trân trọng những gì mình đang có: sức khỏe, bạn bè, một mái nhà.", "Mỗi tối tôi viết ra ba điều tôi biết ơn trong ngày."], ["Nhiều điều tưởng không thể đã thành có thể nhờ kiên trì từng chút một. Ước mơ lớn bắt đầu từ thói quen nhỏ.", "Tôi chọn một mục tiêu cho năm 2027 và làm một việc nhỏ vì mục tiêu đó mỗi tuần."], ["Biết rằng có người luôn nghĩ đến mình là món quà quý giá. Sự hiện diện đôi khi quan trọng hơn lời nói.", "Tôi dành thời gian trò chuyện với một người thân hay người bạn lâu chưa liên lạc."], ["Sức mạnh thật sự đến từ những người đứng cạnh ta và từ những giá trị ta chọn sống. Ai cũng cần một chỗ dựa để vững vàng.", "Tôi mạnh dạn nhờ giúp đỡ khi cần, và sẵn lòng giúp người khác."], ["Niềm vui không cần đợi đến dịp đặc biệt. Một tách trà ngon, một buổi sáng nắng đẹp cũng đủ làm một ngày tuyệt vời.", "Hôm nay tôi chú ý và tận hưởng ít nhất một điều nhỏ xinh."], ["Tình yêu thể hiện qua việc làm: lắng nghe, chia sẻ, có mặt khi người khác cần.", "Mỗi tuần tôi làm một việc tử tế mà không cần ai biết đến."], ["Những điều khó khăn đã qua thường dạy ta nhiều nhất. Nhìn lại, ta thấy mình đã mạnh mẽ hơn mình tưởng.", "Khi gặp chuyện khó, tôi tự hỏi: mình có thể học được gì từ điều này?"], ["Niềm vui lan tỏa rất nhanh. Một nụ cười chân thành có thể làm bừng sáng ngày của người khác.", "Tôi mỉm cười và chào hỏi những người tôi gặp mỗi ngày."]]}};
let cur=null;
let SAINT=null;const saintOf=()=>SAINT||SAINTS.ban;
const BLESS=["Chúc bạn bước vào năm mới với trái tim nhẹ nhõm: có Chúa lo, bạn cứ bình an.", "Chúc bạn năm 2027 can đảm bước tới, vì Hài Nhi Giêsu luôn đồng hành.", "Chúc bạn một Giáng Sinh ngập tràn bình an và một năm mới êm ái trong gia đình.", "Chúc bạn tìm được những phút nghỉ ngơi bên Chúa sau một năm vất vả.", "Chúc bạn một năm đủ đầy, được Chúa chăn dắt trên từng bước đường.", "Chúc bạn dám mơ ước lớn trong năm 2027, vì với Chúa không gì là không thể.", "Chúc bạn không bao giờ thấy cô đơn: Chúa Hài Đồng ở với bạn mỗi ngày.", "Chúc bạn đủ sức mạnh để hoàn thành mọi dự định của năm mới.", "Chúc bạn mỗi sáng thức dậy đều thấy mình được tặng thêm một ngày vui.", "Chúc bạn yêu thương và được yêu thương thật nhiều trong mùa Giáng Sinh này.", "Chúc bạn tin rằng mọi điều xảy ra trong năm mới rồi sẽ trở nên ơn lành.", "Chúc bạn luôn tươi vui trong Chúa, Giáng Sinh này và suốt năm 2027."];
// Quà trong hộp: đổi ảnh bằng cách thay "img" (PNG/URL), đổi tên "n" và lời nhắn "m" tùy ý. Có thể thêm/bớt hộp.
const GIFTS=[{"n": "Một chiếc laptop", "m": "Để bạn viết tiếp những ước mơ, hoàn thành mọi dự định và làm việc thật nhẹ nhàng trong năm 2027.", "img": "images/anh-15.png"}, {"n": "Một đôi tai nghe", "m": "Để mỗi ngày bạn có những giai điệu bình an bên tai, và nghe được tiếng Chúa thì thầm trong thinh lặng.", "img": "images/anh-16.png"}, {"n": "Một chiếc điện thoại", "m": "Để bạn luôn giữ liên lạc với những người thân yêu, và mình có thể gửi bạn lời hỏi thăm mỗi ngày.", "img": "images/anh-17.svg"}, {"n": "Một chiếc đồng hồ thông minh", "m": "Để bạn chăm sóc sức khỏe thật tốt, và mỗi lần xem giờ lại nhớ dành vài phút cho Chúa.", "img": "images/anh-18.svg"}, {"n": "Lời cầu nguyện mỗi ngày", "m": "Mình hứa sẽ thắp lên một ngọn nến và cầu nguyện cho bạn mỗi ngày trong năm 2027.", "img": "images/anh-19.png"}, {"n": "Một cuốn Kinh Thánh nhỏ", "m": "Để mỗi sáng bạn có một câu Lời Chúa làm động lực, và mình sẽ cùng đọc với bạn.", "img": "images/anh-20.png"}, {"n": "Một chuỗi Mân Côi", "m": "Mình sẽ dâng một chục kinh Mân Côi cho bạn, để Mẹ Maria gìn giữ bạn suốt năm mới.", "img": "images/anh-21.png"}, {"n": "Một quyển sách hay", "m": "Mình tặng bạn một quyển sách hay, để mỗi tối bạn có vài phút bình yên bên những trang giấy.", "img": "images/anh-22.svg"}, {"n": "Một cây thông nhỏ", "m": "Mình tặng bạn một cây thông nhỏ, để góc nhà bạn luôn lung linh ánh đèn và ấm áp không khí Giáng Sinh.", "img": "images/anh-23.svg"}];
const BOXC=[["#b32a3b","#e8c36a"],["#1d3f8f","#e6edff"],["#1f7a4a","#ffd7d7"],["#9a6b12","#fff3c4"],["#6b3fa0","#ffe0f0"],["#c2527a","#fff3c4"],["#117a8b","#fff3c4"],["#d9662b","#fff7e0"],["#3d4a8f","#ffd9a8"],["#2f8f5b","#ffe9a8"],["#1c6fb5","#fff3c4"],["#8f2d56","#ffe0c2"]];
const MOTIV=[["Mùa Giáng Sinh nhắc ta rằng điều đẹp nhất thường bắt đầu thật nhỏ bé, như một Hài Nhi nằm trong máng cỏ. Đừng xem thường những khởi đầu nhỏ của bạn.","Mỗi ngày mình làm một việc nhỏ hướng tới mục tiêu lớn."],["Sau đêm dài nhất luôn là bình minh. Khó khăn của năm cũ rồi sẽ trở thành kinh nghiệm quý cho năm mới.","Mình biết ơn bài học của năm cũ và mang nó theo vào năm 2027."],["Bạn không cần phải hoàn hảo mới được bắt đầu, chỉ cần dám bước bước đầu tiên.","Mình bắt đầu ngay một điều đã trì hoãn từ lâu."],["Ánh sao Bê-lem không xóa hết bóng tối, nhưng đủ để dẫn đường. Bạn cũng có thể là một ánh sáng nhỏ cho người khác.","Mỗi tuần mình gửi một lời động viên đến ai đó."],["Sức mạnh thật sự nằm ở sự kiên trì mỗi ngày, không phải ở vài khoảnh khắc bùng nổ.","Mình giữ một thói quen tốt suốt 21 ngày đầu năm."],["Hạnh phúc không ở đâu xa: đó là bữa cơm ấm, một cái ôm, một người nhớ đến bạn.","Mình dành thời gian thật sự cho những người mình thương."],["Mỗi lần vấp ngã là một cơ hội để bạn đứng dậy vững vàng hơn.","Khi thất bại, mình cho phép bản thân nghỉ một chút rồi đứng lên."],["Bạn đã đi qua biết bao ngày tưởng chừng không qua nổi, và bạn vẫn ở đây. Hãy tự hào về điều đó.","Mình viết ra ba điều mình đã làm được trong năm qua."],["Cho đi là cách nhận lại nhiều nhất. Giáng Sinh là mùa của những trái tim rộng mở.","Mỗi tháng mình làm một việc tốt thầm lặng."],["Ước mơ lớn được xây từ những viên gạch nhỏ. Đừng so với ai, hãy tốt hơn chính mình của hôm qua.","Mình đặt một mục tiêu rõ ràng cho quý đầu tiên của năm 2027."],["Đừng đợi mọi thứ hoàn hảo mới hạnh phúc. Niềm vui có thể bắt đầu ngay hôm nay, từ chính những gì bạn đang có.","Mỗi tối mình ghi lại một điều khiến mình mỉm cười."],["Năm mới là một trang giấy trắng và bạn là người cầm bút. Hãy viết nên câu chuyện mà mình tự hào.","Mình viết ra ba mong ước cho năm 2027 và đặt ở nơi dễ thấy."]];
MOTIV.push(["Mỗi ngày thức dậy là một món quà. Hãy mở nó ra bằng nụ cười và lòng biết ơn.","Mỗi sáng mình nói một lời cảm ơn trước khi bắt đầu ngày mới."]);
// Lời chúc theo cách xưng hô (Con chúc Bố / Em chúc chị Hạnh / Anh chúc em / Chúc bạn)
function bless(i){let t=BLESS[i]||'';if(!R)return t;let first=true;
 t=t.replace(/^Chúc /,R.me+' chúc ');
 return t.replace(/(?<![\p{L}])bạn(?![\p{L}])/gu,()=>{if(first){first=false;return XH}return R.xs(SH)})}
// Đổi "bạn/mình" trong lời nhắn quà theo xưng hô của người nhận khi hồi âm
const capF=t=>t.charAt(0).toUpperCase()+t.slice(1);
function pr(t){if(!R)return t;
 return t.replace(/(?<![\p{L}])bạn(?![\p{L}])/gu,R.you).replace(/(?<![\p{L}])Mình(?![\p{L}])/gu,capF(R.self)).replace(/(?<![\p{L}])mình(?![\p{L}])/gu,R.self)}
function draw(){const i=Math.floor(Math.random()*VERSES.length),S=saintOf(),g=S.g[i]||S.g[0];cur=VERSES[i];
 $('bl').innerHTML='<b>Lời chúc:</b> '+bless(i);
 if(MODE==='chuc'){const m=MOTIV[i]||MOTIV[0];
  $('rv').hidden=false;$('rr').hidden=false;$('rv').textContent=cur[0];$('rr').textContent=cur[1];$('tore').hidden=true;
  $('sn').textContent='Động lực cho Giáng Sinh và năm mới';$('sg').textContent=m[0];$('sq').textContent='Quyết tâm cho năm 2027: '+m[1];
  $('gp').textContent='Lời Chúa Hài nhi Giêsu gửi riêng cho '+XH+' trong Giáng Sinh và năm 2027:'}
 else{
  $('rv').hidden=false;$('rr').hidden=false;$('tore').hidden=!GIFTOK;
  $('rv').textContent=cur[0];$('rr').textContent=cur[1];$('sn').textContent=S.tit||('Gương nhân đức: '+S.ten);$('sg').textContent=g[0];$('sq').textContent='Quyết tâm cho năm 2027: '+g[1];
  $('gp').textContent='Lời Chúa Hài nhi Giêsu gửi riêng cho '+XH+' trong Giáng Sinh và năm 2027:'}
 $('res').hidden=false}
function roll(){const g=$('gift');g.classList.remove('shk');void g.offsetWidth;g.classList.add('shk');sfxTinkle();setTimeout(()=>{draw();sfxReveal()},800)}
// ----- Hộp quà hồi âm -----
let pick=null;
function buildBoxes(){
 pick=null;spinning=false;$('gres').hidden=true;$('tip').textContent='';$('gh').hidden=false;
 const box=$('gifts');box.className='wheelw';box.innerHTML='';
 const n=GIFTS.length,step=360/n,R0=150,pt=(deg,r)=>{const a=(deg-90)*Math.PI/180;return[(160+r*Math.cos(a)).toFixed(2),(160+r*Math.sin(a)).toFixed(2)]};
 let sv='<svg viewBox="0 0 320 320" aria-hidden="true"><g id="wheel">';
 GIFTS.forEach((g,i)=>{const c=BOXC[i%BOXC.length],a0=i*step-step/2,a1=i*step+step/2,p0=pt(a0,R0),p1=pt(a1,R0),m=pt(i*step,98);
  sv+=`<path d="M160 160L${p0}A${R0} ${R0} 0 0 1 ${p1}Z" fill="${c[0]}" stroke="#e8c36a" stroke-width="2"/>`+
   `<image href="${g.img}" x="${m[0]-27}" y="${m[1]-27}" width="54" height="54" transform="rotate(${i*step} ${m[0]} ${m[1]})"/>`});
 sv+='<circle cx="160" cy="160" r="152" fill="none" stroke="#b8963c" stroke-width="6"/></g></svg>';
 box.innerHTML=sv+'<i class="wpin"></i><button type="button" class="wgo" id="wgo">GO</button>';
 $('wgo').onclick=spinWheel}
let spinning=false,wrot=0;
function spinWheel(){
 if(spinning||pick)return;spinning=true;$('gh').hidden=true;
 const n=GIFTS.length,step=360/n,t=Math.floor(Math.random()*n),w=$('wheel'),dur=5200;
 const jit=(Math.random()-.5)*step*.6;
 wrot=Math.ceil(wrot/360)*360+360*5+(360-t*step)+jit;
 w.style.transition=`transform ${dur}ms cubic-bezier(.12,.6,.1,1)`;w.style.transform=`rotate(${wrot}deg)`;
 let last=-1;const t0=performance.now();
 (function tick(){const m=getComputedStyle(w).transform;if(m&&m!=='none'){const v=m.match(/matrix\(([^)]+)\)/);if(v){const q=v[1].split(',').map(Number);let d=Math.atan2(q[1],q[0])*180/Math.PI;d=(d+360)%360;const k=Math.floor((d+step/2)/step);if(k!==last){if(last>=0)sfxSpin();last=k}}}
  if(performance.now()-t0<dur)requestAnimationFrame(tick)})();
 setTimeout(()=>{spinning=false;openBox(null,GIFTS[t])},dur+150)}
function giftMsg(g){
 const v=cur?cur[0]:'',r=cur?cur[1]:'';
 if(!R)return `🎄 Mình là ${NAME||'một người bạn'}, mình đã mở thiệp của bạn!\n🎁 Món quà Hài nhi Giêsu gợi ý để mình tặng bạn: ${g.n}!\n${g.m}\n\n📖 Lời Chúa mình nhận được từ Hài nhi Giêsu: “${v}” (${r}).\n\nChúc bạn một Giáng Sinh an lành và năm 2027 thật bình an! 🎄`;
 return `🎄 ${R.who(SH)} đã mở thiệp của ${R.you} rồi!\n🎁 Món quà Hài nhi Giêsu gợi ý để ${R.self} tặng ${R.you}: ${g.n}!\n${pr(g.m)}\n\n📖 Lời Chúa ${R.self} nhận được từ Hài nhi Giêsu: “${v}” (${r}).\n\n${capF(R.self)} chúc ${R.you} một Giáng Sinh an lành và năm 2027 thật bình an! 🎄`}
function openBox(b,g){
 if(pick)return;pick=g;
 $('gifts').classList.add('done');$('wgo').disabled=true;sfxTinkle();setTimeout(sfxReveal,350);
 $('gimg').src=g.img;$('gn').textContent=g.n;$('gm').textContent=pr(g.m);$('gh').hidden=true;
 const msg=giftMsg(g);$('rs').href='sms:0349336615?&body='+encodeURIComponent(msg);$('rs').dataset.msg=$('rm').dataset.msg=$('rz').dataset.msg=msg;
 setTimeout(()=>{$('gres').hidden=false;$('gres').scrollIntoView({behavior:'smooth',block:'nearest'})},700)}
['rm','rz','rs'].forEach(id=>$(id).addEventListener('click',async()=>{sfxSend();const m=$(id).dataset.msg;if(!m)return;
 const ok=await copyText(m);$('tip').textContent=id==='rs'?'':(ok?'Đã sao chép lời nhắn. Hãy dán vào khung chat để gửi cho người ấy nhé 💌':'')}));
$('gagain').onclick=buildBoxes;
const TT={pa:'Hài nhi Giêsu gửi quà cho bạn',pb:'Gợi ý quà tặng người ấy'};
const step=p=>{$('pa').classList.toggle('on',p==='pa');$('pb').classList.toggle('on',p==='pb');$('sh2').textContent=TT[p];if(p==='pb')buildBoxes()};
$('tore').onclick=()=>step('pb');$('back').onclick=()=>step('pa');
