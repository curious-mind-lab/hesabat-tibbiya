const fs=require('fs'),path=require('path');
const calcs=require('./calcs.js').concat(require('./calcs2.js'));
const {U,CATS,M}=require('./meta.js');
const ARTS=require('./articles.js');
const INTROS=require('./intros.js');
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
const REVIEWED='4 ديسمبر 2026';
const ISSUES='https://github.com/curious-mind-lab/hesabat-tibbiya/issues/new';
const DISC='المحتوى مبني على معادلات منشورة في مراجع طبية، ولا يغني عن استشارة الطبيب أو التشخيص.';
const pm=t=>'https://pubmed.ncbi.nlm.nih.gov/?term='+encodeURIComponent(t);
const REFS=[
 ['منظمات وإرشادات',[
  ['WHO: Obesity and overweight (تصنيف BMI)','https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight'],
  ['WHO: Waist Circumference and Waist-Hip Ratio, Report of a WHO Expert Consultation (2008)','https://www.who.int/publications/i/item/9789241501491'],
  ['ACC/AHA 2017 Guideline for High Blood Pressure in Adults (Whelton PK et al.)',pm('Whelton 2017 ACC/AHA guideline prevention detection evaluation management high blood pressure adults')],
  ['ADA: Standards of Care in Diabetes','https://professional.diabetes.org/standards-of-care'],
  ['KDIGO: Clinical Practice Guideline for the Evaluation and Management of CKD','https://kdigo.org'],
  ['ACOG Committee Opinion 700: Methods for Estimating the Due Date','https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2017/05/methods-for-estimating-the-due-date'],
  ['IOM/NRC: Weight Gain During Pregnancy: Reexamining the Guidelines (2009)',pm('Weight Gain During Pregnancy: Reexamining the Guidelines Institute of Medicine 2009')]]],
 ['الأوراق العلمية الأصلية للمعادلات',[
  ['CKD-EPI 2021: Inker LA et al., N Engl J Med 2021;385:1737','https://doi.org/10.1056/NEJMoa2102953'],
  ['Mifflin MD et al., Am J Clin Nutr 1990 (السعرات وBMR)',pm('Mifflin 1990 A new predictive equation for resting energy expenditure in healthy individuals')],
  ['Devine BJ, Drug Intell Clin Pharm 1974 (الوزن المثالي)',pm('Devine 1974 Case study number 25 gentamicin therapy Drug Intelligence Clinical Pharmacy')],
  ['Mosteller RD, N Engl J Med 1987;317:1098 (مساحة سطح الجسم)',pm('Mosteller 1987 Simplified calculation of body-surface area')],
  ['Friedewald WT et al., Clin Chem 1972;18:499 (LDL)',pm('Friedewald 1972 Estimation of the concentration of low-density lipoprotein cholesterol in plasma without use of the preparative ultracentrifuge')],
  ['Nathan DM et al., Diabetes Care 2008 (HbA1c وeAG)',pm('Nathan 2008 Translating the A1C assay into estimated average glucose values')],
  ['Payne RB et al., BMJ 1973;4:643 (تصحيح الكالسيوم)',pm('Payne 1973 Interpretation of serum calcium in patients with abnormal serum proteins')],
  ['Kraut JA, Madias NE, Clin J Am Soc Nephrol 2007;2:162 (فجوة الأنيون)',pm('Kraut Madias 2007 Serum anion gap its uses and limitations in clinical medicine')],
  ['Tanaka H et al., J Am Coll Cardiol 2001;37:153 (معدل القلب الأقصى)',pm('Tanaka 2001 Age-predicted maximal heart rate revisited')],
  ['Wilcox AJ et al., N Engl J Med 1995 (نافذة الخصوبة)',pm('Wilcox 1995 Timing of sexual intercourse in relation to ovulation')],
  ['Hodgdon JA, Beckett MB, Naval Health Research Center 1984 (طريقة البحرية للدهون)',pm('Hodgdon Beckett 1984 Prediction of percent body fat for US Navy men and women')],
  ['ISSN Position Stand: protein and exercise (2017)',pm('International Society of Sports Nutrition position stand protein and exercise 2017')]]]];
