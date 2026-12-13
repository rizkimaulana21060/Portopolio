/* ===== EDIT BAGIAN INI: semua isi portofolio ada di sini ===== */
const DATA = {
  name: "Muhammad Rizki Maulana",
  intro: "Sebagai mahasiswa Teknik Informatika Universitas Sebelas April (UNSAP), aku berfokus pada pengembangan teknologi yang tidak hanya fungsional, tetapi juga menghadirkan pengalaman digital yang menarik dan berdampak.",
  education: [
    {logo:"U", title:"Universitas Sebelas April", sub:"Teknik Informatika | Fakultas Teknologi Informasi", year:"2025 – Sekarang"},
    {logo:"S", title:"SMK Guna Dharma Nusantara", sub:"Jurusan Teknik Komputer dan Jaringan", year:"2022 – 2025"},
  ],
  experience: [
    {logo:"T", title:"UKM Tahu Ngoding", sub:"Unit Kegiatan Mahasiswa", year:"2026- Sekarang"},
    {logo:"T", title:"ShoopeFood", sub:"Driver Food dan SPX", year:"2025- Sekarang"},
  ],
  projects: [
    {title:"Website Portofolio", desc:"Situs portofolio pribadi dengan efek bintang, petir, dan crosshair pada foto.", tags:["HTML","CSS","JavaScript"], g:"linear-gradient(135deg,#2563ff,#02040c)", link:"https://portopolio-mrizkim.netlify.app"},
    {title:"Laporan Sumedang", desc:"Platform web interaktif berbasis pengaduan masyarakat untuk menampung keresahan warga Kabupaten Sumedang terkait fasilitas umum, seperti jalan rusak/berlubang dan penerangan jalan umum (PJU).", tags:["HTML","CSS","JavaScript"], g:"linear-gradient(135deg,#059669,#052e24)", link:"https://laporan-sumedang.netlify.app"},
    {title:"Catatan Keperawatan", desc:"Sistem Pendaftaran Pasien dan Rekam Medis Keperawatan Aplikasi web yang membantu perawat mendaftarkan pasien baru, mencatat rekam medis, dan mengatur jadwal obat dengan cepat. Perawat hanya mengetik nama pasien, sedangkan data lain dipilih lewat tombol ceklis. Data tersinkron secara langsung antar perawat. Sistem ini beta karna yang aslinya saya buat awal masuk harus login menggunakan gmail yang saya bikin agar, yang meng akses tersebut hanya pegawai", tags:["HTML","CSS","JavaScript"], g:"linear-gradient(135deg,#059669,#052e24)", link:"https://perawat.netlify.app"}
  ],  
  certificates: [],   /* belum ada. Contoh isi: {t:"CERTIFICATE", s:"of Completion", name:"Nama Kamu", d:"Judul sertifikat", th:"dark"} (th: dark | blue | cream) */
  awards: [],         /* belum ada. Format isinya sama dengan certificates */
  tech: ["HTML","CSS","Java","Python"],
  links: [
    {n:"TikTok", s:"_kii2106", c:"#000000", i:"TT", href:"https://www.tiktok.com/@_kii2106"},
    {n:"Instagram", s:"@2106.rizkii", c:"linear-gradient(45deg,#f9a03f,#e1306c,#7a3cc9)", i:"IG", href:"https://www.instagram.com/2106.rizkii?cplk=anBpN2xpbGg4cHZ4"},
    {n:"Github", s:"@rizkimaulana2106", c:"#24292f", i:"GH", href:"https://github.com/rizkimaulana21060"}
  ]
};
/* ============================================================ */

const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
const ls={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v);return true}catch(e){return false}}};
const el=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const toast=(m)=>{const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove("on"),3200)};

/* ---- isi konten ---- */
$$("[data-bind=name]").forEach(e=>e.textContent=DATA.name);
$$("[data-bind=intro]").forEach(e=>e.textContent=DATA.intro);
$("#yr").textContent=new Date().getFullYear();
const itemHTML=i=>`<div class="logo">${esc(i.logo)}</div><div><b>${esc(i.title)}</b><small>${esc(i.sub)}</small>${i.year?`<em>${esc(i.year)}</em>`:""}</div>`;
DATA.education.forEach(i=>$("#edu").append(el("div","card item",itemHTML(i))));
DATA.experience.forEach(i=>$("#exp").append(el("div","card item",itemHTML(i))));

