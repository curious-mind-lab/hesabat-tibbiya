const fs=require('fs'),path=require('path');
const calcs=require('./calcs.js').concat(require('./calcs2.js'));
const BASE=process.env.BASE||'/hesabat-tibbiya';
const SITE=process.env.SITE||('https://curious-mind-lab.github.io'+BASE);
const ADS=process.env.ADSENSE_CLIENT||''; // e.g. ca-pub-XXXX, set after approval
const out='dist';fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
const ICON={bmi:'⚖️',calories:'🔥','water':'💧','due-date':'🤰','ideal-weight':'🎯',bmr:'⚡',protein:'🥩','waist-hip-ratio':'📏','body-fat':'💪',ovulation:'🌸',gfr:'🧪','blood-pressure':'🩺',bsa:'🧍','heart-rate-zones':'❤️','pregnancy-weight-gain':'👶',ldl:'🫀',hba1c:'🍬','corrected-calcium':'🦴','anion-gap':'⚗️','dose-by-weight':'💊'};
const esc=s=>s.replace(/"/g,'&quot;');
const adTag=ADS?`<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADS}" crossorigin="anonymous"></script>`:'';
function layout({title,desc,url,content,ld}){return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${SITE}${url}">
<link rel="stylesheet" href="${BASE}/style.css?v=${Date.now()}">${adTag}${ld?`<script type="application/ld+json">${JSON.stringify(ld)}</script>`:''}</head><body>
<header><a class="brand" href="${BASE}/"><svg class="logo" viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><circle cx="16" cy="16" r="15" fill="#fff"/><path d="M13 7h6v6h6v6h-6v6h-6v-6H7v-6h6z" fill="#0b6e8a"/></svg><span>حاسبات طبية</span></a><nav><a href="${BASE}/about.html">من نحن</a><a href="${BASE}/privacy.html">الخصوصية</a></nav></header>
<main>${content}</main>
<footer><p>المحتوى للتوعية العامة فقط ولا يغني عن استشارة الطبيب. لا نخزن أي بيانات تدخلها.</p><p><a href="${BASE}/about.html">من نحن</a> · <a href="${BASE}/privacy.html">سياسة الخصوصية</a> · <a href="${BASE}/disclaimer.html">إخلاء المسؤولية</a></p></footer></body></html>`;}
function write(p,c){fs.mkdirSync(path.dirname(path.join(out,p)),{recursive:true});fs.writeFileSync(path.join(out,p),c);}
fs.copyFileSync('style.css',out+'/style.css');
fs.readdirSync('.').filter(f=>/^google[0-9a-f]+\.html$/.test(f)).forEach(f=>fs.copyFileSync(f,out+'/'+f));
const urls=['/'];
for(const c of calcs){
 const f=c.fields.map(x=>{
  if(x.type==='select')return `<label>${x.label}<select id="${x.id}">${x.opts.map(o=>`<option value="${o[0]}">${o[1]}</option>`).join('')}</select></label>`;
  if(x.type==='date')return `<label>${x.label}<input id="${x.id}" type="date"></label>`;
  return `<label>${x.label}<input id="${x.id}" type="number" inputmode="decimal" min="${x.min}" max="${x.max}" value="${x.def}"></label>`;}).join('');
 const ids=c.fields.map(x=>x.id);
 const num=x=>x.type||false;
 const vars=c.fields.map(x=>`var ${x.id}=document.getElementById('${x.id}').value;${(x.type)?'':`${x.id}=parseFloat(${x.id});`}`).join('');
 const script=`<script>function calc(){${vars}var bad=false;${c.fields.filter(x=>!x.type).map(x=>`if(isNaN(${x.id})||${x.id}<${x.min}||${x.id}>${x.max})bad=true;`).join('')}var el=document.getElementById('res');if(bad){el.innerHTML='<p class="err">تأكد من إدخال قيم صحيحة.</p>';return;}var r=(function(){${c.compute}})();el.innerHTML=r.map(function(x){return '<div class="row"><span>'+x[0]+'</span><strong>'+x[1]+'</strong></div>'}).join('');}document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();calc();});</script>`;
 const others=calcs.filter(o=>o!==c).map(o=>`<li><a href="${BASE}/${o.slug}/">${o.title}</a></li>`).join('');
 const content=`<div class="pagehead"><h1>${c.title}</h1><p class="lead">${c.short}</p><svg class="ecg" viewBox="0 0 600 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30h130l12-8 10 8h30l10-6 8 6h20l10 26 12-52 14 40 8-12h60l14-10 12 10h90l12-8 10 8h170" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><form id="f" class="card">${f}<button type="submit">احسب</button></form><div id="res" class="card result" aria-live="polite"></div>
 <article>${c.body}</article><section><h2>حاسبات أخرى</h2><ul>${others}</ul></section><div class="medbox"><span class="mc">✚</span><p>هذه الأداة للتوعية فقط ولا تغني عن استشارة الطبيب. المعادلات مأخوذة من مراجع منشورة مثل WHO وACC/AHA وADA وKDIGO.</p></div>${script}`;
 write(`${c.slug}/index.html`,layout({title:c.title+' | حاسبات طبية',desc:c.short,url:`/${c.slug}/`,content,ld:{'@context':'https://schema.org','@type':'WebApplication',name:c.title,description:c.short,inLanguage:'ar',applicationCategory:'HealthApplication',operatingSystem:'Any',offers:{'@type':'Offer',price:'0',priceCurrency:'USD'}}}));
 urls.push(`/${c.slug}/`);
}
write('index.html',layout({title:'حاسبات طبية: أدوات صحية مجانية بالعربي',desc:'حاسبات صحية وطبية مجانية بالعربية: مؤشر كتلة الجسم، السعرات، الماء، موعد الولادة والمزيد.',url:'/',content:`<section class="hero"><h1>حاسبات طبية مجانية بالعربي</h1><p>أدوات سريعة وسهلة لحساب مؤشرات صحتك، مع شرح مبسط لكل نتيجة.</p><div class="badges"><span class="badge">✚ ${calcs.length} حاسبة مجانية</span><span class="badge">معادلات من مراجع طبية معتمدة</span><span class="badge">بدون تسجيل</span></div><svg class="ecg" viewBox="0 0 600 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30h130l12-8 10 8h30l10-6 8 6h20l10 26 12-52 14 40 8-12h60l14-10 12 10h90l12-8 10 8h170" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></section><div class="grid">${calcs.map((c,i)=>`<a class="tile" style="animation-delay:${i*40}ms" href="${BASE}/${c.slug}/"><span class="ic">${ICON[c.slug]||'🩺'}</span><h2>${c.title}</h2><p>${c.short}</p></a>`).join('')}</div>`}));
const pages={about:['من نحن','<p>موقع حاسبات طبية يقدم أدوات صحية مجانية بالعربية مع شرح مبسط. المحتوى يعده ويراجعه طالب طب ويعتمد على معادلات ومراجع منشورة معروفة. نحاول تحديث المحتوى باستمرار.</p>'],
 privacy:['سياسة الخصوصية','<p>لا نجمع ولا نخزن أي بيانات تدخلها في الحاسبات؛ كل الحسابات تتم داخل متصفحك. قد نستخدم خدمات إعلانية مثل Google AdSense تستخدم ملفات تعريف الارتباط لعرض إعلانات مناسبة، ويمكنك إدارتها من إعدادات إعلانات جوجل.</p>'],
 disclaimer:['إخلاء المسؤولية','<p>المعلومات في هذا الموقع للتوعية العامة فقط ولا تعد تشخيصا أو علاجا أو بديلا عن استشارة الطبيب المختص. لا تتخذ قرارا علاجيا اعتمادا على هذا الموقع وحده.</p>']};
for(const k in pages){write(k+'.html',layout({title:pages[k][0]+' | حاسبات طبية',desc:pages[k][0],url:'/'+k+'.html',content:`<h1>${pages[k][0]}</h1>${pages[k][1]}`}));urls.push('/'+k+'.html');}
write('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(u=>`<url><loc>${SITE}${u}</loc></url>`).join('')}</urlset>`);
write('robots.txt',`User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
write('.nojekyll','');
console.log('built',urls.length,'pages');
