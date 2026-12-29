// Diamora Shop — ümumi kod. Qiymətlər və nömrələr qiymetler.js faylındadır.
(()=>{
const PAGE=document.body.dataset.page,GAMEP=PAGE!="home",MAXQ=20;
const $=i=>document.getElementById(i),q=(s,r=document)=>r.querySelector(s);
const m=v=>v.toFixed(2)+" ₼",esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const LS={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const GAME={
 ff:{name:"Free Fire",url:"freefire.html",cart:"dmcart",id:"dmid",cats:[["almaz","Almaz"],["rnd","Random paketlər"],["hs","Headshot ayarı"],["uzv","Üzvlük"],["evo","Evo Access"],["lv","Səviyyə"]],
  where:"Oyunda sol yuxarıdakı profilinə toxun. Adının altındakı rəqəmlər ID-ndir.",
  faq:[["Headshot ayarı nədir?","Telefonuna və oyun tərzinə uyğun oyun daxili ayarlardır: həssaslıq, düymə yerləşimi və s. Heç bir proqram və ya hilə yoxdur, hesab şifrən istənmir."]]},
 pubg:{name:"PUBG Mobile",url:"pubg.html",cart:"dmcart_pubg",id:"dmid_pubg",cats:[["uc","UC"]],
  where:"Oyunda profil şəklinə toxun. Adının yanındakı uzun rəqəm ID-ndir.",
  faq:[["Hansı PUBG versiyasına yüklənir?","PUBG Mobile-ın Global versiyasına. Koreya, Vyetnam, Tayvan və Hindistan (BGMI) versiyaları ayrıdır, onlara yüklənmir."]]}
};
const FAQ=[
 ["Nə vaxt gəlir?","Ödəniş təsdiqləndikdən sonra adətən 1–5 dəqiqəyə. Yoğun saatlarda 30 dəqiqəyə qədər çəkə bilər."],
 ["Hesab şifrəmi verməliyəm?","Xeyr. Yalnız oyun ID-si lazımdır. Şifrəni heç kimə vermə."],
 ["Necə ödəyirəm?","Bank kartı, M10 və ya MilliÖn ilə. Ödəniş məlumatı sifarişdən sonra WhatsApp-da göndərilir."],
 ["ID-ni səhv yazsam?","Göndərməzdən əvvəl ID-ni bir də yoxla. Səhv ID-yə yüklənən paket geri qaytarıla bilmir."]];

/* ---------- Şəkillər ---------- */
document.body.insertAdjacentHTML("afterbegin",`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="gmA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fe0ff"/><stop offset=".4" stop-color="#2fa8f0"/><stop offset="1" stop-color="#1253b5"/></linearGradient>
<linearGradient id="skA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9a6a3a"/><stop offset="1" stop-color="#5c3a1c"/></linearGradient>
<linearGradient id="wdA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4b28"/><stop offset="1" stop-color="#4b2c15"/></linearGradient>
<linearGradient id="cnA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0a8"/><stop offset=".45" stop-color="#ffc43a"/><stop offset="1" stop-color="#c97a0c"/></linearGradient>
<linearGradient id="bxA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7d8450"/><stop offset="1" stop-color="#474d2a"/></linearGradient></defs></svg>`);
function gem(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})">
 <path d="M-18-4-10-12H10L18-4 0 16Z" fill="url(#gmA)" stroke="#0b2f63" stroke-width="1.1" stroke-linejoin="round"/>
 <path d="M-18-4H18" stroke="#1a5ea8" stroke-width=".9"/>
 <path d="M-10-12-6-4 0-12 6-4 10-12M-6-4 0 16 6-4M-12-4 0 16M12-4 0 16" fill="none" stroke="#7fd2ff" stroke-width=".7" opacity=".75"/>
 <path d="M-8-11H8L5-5H-5Z" fill="#c9f1ff" opacity=".7"/>
 <path d="M-18-4-10-12-6-4Z" fill="#fff" opacity=".25"/><path d="M6-4 0 16 12-4Z" fill="#0a2f6e" opacity=".35"/></g>`}
const G=a=>a.slice().sort((p,q)=>p[1]-q[1]).map(g=>gem(...g)).join("");
const shadow=(rx)=>`<ellipse cx="60" cy="101" rx="${rx}" ry="5" fill="#000" opacity=".45"/>`;
const SACK=(big)=>`<path d="M${big?26:32} 100C${big?16:23} 96 ${big?18:22} 70 ${big?32:36} 58H${big?88:84}C${big?102:98} 70 ${big?104:97} 96 ${big?94:88} 100Z" fill="url(#skA)" stroke="#2a1a0c" stroke-width="1.2"/>
 <path d="M${big?34:38} 66Q60 72 ${big?86:82} 66" fill="none" stroke="#c9a15b" stroke-width="3.2" stroke-linecap="round"/>
 <path d="M${big?40:44} 82l4 6M${big?72:70} 86l5-5M${big?54:56} 92l3-4" stroke="#5a3a1c" stroke-width="1.2" stroke-linecap="round"/>
 <ellipse cx="60" cy="58" rx="${big?30:25}" ry="7" fill="#24160a"/>`;
const CHEST_BACK=`<path d="M22 62 27 30H93L98 62Z" fill="#3e2512" stroke="#1d1007" stroke-width="1.2"/><path d="M27 30H93" stroke="#b8923a" stroke-width="4"/><path d="M34 30 31 62M86 30 89 62" stroke="#a9853a" stroke-width="3"/>`;
const CHEST_FRONT=`<rect x="20" y="62" width="80" height="38" rx="2" fill="url(#wdA)" stroke="#1d1007" stroke-width="1.2"/>
 <path d="M20 75H100M20 88H100" stroke="#3b2312" stroke-width="1"/>
 <path d="M30 62V100M90 62V100" stroke="#c9a14a" stroke-width="5"/><path d="M20 63H100" stroke="#d6b05a" stroke-width="3"/>
 <rect x="53" y="68" width="14" height="16" rx="2" fill="#d6b05a" stroke="#6b4e18"/><circle cx="60" cy="75" r="2" fill="#3b2a0a"/><path d="M60 76v4" stroke="#3b2a0a" stroke-width="1.6"/>`;
const ART_ALMAZ={
 1:()=>shadow(24)+G([[48,88,.78],[72,88,.78],[60,74,.9]]),
 2:()=>shadow(40)+G([[40,78,.72],[60,72,.82],[80,78,.72],[28,92,.7],[50,92,.78],[72,92,.78],[93,92,.68]]),
 3:()=>shadow(32)+SACK(false)+G([[45,55,.55],[60,52,.62],[75,55,.55],[52,46,.52],[68,46,.52]]),
 4:()=>shadow(46)+SACK(true)+G([[38,56,.55],[52,52,.6],[66,50,.62],[80,55,.56],[45,44,.55],[60,40,.62],[74,44,.55],[18,96,.55],[100,96,.55],[108,90,.42]]),
 5:()=>shadow(48)+CHEST_BACK+G([[32,60,.55],[46,57,.6],[60,56,.62],[74,57,.6],[88,60,.55],[40,49,.55],[54,47,.6],[68,47,.6],[82,50,.52],[61,40,.58]])+CHEST_FRONT,
 6:()=>shadow(56)+CHEST_BACK+G([[30,60,.58],[44,56,.62],[58,55,.65],[72,56,.62],[87,60,.58],[36,48,.58],[50,45,.62],[64,44,.65],[79,47,.6],[44,36,.56],[58,32,.62],[72,36,.56],[58,22,.55]])+CHEST_FRONT+G([[10,97,.55],[22,100,.48],[100,98,.55],[112,94,.45],[90,103,.4]])
};
function pile(t){return `<svg viewBox="0 0 120 110">${ART_ALMAZ[t]()}</svg>`}
function crown(k){return `<svg viewBox="0 0 120 110">
 <ellipse cx="60" cy="100" rx="34" ry="6" fill="#000" opacity=".3"/>
 <path d="M24 40 42 58 60 26 78 58 96 40 88 86H32Z" fill="#ffc933"/><path d="M32 86h56l-3 10H35Z" fill="#d68a10"/>
 <path d="M60 26 78 58 96 40 88 86H60Z" fill="#e8a91c"/>
 <circle cx="24" cy="38" r="6" fill="#ffe07a"/><circle cx="60" cy="22" r="7" fill="#ffe07a"/><circle cx="96" cy="38" r="6" fill="#ffe07a"/>
 ${gem(60,66,.42)}
 <rect x="31" y="80" width="58" height="19" rx="3" fill="#1e1708" stroke="#ffc933" stroke-width="1.5"/>
 <text x="60" y="94.5" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-weight="800" font-size="13" fill="#ffc933">${k} GÜN</text></svg>`}
function bolt(k){return `<svg viewBox="0 0 120 110">
 <ellipse cx="60" cy="100" rx="32" ry="6" fill="#000" opacity=".3"/>
 <path d="M60 6 98 22v30c0 24-16 40-38 50C38 92 22 76 22 52V22Z" fill="#2a0e19" stroke="#ff6f9a" stroke-width="3"/>
 <path d="M60 14 90 27v25c0 19-12 32-30 40-18-8-30-21-30-40V27Z" fill="#4a1c2c"/>
 <path d="M66 22 44 56h14l-6 28 24-36H62Z" fill="#ff6f9a"/><path d="M66 22 52 48h10Z" fill="#ffc2d4"/>
 <rect x="36" y="80" width="48" height="18" fill="#ff6f9a"/><text x="60" y="94.5" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-weight="800" font-size="15" fill="#2a0e19">${k}</text></svg>`}
function badge(k){const big=k.length>2;return `<svg viewBox="0 0 120 110">
 <ellipse cx="60" cy="100" rx="32" ry="6" fill="#000" opacity=".3"/>
 <path d="M60 6 96 26v42L60 96 24 68V26Z" fill="#0a1c14" stroke="#3ee08f" stroke-width="3"/>
 <path d="M60 16 87 31v32L60 84 33 63V31Z" fill="#173f2c"/>
 <path d="M44 38 60 26l16 12" fill="none" stroke="#3ee08f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
 <text x="60" y="${big?70:72}" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-weight="800" font-size="${big?22:32}" fill="#eafff3">${k}</text>
 <text x="60" y="${big?82:84}" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-weight="800" font-size="10" fill="#3ee08f" letter-spacing="1">${big?"PAKET":"LEVEL"}</text></svg>`}
function reticle(lv){const c=lv>1?"#ffc933":lv==1?"#3fb8ff":"#ff3b4e";return `<svg viewBox="0 0 120 110">
 <ellipse cx="60" cy="102" rx="34" ry="5" fill="#000" opacity=".4"/>
 <circle cx="60" cy="52" r="44" fill="#14090c" stroke="${c}" stroke-width="3"/>
 <circle cx="60" cy="52" r="30" fill="none" stroke="${c}" stroke-width="2" opacity=".55"/>
 <path d="M60 2v24M60 78v24M10 52h24M86 52h24" stroke="${c}" stroke-width="4" stroke-linecap="square"/>
 <path d="M47 60c0-10 6-17 13-17s13 7 13 17v6H47Z" fill="#5a1620"/><circle cx="60" cy="38" r="9" fill="#5a1620"/>
 <circle cx="60" cy="38" r="4.5" fill="#ff3b4e"/><circle cx="60" cy="38" r="1.8" fill="#fff"/>
 ${lv>1?'<path d="M20 14 28 6M100 14 92 6M18 92 27 99M102 92 93 99" stroke="#ffc933" stroke-width="3"/><path d="M48 96 60 88 72 96" fill="none" stroke="#ffc933" stroke-width="4"/><path d="M48 104 60 96 72 104" fill="none" stroke="#ffc933" stroke-width="4"/>':'<path d="M48 100 60 92 72 100" fill="none" stroke="${c}" stroke-width="4"/>'}</svg>`}
// UC sikkəsi (öz çəkdiyimiz şəkil)
const coin=(x,y,s,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><circle cy="1.8" r="17" fill="#8a4f06"/><circle r="17" fill="url(#cnA)" stroke="#8a4f06" stroke-width="1"/><circle r="13" fill="#e79a1a" stroke="#fff0b0" stroke-width="1"/><path d="M-8.5-5v5.5a3.6 3.6 0 0 0 7.2 0V-5M8.6-3.2A4.6 4.6 0 1 0 8.6 2.8" fill="none" stroke="#4a2600" stroke-width="3" stroke-linecap="round"/><path d="M-11-11a15.500 15.500 0 0 1 9-4.500" fill="none" stroke="#fff" stroke-width="1.800" stroke-linecap="round" opacity=".8"/></g>`;
const C=a=>a.slice().sort((p,r)=>p[1]-r[1]).map((c,i)=>coin(c[0],c[1],c[2],(i*37)%24-12)).join("");
const stack=(x,y,n,s=1)=>{let g="";for(let i=0;i<n;i++)g+=`<g transform="translate(${x} ${y-i*7*s}) scale(${s})"><path d="M-18 0v6a18 6.500 0 0 0 36 0V0Z" fill="#b8700c" stroke="#7a4405" stroke-width=".8"/><ellipse rx="18" ry="6.500" fill="url(#cnA)" stroke="#8a4f06" stroke-width=".8"/></g>`;return g};
const BOX_B=`<path d="M18 62 25 32H95L102 62Z" fill="#33381d" stroke="#1a1d0e" stroke-width="1.200"/><path d="M25 32H95" stroke="#9aa166" stroke-width="4"/>`;
const BOX_F=`<rect x="16" y="62" width="88" height="38" rx="3" fill="url(#bxA)" stroke="#1a1d0e" stroke-width="1.200"/><path d="M16 64H104" stroke="#a9b074" stroke-width="3.500"/><path d="M32 65V100M88 65V100" stroke="#363b1f" stroke-width="4"/><rect x="50" y="70" width="20" height="14" rx="2.500" fill="#d6b05a" stroke="#6b4e18"/><path d="M55 77h10" stroke="#3b2a0a" stroke-width="2.500" stroke-linecap="round"/>`;
const UC={
 1:()=>shadow(26)+coin(60,64,1.75,-6),
 2:()=>shadow(42)+C([[36,76,1.150],[84,76,1.150],[60,56,1.350]]),
 3:()=>shadow(46)+stack(32,88,4,1.050)+stack(88,88,4,1.050)+stack(60,93,6,1.050)+coin(60,34,1.050,-8),
 4:()=>shadow(46)+SACK(true)+C([[40,54,.75],[60,50,.85],[80,54,.75],[50,40,.75],[70,40,.75],[16,94,.65],[104,94,.65]]),
 5:()=>shadow(50)+BOX_B+C([[32,58,.75],[50,55,.8],[70,55,.8],[88,58,.75],[41,45,.75],[60,42,.85],[79,45,.75]])+BOX_F,
 6:()=>shadow(58)+BOX_B+C([[30,58,.8],[48,55,.85],[72,55,.85],[90,58,.8],[36,43,.8],[60,42,.9],[84,43,.8],[47,29,.8],[73,29,.8],[60,16,.85]])+BOX_F+C([[8,95,.7],[112,95,.7],[24,101,.6],[97,102,.6]])};
const ucPile=t=>`<svg viewBox="0 0 120 110" aria-hidden="true">${UC[t]()}</svg>`;
const GEMI=`<svg viewBox="-20 -15 40 34" aria-hidden="true">${gem(0,0,1)}</svg>`,COINI=`<svg viewBox="-20 -19 40 39" aria-hidden="true">${coin(0,0,1.050)}</svg>`;
const QM='<circle cx="92" cy="26" r="21" fill="#e8304a" stroke="#fff" stroke-width="3"/><path d="M85 21a7 7 0 1 1 9.500 6.500c-2 .8-2.500 2-2.500 4" fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round"/><circle cx="92" cy="38" r="2.800" fill="#fff"/></svg>';
const ART=p=>p.cat=="rnd"?(p.tier?pile(p.tier):crown(p.k).replace(/<rect[\s\S]*<\/text>/,"")).replace("</svg>",QM):p.cat=="hs"?reticle(p.lv):p.cat=="almaz"?(p.tier<3?pile(p.tier).replace("0 0 120 110",p.tier<2?"25 54 70 58":"13 50 95 62"):pile(p.tier)):p.cat=="uc"?(p.tier<2?ucPile(1).replace("0 0 120 110","16 22 88 86"):ucPile(p.tier)):p.cat=="uzv"?crown(p.k):p.cat=="evo"?bolt(p.k):badge(p.k);
const I=(d,x="")=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${x}>${d}</svg>`;
const IC={cart:'<path d="M3 4h2l2.400 11.200a2 2 0 0 0 2 1.600h7.700a2 2 0 0 0 2-1.500L21 8H6.200"/><circle cx="10" cy="20.500" r="1.200"/><circle cx="17" cy="20.500" r="1.200"/>',set:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',ar:'<path d="M5 12h14M13 6l6 6-6 6"/>',wa:'<path d="M21 12a8.500 8.500 0 0 1-12.600 7.400L3 21l1.600-5.200A8.500 8.500 0 1 1 21 12Z"/><path d="M8.500 12h.01M12.500 12h.01M16.500 12h.01" stroke-width="2.800"/>',s0:'<path d="M11 5 6 9H2v6h4l5 4Z"/>'};

/* ---------- Məhsullar və səbət ---------- */
const mk=g=>g=="ff"?[...DM.ff,...DM.hs.map(h=>({...h,cat:"hs",one:1}))]:DM[g];
const label=p=>p.cat=="almaz"?p.a+" Almaz":p.cat=="uc"?p.a+" UC":p.cat=="hs"?"Headshot · "+p.n+" ayar":p.n+(p.al?` (${p.al} almaz)`:"");
const load=g=>{const by=Object.fromEntries(mk(g).map(p=>[p.id,p])),c={};try{const o=JSON.parse(LS.get(GAME[g].cart)||"{}");for(const k in o)if(by[k]&&!by[k].out&&o[k]>0)c[k]=Math.min(by[k].one?1:MAXQ,o[k]|0)}catch(e){}return c};
const G0=GAME[PAGE],P=GAMEP?mk(PAGE):[],BY=Object.fromEntries(P.map(p=>[p.id,p]));
let cart=GAMEP?load(PAGE):{};
const tot=()=>Object.keys(cart).reduce((a,k)=>[a[0]+BY[k].p*cart[k],a[1]+cart[k]],[0,0]);

/* ---------- Ayarlar ---------- */
let ui={theme:"purple",z:"1",motion:true,sfx:true,vib:true};
try{ui={...ui,...JSON.parse(LS.get("dmui")||"{}")}}catch(e){}
const still=()=>!ui.motion||matchMedia("(prefers-reduced-motion:reduce)").matches;
const applyUi=()=>{const r=document.documentElement;r.dataset.theme=ui.theme;r.dataset.motion=ui.motion?"on":"off";r.style.setProperty("--z",ui.z);LS.set("dmui",JSON.stringify(ui));
 document.querySelectorAll("#set .seg button").forEach(b=>b.setAttribute("aria-pressed",ui[b.dataset.k]==b.dataset.v));document.querySelectorAll("#set input").forEach(i=>i.checked=ui[i.dataset.k])};

/* ---------- Səhifə hissələri ---------- */
$("top").outerHTML=`<header><div class="wrap"><a class="logo" href="./" aria-label="Diamora Shop, ana səhifə"><svg width="26" height="26" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2 37 14 20 38 3 14Z" fill="#2fa8f0"/><path d="M3 14h34L20 38Z" fill="#1253b5"/><path d="M11 14 20 2l9 12Z" fill="#8fe0ff"/></svg><span>Diamora <b>Shop</b></span></a>
<button class="ib" id="music" aria-pressed="false" aria-label="Musiqini aç">${I(IC.s0+'<path d="M15.500 8.500a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',' class="on"')}${I(IC.s0+'<path d="m22 9-6 6M16 9l6 6"/>',' class="off"')}</button>
<button class="ib" id="oset" aria-label="Ayarlar">${I(IC.set)}</button>${GAMEP?`<button class="ib" id="ocart" aria-label="Səbət">${I(IC.cart)}<span class="cnt" id="cnt"></span></button>`:""}</div></header>`;
const waL=DM.wa.map(w=>`<a href="https://wa.me/${w.p}" target="_blank" rel="noopener">${I(IC.wa)}${w.n}<span>${w.t}</span></a>`).join("");
$("end").outerHTML=`<footer><div class="wrap"><h2>WhatsApp-da yaz</h2><div class="wal">${waL}</div><p>© 2026 Diamora Shop. Qiymətlər manatladır. Müstəqil satıcıyıq: Free Fire (Garena) və PUBG Mobile (KRAFTON, Tencent) ilə əlaqəmiz yoxdur, adlar öz sahiblərinin nişanıdır.</p></div></footer>
<div class="scrim" id="scrim"></div>
<aside class="sheet" id="set" role="dialog" aria-modal="true" aria-label="Ayarlar"><div class="sh"><h2>Ayarlar</h2><button class="ib" data-x aria-label="Bağla">${I(IC.x)}</button></div><div class="sb">
<label class="f">Rəng</label><div class="seg">${[["purple","Bənövşəyi"],["black","Qara"],["night","Göy-yaşıl"]].map(([v,n])=>`<button data-k="theme" data-v="${v}">${n}</button>`).join("")}</div>
<label class="f">Yazı ölçüsü</label><div class="seg">${[["0.92","Kiçik"],["1","Normal"],["1.1","Böyük"]].map(([v,n])=>`<button data-k="z" data-v="${v}">${n}</button>`).join("")}</div>
<div style="margin-top:10px">${[["sfx","Düymə səsləri"],["vib","Titrəmə"],["motion","Animasiyalar"]].map(([k,n])=>`<label class="tg">${n}<input type="checkbox" data-k="${k}"></label>`).join("")}</div></div></aside>
<div class="toast" id="toast" role="status" aria-live="polite"></div>`+(GAMEP?`
<div class="bar" id="bar"><div><p><b id="btot"></b><span id="bcnt"></span></p><button class="btn" id="bgo">Sifariş et ${I(IC.ar,' width="20" height="20"')}</button></div></div>
<aside class="sheet" id="cs" role="dialog" aria-modal="true" aria-label="Sifariş"><div class="sh"><h2 id="cst">Sifarişin</h2><button class="ib" data-x aria-label="Bağla">${I(IC.x)}</button></div>
<form id="form" novalidate style="display:contents"><div class="sb"><div id="items"></div><div id="flds">
<label class="f" for="pid">${G0.name} ID</label><input type="text" id="pid" inputmode="numeric" autocomplete="off" maxlength="12" placeholder="Yalnız rəqəm">
<label class="f" for="nick">Oyundakı adın <small>(istəyə görə, ID-ni yoxlamaq üçün)</small></label><input type="text" id="nick" autocomplete="off" maxlength="30">
<label class="f" for="phone">WhatsApp nömrən</label><input type="tel" id="phone" autocomplete="tel" placeholder="050 000 00 00">
<fieldset class="pays"><legend>Necə ödəyəcəksən?</legend>${[["Bank kartı","Kart"],["M10","M10"],["MilliÖn","MilliÖn"]].map(([v,n],i)=>`<label><input type="radio" name="pay" value="${v}"${i?"":" checked"}>${n}</label>`).join("")}</fieldset></div></div>
<div class="sf" id="sf"><p class="err" id="err" role="alert"></p><div class="sum"><span>Cəmi</span><b id="ctot"></b></div><button class="btn" type="submit">Sifarişi hazırla</button></div></form>
<div class="sb done" id="done" hidden></div></aside>`:"");
$("faq").innerHTML=[...(GAMEP?G0.faq:[]),...FAQ].map(([a,b])=>`<details><summary>${a}</summary><p>${b}</p></details>`).join("");

/* ---------- Səs, titrəmə, animasiya ---------- */
const SFX=(()=>{let ac=null,mv=null;const ctx=()=>{if(!ui.sfx)return null;try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();mv=ac.createGain();mv.gain.value=.5;mv.connect(ac.destination)}if(ac.state=="suspended")ac.resume();return ac}catch(e){return null}};
 const tone=(f,t0,d,{type="sine",v=.3,f2=null,att=.005}={})=>{const a=ctx();if(!a)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+t0;o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+att);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(mv);o.start(t);o.stop(t+d+.02)};
 const noise=(t0,d,v,fq)=>{const a=ctx();if(!a)return;const b=a.createBuffer(1,a.sampleRate*d,a.sampleRate),c=b.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=(Math.random()*2-1)*(1-i/c.length);const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=b;f.type="bandpass";f.frequency.value=fq;f.Q.value=1.2;g.gain.value=v;s.connect(f);f.connect(g);g.connect(mv);s.start(a.currentTime+t0)};
 return{
  add(){tone(880,0,.09,{type:"triangle",v:.28});tone(1318,.06,.12,{type:"triangle",v:.26});tone(1760,.12,.22,{v:.16});tone(2637,.14,.18,{v:.06})}, // parlaq "ding-dling"
  remove(){tone(420,0,.16,{type:"triangle",v:.3,f2:150});noise(0,.12,.18,900)},                                         // aşağı "vuş"
  tap(){tone(1500,0,.035,{type:"sine",v:.07})},
  ok(){[523,659,784,1047].forEach((f,i)=>tone(f,i*.08,.32,{type:"triangle",v:.22}));tone(2093,.32,.5,{v:.07})}};})();

const vib=()=>{if(ui.vib)try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}};
const OBJ=PAGE=="pubg"?COINI:GEMI;
function fly(el){if(still())return;const a=el.getBoundingClientRect(),b=$("ocart").getBoundingClientRect();
 for(let k=0;k<3;k++){const g=document.createElement("div");g.className="fly";g.innerHTML=OBJ;document.body.appendChild(g);
  const x0=a.left+a.width/2-15,y0=a.top+a.height/2-14,x1=b.left+b.width/2-15,y1=b.top+b.height/2-14;
  g.animate([{transform:`translate(${x0}px,${y0}px) scale(.6)`,opacity:0},{transform:`translate(${x0}px,${y0-18}px) scale(1.1)`,opacity:1,offset:.15},{transform:`translate(${(x0+x1)/2-30+k*30}px,${(y0+y1)/2-40}px) rotate(${120+k*40}deg)`,opacity:1,offset:.55},{transform:`translate(${x1}px,${y1}px) scale(.35) rotate(360deg)`,opacity:.2}],{duration:620+k*80,delay:k*50,easing:"cubic-bezier(.45,0,.3,1)",fill:"backwards"}).onfinish=()=>g.remove()}}
function burst(el){if(still())return;const r=el.getBoundingClientRect(),cx=r.left+r.width/2-15,cy=r.top+r.height/2-14;
 for(let i=0;i<20;i++){const g=document.createElement("div");g.className="fly";g.innerHTML=OBJ;document.body.appendChild(g);const a=Math.random()*6.283,d=80+Math.random()*130;
  g.animate([{transform:`translate(${cx}px,${cy}px) scale(.3)`,opacity:1},{transform:`translate(${cx+Math.cos(a)*d}px,${cy+Math.sin(a)*d-30}px) scale(.9) rotate(${Math.random()*400}deg)`,opacity:1,offset:.6},{transform:`translate(${cx+Math.cos(a)*d*1.1}px,${cy+160}px) rotate(600deg) scale(.4)`,opacity:0}],{duration:1100+Math.random()*400,easing:"cubic-bezier(.2,.7,.3,1)"}).onfinish=()=>g.remove()}}
document.addEventListener("pointerdown",e=>{const b=e.target.closest(".tag:not([disabled]),.btn,.qty button");if(!b||still())return;const r=b.getBoundingClientRect(),s=Math.max(r.width,r.height)*2,w=document.createElement("span");w.className="rip";w.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2}px;top:${e.clientY-r.top-s/2}px`;b.appendChild(w);setTimeout(()=>w.remove(),550)},{passive:true});
let tt;const toast=s=>{const e=$("toast");e.textContent=s;e.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>e.classList.remove("on"),1700)};