DATA.projects.forEach(p=>{
  const c=el("article","card proj",`<div class="shot" style="--g:${p.img?`url(${esc(p.img)}) center/cover`:p.g}">${p.img?"":esc(p.title.split(" ").map(w=>w[0]).slice(0,2).join(""))}</div>
  <div class="body"><h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p><div class="tags">${p.tags.map(t=>`<span>${esc(t)}</span>`).join("")}</div><a href="${esc(p.link)}">Lihat proyek →</a></div>`);
  $("#p-projects").append(c);
});
const THEMES={
  dark:{bg:"linear-gradient(145deg,#1b1b1f,#0c0c10)",tc:"#e0b04e",nc:"#fff",bd:"#e0b04e"},
  blue:{bg:"linear-gradient(145deg,#f4f8ff,#cfe0fb)",tc:"#1c3a7a",nc:"#0d2150",bd:"#4f78c9"},
  cream:{bg:"linear-gradient(145deg,#f7edcf,#e6d49c)",tc:"#6b5320",nc:"#3d2e0c",bd:"#a88a3a"}
};
const mkCert=c=>{const t=THEMES[c.th];const n=el("div","cert",`<div class="t">${esc(c.t)}</div><div class="s">${esc(c.s)}</div><div class="nm">${esc(c.name)}</div><div class="d">${esc(c.d)}</div>`);
  n.style.cssText=`background:${t.bg};--tc:${t.tc};--nc:${t.nc};--bd:${t.bd}`;return n};
const emptyMsg=(box,txt)=>box.append(el("div","card empty",`<b>${txt}</b><small>Akan ditambahkan setelah ada.</small>`));
DATA.certificates.forEach(c=>$("#p-certs").append(mkCert(c)));
DATA.awards.forEach(c=>$("#p-awards").append(mkCert(c)));
if(!DATA.certificates.length)emptyMsg($("#p-certs"),"Belum ada sertifikat");
if(!DATA.awards.length)emptyMsg($("#p-awards"),"Belum ada penghargaan");
DATA.tech.forEach(n=>$("#p-tech").append(el("div","card tech",`<b>${esc(n)}</b>`)));
DATA.links.forEach(l=>{const a=el("a","",`<i style="--c:${l.c};background:${l.c}">${l.i}</i><div><b>${esc(l.n)}</b><small>${esc(l.s)}</small></div>`);a.href=l.href;a.target="_blank";a.rel="noopener";$("#find").append(a)});

