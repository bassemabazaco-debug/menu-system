(()=>{
const $=s=>document.querySelector(s),A=$("#app");
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let lang=localStorage.getItem("lang")||"ar";
const L=o=>o==null?"":typeof o==="string"?o:(o[lang]||o.ar||o.en||"");
const T={ar:{search:"ابحث في المنيو",cart:"السلة",view:"عرض السلة",add:"أضف",empty:"السلة فاضية",delivery:"توصيل",pickup:"استلام",dine:"في المطعم",name:"الاسم",phone:"رقم الموبايل",addr:"العنوان بالتفصيل",zone:"المنطقة",table:"رقم الترابيزة",notes:"ملاحظات (اختياري)",sub:"الإجمالي",fee:"التوصيل",total:"المطلوب",send:"ابعت الطلب على واتساب",need:"كمّل البيانات المطلوبة",soldout:"غير متاح",added:"اتضاف للسلة",powered:"منيو بواسطة أباظة ايجينسي",demo:"نموذج تجريبي. الأسماء والأسعار للعرض فقط",hello:"أهلاً، عايز اطلب:",order:"الطلب",type:"النوع",cust:"العميل",lang:"English",pick:"اختار المنطقة",all:"المطاعم"},
en:{search:"Search the menu",cart:"Cart",view:"View cart",add:"Add",empty:"Your cart is empty",delivery:"Delivery",pickup:"Pickup",dine:"Dine in",name:"Name",phone:"Phone",addr:"Full address",zone:"Area",table:"Table number",notes:"Notes (optional)",sub:"Subtotal",fee:"Delivery fee",total:"Total",send:"Send order on WhatsApp",need:"Fill the required fields",soldout:"Unavailable",added:"Added to cart",powered:"Menu by Abaza Agency",demo:"Demo. Names and prices are for display only",hello:"Hello, I'd like to order:",order:"Order",type:"Type",cust:"Customer",lang:"عربي",pick:"Choose area",all:"Restaurants"}};
const t=k=>T[lang][k];
const num=n=>lang==="ar"?String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]):String(n);
const ic=k=>(window.ICONS&&ICONS[k])||"";
const IC={cart:'<svg viewBox="0 0 24 24"><path d="M3 4h2l2.2 11h10.6L20 7H6.2"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/></svg>',sun:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',glob:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',srch:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>'};
const BASE=location.hostname.endsWith("github.io")?"/"+location.pathname.split("/")[1]+"/":"/";
const path=location.pathname.slice(BASE.length).replace(/\/+$/,"").split("/").filter(Boolean).filter(x=>x!=="index.html");
const qs=new URLSearchParams(location.search);
async function j(u){const r=await fetch(u,{cache:"no-store"});if(!r.ok)throw 0;return r.json()}
function toast(m){const e=$("#toast");e.textContent=m;e.classList.add("on");setTimeout(()=>e.classList.remove("on"),1400)}
function setLang(l){lang=l;localStorage.setItem("lang",l);boot()}
function colors(d){const r=document.documentElement.style;r.setProperty("--p",d.colors.primary);r.setProperty("--a",d.colors.accent)}
function dirAttrs(){document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr"}

async function boot(){dirAttrs();
 try{
  if(path[0]==="admin"&&path[1]) return admin(path[1]);
  if(path[0]&&path[0]!=="index.html") return menu(path[0]);
  return directory();
 }catch(e){A.innerHTML='<div class="dir"><h1>404</h1><p>المطعم غير موجود</p><a href="'+BASE+'">'+t("all")+'</a></div>'}}

async function directory(){const l=await j(BASE+"data-index.json");document.documentElement.dataset.th="dark";document.title="Abaza Menu";
 A.innerHTML=`<div class="dir"><button class="ib" id="lg" style="float:inline-end">${IC.glob}${t("lang")}</button><h1>${lang==="ar"?"منيو أباظة":"Abaza Menu"}</h1><p>${lang==="ar"?"نماذج المنيو الإلكتروني. اضغط على أي مطعم.":"Digital menu demos. Tap a restaurant."}</p>${l.map(r=>`<a class="dc" href="${BASE}${esc(r.slug)}"><div class="logo" style="background:${esc(r.colors.primary)}">${ic(r.logoIcon)}</div><div><b>${esc(L(r.name))}</b><span>${esc(L(r.tagline))}</span></div></a>`).join("")}</div>`;
 $("#lg").onclick=()=>setLang(lang==="ar"?"en":"ar")}

let D,cart=[],q="",mode="delivery";
async function load(slug){let d=null;if(qs.get("draft")){try{d=JSON.parse(localStorage.getItem("draft:"+slug))}catch(e){}}return d||await j(BASE+"data-"+encodeURIComponent(slug)+".json")}
async function menu(slug){D=await load(slug);colors(D);document.documentElement.dataset.th=localStorage.getItem("th:"+slug)||D.theme||"light";
 document.title=L(D.name)+" | "+(lang==="ar"?"المنيو":"Menu");document.querySelector('meta[name=theme-color]').content=D.colors.primary;
 cart=JSON.parse(sessionStorage.getItem("cart:"+slug)||"[]");render(slug)}
function save(){sessionStorage.setItem("cart:"+D.slug,JSON.stringify(cart))}
const cnt=()=>cart.reduce((a,c)=>a+c.qty,0),sum=()=>cart.reduce((a,c)=>a+c.qty*c.price,0);
function price(n){return num(n)+'<em class="cu"> '+esc(L(D.currency))+'</em>'}
function render(slug){const cats=D.categories.map(c=>({...c,items:c.items.filter(i=>!q||(L(i.name)+" "+L(i.desc)).toLowerCase().includes(q.toLowerCase()))})).filter(c=>c.items.length);
 const first=D.categories[0];
 A.innerHTML=`<div class="banner">${D.banner?`<img src="${esc(D.banner)}" alt="">`:`<div class="big">${ic(D.logoIcon)}</div>`}<div class="btxt"><h2>${esc(L(D.tagline))}</h2><p>${esc(L(D.area))} · ${esc(L(D.hours))}</p></div></div>
 <div class="hdr"><div class="logo">${D.logo?`<img src="${esc(D.logo)}" style="width:100%">`:ic(D.logoIcon)}</div><h1>${esc(L(D.name))}</h1><button class="ib" id="th" aria-label="theme">${IC.sun}</button><button class="ib" id="lg">${IC.glob}${t("lang")}</button></div>
 <div class="bar"><button class="sbtn" id="sb" aria-label="search">${IC.srch}</button><div class="chips" id="chips">${D.categories.map((c,i)=>`<button class="chip ${i?"":"on"}" data-c="${esc(c.id)}">${esc(L(c.name))}</button>`).join("")}</div></div>
 <div class="sbox ${q?"on":""}" id="sbox"><input id="q" value="${esc(q)}" placeholder="${t("search")}"></div>
 <main>${cats.map(c=>`<section class="catbox" id="c-${esc(c.id)}"><div class="cbn">${c.img?`<img src="${esc(c.img)}" alt="">`:`<i>${ic(c.icon)}</i>`}<h3>${esc(L(c.name))}</h3></div>${c.items.map(itemH).join("")}</section>`).join("")}</main>
 <div class="foot">${D.demo?t("demo")+"<br>":""}${t("powered")}</div>
 <button class="cartbar ${cnt()?"on":""}" id="cb"><span>${t("view")} (${num(cnt())})</span><span>${price(sum())}</span></button>
 <div class="bg" id="bg"></div><div class="sh" id="sh"></div>`;
 $("#lg").onclick=()=>setLang(lang==="ar"?"en":"ar");
 $("#th").onclick=()=>{const n=document.documentElement.dataset.th==="dark"?"light":"dark";document.documentElement.dataset.th=n;localStorage.setItem("th:"+slug,n)};
 $("#sb").onclick=()=>{$("#sbox").classList.toggle("on");$("#q").focus()};
 $("#q").oninput=e=>{q=e.target.value;const p=e.target.selectionStart;render(slug);const n=$("#q");n.focus();n.setSelectionRange(p,p)};
 $("#chips").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;q="";const s=$("#c-"+b.dataset.c);if(s){window.scrollTo({top:s.offsetTop-70,behavior:"smooth"})}document.querySelectorAll(".chip").forEach(x=>x.classList.toggle("on",x===b))};
 A.onclick=e=>{const a=e.target.closest("[data-add]");if(a){addItem(a.dataset.add,a.dataset.v);return}};
 $("#cb").onclick=openCart;$("#bg").onclick=closeSh}
function itemH(i){const off=i.available===false;
 const th=`<div class="th">${i.img?`<img src="${esc(i.img)}" alt="">`:ic((D.categories.find(c=>c.items.includes(i))||{}).icon||D.logoIcon)}</div>`;
 const body=i.variants&&i.variants.length?`<div class="vs">${i.variants.map((v,k)=>`<button class="v" ${off?"disabled":""} data-add="${esc(i.id)}" data-v="${k}"><span>${esc(L(v.name))}</span><b>${num(v.price)}</b></button>`).join("")}</div>`:`<div class="pr">${price(i.price)}</div>`;
 const btn=!(i.variants&&i.variants.length)&&!off?`<button class="add" data-add="${esc(i.id)}" aria-label="${t("add")}">${IC.cart}</button>`:"";
 return `<div class="it ${off?"off":""}">${th}<div class="t"><b>${esc(L(i.name))}</b>${L(i.desc)?`<div class="d">${esc(L(i.desc))}</div>`:""}${off?`<div class="soldout">${t("soldout")}</div>`:body}</div>${btn}</div>`}
function findItem(id){for(const c of D.categories){const i=c.items.find(x=>x.id===id);if(i)return i}}
function addItem(id,v){const i=findItem(id);if(!i||i.available===false)return;const va=i.variants&&i.variants[v||0];
 const key=id+"|"+(v||0),p=va?va.price:i.price,nm=L(i.name),vn=va?L(va.name):"";
 const ex=cart.find(c=>c.key===key);if(ex)ex.qty++;else cart.push({key,id,v:v||0,qty:1,price:p,name:{ar:i.name.ar,en:i.name.en||i.name.ar},vn:va?{ar:va.name.ar,en:va.name.en||va.name.ar}:null,p});
 save();toast(t("added")+": "+nm);$("#cb").classList.add("on");$("#cb").innerHTML=`<span>${t("view")} (${num(cnt())})</span><span>${price(sum())}</span>`}
function closeSh(){$("#sh").classList.remove("on");$("#bg").classList.remove("on")}
function showSh(h){$("#sh").innerHTML=h;$("#sh").classList.add("on");$("#bg").classList.add("on")}
function openCart(){
 if(!cart.length){showSh(`<h3>${t("cart")}</h3><p class="muted">${t("empty")}</p>`);return}
 const zones=D.delivery||[];const f=JSON.parse(sessionStorage.getItem("form")||"{}");
 const fee=()=>mode==="delivery"&&zones.length&&f.zone!=null&&f.zone!==""?zones[f.zone].fee:0;
 const draw=()=>{showSh(`<h3>${t("cart")}</h3>${cart.map((c,k)=>`<div class="cl"><div class="n">${esc(L(c.name))}${c.vn?`<small>${esc(L(c.vn))}</small>`:""}<small>${price(c.price)}</small></div><div class="q"><button data-m="${k}">−</button><b>${num(c.qty)}</b><button data-p="${k}">+</button></div></div>`).join("")}
 <div class="f"><div class="seg" style="margin-top:12px">${["delivery","pickup","dine"].map(m=>`<button data-mode="${m}" class="${mode===m?"on":""}">${t(m)}</button>`).join("")}</div>
 <label>${t("name")}</label><input id="fn" value="${esc(f.n||"")}">
 ${mode!=="dine"?`<label>${t("phone")}</label><input id="fp" inputmode="tel" value="${esc(f.p||"")}">`:`<label>${t("table")}</label><input id="ft" inputmode="numeric" value="${esc(f.t||"")}">`}
 ${mode==="delivery"?`<label>${t("zone")}</label><select id="fz"><option value="">${t("pick")}</option>${zones.map((z,k)=>`<option value="${k}" ${String(f.zone)===String(k)?"selected":""}>${esc(L(z.zone))} (${num(z.fee)})</option>`).join("")}</select><label>${t("addr")}</label><input id="fa" value="${esc(f.a||"")}">`:""}
 <label>${t("notes")}</label><textarea id="fo" rows="2">${esc(f.o||"")}</textarea></div>
 <div style="margin-top:12px"><div class="tot"><span>${t("sub")}</span><span>${price(sum())}</span></div>${mode==="delivery"?`<div class="tot"><span>${t("fee")}</span><span>${price(fee())}</span></div>`:""}<div class="tot g"><span>${t("total")}</span><span>${price(sum()+fee())}</span></div></div>
 <button class="go" id="go">${t("send")}</button><div class="muted" id="er"></div>`);
  const rd=()=>{f.n=$("#fn").value;if($("#fp"))f.p=$("#fp").value;if($("#ft"))f.t=$("#ft").value;if($("#fa"))f.a=$("#fa").value;if($("#fz"))f.zone=$("#fz").value;f.o=$("#fo").value;sessionStorage.setItem("form",JSON.stringify(f))};
  $("#sh").onclick=e=>{const m=e.target.closest("[data-m]"),p=e.target.closest("[data-p]"),md=e.target.closest("[data-mode]");
   if(m||p||md)rd();
   if(m){const c=cart[m.dataset.m];c.qty--;if(c.qty<=0)cart.splice(m.dataset.m,1);save();refresh()}
   if(p){cart[p.dataset.p].qty++;save();refresh()}
   if(md){mode=md.dataset.mode;draw()}};
  $("#sh").onchange=rd;
  $("#fz")&&($("#fz").onchange=()=>{rd();draw()});
  $("#go").onclick=()=>{rd();const need=!f.n||(mode==="dine"?!f.t:!f.p)||(mode==="delivery"&&(f.zone===""||f.zone==null||!f.a));if(need){$("#er").textContent=t("need");return}
   const lines=cart.map(c=>`• ${num(c.qty)} × ${L(c.name)}${c.vn?" ("+L(c.vn)+")":""} = ${c.qty*c.price}`).join("\n");
   const fe=fee();let msg=`${t("hello")}\n${lines}\n\n${t("sub")}: ${sum()}`;if(mode==="delivery")msg+=`\n${t("fee")}: ${fe}\n${t("zone")}: ${L(zones[f.zone].zone)}\n${t("addr")}: ${f.a}`;
   msg+=`\n${t("total")}: ${sum()+fe} ${L(D.currency)}\n${t("type")}: ${t(mode)}\n${t("cust")}: ${f.n}`+(mode==="dine"?`\n${t("table")}: ${f.t}`:`\n${t("phone")}: ${f.p}`)+(f.o?`\n${t("notes")}: ${f.o}`:"");
   const wa=(D.whatsapp||"").replace(/\D/g,"");window.open("https://wa.me/"+wa+"?text="+encodeURIComponent(msg),"_blank")}};
 const refresh=()=>{if(!cart.length){closeSh();$("#cb").classList.remove("on")}else{draw()}$("#cb").innerHTML=`<span>${t("view")} (${num(cnt())})</span><span>${price(sum())}</span>`};
 draw()}

/* ---------- admin (v1: edits a draft in this browser, exports JSON) ---------- */
async function admin(slug){let d=null;try{d=JSON.parse(localStorage.getItem("draft:"+slug))}catch(e){}if(!d)d=await j(BASE+"data-"+encodeURIComponent(slug)+".json");
 document.documentElement.dataset.th="light";colors(d);document.title="Admin | "+L(d.name);
 const draw=()=>{A.innerHTML=`<div class="adm"><h2>${esc(L(d.name))}</h2><p class="muted" style="text-align:start">لوحة المطعم (النسخة الأولى): التعديلات بتتحفظ كمسودة على الجهاز، وتقدر تعاين وتنزّل ملف المنيو للنشر.</p>
 <div class="row"><button class="btn" id="sv">حفظ مسودة</button><a class="btn g" href="${BASE}${esc(slug)}?draft=1" target="_blank" style="text-decoration:none">معاينة</a><button class="btn g" id="dl">تنزيل JSON</button><button class="btn r" id="rs">مسح المسودة</button></div>
 <div class="card"><b>بيانات المطعم</b>
 <div class="row"><input data-k="name.ar" value="${esc(d.name.ar)}" placeholder="الاسم"><input data-k="name.en" value="${esc(d.name.en||"")}" placeholder="Name"></div>
 <div class="row"><input data-k="tagline.ar" value="${esc(d.tagline.ar)}" placeholder="الوصف"><input data-k="tagline.en" value="${esc(d.tagline.en||"")}" placeholder="Tagline"></div>
 <div class="row"><input data-k="whatsapp" value="${esc(d.whatsapp)}" placeholder="واتساب بكود الدولة 2010..."></div>
 <div class="row"><input data-k="colors.primary" value="${esc(d.colors.primary)}" placeholder="اللون الأساسي"><input data-k="colors.accent" value="${esc(d.colors.accent)}" placeholder="لون التمييز"><input data-k="theme" value="${esc(d.theme)}" placeholder="dark/light"></div>
 <div class="row"><input data-k="banner" value="${esc(d.banner||"")}" placeholder="رابط صورة الغلاف (اختياري)"><input data-k="logo" value="${esc(d.logo||"")}" placeholder="رابط اللوجو (اختياري)"></div></div>
 <div class="card"><b>مناطق التوصيل</b>${d.delivery.map((z,k)=>`<div class="row"><input data-z="${k}.zone.ar" value="${esc(z.zone.ar)}"><input class="sm" data-z="${k}.fee" value="${z.fee}"><button class="btn g" data-dz="${k}">×</button></div>`).join("")}<button class="btn g" id="az">+ منطقة</button></div>
 ${d.categories.map((c,ci)=>`<div class="card"><div class="row"><input data-c="${ci}.name.ar" value="${esc(c.name.ar)}"><input data-c="${ci}.name.en" value="${esc(c.name.en||"")}"><input data-c="${ci}.img" value="${esc(c.img||"")}" placeholder="صورة القسم"></div>
 ${c.items.map((i,ii)=>`<div class="row" style="border-top:1px solid var(--line);padding-top:8px"><input data-i="${ci}.${ii}.name.ar" value="${esc(i.name.ar)}"><input data-i="${ci}.${ii}.name.en" value="${esc(i.name.en||"")}">${i.variants?i.variants.map((v,vi)=>`<input class="sm" title="${esc(v.name.ar)}" data-i="${ci}.${ii}.variants.${vi}.price" value="${v.price}">`).join(""):`<input class="sm" data-i="${ci}.${ii}.price" value="${i.price}">`}<label class="tg"><input type="checkbox" data-av="${ci}.${ii}" ${i.available!==false?"checked":""} style="flex:none;min-width:0">متاح</label><button class="btn g" data-di="${ci}.${ii}">×</button></div><div class="row"><input data-i="${ci}.${ii}.desc.ar" value="${esc(i.desc.ar||"")}" placeholder="وصف"><input data-i="${ci}.${ii}.img" value="${esc(i.img||"")}" placeholder="رابط صورة"></div>`).join("")}
 <button class="btn g" data-ai="${ci}">+ صنف</button></div>`).join("")}
 <button class="btn g" id="ac">+ قسم</button></div>`;
 const set=(o,p,v)=>{const a=p.split(".");let x=o;for(let k=0;k<a.length-1;k++){if(x[a[k]]==null)x[a[k]]={};x=x[a[k]]}const l=a[a.length-1];x[l]=(l==="price"||l==="fee")?Number(v)||0:v};
 A.oninput=e=>{const el=e.target,g=(a)=>el.dataset[a];
  if(g("k"))set(d,g("k"),el.value);
  if(g("z")){const[k,...r]=g("z").split(".");set(d.delivery[k],r.join("."),el.value)}
  if(g("c")){const[k,...r]=g("c").split(".");set(d.categories[k],r.join("."),el.value)}
  if(g("i")){const[c,i,...r]=g("i").split(".");set(d.categories[c].items[i],r.join("."),el.value)}};
 A.onchange=e=>{const av=e.target.dataset.av;if(av){const[c,i]=av.split(".");d.categories[c].items[i].available=e.target.checked}};
 A.onclick=e=>{const b=e.target.closest("button,a");if(!b)return;const D2=b.dataset;
  if(b.id==="sv"){localStorage.setItem("draft:"+slug,JSON.stringify(d));toast("تم الحفظ")}
  if(b.id==="rs"){localStorage.removeItem("draft:"+slug);location.reload()}
  if(b.id==="dl"){const u=URL.createObjectURL(new Blob([JSON.stringify(d,null,1)],{type:"application/json"}));const a=document.createElement("a");a.href=u;a.download=slug+".json";a.click()}
  if(b.id==="az"){d.delivery.push({zone:{ar:"منطقة جديدة"},fee:0});draw()}
  if(b.id==="ac"){d.categories.push({id:"c"+Date.now(),name:{ar:"قسم جديد"},icon:"star",items:[]});draw()}
  if(D2.dz!=null){d.delivery.splice(D2.dz,1);draw()}
  if(D2.ai!=null){d.categories[D2.ai].items.push({id:"i"+Date.now(),name:{ar:"صنف جديد"},desc:{ar:""},price:0,available:true});draw()}
  if(D2.di!=null){const[c,i]=D2.di.split(".");d.categories[c].items.splice(i,1);draw()}};};
 draw()}
boot();
})();
