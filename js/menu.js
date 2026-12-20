(function(){
const $=id=>document.getElementById(id);
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const fmt=n=>Number(n).toLocaleString("en-US");
const norm=s=>String(s||"").toLowerCase().replace(/[\u064B-\u065F\u0640]/g,"").replace(/[أإآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه");
let M=null,TYPE="all",FILT="all",Q="";
const typeOf=c=>c.type==="drink"?"drink":"food";
const vis=()=>M.categories.filter(c=>TYPE==="all"||typeOf(c)===TYPE);
function chips(){const t=$("tabList");t.innerHTML="";
  [["all","الكل"],...vis().map(c=>[c.id,c.ar])].forEach(([id,n])=>{const b=el("button",id===FILT?"on":"",n);b.onclick=()=>{FILT=id;chips();draw()};t.appendChild(b)})}
function draw(){
  const box=$("menu");box.innerHTML="";let any=false;
  vis().forEach(c=>{
    if(FILT!=="all"&&c.id!==FILT)return;
    const its=c.items.filter(i=>!Q||norm(i.ar+" "+(i.en||"")+" "+(i.d||"")).includes(Q));if(!its.length)return;any=true;
    const s=el("section","cat");const h=el("div","chead");h.append(el("h2",null,c.ar),el("span","fr2",c.en||""));s.appendChild(h);
    const ul=el("ul","items");
    its.forEach(it=>{const li=el("li",it.a===false?"sold":"");
      if(it.img){const im=el("img","thumb");im.src=it.img+"?v="+(it.v||0);im.alt=it.ar;im.loading="lazy";li.appendChild(im)}
      const n=el("div","n"),l=el("div","l");l.append(el("b",null,it.ar),el("span","fr2",it.en||""));n.appendChild(l);if(it.d)n.appendChild(el("p","d",it.d));
      const p=el("div","p");
      if(it.a===false)p.appendChild(el("small",null,"غير متوفر"));else if(it.p){p.appendChild(el("b",null,fmt(it.p)));p.appendChild(el("small",null,M.currency||""))}
      li.append(n,el("i","dots"),p);ul.appendChild(li)});
    s.appendChild(ul);box.appendChild(s)});
  if(!any)box.appendChild(el("p","load","لا توجد نتائج مطابقة."));
}
fetch("menu.json?t="+Date.now(),{cache:"no-store"}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(m=>{M=m;$("note").textContent=m.note||"";chips();draw()})
.catch(()=>{$("menu").innerHTML="";$("menu").appendChild(el("p","load","تعذّر تحميل القائمة. حدّث الصفحة."))});
$("q").addEventListener("input",e=>{Q=norm(e.target.value.trim());if(M)draw()});
document.querySelectorAll("#seg button").forEach(b=>b.onclick=()=>{TYPE=b.dataset.t;FILT="all";document.querySelectorAll("#seg button").forEach(x=>x.classList.toggle("on",x===b));if(M){chips();draw()}});
if(typeof CAFE!=="undefined"){
  $("addr").textContent=CAFE.address||"";
  if(CAFE.hours){$("hours").textContent=CAFE.hours;$("hours").hidden=false}
  if(CAFE.map){const a=$("mapBtn");a.href=CAFE.map;a.hidden=false}
  if(CAFE.phone){const p=CAFE.phone.replace(/\D/g,"");$("tel").textContent=CAFE.phoneShow||("+"+p);$("tel").hidden=false;
    const w=$("waBtn");w.href="https://wa.me/"+p;w.hidden=false;const c=$("callBtn");c.href="tel:+"+p;c.hidden=false}
}
/* الموسيقى: تبدأ بأول لمسة، وزر لإيقافها. اختيار الزبون يُحفَظ */
const au=$("aud"),mb=$("music");au.volume=.35;
const pref=()=>{try{return localStorage.getItem("lvMusic")}catch(e){return null}};
const setPref=v=>{try{localStorage.setItem("lvMusic",v)}catch(e){}};
function ui(on){mb.classList.toggle("on",on);mb.setAttribute("aria-pressed",on);mb.setAttribute("aria-label",on?"إيقاف الموسيقى":"تشغيل الموسيقى")}
function play(){au.play().then(()=>ui(true)).catch(()=>ui(false))}
mb.addEventListener("click",e=>{e.stopPropagation();if(au.paused){setPref("on");play()}else{au.pause();setPref("off");ui(false)}});
if(pref()!=="off"){const first=()=>{document.removeEventListener("pointerdown",first);document.removeEventListener("keydown",first);if(au.paused&&pref()!=="off")play()};
  document.addEventListener("pointerdown",first);document.addEventListener("keydown",first)}
})();