/* ---- stat cards ---- */
const ICON={
  projects:'<path d="m8 7-5 5 5 5M16 7l5 5-5 5"/>',
  certs:'<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 8 5-3 5 3-1.5-8"/>',
  awards:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3"/>'};
[["projects",DATA.projects.length,"PROJECTS","Innovative solutions crafted"],
 ["certs",DATA.certificates.length,"CERTIFICATES","Skills validated"],
 ["awards",DATA.awards.length,"AWARDS","Achievements earned"]].forEach(([k,n,t,s])=>{
  const b=el("button","card stat",`<div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${ICON[k]}</svg></div><div class="num" data-to="${n}">0</div><b>${t}</b><small>${s}</small>`);
  b.type="button";b.onclick=()=>gotoTab(k);$("#stats").append(b);
});
let counted=false;
function countUp(){if(counted)return;counted=true;$$(".num").forEach(e=>{const to=+e.dataset.to;let v=0;const step=()=>{v++;e.textContent=v;if(v<to)setTimeout(step,reduce?0:120)};if(to)step()})}

/* ---- tabs ---- */
function gotoTab(k,scroll=true){
  $$(".tab").forEach(t=>t.setAttribute("aria-selected",String(t.id==="t-"+k)));
  ["projects","certs","awards","tech"].forEach(n=>$("#p-"+n).hidden=n!==k);
  if(scroll)$("#portfolio").scrollIntoView({behavior:reduce?"auto":"smooth"});
}
$$(".tab").forEach(t=>t.onclick=()=>gotoTab(t.id.slice(2),false));
$$("[data-goto]").forEach(a=>a.addEventListener("click",()=>gotoTab(a.dataset.goto==="projects"?"projects":a.dataset.goto,false)));

/* ---- foto: crosshair mengungkap gambar kedua ---- */
(()=>{
  const ph=$("#photo"),alt=$("#alt"),xh=$("#xhair");
  const SHOW_CROSSHAIR=false; // true = crosshair tampil, false = disembunyikan
  if(!SHOW_CROSSHAIR){ph.style.cursor="default";xh.style.display="none"}
  let tx=0,ty=0,cx=0,cy=0,r=0,tr=0,run=false,inside=false;
  const R=()=>Math.max(90,ph.getBoundingClientRect().width*0.42);
  function loop(){
    const k=reduce?1:.2;cx+=(tx-cx)*k;cy+=(ty-cy)*k;r+=(tr-r)*(reduce?1:.14);
    const b=ph.getBoundingClientRect();
    alt.style.setProperty("--mx",(cx-b.left)+"px");alt.style.setProperty("--my",(cy-b.top)+"px");alt.style.setProperty("--r",r.toFixed(1)+"px");
    xh.style.transform=`translate(${tx}px,${ty}px)`;
    if(inside||r>.5||Math.abs(tx-cx)>.5||Math.abs(ty-cy)>.5)requestAnimationFrame(loop);else run=false;
  }
  const kick=()=>{if(!run){run=true;requestAnimationFrame(loop)}};
  const move=e=>{tx=e.clientX;ty=e.clientY;if(!inside){inside=true;cx=tx;cy=ty;xh.classList.add("on","lock");tr=R()}kick()};
  const leave=()=>{inside=false;tr=0;xh.classList.remove("on","lock");kick()};
  ph.addEventListener("pointerenter",move);
  ph.addEventListener("pointermove",move);
  ph.addEventListener("pointerleave",leave);
  ph.addEventListener("pointercancel",leave);
  ph.addEventListener("pointerup",e=>{if(e.pointerType==="touch")setTimeout(leave,900)});
  addEventListener("resize",()=>{if(inside)tr=R()});
  addEventListener("scroll",()=>{if(inside)kick()},{passive:true});
})();

/* ---- nav: slider, maskot, scrollspy ---- */
const links=$$("#pill a"), slider=$("#slider"), mascot=$("#mascot"), pill=$("#pill");
function place(a){
  const pr=pill.getBoundingClientRect(), r=a.getBoundingClientRect();
  slider.style.width=r.width+"px";slider.style.transform=`translateX(${r.left-pr.left}px)`;
  mascot.style.transform=`translateX(${r.left-pr.left+r.width/2}px)`;
  links.forEach(l=>l.classList.toggle("on",l===a));
}
let activeLink=links[0];
function spy(){
  const y=scrollY+Math.min(innerHeight*0.35,280);let cur=links[0];
  links.forEach(l=>{const s=document.getElementById(l.dataset.s);if(s&&s.offsetTop<=y)cur=l});
  if(scrollY<80)cur=links[0];  /* paling atas = selalu Home */
  if(innerHeight+scrollY>=document.body.scrollHeight-4)cur=links[links.length-1];
  if(cur!==activeLink){activeLink=cur;place(cur)}
}
addEventListener("scroll",spy,{passive:true});
addEventListener("resize",()=>place(activeLink));
document.fonts&&document.fonts.ready.then(()=>place(activeLink));
place(activeLink);spy();
addEventListener("pointermove",e=>{
  const r=mascot.getBoundingClientRect(),dx=e.clientX-(r.left+15),dy=e.clientY-(r.top+15),d=Math.hypot(dx,dy)||1,k=Math.min(3,d/40);
  $$(".eye",mascot).forEach(p=>p.style.transform=`translate(${dx/d*k}px,${dy/d*k}px)`);
},{passive:true});

/* ---- komentar (disimpan di browser ini saja) ---- */
const KEY="portfolio-comments-v1";
const ago=ts=>{const s=(Date.now()-ts)/1000;if(s<60)return"baru saja";if(s<3600)return Math.floor(s/60)+"m ago";if(s<86400)return Math.floor(s/3600)+"h ago";return Math.floor(s/86400)+"d ago"};
let comments=[];
try{comments=JSON.parse(ls.get(KEY)||"null")}catch(e){}
if(!Array.isArray(comments))comments=[];
comments=comments.filter(c=>!String(c.n||"").startsWith("Contoh"));
function renderComments(){
  $("#cCount").textContent=`(${comments.length})`;
  const box=$("#comments");box.innerHTML="";
  comments.forEach(c=>{
    const n=el("div","cm");
    const av=el("div","av");
    if(c.img){const im=new Image();im.alt="";im.src=c.img;av.append(im)}else av.textContent=(c.n||"?")[0].toUpperCase();
    const b=el("div");const top=el("div","top");const nm=el("b");nm.textContent=c.n;const tm=el("time");tm.textContent=ago(c.ts);top.append(nm,tm);
    const p=el("p");p.textContent=c.t;b.append(top,p);n.append(av,b);box.append(n);
  });
}
renderComments();
let photoData=null;
$("#cPhoto").onchange=e=>{
  const f=e.target.files[0],h=$("#cHint");h.className="hint";h.textContent="";photoData=null;
  if(!f){$("#cPhotoLbl").textContent="Choose Profile Photo";return}
  if(f.size>5*1024*1024){h.className="hint err";h.textContent="Ukuran foto maksimal 5MB.";e.target.value="";return}
  const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{
    const c=document.createElement("canvas");c.width=c.height=72;const x=c.getContext("2d"),s=Math.min(im.width,im.height);
    x.drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,72,72);photoData=c.toDataURL("image/jpeg",.8);$("#cPhotoLbl").textContent=f.name};im.src=r.result};r.readAsDataURL(f);
};
$("#comForm").addEventListener("submit",e=>{
  e.preventDefault();const h=$("#cHint"),n=$("#cName").value.trim(),t=$("#cText").value.trim();
  if(!n||!t){h.className="hint err";h.textContent="Nama dan komentar wajib diisi.";return}
  comments.unshift({n,t,ts:Date.now(),img:photoData});
  if(!ls.set(KEY,JSON.stringify(comments)))toast("Komentar tampil, tapi tidak bisa disimpan di browser ini.");
  renderComments();$("#cName").value=$("#cText").value="";$("#cPhoto").value="";photoData=null;$("#cPhotoLbl").textContent="Choose Profile Photo";
  h.className="hint";h.textContent="Komentar ditambahkan.";
});
setInterval(renderComments,60000);