/* ---------- Pəncərələr ---------- */
let last=null;
const openS=id=>{last=document.activeElement;$(id).classList.add("on");$("scrim").classList.add("on");document.body.style.overflow="hidden";setTimeout(()=>q("[data-x]",$(id)).focus({preventScroll:true}),60)};
const closeS=()=>{const o=q(".sheet.on");if(!o)return;o.classList.remove("on");$("scrim").classList.remove("on");document.body.style.overflow="";if(last)last.focus({preventScroll:true})};
$("scrim").onclick=closeS;document.addEventListener("click",e=>{if(e.target.closest("[data-x]"))closeS()});
document.addEventListener("keydown",e=>{const o=q(".sheet.on");if(!o)return;if(e.key=="Escape")closeS();
 if(e.key=="Tab"){const f=[...o.querySelectorAll("button,input,a")].filter(x=>x.offsetParent);if(e.shiftKey&&document.activeElement==f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&document.activeElement==f[f.length-1]){e.preventDefault();f[0].focus()}}});
$("oset").onclick=()=>openS("set");
$("set").addEventListener("click",e=>{const b=e.target.closest(".seg button");if(b){ui[b.dataset.k]=b.dataset.v;applyUi();SFX.tap()}});
$("set").addEventListener("change",e=>{ui[e.target.dataset.k]=e.target.checked;applyUi()});
applyUi();