const refsBody='<p>هذه المصادر التي بنيت عليها الحاسبات. كل صفحة أداة تذكر المرجع الخاص بها تحت «المعادلة والمرجع العلمي». بعض الروابط تفتح نتيجة بحث في PubMed عن الورقة الأصلية.</p>'+REFS.map(g=>'<h2>'+g[0]+'</h2><ul class="refs">'+g[1].map(r=>'<li><a href="'+r[1]+'" rel="noopener" target="_blank" dir="auto">'+r[0]+'</a></li>').join('')+'</ul>').join('')+'<p class="ref">'+DISC+'</p>';
const A='?v='+VER;
function layout(o){
 return '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
 +'<script>(function(){try{var t=localStorage.getItem("theme")||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light");document.documentElement.setAttribute("data-theme",t)}catch(e){}})()</script>'
 +'<title>'+esc(o.title)+'</title><meta name="description" content="'+esc(o.desc)+'"><link rel="canonical" href="'+SITE+o.url+'">'
 +'<meta property="og:title" content="'+esc(o.title)+'"><meta property="og:description" content="'+esc(o.desc)+'"><meta property="og:type" content="website"><meta property="og:locale" content="ar_AR">'
 +(F>=3?'<link rel="manifest" href="'+BASE+'/manifest.json"><meta name="theme-color" content="#0b6e8a"><link rel="icon" href="'+BASE+'/icon.svg" type="image/svg+xml">':'')
 +'<link rel="stylesheet" href="'+BASE+'/style.css'+A+'">'+adTag
 +(o.ld||[]).map(x=>'<script type="application/ld+json">'+jsonSafe(x)+'</script>').join('')+'</head><body>'
 +'<header><a class="brand" href="'+BASE+'/">'+cross+'<span>حاسبات طبية</span></a><nav><a href="'+BASE+'/articles/">مقالات</a><a href="'+BASE+'/about.html">من نحن</a><a href="'+BASE+'/privacy.html">الخصوصية</a>'+themeBtn+'</nav></header>'
 +'<main>'+o.content+'</main>'
 +'<footer><p>المحتوى للتوعية العامة فقط ولا يغني عن استشارة الطبيب. لا نخزن أي بيانات تدخلها.'+(F>=3?' الموقع يعمل بدون إنترنت بعد أول زيارة.':'')+'</p><p dir="ltr">by Dr Sayouda</p><p><a href="'+BASE+'/about.html">من نحن</a> · <a href="'+BASE+'/references.html">المراجع</a> · <a href="'+BASE+'/articles/">مقالات</a> · <a href="'+BASE+'/contact.html">تواصل معنا</a> · <a href="'+BASE+'/privacy.html">سياسة الخصوصية</a> · <a href="'+BASE+'/disclaimer.html">إخلاء المسؤولية</a> · <a href="'+BASE+'/terms.html">شروط الاستخدام</a></p></footer>'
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
 const relArts=ARTS.filter(a=>(a.related||[]).includes(c.slug));
 const relHtml=relArts.length?'<section><h2>اقرأ كمان</h2><p class="lead">شرح أوسع لمعنى النتيجة وطريقة قراءتها.</p><div class="grid">'+relArts.map(a=>'<a class="tile art" href="'+BASE+'/articles/'+a.slug+'/"><h2>'+a.title+'</h2><p>'+a.desc+'</p></a>').join('')+'</div></section>':'';
 const intro=INTROS[c.slug]?'<p class="intro">'+INTROS[c.slug]+'</p>':'';
 const content='<div class="pagehead"><h1>'+c.title+'</h1><p class="lead">'+c.short+'</p>'+ecg+'</div>'+intro+extra
  +'<form id="f" class="card" novalidate>'+form+'<button type="submit">احسب</button></form><div id="res" class="card result" aria-live="polite"></div><div id="after"></div>'
  +'<p class="reviewed">آخر مراجعة: '+REVIEWED+' · <a href="'+BASE+'/references.html">المراجع</a> · <a href="'+ISSUES+'" rel="noopener" target="_blank">أبلغ عن خطأ</a></p><article>'+body+'</article><section><h2>حاسبات أخرى</h2><ul>'+others+'</ul></section>'+relHtml
  +'<div class="medbox"><span class="mc">✚</span><p>'+DISC+'</p></div>';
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
home+='<section><h2>مقالات تشرح معنى النتائج</h2><p class="lead">شرح مبسط لتحاليل وقياسات شائعة، مبني على نفس المراجع اللي بنستخدمها في الحاسبات.</p><div class="grid">'+ARTS.map(a=>'<a class="tile art" href="'+BASE+'/articles/'+a.slug+'/"><h2>'+a.title+'</h2><p>'+a.desc+'</p></a>').join('')+'</div></section>';
write('index.html',layout({title:'حاسبات طبية: أدوات صحية مجانية بالعربي',desc:'حاسبات صحية وطبية مجانية بالعربية: مؤشر كتلة الجسم، السعرات، eGFR، السكر التراكمي، ضغط الدم والمزيد.',url:'/',content:home,ld:[{'@context':'https://schema.org','@type':'WebSite',name:'حاسبات طبية',url:SITE+'/',inLanguage:'ar'}]}));
const aboutBody=
 '<p>موقع «حاسبات طبية» أدوات صحية مجانية بالعربية، تساعد على فهم مؤشرات مثل الوزن والسعرات ووظائف الكلى والسكر التراكمي وضغط الدم.</p>'
 +'<h2>المنهج</h2><ul><li>كل حاسبة تطبق معادلة منشورة في ورقة علمية أو إرشاد رسمي، وليست معادلة مخترعة.</li><li>تتم مطابقة التطبيق مع المصدر الأصلي (المعامل والوحدات وحدود المعادلة).</li><li>كل صفحة أداة فيها اسم المعادلة وصيغتها ومرجعها، ومتى تكون النتيجة غير دقيقة، وتاريخ آخر مراجعة.</li></ul>'
 +'<h2>المصادر</h2><p>أهم المصادر: WHO وACC/AHA وADA وKDIGO وACOG والأوراق الأصلية للمعادلات. القائمة الكاملة مع الروابط في <a href="'+BASE+'/references.html">صفحة المراجع</a>.</p>'
 +'<h2>سياسة التحرير</h2><ul><li>تُبنى الأداة من المعادلة المنشورة كما هي، ثم تُجرب على أمثلة معروفة قبل النشر.</li><li>تُكتب حدود الأداة بوضوح، وأدوات الجرعات تحمل تحذيرا خاصا.</li><li>تُحدث الصفحة وتاريخ المراجعة عند أي تصحيح أو تغيير في المرجع.</li><li><strong>لم تتم مراجعة الموقع من طبيب متخصص حتى الآن.</strong> نذكر ذلك صراحة، ونرحب بأي ملاحظة من المختصين.</li><li>يستعين الموقع بأدوات ذكاء اصطناعي في كتابة الشرح والبرمجة، وتخضع مخرجاتها للمطابقة مع المصادر.</li></ul>'
 +'<h2>من يقف وراء الموقع؟</h2><p>يُدار الموقع بواسطة Dr Sayouda.</p>'
 +'<h2>الإبلاغ عن خطأ</h2><p>إذا وجدت خطأ في معادلة أو نص، أبلغنا عبر <a href="'+ISSUES+'" rel="noopener" target="_blank">صفحة الإبلاغ على GitHub</a> وسنراجعه ونصححه.</p>'
 +'<h2>الخصوصية والتمويل</h2><p>الحسابات تتم داخل متصفحك ولا نخزن ما تدخله. قد يعرض الموقع إعلانات لتغطية تكلفة التشغيل، ولا تؤثر الإعلانات على النتائج.</p>'
 +'<p class="ref">'+DISC+'</p>';
const pages={about:['من نحن <small class="by" dir="ltr">by Dr Sayouda</small>',aboutBody],
 references:['المراجع والمصادر',refsBody],
 privacy:['سياسة الخصوصية',
 '<p>آخر تحديث: 11 ديسمبر 2026. توضح هذه الصفحة ما يجمعه موقع «حاسبات طبية» وما لا يجمعه، وكيف تُستخدم الإعلانات.</p>'
 +'<h2>ما لا نجمعه</h2><p>كل الحسابات تتم داخل متصفحك. الأرقام التي تدخلها (الوزن، الطول، نتائج التحاليل، التواريخ) لا تُرسل إلى أي خادم ولا تُخزن عندنا، ولا نطلب تسجيل دخول ولا بريد إلكتروني لاستخدام أي حاسبة.</p>'
 +'<h2>ما يُحفظ في متصفحك</h2><p>نحفظ تفضيلا واحدا فقط في التخزين المحلي للمتصفح: الوضع الليلي أو النهاري. ويمكنك حذفه بمسح بيانات الموقع من إعدادات المتصفح. ولأن الموقع يعمل بدون إنترنت بعد أول زيارة، يحفظ المتصفح نسخة من الصفحات في ذاكرة التخزين المؤقت (cache).</p>'
 +'<h2>الإعلانات وملفات تعريف الارتباط</h2><p>قد يعرض الموقع إعلانات من شبكات إعلانية مثل Google AdSense لتغطية تكلفة التشغيل. تستخدم جوجل وشركاؤها من الموردين الخارجيين ملفات تعريف ارتباط (cookies) لعرض إعلانات بناء على زياراتك السابقة لهذا الموقع أو لمواقع أخرى. ويستخدمون أيضا ملف تعريف ارتباط DoubleClick لعرض إعلانات مخصصة. ويمكنك تعطيل الإعلانات المخصصة من <a href="https://www.google.com/settings/ads" rel="noopener" target="_blank">إعدادات إعلانات جوجل</a>، أو معرفة المزيد عن الإعلانات المخصصة من <a href="https://www.aboutads.info/choices/" rel="noopener" target="_blank">www.aboutads.info</a>.</p>'
 +'<h2>ما لا نفعله</h2><p>لا نبيع بيانات ولا نشارك أي بيانات شخصية مع أطراف أخرى، لعدم وجود بيانات شخصية نجمعها أصلا. ولا نستخدم حاليا أدوات تحليلات تتبع مثل Google Analytics. وإذا أضفنا أي أداة مستقبلا سنحدّث هذه الصفحة قبل تشغيلها.</p>'
 +'<h2>الاستضافة</h2><p>يُستضاف الموقع على GitHub Pages. خادم الاستضافة قد يسجل عنوان IP ووكيل المستخدم لأغراض أمنية وتشغيلية، ولا نصل إلى هذه السجلات ولا نستخدمها.</p>'
 +'<h2>الأطفال</h2><p>الموقع للتوعية العامة وليس موجها لمن هم دون 16 عاما، ولا نجمع بيانات عن أي شخص بأي عمر.</p>'
 +'<h2>التغييرات</h2><p>عند أي تغيير في هذه السياسة نحدّث تاريخ آخر تحديث أعلى الصفحة.</p>'
 +'<h2>التواصل</h2><p>لأي سؤال عن الخصوصية راسلنا عبر <a href="'+BASE+'/contact.html">صفحة التواصل</a>.</p>'],
 contact:['تواصل معنا',
 '<p>يسعدنا أي ملاحظة أو تصحيح. أسرع طريقة للتواصل هي صفحة الإبلاغ على GitHub، وهي عامة ويستطيع أي شخص متابعة الرد عليها.</p>'
 +'<h2>للإبلاغ عن خطأ</h2><p>افتح <a href="'+ISSUES+'" rel="noopener" target="_blank">صفحة الإبلاغ على GitHub</a> واكتب: رابط الصفحة، وما هي النتيجة التي ظهرت لك، وما تتوقع أن تكون. لو كان الخطأ في معادلة، اذكر المرجع إن أمكن.</p>'
 +'<h2>للاقتراحات</h2><p>لو عندك اقتراح لحاسبة جديدة أو لتحسين الشرح، اكتبه في نفس الصفحة مع سبب الحاجة إليه.</p>'
 +'<h2>ما لا نقدمه</h2><p>لا نقدم استشارات طبية فردية ولا نجيب على أسئلة عن حالات شخصية أو نتائج تحاليل لأشخاص. مثل هذه الأسئلة تحتاج طبيبا يرى التاريخ المرضي كاملا.</p>'
 +'<h2>مدة الرد</h2><p>نحاول الرد على البلاغات خلال أيام قليلة، وأولوية التصحيح للمعادلات والأخطاء الطبية.</p>'
 +'<p class="ref">'+DISC+'</p>'],
 terms:['شروط الاستخدام',
 '<p>آخر تحديث: 11 ديسمبر 2026. باستخدامك الموقع فإنك توافق على الشروط الموضحة في هذه الصفحة.</p>'
 +'<h2>طبيعة الخدمة</h2><p>الموقع يقدم حاسبات وأدوات تقديرية ومحتوى توعويا مجانا. المحتوى ليس استشارة طبية ولا تشخيصا ولا خطة علاج، ولا ينشئ علاقة طبيب بمريض. القرار الطبي يحتاج طبيبا يرى حالتك كاملة.</p>'
 +'<h2>استخدام النتائج</h2><p>النتائج تقديرية وتعتمد على الأرقام التي تدخلها. أنت المسؤول عن التأكد من صحة المدخلات وعن أي قرار تتخذه. لا تستخدم الموقع في حالات الطوارئ، واتصل بالطوارئ أو اذهب لأقرب مستشفى.</p>'
 +'<h2>الدقة والتحديثات</h2><p>نحاول أن تكون المعادلات مطابقة لمصادرها المنشورة، ونذكر المرجع وتاريخ آخر مراجعة في كل صفحة. مع ذلك قد يحتوي الموقع أخطاء، ولا نضمن أن كل معلومة محدثة أو مناسبة لحالتك. لو لاحظت خطأ، أبلغنا من <a href="'+BASE+'/contact.html">صفحة التواصل</a>.</p>'
 +'<h2>حدود المسؤولية</h2><p>الموقع وأي شخص يعمل عليه غير مسؤولين عن أي ضرر مباشر أو غير مباشر ينتج عن استخدام الموقع أو الاعتماد على نتائجه، بالقدر الذي يسمح به القانون.</p>'
 +'<h2>الملكية الفكرية</h2><p>نصوص الموقع وتصميمه ملك لصاحبه. المعادلات نفسها منشورة في مصادر علمية عامة ومراجع مذكورة في <a href="'+BASE+'/references.html">صفحة المراجع</a>. يمكنك مشاركة روابط الصفحات، ولا يجوز نسخ المحتوى ونشره كما هو على موقع آخر.</p>'
 +'<h2>الإعلانات</h2><p>قد يعرض الموقع إعلانات من شبكات إعلانية. الإعلانات لا تؤثر على المعادلات ولا على النتائج، ولا نتحكم في محتوى المواقع التي تفتحها من الإعلانات.</p>'
 +'<h2>روابط خارجية</h2><p>قد نضع روابط لمواقع أخرى مثل صفحات المراجع. لا نتحكم في هذه المواقع ولا نتحمل مسؤولية محتواها.</p>'
 +'<h2>التغييرات</h2><p>قد نحدّث هذه الشروط، وسيظهر تاريخ آخر تحديث أعلى الصفحة.</p>'
 +'<h2>التواصل</h2><p>لأي استفسار عن هذه الشروط راسلنا عبر <a href="'+BASE+'/contact.html">صفحة التواصل</a>.</p>'
 +'<p class="ref">'+DISC+'</p>'],
 disclaimer:['إخلاء المسؤولية','<p>المعلومات في هذا الموقع للتوعية العامة فقط ولا تعد تشخيصا أو علاجا أو بديلا عن استشارة الطبيب المختص. لا تتخذ قرارا علاجيا اعتمادا على هذا الموقع وحده.</p>']};
for(const k in pages){write(k+'.html',layout({title:pages[k][0].replace(/<[^>]*>/g,'')+' | حاسبات طبية',desc:pages[k][0].replace(/<[^>]*>/g,''),url:'/'+k+'.html',content:'<h1>'+pages[k][0]+'</h1>'+pages[k][1]}));urls.push('/'+k+'.html');}
// articles
const otherArts=a=>{const score=x=>((x.related||[]).filter(r=>(a.related||[]).includes(r)).length);return ARTS.filter(x=>x.slug!==a.slug).sort((p,q)=>score(q)-score(p)).slice(0,2)};
const artTile=a=>'<a class="tile art" href="'+BASE+'/articles/'+a.slug+'/"><h2>'+a.title+'</h2><p>'+a.desc+'</p><p class="ref">'+a.date+'</p></a>';
write('articles/index.html',layout({title:'مقالات طبية مبسطة بالعربي | حاسبات طبية',desc:'مقالات قصيرة تشرح معنى نتائج التحاليل والقياسات: وظائف الكلى وeGFR، السكر التراكمي HbA1c، ضغط الدم.',url:'/articles/',content:'<div class="pagehead"><h1>مقالات</h1><p class="lead">شرح مبسط لمعنى الأرقام في تحاليلك وقياساتك، مبني على مراجع منشورة.</p></div><div class="grid">'+ARTS.map(artTile).join('')+'</div><div class="medbox"><span class="mc">✚</span><p>'+DISC+'</p></div>'}));
urls.push('/articles/');
for(const a of ARTS){
 const ld=[{'@context':'https://schema.org','@type':'Article',headline:a.title,description:a.desc,inLanguage:'ar',datePublished:a.dateISO,dateModified:a.dateISO,author:{'@type':'Person',name:'Dr Sayouda'},publisher:{'@type':'Organization',name:'حاسبات طبية'},mainEntityOfPage:SITE+'/articles/'+a.slug+'/'}];
 const rel=(a.related||[]).filter(x=>bySlug[x]).map(x=>'<li><a href="'+BASE+'/'+x+'/">'+bySlug[x].title+'</a></li>').join('');
 const content='<div class="pagehead"><h1>'+a.title+'</h1><p class="lead">'+a.desc+'</p></div>'
  +'<p class="reviewed">آخر مراجعة: '+a.date+' · بقلم Dr Sayouda · <a href="'+BASE+'/references.html">المراجع</a></p>'
  +'<article class="post">'+a.body+'</article>'
  +(rel?'<section><h2>حاسبات مرتبطة</h2><ul>'+rel+'</ul></section>':'')
  +'<section><h2>مقالات أخرى</h2><div class="grid">'+otherArts(a).map(x=>'<a class="tile art" href="'+BASE+'/articles/'+x.slug+'/"><h2>'+x.title+'</h2><p>'+x.desc+'</p></a>').join('')+'</div></section>'
  +'<p><a href="'+BASE+'/articles/">كل المقالات</a></p>'
  +'<div class="medbox"><span class="mc">✚</span><p>'+DISC+'</p></div>';
 write('articles/'+a.slug+'/index.html',layout({title:a.title+' | حاسبات طبية',desc:a.desc,url:'/articles/'+a.slug+'/',content,ld}));
 urls.push('/articles/'+a.slug+'/');
}
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(u=>'<url><loc>'+SITE+u+'</loc></url>').join('')+'</urlset>');
write('robots.txt','User-agent: *\nAllow: /\nSitemap: '+SITE+'/sitemap.xml\n');
if(ADS)write('ads.txt','google.com, '+ADS+', DIRECT, f08c47fec0942fa0\n');
write('.nojekyll','');
if(F>=3){
 write('manifest.json',JSON.stringify({name:'حاسبات طبية',short_name:'حاسبات طبية',lang:'ar',dir:'rtl',start_url:BASE+'/',scope:BASE+'/',display:'standalone',background_color:'#f1f8fb',theme_color:'#0b6e8a',icons:[{src:BASE+'/icon.svg',sizes:'any',type:'image/svg+xml',purpose:'any maskable'}]}));
 write('icon.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="#0b6e8a"/><path d="M216 96h80v120h120v80H296v120h-80V296H96v-80h120z" fill="#fff"/></svg>');
 const files=[BASE+'/',BASE+'/style.css'+A,BASE+'/app.js'+A,BASE+'/icon.svg',BASE+'/manifest.json'].concat(urls.filter(u=>u!=='/').map(u=>BASE+u));
 write('sw.js',"const V='hsb-"+VER+"';const FILES="+JSON.stringify(files)+";\nself.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>0)))).then(()=>self.skipWaiting()))});\nself.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});\nself.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res}).catch(()=>caches.open(V).then(c=>c.match(r,{ignoreSearch:true}))));return}e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:false}).then(hit=>{const net=fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}).catch(()=>hit||c.match('"+BASE+"/'));return hit||net})))});\n");
}
console.log('built',urls.length,'pages, phase',F);
