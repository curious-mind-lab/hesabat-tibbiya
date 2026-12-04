(function(){
var BASE=window.SITE_BASE||'';
function $(i){return document.getElementById(i)}
// theme toggle
var tb=$('themeBtn');
if(tb)tb.addEventListener('click',function(){var t=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';document.documentElement.setAttribute('data-theme',t);try{localStorage.setItem('theme',t)}catch(e){}});
// arabic-aware normalize
function norm(s){return String(s||'').toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[^\u0600-\u06FFa-z0-9\s\/\-]/g,' ').replace(/\s+/g,' ').trim();}
// home: search + tabs
var q=$('q');
if(q){
 var tiles=[].slice.call(document.querySelectorAll('.tile'));
 tiles.forEach(function(t){t.setAttribute('data-n',norm(t.getAttribute('data-s')))});
 var cat='all';
 var apply=function(){var w=norm(q.value).split(' ').filter(Boolean),n=0;
  tiles.forEach(function(t){var ok=(cat==='all'||t.getAttribute('data-cat')===cat)&&w.every(function(x){return t.getAttribute('data-n').indexOf(x)>-1});t.hidden=!ok;if(ok)n++});
  $('none').hidden=n>0;};
 q.addEventListener('input',apply);
 [].forEach.call(document.querySelectorAll('.tab'),function(b){b.addEventListener('click',function(){cat=b.getAttribute('data-cat');[].forEach.call(document.querySelectorAll('.tab'),function(x){x.classList.toggle('on',x===b)});apply()})});
}
// install prompt
var dp;window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();dp=e;var b=$('installBtn');if(b){b.hidden=false;b.onclick=function(){dp.prompt();b.hidden=true}}});
if('serviceWorker' in navigator&&window.__sw!==0){try{if(document.querySelector('link[rel=manifest]'))navigator.serviceWorker.register(BASE+'/sw.js')}catch(e){}}
// calculator
var D=window.CALC;if(!D)return;
var form=$('f'),res=$('res'),after=$('after');
var ids=D.fields.map(function(f){return f.id});
var fn=new Function(ids.join(','),D.compute);
var postfn=D.post?new Function(ids.join(','),D.post):null;
var gfn=D.gauge?new Function(ids.join(','),'return '+D.gauge.expr):null;
function getVals(){var vals=[],bad=false;D.fields.forEach(function(f){var el=$(f.id),v;
 if(f.type==='select'){v=el.value}
 else if(f.type==='date'){v=el.value}
 else{v=parseFloat(el.value);if(isNaN(v)){bad=true}else{if(f.units){var k=f.units[$(f.id+'_u').selectedIndex];v=v*k[1]+k[2]}
  if(f.min!=null&&(v<f.min-1e-9||v>f.max+1e-9))bad=true}}
 vals.push(v)});return {vals:vals,bad:bad}}
// unit switch converts the displayed number
D.fields.forEach(function(f){if(!f.units)return;var sel=$(f.id+'_u');sel.setAttribute('data-prev','0');
 sel.addEventListener('change',function(){var el=$(f.id),v=parseFloat(el.value),p=f.units[+sel.getAttribute('data-prev')],n=f.units[sel.selectedIndex];
  if(!isNaN(v)){var base=v*p[1]+p[2];var nv=(base-n[2])/n[1];el.value=+nv.toFixed(2)}
  sel.setAttribute('data-prev',sel.selectedIndex);if(res.innerHTML&&!form.hasAttribute('data-dirty'))calc();});});
function gaugeHtml(v){var g=D.gauge,span=g.max-g.min,prev=g.min,segs='',zone=null;
 g.zones.forEach(function(z){var w=(Math.min(z[0],g.max)-prev)/span*100;segs+='<span style="flex:'+w+';background:'+z[1]+'"></span>';if(zone===null&&v<=z[0])zone=z;prev=Math.min(z[0],g.max)});
 if(zone===null)zone=g.zones[g.zones.length-1];
 var p=Math.max(0,Math.min(100,(v-g.min)/span*100));
 return '<div class="gauge" dir="ltr"><div class="gbar">'+segs+'</div><div class="gmark" style="left:'+p+'%"></div></div><div class="gz" style="color:'+zone[1]+'">'+zone[2]+'</div>';}
var lastText='';
function calc(){var g=getVals();
 if(g.bad){res.innerHTML='<p class="err">تأكد من إدخال قيم صحيحة ضمن المدى المعقول.</p>';after.innerHTML='';return}
 var rows=fn.apply(null,g.vals);if(postfn)rows=rows.concat(postfn.apply(null,g.vals));
 var h=rows.map(function(x){return '<div class="row"><span>'+x[0]+'</span><strong>'+x[1]+'</strong></div>'}).join('');
 if(gfn){var gv=gfn.apply(null,g.vals);if(isFinite(gv))h+=gaugeHtml(gv)}
 res.innerHTML=h;
 lastText=D.title+'\n'+rows.map(function(x){return x[0]+': '+x[1]}).join('\n')+'\n'+location.origin+location.pathname;
 var a='';
 if(D.copy)a+='<button type="button" class="ghost" id="copyBtn">نسخ النتيجة</button>';
 if(D.links&&D.links.length){var qs=[];D.fields.forEach(function(f,i){var v=g.vals[i];if(v!==''&&v!=null&&!(typeof v==='number'&&isNaN(v)))qs.push(f.id+'='+encodeURIComponent(v))});
  a+='<div class="xlinks"><p>الخطوة التالية (بياناتك تنتقل تلقائيا):</p>'+D.links.map(function(l){return '<a class="xl" href="'+l.href+'?'+qs.join('&')+'">'+l.label+' ←</a>'}).join('')+'</div>'}
 after.innerHTML=a;
 var cb=$('copyBtn');if(cb)cb.onclick=function(){var done=function(){cb.textContent='تم النسخ ✓'};
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(lastText).then(done,fb)}else fb();
  function fb(){var t=document.createElement('textarea');t.value=lastText;document.body.appendChild(t);t.select();try{document.execCommand('copy');done()}catch(e){}document.body.removeChild(t)}};
}
form.addEventListener('submit',function(e){e.preventDefault();calc()});
// prefill from URL (base units) and auto-calc
var sp=new URLSearchParams(location.search),any=false;
D.fields.forEach(function(f){var v=sp.get(f.id);if(v===null)return;var el=$(f.id);
 if(f.type==='select'){for(var i=0;i<el.options.length;i++)if(el.options[i].value===v){el.value=v;any=true}}
 else if(f.type==='date'){el.value=v;any=true}
 else{var n=parseFloat(v);if(!isNaN(n)){el.value=+n.toFixed(2);any=true}}});
if(any)calc();
})();