/* ---------- ANA SƏHİFƏ ---------- */
if(!GAMEP){
 const card=(g,cls,sub,btn,art)=>{const n=Object.values(load(g)).reduce((a,b)=>a+b,0);return `<a class="game ${cls}" href="${GAME[g].url}"><div class="ar float">${art}</div><div><h2>${GAME[g].name}</h2><p>${sub}</p>${n?`<span class="inb">Səbətdə ${n} məhsul</span>`:""}</div><span class="go">${btn} ${I(IC.ar,' width="20" height="20"')}</span></a>`};
 const f=DM.ff[0],u=DM.pubg[0];
 const show=()=>$("games").innerHTML=card("ff","ff",`${f.a} almaz<br>cəmi ${m(f.p)}`,"Almaz al",pile(6))+card("pubg","pubg",`${u.a} UC<br>cəmi ${m(u.p)}`,"UC al",ucPile(6));
 show();addEventListener("pageshow",e=>{if(e.persisted)show()});
 $("hsl").innerHTML=reticle(2).replace("<svg",'<svg class="rt" aria-hidden="true"')+`<div><b>Headshot ayarı</b><span>Free Fire üçün, ${DM.hs[0].p} ₼-dan</span></div>${I(IC.ar,' width="22" height="22"')}`;
 $("steps").innerHTML=[["Oyununu seç, ID-ni yaz","Şifrə lazım deyil, yalnız oyun ID-si."],["Paketə toxun","Sarı qiymətə toxunanda səbətə düşür."],["WhatsApp-da göndər və ödə","Ödəniş təsdiqlənəndən sonra hesabına yüklənir."]].map(([a,b],i)=>`<li><i>${i+1}</i><b>${a}</b><span>${b}</span></li>`).join("");
}