/* ---- form pesan: belum ada server, jadi hanya validasi ---- */
const FORM_URL="https://formspree.io/f/mppdpaok";  /* tempel link Formspree kamu di sini, contoh: "https://formspree.io/f/abcdwxyz" */
async function sendMessage(payload){
  if(!FORM_URL)return false;
  try{
    const r=await fetch(FORM_URL,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(payload)});
    if(r.ok){$("#mName").value=$("#mMail").value=$("#mText").value="";}
    return r.ok;
  }catch(e){return false}
}
$("#msgForm").addEventListener("submit",async e=>{
  e.preventDefault();const h=$("#mHint");h.className="hint";
  const p={name:$("#mName").value.trim(),email:$("#mMail").value.trim(),text:$("#mText").value.trim()};
  if(!p.name||!/^\S+@\S+\.\S+$/.test(p.email)||!p.text){h.className="hint err";h.textContent="Isi nama, email yang valid, dan pesan.";return}
  const ok=await sendMessage(p);
  h.textContent=ok?"Pesan terkirim. Terima kasih!":"Pesan belum terkirim: formulir ini belum tersambung ke server.";
  if(!ok)h.className="hint err";
});

/* ---- latar bintang ---- */
const sc=$("#stars"),sx=sc.getContext("2d");let stars=[],shoot=null,mx=0,my=0;
function sizeStars(){const d=Math.min(devicePixelRatio||1,2);sc.width=innerWidth*d;sc.height=innerHeight*d;sx.setTransform(d,0,0,d,0,0);
  stars=Array.from({length:Math.round(innerWidth*innerHeight/6500)},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.3+.3,z:Math.random()*.8+.2,p:Math.random()*6.28,s:Math.random()*.02+.005}))}
sizeStars();addEventListener("resize",sizeStars);
addEventListener("pointermove",e=>{mx=(e.clientX/innerWidth-.5);my=(e.clientY/innerHeight-.5)},{passive:true});
function drawStars(){
  sx.clearRect(0,0,innerWidth,innerHeight);
  for(const s of stars){s.p+=s.s;const a=.35+.65*Math.abs(Math.sin(s.p));sx.globalAlpha=a*s.z;sx.fillStyle="#fff";
    sx.beginPath();sx.arc(s.x-mx*14*s.z,s.y-my*14*s.z,s.r,0,6.283);sx.fill()}
  sx.globalAlpha=1;
  if(!shoot&&Math.random()<.004)shoot={x:Math.random()*innerWidth,y:Math.random()*innerHeight*.4,l:0};
  if(shoot){shoot.l+=14;const g=sx.createLinearGradient(shoot.x,shoot.y,shoot.x-shoot.l,shoot.y-shoot.l*.5);
    g.addColorStop(0,"rgba(255,255,255,.9)");g.addColorStop(1,"rgba(255,255,255,0)");sx.strokeStyle=g;sx.lineWidth=1.5;sx.beginPath();
    sx.moveTo(shoot.x+shoot.l*.7,shoot.y+shoot.l*.35);sx.lineTo(shoot.x+shoot.l*.7-Math.min(shoot.l,120),shoot.y+shoot.l*.35-Math.min(shoot.l,120)*.5);sx.stroke();
    if(shoot.l>600)shoot=null}
  if(!reduce)requestAnimationFrame(drawStars)
}
drawStars();

/* ---- loader: logo R + nama Rizki (urutan waktu mengikuti animasi di CSS) ---- */
function finishLoad(){
  const L=$("#loader");
  L.classList.add("out");                                   // 1) cahaya membesar
  setTimeout(()=>{L.classList.add("done");document.body.classList.add("enter")},500); // 2) loader memudar, halaman masuk
  setTimeout(()=>{L.remove();countUp()},1400);              // 3) hapus loader, angka statistik naik
}
if(reduce){$("#loader").remove();countUp()}else setTimeout(finishLoad,4400);
