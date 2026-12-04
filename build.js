const fs=require('fs'),path=require('path');
const calcs=require('./calcs.js').concat(require('./calcs2.js'));
const {U,CATS,M}=require('./meta.js');
const BASE=process.env.BASE||'/hesabat-tibbiya';
const SITE=process.env.SITE||('https://curious-mind-lab.github.io'+BASE);
const ADS=process.env.ADSENSE_CLIENT||'';
let F=4;try{F=parseInt(fs.readFileSync('phase.txt','utf8'))||4}catch(e){}
if(process.env.PHASE)F=parseInt(process.env.PHASE);
const VER=Date.now();
const out='dist';fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const jsonSafe=o=>JSON.stringify(o).replace(/</g,'\\u003c');
function write(p,c){fs.mkdirSync(path.dirname(path.join(out,p)),{recursive:true});fs.writeFileSync(path.join(out,p),c);}
const ICON={bmi:'⚖️',calories:'🔥',water:'💧','due-date':'🤰','ideal-weight':'🎯',bmr:'⚡',protein:'🥩','waist-hip-ratio':'📏','body-fat':'💪',ovulation:'🌸',gfr:'🧪','blood-pressure':'🩺',bsa:'🧍','heart-rate-zones':'❤️','pregnancy-weight-gain':'👶',ldl:'🫀',hba1c:'🍬','corrected-calcium':'🦴','anion-gap':'⚗️','dose-by-weight':'💊'};
const cross='<svg class="logo" viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><circle cx="16" cy="16" r="15" fill="#fff"/><path d="M13 7h6v6h6v6h-6v6h-6v-6H7v-6h6z" fill="#0b6e8a"/></svg>';
const ecg='<svg class="ecg" viewBox="0 0 600 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30h130l12-8 10 8h30l10-6 8 6h20l10 26 12-52 14 40 8-12h60l14-10 12 10h90l12-8 10 8h170" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const themeBtn='<button id="themeBtn" class="themebtn" type="button" aria-label="الوضع الليلي"><svg class="i-moon" viewBox="0 0 24 24" width="20" height="20"><path d="M21 13.5A9 9 0 1 1 10.5 3a7 7 0 0 0 10.5 10.5z" fill="currentColor"/></svg><svg class="i-sun" viewBox="0 0 24 24" width="20" height="20"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><g stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></g></svg></button>';
const adTag=ADS?'<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+ADS+'" crossorigin="anonymous"></script>':'';
const A='?v='+VER;
function layout(o){
 return '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
 +'<script>(function(){try{var t=localStorage.getItem("theme")||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light");document.documentElement.setAttribute("data-theme",t)}catch(e){}})()</script>'
 +'<title>'+esc(o.title)+'</title><meta name="description" content="'+esc(o.desc)+'"><link rel="canonical" href="'+SITE+o.url+'">'
 +'<meta property="og:title" content="'+esc(o.title)+'"><meta property="og:description" content="'+esc(o.desc)+'"><meta property="og:type" content="website"><meta property="og:locale" content="ar_AR">'
 +(F>=3?'<link rel="manifest" href="'+BASE+'/manifest.json"><meta name="theme-color" content="#0b6e8a"><link rel="icon" href="'+BASE+'/icon.svg" type="image/svg+xml">':'')
 +'<link rel="stylesheet" href="'+BASE+'/style.css'+A+'">'+adTag
 +(o.ld||[]).map(x=>'<script type="application/ld+json">'+jsonSafe(x)+'</script>').join('')+'</head><body>'
 +'<header><a class="brand" href="'+BASE+'/">'+cross+'<span>حاسبات طبية</span></a><nav><a href="'+BASE+'/about.html">من نحن</a><a href="'+BASE+'/privacy.html">الخصوصية</a>'+themeBtn+'</nav></header>'
 +'<main>'+o.content+'</main>'
 +'<footer><p>المحتوى للتوعية العامة فقط ولا يغني عن استشارة الطبيب. لا نخزن أي بيانات تدخلها.'+(F>=3?' الموقع يعمل بدون إنترنت بعد أول زيارة.':'')+'</p><p><a href="'+BASE+'/about.html">من نحن</a> · <a href="'+BASE+'/privacy.html">سياسة الخصوصية</a> · <a href="'+BASE+'/disclaimer.html">إخلاء المسؤولية</a></p></footer>'
 +'<script>window.SITE_BASE='+JSON.stringify(BASE)+';window.SITE_URL='+JSON.stringify(SITE)+';'+(o.data?'window.CALC='+jsonSafe(o.data)+';':'')+'</script>'
 +'<script src="'+BASE+'/app.js'+A+'" defer></script></body></html>';
}
fs.copyFileSync('style.css',out+'/style.css');fs.copyFileSync('app.js',out+'/app.js');
fs.readdirSync('.').filter(f=>/^google[0-9a-f]+\.html$/.test(f)).forEach(f=>fs.copyFileSync(f,out+'/'+f));
const urls=['/'];
const bySlug={};calcs.forEach(c=>bySlug[c.slug]=c);
for(const c of calcs){
 const m=M[c.slug]||{};
 const fields=c.fields.map(f=>{
  const g=Object.assign({},f);
  const un=m.units&&m.units[f.id];
  if(un&&U[un]){g.units=U[un];g.label=f.label.replace(/\s*\([^)]*\)\s*$/,'');}
  return g;});
 const form=fields.map(f=>{
  const idl=f.id;
  if(f.type==='select')return '<label>'+f.label+'<select id="'+idl+'">'+f.opts.map(o=>'<option value="'+o[0]+'">'+o[1]+'</option>').join('')+'</select></label>';
  if(f.type==='date')return '<label>'+f.label+'<input id="'+idl+'" type="date"></label>';
  const inp='<input id="'+idl+'" type="number" inputmode="decimal" step="any" value="'+f.def+'">';
  if(f.units)return '<label>'+f.label+'<span class="uwrap">'+inp+'<select id="'+idl+'_u" class="usel" aria-label="الوحدة">'+f.units.map(u=>'<option>'+u[0]+'</option>').join('')+'</select></span></label>';
  return '<label>'+f.label+inp+'</label>';}).join('');
 const data={slug:c.slug,title:c.title,fields:fields.map(f=>({id:f.id,label:f.label,type:f.type||'num',min:f.min,max:f.max,units:f.units})),compute:c.compute,post:(F>=1?m.post:undefined)};
 if(F>=3&&m.gauge)data.gauge=m.gauge;
 if(F>=3&&m.links)data.links=m.links.map(l=>({href:BASE+'/'+l[0]+'/',label:l[1]}));
 data.copy=F>=3;
 let body=c.body;
 let extra='';
 if(F>=2){
  if(m.warn)extra+='<div class="warnbox"><strong>تنبيه مهم: أداة حساسة</strong><ul><li>الجرعة اليومية الكلية تختلف عن جرعة المرة الواحدة. راجع الفرق في النتيجة قبل أي استخدام.</li><li>قارن الناتج دائما بالحد الأقصى للجرعة (Max Dose) من النشرة أو المرجع الدوائي.</li><li>هذه الأداة لا تحدد دواء ولا جرعة آمنة، والقرار للطبيب أو الصيدلي.</li></ul></div>';
  if(m.formula)body+='<h2>المعادلة والمرجع العلمي</h2><div class="formula"><p><strong>'+m.formula.name+'</strong></p><p class="expr" dir="auto">'+m.formula.expr+'</p><p class="ref">المرجع: <span dir="auto">'+m.formula.ref+'</span></p></div>';
  if(m.limits)body+='<h2>متى تكون النتيجة غير دقيقة؟</h2><ul>'+m.limits.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
 }
 if(F>=4&&m.faq)body+='<h2>أسئلة شائعة</h2><div class="faq">'+m.faq.map(q=>'<details><summary>'+q[0]+'</summary><p>'+q[1]+'</p></details>').join('')+'</div>';
 const others=calcs.filter(o=>o!==c).map(o=>'<li><a href="'+BASE+'/'+o.slug+'/">'+o.title+'</a></li>').join('');
 const content='<div class="pagehead"><h1>'+c.title+'</h1><p class="lead">'+c.short+'</p>'+ecg+'</div>'+extra
  +'<form id="f" class="card" novalidate>'+form+'<button type="submit">احسب</button></form><div id="res" class="card result" aria-live="polite"></div><div id="after"></div>'
  +'<article>'+body+'</article><section><h2>حاسبات أخرى</h2><ul>'+others+'</ul></section>'
  +'<div class="medbox"><span class="mc">✚</span><p>هذه الأداة للتوعية فقط ولا تغني عن استشارة الطبيب. المعادلات مأخوذة من مراجع منشورة مثل WHO وACC/AHA وADA وKDIGO.</p></div>';
 const title=(F>=4&&m.title)?m.title+' | حاسبات طبية':c.title+' | حاسبات طبية';
 const desc=(F>=4&&m.desc)?m.desc:c.short;
 const ld=[{'@context':'https://schema.org','@type':'WebApplication',name:c.title,description:desc,inLanguage:'ar',applicationCategory:'HealthApplication',operatingSystem:'Any',offers:{'@type':'Offer',price:'0',priceCurrency:'USD'}}];
 if(F>=4&&m.faq)ld.push({'@context':'https://schema.org','@type':'FAQPage',mainEntity:m.faq.map(q=>({'@type':'Question',name:q[0],acceptedAnswer:{'@type':'Answer',text:q[1]}}))});
 write(c.slug+'/index.html',layout({title,desc,url:'/'+c.slug+'/',content,ld,data}));
 urls.push('/'+c.slug+'/');
}
// home
let home;
const tiles=calcs.map((c,i)=>{const m=M[c.slug]||{};return '<a class="tile" data-cat="'+(m.cat||'nut')+'" data-s="'+esc(c.title+' '+c.short+' '+(m.kw||''))+'" style="animation-delay:'+(i*30)+'ms" href="'+BASE+'/'+c.slug+'/"><span class="ic">'+(ICON[c.slug]||'🩺')+'</span><h2>'+c.title+'</h2><p>'+c.short+'</p></a>';}).join('');
const tools=F>=1?'<div class="searchbar"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 16l5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><input id="q" type="search" placeholder="ابحث: eGFR أو سكر تراكمي أو BMI..." autocomplete="off" aria-label="بحث"></div><div class="tabs" role="tablist">'+CATS.map((c,i)=>'<button type="button" class="tab'+(i?'':' on')+'" data-cat="'+c[0]+'">'+c[1]+'</button>').join('')+'</div><p id="none" class="none" hidden>لا توجد نتائج. جرب كلمة أخرى بالعربي أو الإنجليزي.</p>':'';
home='<section class="hero"><h1>حاسبات طبية مجانية بالعربي</h1><p>أدوات سريعة وسهلة لحساب مؤشرات صحتك، مع شرح مبسط لكل نتيجة.</p><div class="badges"><span class="badge">✚ '+calcs.length+' حاسبة مجانية</span><span class="badge">معادلات من مراجع طبية معتمدة</span><span class="badge">بدون تسجيل</span>'+(F>=3?'<button id="installBtn" class="badge installbtn" type="button" hidden>ثبّت التطبيق</button>':'')+'</div>'+ecg+'</section>'+tools+'<div class="grid">'+tiles+'</div>';
write('index.html',layout({title:'حاسبات طبية: أدوات صحية مجانية بالعربي',desc:'حاسبات صحية وطبية مجانية بالعربية: مؤشر كتلة الجسم، السعرات، eGFR، السكر التراكمي، ضغط الدم والمزيد.',url:'/',content:home,ld:[{'@context':'https://schema.org','@type':'WebSite',name:'حاسبات طبية',url:SITE+'/',inLanguage:'ar'}]}));
const aboutBody=F>=2?
 '<p>موقع «حاسبات طبية» أدوات صحية مجانية بالعربية، تساعد على فهم مؤشرات مثل الوزن والسعرات ووظائف الكلى والسكر التراكمي وضغط الدم.</p>'
 +'<h2>من يقف وراء الموقع؟</h2><p>يعد الموقع ويديره طالب في كلية الطب (الفرقة الثانية)، ويستعين بأدوات ذكاء اصطناعي في البرمجة وكتابة الشرح. نذكر ذلك بوضوح حتى تعرف حدود ما نقدمه.</p>'
 +'<h2>كيف نعد المحتوى؟</h2><ul><li>كل حاسبة مبنية على معادلة منشورة، ونذكر اسم المعادلة ومرجعها داخل صفحة الأداة.</li><li>نكتب حدود كل معادلة ومتى تكون غير دقيقة.</li><li>لا يراجع الموقع حاليا طبيب متخصص. إذا كنت طبيبا وتريد الإبلاغ عن خطأ، فملاحظاتك مرحب بها وسنصححها.</li></ul>'
 +'<h2>الخصوصية والتمويل</h2><p>الحسابات تتم داخل متصفحك ولا نخزن ما تدخله. قد يعرض الموقع إعلانات لتغطية تكلفة التشغيل، ولا تؤثر الإعلانات على النتائج.</p>'
 :'<p>موقع حاسبات طبية يقدم أدوات صحية مجانية بالعربية مع شرح مبسط. المحتوى يعده ويراجعه طالب طب ويعتمد على معادلات ومراجع منشورة معروفة.</p>';