/* ---------- OYUN SƏHİFƏSİ ---------- */
if(GAMEP){
 $("sw").innerHTML=["ff","pubg"].map(g=>`<a href="${GAME[g].url}"${g==PAGE?' aria-current="page"':""}>${g=="ff"?GEMI:COINI}${GAME[g].name}</a>`).join("");
 const idb=q(".idb");idb.innerHTML=`<label for="gid"><i>1</i>Oyun ID-ni yaz</label><input type="text" id="gid" inputmode="numeric" autocomplete="off" maxlength="12" placeholder="məs. ${PAGE=="ff"?"1234567890":"5123456789"}"><span class="hint" id="hint"></span>`;
 const okId=v=>/^\d{6,12}$/.test(v),dig=e=>e.target.value=e.target.value.replace(/\D/g,"");
 const idState=()=>{const v=$("gid").value,ok=okId(v);idb.classList.toggle("good",ok);$("hint").textContent=ok?"✓ ID yazıldı, indi paketi seç":v?"ID 6–12 rəqəm olmalıdır":G0.where};
 $("gid").value=(LS.get(G0.id)||"").replace(/\D/g,"");idState();
 $("gid").oninput=e=>{dig(e);LS.set(G0.id,e.target.value);idState()};$("pid").oninput=dig;

 const ctl=p=>{const n=cart[p.id]||0;if(p.out)return `<button class="tag" disabled><b>${m(p.p)}</b><span>Stokda yoxdur</span></button>`;
  if(!n)return `<button class="tag" data-q="${p.id}" data-v="1" aria-label="${label(p)}, ${m(p.p)}, səbətə at"><b>${m(p.p)}</b><span>Səbətə at</span></button>`;
  return p.one?`<div class="qty one"><button data-q="${p.id}" data-v="-1" aria-label="${label(p)}, səbətdən sil">✓ Səbətdə</button></div>`:qty(p.id,n)};
 const qty=(id,n)=>`<div class="qty"><button data-q="${id}" data-v="-1" aria-label="Azalt">−</button><b>${n}</b><button data-q="${id}" data-v="1" aria-label="Artır">+</button></div>`;
 const row=p=>{const big=p.a,off=p.o?Math.round((1-p.p/p.o)*100):0;return `<article class="row${cart[p.id]?" in":""}" data-id="${p.id}"><div class="pic">${ART(p)}</div><div><div class="nm${big?" big":""}">${big?`${p.a} <small>${p.cat=="uc"?"UC":"almaz"}</small>`:p.cat=="hs"?p.t+" ayar":p.n}</div><div class="mt">${p.r?`<span class="chip">${p.r}</span>`:""}${p.al?`<span>${p.al} almaz</span>`:""}${p.o?`<span><s>${m(p.o)}</s> <em>−${off}%</em></span>`:""}</div></div><div class="ct">${ctl(p)}</div>${p.f?`<details class="more"><summary>${p.cat=="rnd"?"Nə çıxa bilər?":"Nə daxildir?"}</summary><ul>${p.f.map(x=>`<li>${x}</li>`).join("")}</ul></details>`:""}</article>`};
 let cat="all";
 const draw=()=>{$("list").innerHTML=G0.cats.filter(c=>cat=="all"||c[0]==cat).map(([k,n])=>`<section class="grp" id="${k}">${G0.cats.length>1?`<h3>${n}</h3>`:""}<div class="rows ${k}">${P.filter(p=>p.cat==k).map(row).join("")}</div>${k=="hs"?'<p class="note">Yalnız oyun daxili ayarlardır. Proqram və hilə yoxdur, şifrə istənmir.</p>':""}</section>`).join("")};
 if(G0.cats.length>1)$("tabs").innerHTML=[["all","Hamısı"],...G0.cats].map(([k,n])=>`<button data-c="${k}" aria-pressed="${k=="all"}">${n}</button>`).join("");
 $("tabs").onclick=e=>{const b=e.target.closest("button");if(!b)return;cat=b.dataset.c;SFX.tap();$("tabs").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x==b));draw();
  $("tabs").scrollTo({left:b.offsetLeft-60,behavior:still()?"auto":"smooth"});const y=$("list").getBoundingClientRect().top+scrollY-118;if(scrollY>y)scrollTo(0,y)};

 const paint=()=>{const [t,c]=tot();$("cnt").textContent=c||"";$("btot").textContent=$("ctot").textContent=m(t);$("bcnt").textContent=c+" məhsul";document.body.classList.toggle("bar-on",!!c);
  $("flds").hidden=$("sf").hidden=!c;
  $("items").innerHTML=Object.keys(cart).map(k=>{const p=BY[k];return `<div class="li"><div class="pic">${ART(p)}</div><div><b>${label(p)}</b><span>${m(p.p*cart[k])}</span></div>${p.one?`<button type="button" class="del" data-q="${k}" data-v="-1">Sil</button>`:qty(k,cart[k]).replace(/<button /g,'<button type="button" ')}</div>`}).join("")||'<p class="lead" style="padding:30px 0;text-align:center">Səbət boşdur. Paketin sarı qiymətinə toxun.</p>'};
 const setQ=(id,d)=>{const p=BY[id],a=cart[id]||0,n=Math.max(0,Math.min(p.one?1:MAXQ,a+d));if(p.out)return;if(n==a)return toast("Maksimum "+MAXQ+" ədəd");
  if(n)cart[id]=n;else delete cart[id];LS.set(G0.cart,JSON.stringify(cart));
  const r=q(`[data-id="${id}"]`);if(r){r.classList.toggle("in",!!n);const c=q(".ct",r),had=c.contains(document.activeElement);c.innerHTML=ctl(p);if(had)q("button:last-of-type",c).focus({preventScroll:true})}
  paint();vib();d>0?SFX.add():SFX.remove();if(d>0){const b=$("cnt");b.classList.remove("bump");void b.offsetWidth;b.classList.add("bump")}if(!a)toast(label(p)+" səbətdə")};
 const onQ=e=>{const b=e.target.closest("[data-q]");if(!b)return;const v=+b.dataset.v;if(v>0&&!e.currentTarget.closest("#cs")&&(cart[b.dataset.q]||0)<MAXQ)fly(b);setQ(b.dataset.q,v)};
 $("list").onclick=onQ;$("items").onclick=onQ;

 const openCart=()=>{$("form").style.display="contents";$("form").hidden=false;$("done").hidden=true;$("cst").textContent="Sifarişin";$("err").textContent="";if($("gid").value)$("pid").value=$("gid").value;openS("cs")};
 $("ocart").onclick=$("bgo").onclick=openCart;
 let msg="";
 $("form").onsubmit=e=>{e.preventDefault();const id=$("pid").value.trim(),ph=$("phone").value.trim(),nk=$("nick").value.trim(),bad=(x,s)=>{$("err").textContent=s;$(x).focus()};
  if(!tot()[1])return;
  if(!okId(id))return bad("pid","Oyun ID-ni düzgün yaz (6–12 rəqəm).");
  if(ph.replace(/\D/g,"").length<9)return bad("phone","WhatsApp nömrəni düzgün yaz.");
  const code="DM-"+Date.now().toString(36).slice(-6).toUpperCase();
  msg=`Diamora Shop sifarişi ${code}\nOyun: ${G0.name}\n`+Object.keys(cart).map(k=>`• ${label(BY[k])}${BY[k].one?"":" × "+cart[k]}: ${m(BY[k].p*cart[k])}`).join("\n")+`\nCəmi: ${m(tot()[0])}\nOyun ID: ${id}${nk?`\nOyundakı ad: ${nk}`:""}\nƏlaqə: ${ph}\nÖdəniş: ${q("input[name=pay]:checked").value}`;
  $("gid").value=id;LS.set(G0.id,id);idState();
  $("form").style.display="none";$("cst").textContent="Son addım";const D=$("done");D.hidden=false;
  D.innerHTML=I('<circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/>')+`<h3>Sifarişi WhatsApp-da göndər</h3><p class="lead" style="margin-bottom:4px">Birinə toxun, mesaj hazır açılacaq. Orada sadəcə göndər.</p>${DM.wa.map(w=>`<a class="btn wa" href="https://wa.me/${w.p}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${I(IC.wa,' width="22" height="22"')}${w.n} · ${w.t}</a>`).join("")}<pre>${esc(msg)}</pre><button class="btn gh" id="copy" type="button">Mesajı kopyala</button>`;
  $("copy").onclick=async()=>{try{await navigator.clipboard.writeText(msg);toast("Kopyalandı")}catch(x){toast("Kopyalamaq alınmadı")}};
  D.scrollTop=0;SFX.ok();setTimeout(()=>burst(q("svg",D)),60);
  cart={};LS.set(G0.cart,"{}");draw();paint()};
 draw();paint();
 if(location.hash.length>1&&$(location.hash.slice(1)))setTimeout(()=>$(location.hash.slice(1)).scrollIntoView(),80);
}

/* ---------- Musiqi: ilk toxunuşda başlayır, səhifə dəyişəndə davam edir ---------- */
{const au=new Audio("music.mp3?v=3"),b=$("music");au.loop=true;au.volume=.35;au.preload="none";let want=LS.get("dmmusic")!=="off",pos=0;
 try{pos=+sessionStorage.getItem("dmpos")||0}catch(e){}
 au.addEventListener("loadedmetadata",()=>{if(pos)au.currentTime=pos%au.duration;pos=0});
 addEventListener("pagehide",()=>{try{sessionStorage.setItem("dmpos",au.currentTime||pos)}catch(e){}});
 const st=on=>{b.setAttribute("aria-pressed",on);b.setAttribute("aria-label",on?"Musiqini bağla":"Musiqini aç")};
 const EV=["pointerup","click","keydown"],off=()=>EV.forEach(t=>removeEventListener(t,first,true));
 const play=()=>au.play().then(()=>{st(true);off()}).catch(()=>st(false));
 const first=e=>{if(e.target.closest&&e.target.closest("#music"))return off();if(!want)return off();if(au.paused)play()};
 EV.forEach(t=>addEventListener(t,first,{capture:true,passive:true}));
 b.onclick=()=>{if(au.paused){want=true;play()}else{want=false;au.pause();st(false)}LS.set("dmmusic",want?"on":"off")};
 document.addEventListener("visibilitychange",()=>{if(document.hidden)au.pause();else if(want&&b.getAttribute("aria-pressed")=="true")play()});}
})();