const pages={about:['من نحن',aboutBody],
 privacy:['سياسة الخصوصية','<p>لا نجمع ولا نخزن أي بيانات تدخلها في الحاسبات؛ كل الحسابات تتم داخل متصفحك. نحفظ في متصفحك فقط تفضيل الوضع الليلي. قد نستخدم خدمات إعلانية مثل Google AdSense تستخدم ملفات تعريف الارتباط لعرض إعلانات مناسبة، ويمكنك إدارتها من إعدادات إعلانات جوجل.</p>'],
 disclaimer:['إخلاء المسؤولية','<p>المعلومات في هذا الموقع للتوعية العامة فقط ولا تعد تشخيصا أو علاجا أو بديلا عن استشارة الطبيب المختص. لا تتخذ قرارا علاجيا اعتمادا على هذا الموقع وحده.</p>']};
for(const k in pages){write(k+'.html',layout({title:pages[k][0]+' | حاسبات طبية',desc:pages[k][0],url:'/'+k+'.html',content:'<h1>'+pages[k][0]+'</h1>'+pages[k][1]}));urls.push('/'+k+'.html');}
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(u=>'<url><loc>'+SITE+u+'</loc></url>').join('')+'</urlset>');
write('robots.txt','User-agent: *\nAllow: /\nSitemap: '+SITE+'/sitemap.xml\n');
write('.nojekyll','');
if(F>=3){
 write('manifest.json',JSON.stringify({name:'حاسبات طبية',short_name:'حاسبات طبية',lang:'ar',dir:'rtl',start_url:BASE+'/',scope:BASE+'/',display:'standalone',background_color:'#f1f8fb',theme_color:'#0b6e8a',icons:[{src:BASE+'/icon.svg',sizes:'any',type:'image/svg+xml',purpose:'any maskable'}]}));
 write('icon.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="#0b6e8a"/><path d="M216 96h80v120h120v80H296v120h-80V296H96v-80h120z" fill="#fff"/></svg>');
 const files=[BASE+'/',BASE+'/style.css'+A,BASE+'/app.js'+A,BASE+'/icon.svg',BASE+'/manifest.json'].concat(urls.filter(u=>u!=='/').map(u=>BASE+u));
 write('sw.js',"const V='hsb-"+VER+"';const FILES="+JSON.stringify(files)+";\nself.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>0)))).then(()=>self.skipWaiting()))});\nself.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});\nself.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:r.mode==='navigate'}).then(hit=>{const net=fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}).catch(()=>hit||c.match('"+BASE+"/'));return hit||net})))});\n");
}
console.log('built',urls.length,'pages, phase',F);
