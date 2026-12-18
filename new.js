(function(){
var W=window.WORDS,L=window.L3,WL=window.WORD_LESSON,INFO=window.LESSON_INFO,SER=window.SERIES||{};
var ART=['der','die','das'];
/* ---------- audio file names for the two text-only lists ---------- */
function audSlug(s){
  return String(s==null?'':s).toLowerCase()
    .replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss')
    .replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
}
function lsAud(x){return 'audio/ls-'+audSlug((ART[x.a]||'')+' '+x.w)+'.mp3'}
var SND_ID={'ä':'ae','ö':'oe','ü':'ue','ß':'ss','ch':'ch','sch':'sch','w':'w','v':'v','z':'z','ei':'ei','ie':'ie'};
function sndAud(s){return 'audio/snd-'+(SND_ID[s[0]]||audSlug(s[0]))+'.mp3'}
/* plan labels: the two «امتحان كامل» days are review days, not exams */
function LS(t){return String(t==null?'':t).replace(/امتحان كامل/g,'مراجعة شاملة')}
var V=document.getElementById('view');
/* ---------- UX: motion, feedback, sound (all optional, all user-gesture only) ---------- */
var UX=(function(){
  var K='wzd.snd',snd=1;
  try{var v=localStorage.getItem(K);snd=(v==null)?1:(+v?1:0)}catch(e){}
  var RED=(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)||false;
  var cache={};
  function play(n){
    if(!snd)return;
    try{var a=cache[n]||(cache[n]=new Audio('audio/ui/'+n+'.mp3'));a.volume=0.8;a.currentTime=0;var p=a.play();if(p&&p.catch)p.catch(function(){})}catch(e){}
  }
  function haptic(p){if(!snd)return;try{if(navigator.vibrate)navigator.vibrate(p)}catch(e){}}
  function sync(){var b=document.getElementById('sndbtn');if(b){b.textContent=snd?'\uD83D\uDD0A':'\uD83D\uDD07';b.setAttribute('aria-label',snd?'\u0627\u0644\u0635\u0648\u062a \u0645\u0641\u062a\u0648\u062d':'\u0627\u0644\u0635\u0648\u062a \u0645\u0642\u0641\u0648\u0644')}}
  function fx(kind){
    if(kind==='ok'){play('correct');haptic(10)}
    else if(kind==='no'){play('wrong');haptic([6,40,6])}
    else if(kind==='done'){play('complete');haptic([12,50,12])}
    else {play('tap');haptic(6)}
  }
  function celebrate(){
    if(RED)return;
    try{var d=document.createElement('div');d.className='celebrate';d.innerHTML='<i></i>';document.body.appendChild(d);setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d)},600)}catch(e){}
  }
  function bars(){
    if(RED)return;
    Array.prototype.forEach.call(document.querySelectorAll('.bar i'),function(el){
      var t=el.style.width;if(!t||t==='0%')return;
      el.style.width='0%';
      requestAnimationFrame(function(){requestAnimationFrame(function(){el.style.width=t})});
    });
  }
  return {fx:fx,celebrate:celebrate,bars:bars,sync:sync,reduced:function(){return RED},
    sound:function(){return snd},
    setSound:function(on){snd=on?1:0;try{localStorage.setItem(K,String(snd))}catch(e){}sync()}};
})();
(function(){
  var hd=document.querySelector('header');
  if(hd&&!document.getElementById('sndbtn')){
    var b=document.createElement('button');b.id='sndbtn';b.className='sndbtn';b.type='button';
    b.onclick=function(){UX.setSound(!UX.sound())};
    var tl=hd.querySelector('.tiles');
    if(tl&&tl.parentNode)tl.parentNode.insertBefore(b,tl);else hd.appendChild(b);
  }
  UX.sync();
  var mo=new MutationObserver(function(){V.classList.remove('enter');void V.offsetWidth;V.classList.add('enter');UX.bars();UX.sync()});
  mo.observe(V,{childList:true});
  document.addEventListener('click',function(e){
    var b=e.target&&e.target.closest?e.target.closest('button,.opt,.wzd-opt,.wzd-next,.lsn-opt,.lsn-next'):null;
    if(!b||!b.dataset||b.dataset.fxdone)return;
    var qNo=function(){return document.querySelectorAll('#view .no,#view .wzd-bad').length};
    var qAll=function(){return document.querySelectorAll('#view .ok,#view .no,#view .wzd-ok,#view .wzd-bad').length};
    var bNo=qNo(),bAll=qAll();
    setTimeout(function(){
      if(qNo()>bNo)UX.fx('no');
      else if(qAll()>bAll)UX.fx('ok');
      else UX.fx('tap');
    },140);
  },true);
  var _lastDone=0;
  var mo2=new MutationObserver(function(){
    try{
      var t=V.innerText||'';
      if(/خلصت التمرين|نجحت — اليوم خلص|خلصت الدرس/.test(t)){
        var now=Date.now();
        if(now-_lastDone>1500){_lastDone=now;UX.fx('done');UX.celebrate()}
      }
    }catch(e){}
  });
  mo2.observe(V,{childList:true});
})();

var key='artikel.v1',S={};
try{S=JSON.parse(localStorage.getItem(key))||{}}catch(e){S={}}
S.w=S.w||{};
function save(){try{localStorage.setItem(key,JSON.stringify(S))}catch(e){}}
function rec(id,ok){
  var r=S.w[id]||{ef:2.5,iv:0,reps:0,lapses:0,due:0,ok:0,bad:0,seen:0,last:0};
  r.seen++;
  if(ok){r.ok++;r.reps++;r.iv=r.iv?Math.round(r.iv*2.2):1;r.due=Date.now()+r.iv*864e5}
  else{r.bad++;r.lapses++;r.reps=0;r.iv=0;r.due=Date.now()}
  r.last=Date.now();S.w[id]=r;save();
}
function B(x){return '<bdi>'+x+'</bdi>'}
function col(w){return w.p?'var(--sun)':'var(--'+ART[w.a]+')'}
function artSpan(a){var k=ART[a]||'';return k?'<span class="ar '+k+'">'+k+'</span> ':''}
function head(w){return w.p?w.w:artSpan(w.a)+w.w}
function deC(t){
  if(t==null)return '';
  var s=String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  return s.replace(/\b(der|die|das|den|dem|des)\b(?=\s+[A-ZÄÖÜ])/g,function(m,a){
    var k=(a==='die')?'die':((a==='das')?'das':'der');
    return '<span class="ar '+k+'">'+a+'</span>';
  });
}
function words(n){
  if(window.HAND&&window.HAND[n])return window.HAND[n].map(function(i){return W.filter(function(w){return w.i===i})[0]}).filter(Boolean);
  return W.filter(function(w){return WL[w.i]===n});
}
function mastered(n){return words(n).filter(function(w){return S.w[w.i]&&S.w[w.i].ok>=2}).length}
/* صوت واحد لكل الأزرار: mp3 → بدون البادئة → صوت المتصفح الألماني */
function speakDe(de,onFail){
  var t=String(de==null?'':de).trim();
  if(!t||!('speechSynthesis' in window)){if(onFail)onFail();return}
  var syn=window.speechSynthesis,tries=0;
  function go(){
    var vs=[],v=null,i;
    try{vs=syn.getVoices()||[]}catch(e){}
    for(i=0;i<vs.length;i++){if(/^de(-|_|$)/i.test(vs[i].lang||'')){v=vs[i];break}}
    if(!v&&!vs.length&&tries++<2){setTimeout(go,350);return}
    if(!v){if(onFail)onFail();return}
    try{
      var u=new SpeechSynthesisUtterance(t);u.lang='de-DE';u.voice=v;u.rate=.9;
      syn.cancel();syn.speak(u);
    }catch(e){if(onFail)onFail()}
  }
  go();
}
function wzdSay(file,de,onFail){
  if(typeof window.wzdSpeak==='function'){try{return window.wzdSpeak(file,de,onFail)}catch(e){}}
  if(!file){speakDe(de,onFail);return null}
  try{
    var a=new Audio(file);
    a.onerror=function(){speakDe(de,onFail)};
    var p=a.play();
    if(p&&p.catch)p.catch(function(){speakDe(de,onFail)});
    return a;
  }catch(e){speakDe(de,onFail);return null}
}
window.wzdSay=wzdSay;
function sayFile(f,el,de){
  wzdSay(f,de,function(){if(el)el.textContent='الصوت قيد التسجيل — اقرأ النص الآن'});
}
function say(w){var pend=w.i>=9000;sayFile('audio/'+(w.f||'w'+w.i)+'.mp3',pend?document.getElementById('wnote'):null,(w.d||w.w||''))}
var _wa=null;
function playEx(n,i,el){
  if(_wa){try{_wa.pause()}catch(e){}}
  var _ex=(window.EX&&window.EX[n]&&window.EX[n][i])||{},_exde=_ex.de||'';
  _wa=wzdSay('ex/ex-'+n+'-'+('0'+(i+1)).slice(-2)+'.mp3',_exde,function(){if(el)el.textContent='الصوت لم يُسجَّل بعد'});
}
function playWord(w,el){
  if(_wa){try{_wa.pause();_wa.currentTime=0}catch(e){}}
  _wa=wzdSay('audio/'+(w.f||'w'+w.i)+'.mp3',(w.d||w.w||''),function(){if(el)el.textContent='الصوت قيد التسجيل'});
  return _wa;
}

/* ---------- home ---------- */
function openDay(n){
  var L=window.LESSON;
  if(L&&typeof L.open==='function'){L.open(n);return}
  var days=(window.PLAN&&window.PLAN.days)||[],d=days[n-1]||null,l=pLessons(d||{});
  if(!l.length){plan();return}
  var t=(l.filter(function(x){return !(S.done&&S.done[x])})[0])||l[0];
  lesson(t,0);
}
function openLesson(n){
  var L=window.LESSON;
  if(L&&typeof L.open==='function'){
    var days=(window.PLAN&&window.PLAN.days)||[],day=0;
    days.forEach(function(d){if(!day&&pLessons(d).indexOf(n)>=0)day=d.n});
    if(day){L.open(day);return}
  }
  lesson(n,0);
}
function homeDay(){
  var days=(window.PLAN&&window.PLAN.days)||[];
  if(!days.length)return null;
  var cur=pCurrentDay(),SRS=window.WZD_SRS,i;
  if(SRS&&typeof SRS.dayOpen==='function'){
    if(SRS.dayOpen(cur))return days[cur-1];
    for(i=cur;i<=days.length;i++){if(SRS.dayOpen(i))return days[i-1]}
  }
  return days[cur-1]||days[0];
}
function home(){
  var d=homeDay();
  var h='<h2>Hallo, Ahmed 👋</h2><p class=dim>سلسلة أيامك: '+(S.streak||0)+'</p>';
  if(d){
    var ls=pLessons(d),need=pneed(d),tk=Math.min(pticked(d),need),st=pst(d);
    var pc=Math.round(tk/Math.max(1,need)*100);
    var tgt=(ls.filter(function(x){return !(S.done&&S.done[x])})[0])||ls[0]||0;
    var lb=ls.length?('الدرس '+B(ls[0])+(ls[1]?' + '+B(ls[1]):'')):LS(d.ls);
    h+='<div class=card><div class=dim>خطوتك التالية · يوم '+B(d.n)+' · '+d.wd+' '+B(d.date)+' ديسمبر</div>';
    h+='<h2 style="margin-top:2px">'+d.title+'</h2>';
    h+='<div class=dim style="margin-top:4px">اليوم: '+lb+'</div>';
    h+='<div class=bar style="margin:10px 0 6px"><i style="width:'+pc+'%"></i></div>';
    h+='<p class=dim style="margin:0">'+B(tk)+' من '+B(need)+' كلمة اليوم'+(st.done?' · ✓ تم تسجيل اليوم':'')+'</p>';
    if(tgt){h+='<p class=dim style="margin:4px 0 0;font-size:.78rem">الدرس '+B(tgt)+': '+B(mastered(tgt))+' من '+B(words(tgt).length)+' كلمة متقنة</p>'}
    h+='<button class=main id=go style="margin-top:10px">'+(ls.length?(st.done?'راجع درس اليوم':((tk>0||pLessonsDone(d))?'أكمل درس اليوم':'ابدأ درس اليوم')):'افتح الخطة')+'</button></div>';
  }else{
    var n=+(S.myLesson||1),tot=words(n).length,pc2=Math.round(mastered(n)/Math.max(1,tot)*100);
    h+='<div class=card><div class=dim>خطوتك التالية</div><h2>الدرس '+n+': '+INFO[n].t+'</h2>';
    h+='<div class=bar><i style="width:'+pc2+'%"></i></div>';
    h+='<p class=dim>'+B(mastered(n))+' من '+B(tot)+' كلمة متقنة</p>';
    h+='<button class=main id=go>ابدأ الدرس</button></div>';
  }
  h+='<div class=card><b>مواد الدراسة</b><p class=dim>ملفات PDF للمراجعة والخطة والكلمات.</p><button id=home-materials>افتح مواد الدراسة</button></div>';
  V.innerHTML=h;
  document.getElementById('go').onclick=function(){
    var dd=homeDay();
    if(dd){openDay(dd.n);return}
    openLesson(+(S.myLesson||1));
  };
  document.getElementById('home-materials').onclick=materials;
}

/* ---------- steps ---------- */
var STEPS=[['rev','مراجعة كلمات الدرس السابق',20],['g','القاعدة وتمارينها',45],['w','كلمات جديدة',40],['br','راحة',30],['nicos','Nicos Weg',55],['spk','التحدث بصوت مرتفع',30],['wri','كتابة',20]];
function stepsFor(n){return STEPS}
function stepDone(n,k){return !!(S.dn&&S.dn[n]&&S.dn[n][k])}
function bar(n,i){
  var st=stepsFor(n),dots='';
  st.forEach(function(s,k){dots+='<i class="'+(k<=i?'on':'')+(stepDone(n,s[0])?' done':'')+'"></i>'});
  var cur=st[i];
  return '<div class=step>'+dots+'</div><div class=dim>الجزء '+B(i+1)+' من '+B(st.length)+' · '+cur[1]+' · '+B(cur[2])+' دقيقة</div>';
}
function nav(n,i){var st=stepsFor(n);return '<div class="grid" style="margin-top:12px"><button id=pv>السابق</button><button class=main id=nx>التالي</button></div><button id=dn class=main style="width:100%;margin-top:10px;background:#22c55e33;border-color:#22c55e">✓ أنهيت — '+B(st[i][2])+' دقيقة</button>'}

/* ---------- verbs ---------- */
var PR=['ich','du','er/sie/es','wir','ihr','sie/Sie'],KS=['ich','du','er','wir','ihr','sie'];
function fallbackVerb(inf){
  var prefRe=/^(an|auf|ein|aus|um|mit|zu|ab|vor|nach|bei|weg|zurück)/;
  var m=inf.match(prefRe),pref=m?m[1]:'';
  var stem=inf.slice(pref.length).replace(/en$/,'');
  function ends(t){return {ich:t+'e',du:t+'st',er:t+'t',wir:t+'en',ihr:t+'t',sie:t+'en'}}
  return {inf:inf,aux:'haben',pp:'ge'+stem+'t',pref:pref,refl:false,gen:true,
    pres:ends(stem),
    pret:{ich:stem+'te',du:stem+'test',er:stem+'te',wir:stem+'ten',ihr:stem+'tet',sie:stem+'ten'},
    perf:{ich:'habe',du:'hast',er:'hat',wir:'haben',ihr:'habt',sie:'haben'},R:null};
}
function vnotes(v){
  var out=[],ci=v.pres.ich||'',cd=v.pres.du||'',ce=v.pres.er||'';
  if(v.refl)out.push('فعل منعكس: يأتي معه sich (sich anmelden).');
  if(v.pref)out.push('فعل منفصل: المقطع «'+v.pref+'» يذهب إلى آخر الجملة.');
  var a=(ci.match(/[aeiouäöü]+/)||[''])[0],b=(cd.match(/[aeiouäöü]+/)||[''])[0];
  if(a&&b&&a!==b)out.push('تغيير حرف العلة مع du و er/sie/es: '+ci+' → '+cd+' / '+ce+'.');
  if(v.gen)out.push('التصريف مُشتق من القاعدة (فعل منتظم)، وليس من جدول الأفعال الشاذة.');
  out.push('نهايات المضارع: ich -e، du -st، er/sie/es -t، wir -en، ihr -t، sie/Sie -en.');
  out.push('الماضي التام بـ'+(v.aux==='sein'?'sein':'haben')+': '+(v.perf.ich||'habe')+' '+v.pp+'.');
  return out;
}
function vtab(w){
  if(w.p!=='v')return '';
  var v=(window.VERBS||{})[w.i]||fallbackVerb(w.w);
  function rf(k){return v.R?' '+v.R[k]:''}
  function pres(k){return v.pres[k]+rf(k)+(v.pref?' '+v.pref:'')}
  function pret(k){return v.pret[k]+rf(k)+(v.pref?' '+v.pref:'')}
  function perf(k){return v.perf[k]+rf(k)+' '+v.pp}
  var rows='';
  KS.forEach(function(k,j){
    rows+='<tr><td class=de>'+PR[j]+'</td><td class=de>'+pres(k)+'</td><td class=de>'+pret(k)+'</td><td class=de>'+perf(k)+'</td></tr>';
  });
  var notes=vnotes(v).map(function(x){return '• '+x}).join('<br>');
  var h='<div class=card><div class=de style="font-weight:600">'+v.inf+'</div>';
  h+='<div class=dim style="margin:4px 0 8px">'+notes+'</div>';
  h+='<div style="overflow-x:auto"><table dir=ltr class=vt><tr class=dim><td></td><td>Präsens</td><td>Präteritum</td><td>Perfekt</td></tr>'+rows+'</table></div></div>';
  return h;
}

/* ---------- listening pool ---------- */
function lines(n){
  var N=((window.NICOS||{})[n]||[]).slice(0,10).map(function(x){return {p:'nicos/'+x.a+'.mp3',de:x.de,ar:x.ar}});
  var ls=(window.LS3||[])[n-1];
  var O=ls?ls.lines.map(function(l){return {p:'lsit/'+l.f+'.mp3',de:l.de,ar:''}}):[];
  return N.concat(O.slice(0,Math.max(0,10-N.length)));
}
function ar3(Ls,k){
  var pool=Ls.filter(function(x,j){return j!==k&&x.ar}).map(function(x){return x.ar});
  var d=pool.slice(k%Math.max(1,pool.length)).concat(pool).filter(function(x){return x!==Ls[k].ar}).slice(0,2);
  var o=[Ls[k].ar].concat(d);
  var a=(k*7)%o.length;
  var r=o.slice();r.splice(0,1);r.splice(a,0,Ls[k].ar);
  return {o:r,a:a};
}

/* ---------- solve & explain block ---------- */
function qaBlock(items,title,pfx){
  pfx=pfx||'sq';
  var h='<div class=card><b>'+(title||'الحل والشرح')+'</b><div class=dim>أجب، ثم اطّلع على الإجابة والسبب.</div></div>';
  items.forEach(function(it,i){
    h+='<div class=card><div class=de style="margin:4px 0">'+(i+1)+'. '+deC(it.q)+'</div>';
    it.o.forEach(function(o,k){h+='<button class="opt de" data-sq="'+i+'" data-sqp="'+pfx+'" data-k="'+k+'">'+deC(o)+'</button>'});
    h+='<div id=sqr'+pfx+i+' class=dim style="display:none;margin-top:8px"></div></div>';
  });
  return h;
}
function wireQA(items,pfx){
  if(!items)return;
  pfx=pfx||'sq';
  Array.prototype.forEach.call(V.querySelectorAll('[data-sq][data-sqp="'+pfx+'"]'),function(b){
    b.onclick=function(){
      var i=+b.dataset.sq,it=items[i];
      Array.prototype.forEach.call(V.querySelectorAll('[data-sq="'+i+'"][data-sqp="'+pfx+'"]'),function(x){x.classList.remove('ok','no')});
      var _ok=+b.dataset.k===it.a;b.classList.add(_ok?'ok':'no');b.dataset.fxdone='1';UX.fx(_ok?'ok':'no');
      var box=document.getElementById('sqr'+pfx+i);
      if(box){box.style.display='block';box.classList.add('reveal');box.innerHTML='<b style="color:#7ee2a8">الإجابة: '+deC(it.o[it.a])+'</b><div style="margin-top:4px">السبب: '+it.why+'</div>'}
    };
  });
}

/* ---------- step views ---------- */
function wordItems(n){
  var ws=words(n),items=[],done={};
  for(var k=0;k<ws.length&&items.length<4;k++){
    var w=ws[k];
    if(!w.ex||w.ex.indexOf(w.w)<0||done[w.i])continue;
    var sent=w.ex.split(w.w).join('___');
    if(sent.indexOf('___')<0)continue;
    var others=ws.filter(function(x){return x.i!==w.i&&x.p===w.p});
    if(others.length<2)others=ws.filter(function(x){return x.i!==w.i});
    var o=[],dd=(k*5+1)%others.length,used2=0,pos=k%3;
    for(var j=0;j<3;j++){
      if(j===pos){o.push(w.w)}
      else{
        var guard=0;
        while(guard++<others.length*2){
          var cand=others[dd%others.length];dd++;
          if(cand.i!==w.i&&o.indexOf(cand.w)<0){o.push(cand.w);used2++;break;}
        }
        if(used2<j-pos)o.push(w.w);
      }
    }
    if(o[pos]!==w.w)continue;
    done[w.i]=1;
    items.push({q:sent,o:o,a:pos,why:w.w+' معناها «'+w.ar+'»، فيأخذها المكان الفارغ.'});
  }
  var ns=ws.filter(function(x){return !x.p&&x.pl&&x.pl!=='-'&&x.pl!==x.w});
  for(var m=0;m<ns.length&&items.length<6;m++){
    var x=ns[m],others2=ns.filter(function(y){return y.i!==x.i});
    if(others2.length<2)continue;
    var o2=[],pos2=(m+1)%3,dd2=0;
    for(var j2=0;j2<3;j2++){
      if(j2===pos2){o2.push('die '+x.pl)}
      else{while(dd2<others2.length&&o2.indexOf('die '+others2[dd2].pl)>=0)dd2++;
           if(dd2<others2.length)o2.push('die '+others2[dd2++].pl);else o2.push('die '+x.pl);}
    }
    if(o2[pos2]!=='die '+x.pl)continue;
    items.push({q:'ما جمع «'+head(x)+'»؟',o:o2,a:pos2,why:'جمع '+head(x)+' هو die '+x.pl+'.'});
  }
  return items;
}
function subTopics(n){
  var ws=words(n),map={},order=[];
  ws.forEach(function(w){var k=w.t||'alltag';if(!map[k]){map[k]=[];order.push(k)}map[k].push(w)});
  var guard=0;
  while(order.length<3&&guard++<5){
    var big=null;
    order.forEach(function(k){if(map[k].length>3&&(!big||map[k].length>map[big].length))big=k});
    if(!big)break;
    var arr=map[big],half=Math.ceil(arr.length/2);
    map[big]=arr.slice(0,half);
    var nk=big+'2';map[nk]=arr.slice(half);order.splice(order.indexOf(big)+1,0,nk);
  }
  var T=window.TOPICS||{};
  return order.filter(function(k){return map[k].length}).map(function(k){
    var g=map[k],allVerb=g.every(function(w){return w.p==='v'}),allAdj=g.every(function(w){return w.p==='adj'});
    var gp=allVerb?'تصريف الفعل في المضارع وموقعه في الجملة':(allAdj?'الصفة ومقارنتها':'الأداة والجمع والمفرد');
    var base=k.replace(/2$/,''),nm=T[base]||T[k]||'موضوع';
    if(k!==base)nm=nm+' — تكملة';
    return {t:nm,ws:g,gp:gp,items:wordItemsOf(n,g)};
  }).slice(0,4);
}
function wordItemsOf(n,list){
  var save=null;
  var items=[],ws=list;
  for(var k=0;k<ws.length&&items.length<2;k++){
    var w=ws[k];
    if(!w.ex||w.ex.indexOf(w.w)<0)continue;
    var sent=w.ex.split(w.w).join('___');
    var others=ws.filter(function(x){return x.i!==w.i});
    if(others.length<1)continue;
    var o=[w.w,others[0].w,others[others.length>1?1:0].w];
    var a=o.indexOf(w.w);
    if(o.length<2)continue;
    items.push({q:sent,o:o,a:a,why:w.w+' معناها «'+w.ar+'».'});
  }
  var ns=ws.filter(function(x){return !x.p&&x.pl&&x.pl!=='-'&&x.pl!==x.w});
  if(ns.length&&items.length<2){
    var x=ns[0];
    items.push({q:'ما جمع «'+head(x)+'»؟',o:['die '+x.pl,head(x),'die '+x.w],a:0,why:'جمع '+head(x)+' هو die '+x.pl+'.'});
  }
  return items;
}
function exBlock(n){
  var a=(window.EX||{})[n];if(!a||!a.length)return '';
  var h='<div class=card><b>أمثلة مسموعة</b><div class=dim style="margin-bottom:6px">اضغط ▶ لسماع المثال، و↻ لإعادة سماعه.</div>';
  a.forEach(function(e,i){
    h+='<div class=wrow><div class=wtx><div class=de>'+deC(e.de)+'</div><div class=dim>'+e.ar+'</div></div>';
    h+='<div class=wbt><button class=mini data-ex="'+i+'">▶</button><button class=mini data-exr="'+i+'">↻</button></div></div>';
  });
  return h+'</div>';
}
function viewWords(n){
  var ws=words(n).slice(0,40),idx=(+(S._ci||0))%ws.length,w=ws[idx];
  var h='<h2>'+INFO[n].t+'</h2>';
  h+='<button class=flash style="--c:'+col(w)+'"><span class=de>'+head(w)+'</span>';
  h+='<small>'+(w.p?'':'الجمع: '+(w.pl==='-'?deC(w.w):deC('die '+w.pl)))+'</small>';
  h+='<small>'+w.ar+'</small><small class=de>'+deC(w.ex)+'</small></button>';
  h+=vtab(w);
  h+='<div class="grid" style="margin-bottom:12px"><button class=main id=wp>▶ استمع إلى الكلمة</button><button id=wr>↻ إعادة</button></div>';
  h+='<div class=dim id=wnote>'+B(idx+1)+' من '+B(ws.length)+'</div>';
  h+='<div class="grid"><button id=again>ما زلت بحاجة إلى مراجعة</button><button id=know>حفظتُها</button></div>';
  var subs=subTopics(n);
  h+='<div class=card style="margin-top:12px"><b>كلمات الدرس — '+B(subs.length)+' مواضيع</b><div class=dim style="margin-bottom:6px">اضغط ▶ للاستماع، و↻ لإعادة الاستماع.</div>';
  subs.forEach(function(sb){
    h+='<div class=dim style="margin:12px 0 4px;color:#d9b46a">'+sb.t+' · '+sb.gp+'</div>';
    sb.ws.forEach(function(x){
      var j=ws.indexOf(x);
      h+='<div class="wrow'+(j===idx?' cur':'')+'"><div class=wtx><span class=de>'+head(x)+'</span><div class=dim>'+x.ar+'</div></div>';
      h+='<div class=wbt><button class=mini data-pw="'+j+'">▶</button><button class=mini data-rw="'+j+'">↻</button></div></div>';
    });
  });
  h+='</div>';
  var wi=wordItems(n);
  if(wi.length)h+=qaBlock(wi,'تدريب على الكلمات','wd');
  h+=exBlock(n);
  return h;
}
function revItems(n){
  var prev=n-1;
  if(prev<1||!L[prev])return [];
  return wordItems(prev).slice(0,3);
}
function viewRev(n){
  var prev=n-1,h='<h2>مراجعة كلمات الدرس السابق</h2>';
  if(prev<1||!L[prev]){
    return h+'<div class=card>هذه أول خطوة في التطبيق، ولا يوجد درس قبلها. راجع كلمات هذا الدرس بسرعة ثم أكمل.</div>';
  }
  var ws=words(prev).slice(0,12);
  h+='<div class=card><b>كلمات الدرس '+B(prev)+': '+INFO[prev].t+'</b><div class=dim style="margin-bottom:6px">اضغط ▶ للاستماع، و↻ لإعادة الاستماع.</div>';
  ws.forEach(function(x,j){
    h+='<div class=wrow><div class=wtx><span class=de>'+head(x)+'</span><div class=dim>'+x.ar+'</div></div>';
    h+='<div class=wbt><button class=mini data-rv="'+j+'">▶</button><button class=mini data-rvr="'+j+'">↻</button></div></div>';
  });
  h+='</div>';
  var it=revItems(n);
  if(it.length)h+=qaBlock(it,'اختبر نفسك بسرعة','rv');
  return h;
}
function viewBreak(){
  return '<h2>راحة</h2><div class=card><p>نصف ساعة راحة، لا تُحتسب في المذاكرة. قم للمشي، واشرب شيئًا، ثم أكمل.</p><div class=dim>عند العودة اضغط «أنهيت الخطوة».</div></div>';
}
function viewNicos(n){
  var f=SER[n],h='<h2>Nicos Weg</h2>';
  if(f){
    h+='<div class=card><div class=dim>الفيلم '+B(f.film)+' — <span class=de>'+f.title+'</span></div>';
    f.lines.forEach(function(l,li){
      h+='<div style="margin:10px 0"><div class=de>'+l.de+'</div><div class=dim>'+l.ar+'</div><button data-l='+li+' class=mini>▶ استمع</button></div>';
    });
    h+='<a href="'+f.url+'" target=_blank rel=noopener><button class=main style="width:100%;margin-top:8px">شاهد الفيلم على DW</button></a>';
    h+='<div class=dim style="margin-top:6px">learngerman.dw.com</div></div>';
  }else{
    h+='<div class=card><div class=dim>هذا الدرس ليس له فيلم Nicos Weg مخصص.</div><p>افتح دورة Nicos Weg وتابع الوحدة المناسبة لمستواك، واستمع 10 دقائق على الأقل.</p>';
    h+='<a href="https://learngerman.dw.com/de/nicos-weg-a2/s-95857263" target=_blank rel=noopener><button class=main style="width:100%;margin-top:8px">افتح Nicos Weg على DW</button></a>';
    h+='<div class=dim style="margin-top:6px">learngerman.dw.com</div></div>';
  }
  h+='<div class=card><b>الاستماع — تمارين على الحوار</b><div class=dim>استمع إلى الأسطر وأجب عن الأسئلة.</div></div>'+viewListen(n);
  return h;
}
function viewSit(n){
  var s=L[n].sit,h='<h2>موقف حياة: '+s.t+'</h2>';
  h+='<div class=card><p>'+s.d+'</p></div>';
  h+='<div class=card><div class=dim style="margin-bottom:8px">جمل الموقف</div>';
  s.keys.forEach(function(k,ki){
    h+='<div style="margin:10px 0"><div class=de>'+k.de+'</div><div class=dim>'+k.ar+'</div><button data-k='+ki+' class=mini>▶ استمع</button></div>';
  });
  h+='</div><button class=main id=gols style="width:100%">استمع إلى الموقف كاملًا</button>';
  return h;
}
function viewListen(n){
  var c=L[n],Ls=lines(n),ls3=(window.LS3||[])[n-1],pend=ls3&&ls3.na;
  if(!Ls.length)return '<div class=card>الاستماع قيد الإعداد.</div>';
  var k=(+(S._li||0))%Ls.length,ln=Ls[k],opts=ln.ar?ar3(Ls,k):null;
  var h='<h2>استماع: '+c.sit.t+'</h2>';
  if(pend)h+='<div class=card><b>الصوت قيد التسجيل الآن.</b><div class=dim>اقرأ الجمل أدناه، والصوت سيتوفر قريبًا.</div></div>';
  h+='<div class=card style="text-align:center"><button class=main id=pl style="max-width:200px">▶ استمع</button>';
  h+='<div class=dim style="margin-top:8px">سطر '+B(k+1)+' من '+B(Ls.length)+'</div>';
  h+='<div id=tx class="de dim" style="margin-top:10px">';
  h+=pend?'<div class=de>'+ln.de+'</div>':'<button id=sh>أظهر النص</button>';
  h+='</div><div class="grid" style="margin-top:10px"><button id=lp>أعد السطر</button><button id=ns>السطر التالي</button></div></div>';
  if(opts){
    h+='<div class=card><b>ما معنى الجملة؟</b>';
    opts.o.forEach(function(o,j){h+='<button class=opt data-k='+j+'>'+o+'</button>'});
    h+='</div>';
  }else if(ls3){
    h+='<div class=card><b class=de>'+ls3.q.q+'</b>';
    ls3.q.o.forEach(function(o,j){h+='<button class="opt de" data-k='+j+'>'+o+'</button>'});
    h+='</div>';
  }
  var sk=(window.SKILLS||{})[n];
  if(sk&&sk.hq)h+=qaBlock(sk.hq,'أسئلة على الاستماع','hq');
  return h;
}
function vidId(n){return ('0'+n).slice(-2)}
function videoBlock(n){
  return '<div class="card vid" id="vidbox" data-n="'+n+'" hidden></div>';
}
function wireVideo(n){
  var box=document.getElementById('vidbox');
  if(!box)return;
  var id=vidId(n),src='video/grammar-'+id+'.mp4',poster='video/grammar-'+id+'.jpg';
  var drop=function(){try{if(box.parentNode)box.parentNode.removeChild(box)}catch(e){}};
  try{
    fetch(src,{method:'HEAD'}).then(function(r){
      if(!r||!r.ok){drop();return}
      box.hidden=false;
      box.innerHTML='<div class=ph><b>شرح القاعدة بالفيديو</b><span class=dim id=viddur></span></div>'+
        '<div class=vidframe><div class=vidsk id=vidsk></div>'+
        '<video id=vidp controls playsinline preload=metadata poster="'+poster+'" src="'+src+'"></video></div>';
      var v=document.getElementById('vidp'),sk=document.getElementById('vidsk');
      var clear=function(){if(sk&&sk.parentNode)sk.parentNode.removeChild(sk)};
      if(v){
        v.addEventListener('loadedmetadata',function(){
          clear();
          var d=document.getElementById('viddur');
          if(d&&v.duration&&isFinite(v.duration))d.textContent=Math.floor(v.duration/60)+':'+('0'+Math.floor(v.duration%60)).slice(-2);
        });
        v.addEventListener('error',drop);
      }
      setTimeout(clear,4000);
    }).catch(drop);
  }catch(e){drop()}
}
function viewGrammar(n){
  var g=L[n].g,h='<h2>'+g.t+'</h2>';
  h+='<div class=card><div class="de dim" style="margin-bottom:6px">'+deC(g.de)+'</div><p><b>القاعدة:</b> '+g.rule+'</p></div>';
  h+=videoBlock(n);
  h+='<div class=card><table dir=ltr class=gt>';
  var hd=g.head||['الاسم','الجملة',''];
  h+='<tr>';
  hd.forEach(function(x){h+='<td>'+x+'</td>'});
  h+='</tr>';
  g.rows.forEach(function(r){
    h+='<tr><td class=de>'+deC(r[0])+'</td><td class=de><b>'+deC(r[1])+'</b></td><td dir=rtl style="text-align:right">'+r[2]+'</td></tr>';
  });
  h+='</table></div>';
  g.ex.forEach(function(e){
    h+='<div class=card><div class=de>'+deC(e[0])+'</div><div class=dim>'+e[1]+'</div></div>';
  });
  h+='<div class=card><b>تنبيه</b><p class=dim>'+g.warn+'</p></div>';
  var dr=(window.DRILL||{})[n];
  if(dr){
    h+='<div class=card><b>الحل والشرح</b><div class=dim>أجب، ثم اطّلع على الإجابة والسبب.</div></div>';
    dr.forEach(function(it,i){
      h+='<div class=card><div class=de style="margin:4px 0">'+(i+1)+'. '+deC(it.q)+'</div>';
      it.o.forEach(function(o,k){h+='<button class="opt de" data-d="'+i+'" data-k="'+k+'">'+deC(o)+'</button>'});
      h+='<div id=dy'+i+' class=dim style="display:none;margin-top:8px"></div></div>';
    });
  }else{
    h+='<div class=card><b>تدريب</b><div class=de style="margin:6px 0">'+deC(g.chk.q)+'</div>';
    g.chk.o.forEach(function(o,k){h+='<button class="opt de" data-k='+k+'>'+deC(o)+'</button>'});
    h+='</div>';
  }
  var subs=subTopics(n);
  if(subs.length>1){
    h+='<div class=card><b>المواضيع والقاعدة في كل موضوع</b><div class=dim>كل موضوع معه الجزء الخاص به من القاعدة وتمارينه.</div></div>';
    subs.forEach(function(sb,si){
      h+='<div class=card><b style="color:#d9b46a">'+sb.t+'</b><div class=dim style="margin:4px 0">'+sb.gp+'</div>';
      h+='<div class=de>'+sb.ws.slice(0,3).map(function(w){return head(w)}).join(' · ')+'</div></div>';
      if(sb.items.length)h+=qaBlock(sb.items,'الحل والشرح — '+sb.t,'s'+si);
    });
  }
  h+='<div class=dim style="margin-top:8px">المرجع: '+g.ref+'</div>';
  return h;
}
function viewRead(n){
  var r=(window.READ||{})[n];
  if(!r)return '<div class=card>قيد الإعداد.</div>';
  var h='<h2>Lesen</h2><div class=card><div class=de style="line-height:2">'+r.t.join('<br>')+'</div>';
  h+='<button id=trb style="margin-top:10px">أظهر الترجمة</button>';
  h+='<div id=trx class=dim style="margin-top:8px;display:none">'+r.ar.join('<br>')+'</div></div>';
  var skr=(window.SKILLS||{})[n];
  if(skr&&skr.rq){
    h+=qaBlock(skr.rq,'أسئلة على النص','rq');
  }else{
    r.q.forEach(function(q,qi){
      h+='<div class=card><b class=de>'+q.q+'</b>';
      q.o.forEach(function(o,j){h+='<button class="opt de" data-q='+qi+' data-k='+j+'>'+o+'</button>'});
      h+='</div>';
    });
  }
  return h;
}
function viewWrite(n){
  var h='<div class=card><h2>Schreiben</h2><p>'+L[n].w+'</p><textarea style="width:100%;min-height:90px;background:#000;color:var(--ink);border-radius:12px;padding:8px"></textarea>';
  var sk=(window.SKILLS||{})[n];
  if(sk&&sk.wm){
    h+='<button id=wmbtn style="margin-top:10px">اطّلع على نموذج الإجابة</button>';
    h+='<div id=wmx class=dim style="display:none;margin-top:8px"><div class=de style="line-height:2">'+sk.wm.de.join('<br>')+'</div><div style="margin-top:6px">'+sk.wm.ar.join('<br>')+'</div></div>';
  }
  if(sk&&sk.w2){
    h+='</div><div class=card><h2>Schreiben 2</h2><p>'+sk.w2.task+'</p>';
    h+='<textarea style="width:100%;min-height:90px;background:#000;color:var(--ink);border-radius:12px;padding:8px"></textarea>';
    h+='<button id=wm2btn style="margin-top:10px">اطّلع على نموذج الإجابة</button>';
    h+='<div id=wm2x class=dim style="display:none;margin-top:8px"><div class=de style="line-height:2">'+sk.w2.de.join('<br>')+'</div><div style="margin-top:6px">'+sk.w2.ar.join('<br>')+'</div></div>';
  }
  return h+'</div>';
}
function viewSpeak(n){
  var h='<div class=card><h2>Sprechen</h2><p>'+L[n].s+'</p></div>';
  var sk=(window.SKILLS||{})[n];
  if(sk&&sk.sp){
    h+='<div class=card><b>مواقف تتحدث فيها</b>';
    sk.sp.forEach(function(p,i){
      h+='<div style="margin:10px 0"><div class=de>'+p.de+'</div><div class=dim>'+p.ar+'</div></div>';
    });
    h+='</div>';
  }
  return h;
}
function viewSeries(n){
  var f=SER[n];
  if(!f)return '';
  var h='<h2>المسلسل</h2><div class=card>';
  h+='<div class=dim>الفيلم '+B(f.film)+' — <span class=de>'+f.title+'</span></div>';
  f.lines.forEach(function(l,li){
    h+='<div style="margin:10px 0"><div class=de>'+l.de+'</div><div class=dim>'+l.ar+'</div><button data-l='+li+' class=mini>▶ استمع</button></div>';
  });
  h+='<a href="'+f.url+'" target=_blank rel=noopener><button class=main style="width:100%;margin-top:8px">شاهد الفيلم على DW</button></a>';
  h+='<div class=dim style="margin-top:6px">learngerman.dw.com</div></div>';
  return h;
}

/* ---------- wiring ---------- */
function wireWords(n){
  var ws=words(n).slice(0,40);
  function step(ok){
    rec(ws[(+(S._ci||0))%ws.length].i,ok);
    S._ci=(+(S._ci||0))+1;
    lesson(n,0);
  }
  document.getElementById('know').onclick=function(){UX.fx('tap');step(true)};
  document.getElementById('again').onclick=function(){UX.fx('tap');step(false)};
  var cur=ws[(+(S._ci||0))%ws.length];
  document.getElementById('wp').onclick=function(){playWord(cur,document.getElementById('wnote'))};
  document.getElementById('wr').onclick=function(){playWord(cur,document.getElementById('wnote'))};
  Array.prototype.forEach.call(V.querySelectorAll('[data-pw],[data-rw]'),function(b){
    b.onclick=function(){
      var x=ws[+(b.dataset.pw||b.dataset.rw)];
      playWord(x,b);
      if(b.dataset.rw!==undefined)playWord(x,b);
    };
  });
  wireQA(wordItems(n),'wd');
  Array.prototype.forEach.call(V.querySelectorAll('[data-ex],[data-exr]'),function(b){
    b.onclick=function(){
      var i=+(b.dataset.ex!==undefined?b.dataset.ex:b.dataset.exr);
      playEx(n,i,b);
    };
  });
  say(cur);
}
function wireRev(n){
  var prev=n-1;
  if(prev<1||!L[prev])return;
  var ws=words(prev).slice(0,12);
  Array.prototype.forEach.call(V.querySelectorAll('[data-rv],[data-rvr]'),function(b){
    b.onclick=function(){
      var j=+(b.dataset.rv!==undefined?b.dataset.rv:b.dataset.rvr);
      playWord(ws[j],b);
    };
  });
  wireQA(revItems(n),'rv');
}
function wireWrite(n){
  var wb=document.getElementById('wmbtn');if(wb)wb.onclick=function(){document.getElementById('wmx').style.display='block'};
  var wb2=document.getElementById('wm2btn');if(wb2)wb2.onclick=function(){document.getElementById('wm2x').style.display='block'};
}
function wireSit(n,i){
  var s=L[n].sit;
  Array.prototype.forEach.call(V.querySelectorAll('.mini'),function(b){
    b.onclick=function(){sayFile('lsit/'+s.keys[+b.dataset.k].f+'.mp3',null)};
  });
  document.getElementById('gols').onclick=function(){lesson(n,i+1)};
}
function wireListen(n,i){
  var Ls=lines(n),ls3=(window.LS3||[])[n-1];
  if(!Ls.length)return;
  var k=(+(S._li||0))%Ls.length,ln=Ls[k],opts=ln.ar?ar3(Ls,k):null;
  function play(){sayFile(ln.p,document.getElementById('tx'))}
  document.getElementById('pl').onclick=play;
  document.getElementById('lp').onclick=play;
  var sh=document.getElementById('sh');
  if(sh)sh.onclick=function(){
    document.getElementById('tx').innerHTML=ln.de+(ln.ar?'<div class="dim" dir=rtl>'+ln.ar+'</div>':'');
  };
  document.getElementById('ns').onclick=function(){S._li=k+1;lesson(n,i)};
  var ok=opts?opts.a:(ls3?ls3.q.a:0);
  wireQA(((window.SKILLS||{})[n]||{}).hq,'hq');
  Array.prototype.forEach.call(V.querySelectorAll('.opt'),function(b){
    if(b.dataset.sq!==undefined)return;
    b.onclick=function(){
      Array.prototype.forEach.call(V.querySelectorAll('.opt'),function(x){x.classList.remove('ok','no')});
      b.classList.add(+b.dataset.k===ok?'ok':'no');
    };
  });
}
function wireGrammar(n){
  var g=L[n].g,dr=(window.DRILL||{})[n];
  subTopics(n).forEach(function(sb,si){if(sb.items.length)wireQA(sb.items,'s'+si)});
  if(dr){
    Array.prototype.forEach.call(V.querySelectorAll('[data-d]'),function(b){
      b.onclick=function(){
        var i=+b.dataset.d,it=dr[i];
        Array.prototype.forEach.call(V.querySelectorAll('[data-d="'+i+'"]'),function(x){x.classList.remove('ok','no')});
        var _ok=+b.dataset.k===it.a;b.classList.add(_ok?'ok':'no');b.dataset.fxdone='1';UX.fx(_ok?'ok':'no');
        var box=document.getElementById('dy'+i);
        if(box){
          box.style.display='block';box.classList.add('reveal');
          box.innerHTML='<b style="color:#7ee2a8">الإجابة: '+it.o[it.a]+'</b><div style="margin-top:4px">السبب: '+it.why+'</div>';
        }
      };
    });
    return;
  }
  Array.prototype.forEach.call(V.querySelectorAll('.opt'),function(b){
    b.onclick=function(){
      Array.prototype.forEach.call(V.querySelectorAll('.opt'),function(x){x.classList.remove('ok','no')});
      b.classList.add(+b.dataset.k===g.chk.a?'ok':'no');
    };
  });
}
function wireRead(n){
  var r=(window.READ||{})[n];
  if(!r)return;
  document.getElementById('trb').onclick=function(){document.getElementById('trx').style.display='block'};
  wireQA(((window.SKILLS||{})[n]||{}).rq,'rq');
  Array.prototype.forEach.call(V.querySelectorAll('.opt'),function(b){
    if(b.dataset.sq!==undefined)return;
    b.onclick=function(){
      var qi=+b.dataset.q;
      Array.prototype.forEach.call(V.querySelectorAll('.opt[data-q="'+qi+'"]'),function(x){x.classList.remove('ok','no')});
      b.classList.add(+b.dataset.k===r.q[qi].a?'ok':'no');
    };
  });
}
function wireSeries(n){
  var f=SER[n];
  if(!f)return;
  Array.prototype.forEach.call(V.querySelectorAll('.mini'),function(b){
    b.onclick=function(){sayFile('nicos/'+f.lines[+b.dataset.l].a+'.mp3',null)};
  });
}

/* ---------- lesson ---------- */
function lesson(n,i){
  if(!L[n]){V.innerHTML='<div class=card>الدرس '+B(n)+' قيد الإعداد.</div>';return}
  var st=stepsFor(n);
  if(i>=st.length)i=st.length-1;
  var step=st[i][0],h=bar(n,i);
  if(step==='rev')h+=viewRev(n);
  if(step==='g')h+=viewGrammar(n);
  if(step==='w')h+=viewWords(n)+viewSit(n);
  if(step==='br')h+=viewBreak();
  if(step==='nicos')h+=viewNicos(n);
  if(step==='spk')h+=viewSpeak(n);
  if(step==='wri')h+=viewRead(n)+viewWrite(n);
  V.innerHTML=h+nav(n,i);
  document.getElementById('nx').onclick=function(){if(i<st.length-1)lesson(n,i+1);else done(n)};
  document.getElementById('pv').onclick=function(){if(i>0)lesson(n,i-1);else home()};
  if(step==='rev')wireRev(n);
  if(step==='w'){wireWords(n);wireSit(n,i);}
  if(step==='nicos'){wireSeries(n);wireListen(n,i);}
  if(step==='g'){wireGrammar(n);wireVideo(n)}
  if(step==='wri'){wireRead(n);wireWrite(n);}
  var dn=document.getElementById('dn');
  if(dn)dn.onclick=function(){
    S.dn=S.dn||{};S.dn[n]=S.dn[n]||{};S.dn[n][step]=1;save();
    if(i<st.length-1)lesson(n,i+1);else done(n);
  };
  if(step==='wri'){var wb=document.getElementById('wmbtn');if(wb)wb.onclick=function(){document.getElementById('wmx').style.display='block'};
    var wb2=document.getElementById('wm2btn');if(wb2)wb2.onclick=function(){document.getElementById('wm2x').style.display='block'};}
}
function done(n){
  try{UX.fx('done');UX.celebrate()}catch(e){}
  var LI=window.LIEBE||[],it=LI[n-1];
  S.done=S.done||{};S.done[n]=1;save();
  var _adv=(typeof pAdvance==='function')?pAdvance(n):-1;
  var h='<h2>أنهيت الدرس '+B(n)+' ✓</h2>';
  if(_adv>0){h+='<div class=card style="border-color:#22c55e"><div class=dim>الخطة</div><p style="margin:4px 0 0">يوم '+B(_adv)+' تم تسجيله — أكمل اليوم التالي من «الخطة».</p></div>'}
  if(it){
    h+='<div class=card style="border-color:var(--die)"><div class=dim>رسالة إلى رحاب — أرسلها إليها</div>';
    h+='<h2 class=de>'+it.de+'</h2><p>'+it.ar+'</p></div>';
  }
  h+='<button class=main id=hm>أكمل</button>';
  V.innerHTML=h;
  document.getElementById('hm').onclick=home;
}
function oral(){
  var O=window.ORAL||[],h='<h2>الموندليش — امتحان A1 الشفهي</h2>';
  h+='<div class=card><b>هذه نماذج إجابات، استبدل التفاصيل بتفاصيلك.</b></div>';
  h+='<div class=card><div class=dim>الأسئلة التي تُطرح في الامتحان، ولكل سؤال نموذج إجابة بالألمانية ومعناه بالعربية. اضغط «اطّلع على نموذج الإجابة» بعد أن تجيب بنفسك.</div>';
  h+='<div class=dim style="margin-top:8px;color:#d9b46a">هذه الإجابات أمثلة عامة وليست بياناتك — استبدل الاسم والعمر والسكن والعمل ببياناتك الحقيقية.</div></div>';
  O.forEach(function(g,gi){
    h+='<div class=card><b>'+g.t+'</b></div>';
    g.items.forEach(function(it,ii){
      h+='<div class=card><div class=de>'+it.q+'</div><div class=dim>'+it.arq+'</div>';
      h+='<button id=or'+gi+'_'+ii+' style="margin-top:8px">اطّلع على نموذج الإجابة</button>';
      h+='<div id=ox'+gi+'_'+ii+' class=dim style="display:none;margin-top:8px"><div class=de style="color:#7ee2a8">'+it.a+'</div><div style="margin-top:4px">'+it.ara+'</div></div></div>';
    });
  });
  V.innerHTML=h;
  O.forEach(function(g,gi){g.items.forEach(function(it,ii){
    var b=document.getElementById('or'+gi+'_'+ii);
    if(b)b.onclick=function(){document.getElementById('ox'+gi+'_'+ii).style.display='block'};
  })});
}
function daily(){
  var src=S.dsrc||'own';
  if(src==='alltag')return dailyAlltag();
  var D=window.DAILY||{},keys=Object.keys(D),q=(S.dq||'').trim().toLowerCase(),pick=S.ds||'all';
  var total=0;keys.forEach(function(k){total+=D[k].items.length});
  var h='<h2>الجمل اليومية</h2>';
  h+=srcSwitch('own');
  h+='<div class=card><div class=dim>جمل بالألمانية كما يتحدث بها الناس فعلًا، ومعناها بالعربية. '+B(total)+' جملة في '+B(keys.length)+' مواقف.</div>';
  h+='<input id=dq placeholder="ابحث بالألمانية أو العربية…" value="'+(S.dq||'').replace(/"/g,'&quot;')+'" style="width:100%;margin-top:8px;background:#000;color:var(--ink);border-radius:12px;padding:10px;border:1px solid #ffffff22">';
  h+='<div style="display:flex;gap:6px;overflow-x:auto;margin-top:8px;padding-bottom:4px">';
  h+='<button class="mini" data-ds="all" style="'+(pick==='all'?'background:var(--sun);color:#000':'')+'">الكل</button>';
  keys.forEach(function(k){h+='<button class="mini" data-ds="'+k+'" style="'+(pick===k?'background:var(--sun);color:#000':'')+'">'+D[k].t+'</button>'});
  h+='</div></div>';
  var list=[];
  keys.forEach(function(k){
    if(pick!=='all'&&pick!==k)return;
    D[k].items.forEach(function(x){
      if(q&&x.de.toLowerCase().indexOf(q)<0&&x.ar.indexOf(S.dq||'')<0)return;
      list.push({de:x.de,ar:x.ar,t:D[k].t});
    });
  });
  h+='<div class=dim style="margin:8px 0">'+B(list.length)+' جملة</div>';
  list.slice(0,400).forEach(function(x){
    h+='<div class=card style="padding:10px 12px"><div class=de>'+x.de+'</div><div class=dim>'+x.ar+'</div><div class=dim style="font-size:.72rem;color:#d9b46a">'+x.t+'</div></div>';
  });
  if(list.length>400)h+='<div class=dim>يُعرض أول 400 — ابحث أو اختر موقفًا لعرض الباقي.</div>';
  V.innerHTML=h;
  var inp=document.getElementById('dq');
  if(inp){inp.oninput=function(){S.dq=inp.value;save();clearTimeout(window._dt);window._dt=setTimeout(function(){daily();var i2=document.getElementById('dq');if(i2){i2.focus();i2.setSelectionRange(i2.value.length,i2.value.length)}},350)}}
  wireSrc();
  Array.prototype.forEach.call(V.querySelectorAll('[data-ds]'),function(b){
    b.onclick=function(){S.ds=b.dataset.ds;save();daily()};
  });
}
function srcSwitch(cur){
  var h='<div class=card style="padding:8px 10px"><div class=dim style="margin-bottom:6px">المصدر</div><div style="display:flex;gap:6px">';
  h+='<button class="mini" data-src="own" style="flex:1;'+(cur==='own'?'background:var(--sun);color:#000':'')+'">جمل مكتوبة</button>';
  h+='<button class="mini" data-src="alltag" style="flex:1;'+(cur==='alltag'?'background:var(--sun);color:#000':'')+'">الألف جملة</button>';
  return h+'</div></div>';
}
function wireSrc(){
  Array.prototype.forEach.call(V.querySelectorAll('[data-src]'),function(b){
    b.onclick=function(){S.dsrc=b.dataset.src;S.dg='all';save();daily()};
  });
}
function dailyAlltag(){
  var A=window.ALLTAG||{g:[],it:[]},q=(S.dq||'').trim().toLowerCase(),pick=S.dg||'all';
  var h='<h2>الجمل اليومية</h2>'+srcSwitch('alltag');
  h+='<div class=card><div class=dim>الألف جملة التي كتبتها، بنفس ترقيمك ومواقفك. '+B(A.it.length)+' جملة في '+B(A.g.length)+' موقف.</div>';
  h+='<input id=dq placeholder="ابحث بالألمانية أو العربية…" value="'+(S.dq||'').replace(/"/g,'&quot;')+'" style="width:100%;margin-top:8px;background:#000;color:var(--ink);border-radius:12px;padding:10px;border:1px solid #ffffff22">';
  h+='<div style="display:flex;gap:6px;overflow-x:auto;margin-top:8px;padding-bottom:4px;align-items:center">';
  h+='<button class="mini" data-dg="all" style="white-space:nowrap;flex:0 0 auto;padding:7px 10px;font-size:.78rem;'+(pick==='all'?'background:var(--sun);color:#000':'')+'">الكل</button>';
  A.g.forEach(function(t,i){h+='<button class="mini" data-dg="'+i+'" style="white-space:nowrap;flex:0 0 auto;padding:7px 10px;font-size:.78rem;'+(String(pick)===String(i)?'background:var(--sun);color:#000':'')+'">'+t+'</button>'});
  h+='</div></div>';
  var list=A.it.filter(function(x){
    if(pick!=='all'&&String(x.h)!==String(pick))return false;
    if(!q)return true;
    return x.de.toLowerCase().indexOf(q)>=0||x.ar.indexOf(S.dq||'')>=0;
  });
  h+='<div class=dim style="margin:8px 0">'+B(list.length)+' جملة</div>';
  var recordedAudio=window.ALLTAG_A||[];
  var pageLimit=Math.max(300,Number(S.dlim)||300);
  list.slice(0,pageLimit).forEach(function(x){
    var audioButton=recordedAudio.indexOf(x.n)>=0?' <button class="mini" data-sentence-audio="'+x.n+'" aria-label="تشغيل صوت الجملة" style="padding:1px 9px;margin:0 6px;font-size:.8rem">▶</button>':'';
    h+='<div class=card style="padding:10px 12px"><div class=dim style="font-size:.72rem;color:#d9b46a">'+B(x.n)+' · '+A.g[x.h]+'</div><div class=de>'+x.de+audioButton+'</div><div class=dim>'+x.ar+'</div></div>';
  });
  if(list.length>pageLimit)h+='<button class=main id=dmore style="width:100%;margin-top:10px">اعرض '+B(Math.min(300,list.length-pageLimit))+' جملة أخرى ('+B(list.length-pageLimit)+' متبقية)</button>';
  V.innerHTML=h;
  wireSrc();
  var inp=document.getElementById('dq');
  if(inp){inp.oninput=function(){S.dq=inp.value;save();clearTimeout(window._dt);window._dt=setTimeout(function(){daily();var i2=document.getElementById('dq');if(i2){i2.focus();i2.setSelectionRange(i2.value.length,i2.value.length)}},350)}}
  Array.prototype.forEach.call(V.querySelectorAll('[data-dg]'),function(b){
    b.onclick=function(){S.dg=b.dataset.dg;S.dlim=300;save();daily()};
  });
  var more=document.getElementById('dmore');
  if(more)more.onclick=function(){S.dlim=(Number(S.dlim)||300)+300;save();daily()};
  Array.prototype.forEach.call(V.querySelectorAll('[data-sentence-audio]'),function(b){
    b.onclick=function(ev){
      ev.stopPropagation();
      if(window._sentenceAudio){try{window._sentenceAudio.pause();window._sentenceAudio.currentTime=0}catch(e){}}
      if(window._sentenceAudioButton){window._sentenceAudioButton.textContent='▶';window._sentenceAudioButton.dataset.playing='0'}
      if(b.dataset.playing==='1')return;
      var n=('0000'+b.dataset.sentenceAudio).slice(-4);
      var row=b.closest('.card')||b.parentNode,_sde='';
      try{var _se=row.querySelector('.de');_sde=_se?_se.textContent:''}catch(e){}
      b.dataset.playing='1';b.textContent='■';
      function reset(){b.dataset.playing='0';b.textContent='▶'}
      var player=wzdSay('audio/'+n+'.mp3',_sde,reset);
      window._sentenceAudio=player;window._sentenceAudioButton=b;
      if(player){player.onended=reset}
    };
  });
}
function lsList(){
  var A=window.LSWORDS||[],q=(S.lq||'').trim().toLowerCase();
  var h='<h2>كلمات القاموس</h2><p class=dim>كلمات من قاموس Grundwortschatz (A1-A2) غير موجودة في التطبيق. المعنى والأمثلة بالعربية من إعدادنا.</p>';
  h+='<input id=lq placeholder="ابحث بالألمانية أو العربية…" value="'+(S.lq||'').replace(/"/g,'&quot;')+'" style="width:100%;margin:8px 0;background:#000;color:var(--ink);border-radius:12px;padding:10px;border:1px solid #ffffff22">';
  var list=A.filter(function(x){ if(!q)return true; var g=ART[x.a]+' '+x.w; return g.toLowerCase().indexOf(q)>=0||x.w.toLowerCase().indexOf(q)>=0||x.ar.indexOf(S.lq||'')>=0; });
  h+='<div class=dim style="margin:6px 0">'+B(list.length)+' كلمة</div>';
  list.forEach(function(x){
    h+='<div class=card style="padding:10px 12px"><div class=de>'+artSpan(x.a)+x.w+(x.pl?' · '+deC('die '+x.pl):'')+'</div>';
    h+='<div class=dim>'+x.ar+'</div>';
    h+='<div class=de style="font-size:.86rem;margin-top:6px">'+x.ex+'</div><div class=dim style="font-size:.8rem">'+x.exar+'</div>';
    h+='<div style="margin-top:8px"><button class="mini ls-aud" data-a="'+lsAud(x)+'" data-de="'+((ART[x.a]||'')+' '+x.w).replace(/"/g,'&quot;')+'">▶ استمع</button></div></div>';
  });
  h+='<button class=main id=lsback style="width:100%;margin-top:10px">رجوع إلى الدروس</button>';
  V.innerHTML=h;
  var inp=document.getElementById('lq');
  if(inp)inp.oninput=function(){S.lq=inp.value;save();clearTimeout(window._lt);window._lt=setTimeout(function(){lsList();var i2=document.getElementById('lq');if(i2){i2.focus();i2.setSelectionRange(i2.value.length,i2.value.length)}},350)};
  document.getElementById('lsback').onclick=list;
  Array.prototype.forEach.call(V.querySelectorAll('.ls-aud'),function(b){b.onclick=function(){sayFile(b.dataset.a,b,b.dataset.de||'')}});
}
function sounds(){
  var h='<h2>الأصوات</h2><p class=dim>اضغط ▶ لسماع الصوت في الكلمة المثال.</p>';
  window.SOUNDS.forEach(function(s){
    h+='<div class=card><b class=de>'+s[0]+'</b> — <span class=de>'+s[1]+'</span><div class=dim>'+s[2]+'</div>'+
       '<div style="margin-top:8px"><button class="mini snd-aud" data-a="'+sndAud(s)+'" data-de="'+String(s[1]).replace(/"/g,'&quot;')+'">▶ استمع</button></div></div>';
  });
  V.innerHTML=h;
  Array.prototype.forEach.call(V.querySelectorAll('.snd-aud'),function(b){b.onclick=function(){sayFile(b.dataset.a,b,b.dataset.de||'')}});
}
function list(){
  var h='<h2>الدروس</h2>',lastLvl='';
  h+='<div class=card data-ls style="padding:12px;margin:6px 0"><b>كلمات القاموس</b> <span class=dim>'+B((window.LSWORDS||[]).length)+' كلمة من Grundwortschatz</span></div>';
  Object.keys(INFO).forEach(function(n){
    var info=INFO[n],built=!!L[n];
    if(info.lvl!==lastLvl){lastLvl=info.lvl;h+='<div class=dim style="margin:14px 0 6px">'+info.lvl+'</div>'}
    h+='<div class="card" data-n="'+n+'"'+(built?'':' style="opacity:.5"')+'><b>'+n+'</b> '+info.t+' <span class=dim>'+(built?'':' · قيد الإعداد')+'</span></div>';
  });
  V.innerHTML=h;
  var lsb=V.querySelector('[data-ls]');if(lsb)lsb.onclick=lsList;
  Array.prototype.forEach.call(V.querySelectorAll('[data-n]'),function(c){
    if(!L[+c.dataset.n])return;
    c.onclick=function(){openLesson(+c.dataset.n)};
  });
}
function materials(){
  var docs=[
    {id:'nicos',title:'Nicos Weg A1',titleHtml:'<bdi dir=ltr>Nicos Weg A1</bdi>',desc:'مراجعة أهم الجمل والكلمات في أول 55 دقيقة من السلسلة.',file:'nicos-weg-a1.pdf'},
    {id:'partizip',title:'الأفعال في الماضي',titleHtml:'الأفعال في الماضي',desc:'الأفعال الماضية في المستوى A1.<br><bdi dir=ltr>Partizip II + Perfekt · haben/sein</bdi>',file:'partizip-ii-a1.pdf'},
    {id:'words',title:'كلمات المستوى A1',titleHtml:'كلمات المستوى A1',desc:'قائمة كلمات <bdi dir=ltr>German A1</bdi> للمراجعة اليومية.',file:'german-a1-words.pdf'},
    {id:'words17',title:'كلمات A1 في 17 يومًا',titleHtml:'كلمات <bdi dir=ltr>A1</bdi> في 17 يومًا',desc:'قائمة كلمات موزعة على 17 يومًا، مع خانات للمراجعة.',file:'german-a1-words-17days.pdf'},
    {id:'plan',title:'خطة A1 من 18 إلى 31 ديسمبر 2026',titleHtml:'خطة <bdi dir=ltr>A1</bdi> من 18 إلى 31 ديسمبر 2026',desc:'ثلاث ساعات ونصف مذاكرة يوميًا، مع 30 دقيقة راحة.',file:'german-a1-plan-dec15-31.pdf'}
  ];
  function showList(){
    var h='<h2>مواد الدراسة</h2><p class=dim>ملفات PDF للمراجعة. اختر ملفًا لفتحه هنا.</p>';
    docs.forEach(function(d){h+='<div class=card style="padding:12px;margin:7px 0"><h3 style="margin:0 0 6px">'+d.titleHtml+'</h3><p class=dim style="margin:0 0 9px">'+d.desc+'</p><button class=main data-doc="'+d.id+'">افتح PDF</button></div>'});
    V.innerHTML=h;
    Array.prototype.forEach.call(V.querySelectorAll('[data-doc]'),function(b){b.onclick=function(){openDoc(docs.filter(function(d){return d.id===b.dataset.doc})[0])}});
  }
  function openDoc(d){
    var url='study-materials/'+d.file;
    V.innerHTML='<h2>'+d.titleHtml+'</h2><p class=dim>'+d.desc+'</p><div class=card style="padding:0;overflow:hidden"><iframe title="'+d.title+'" src="'+url+'" style="display:block;width:100%;height:68vh;min-height:420px;border:0;border-radius:12px;background:#fff"></iframe></div><div class=grid style="margin-top:10px"><a class=main href="'+url+'" target=_blank rel=noopener style="text-align:center;text-decoration:none">افتح في نافذة جديدة</a><a class=main href="'+url+'" download style="text-align:center;text-decoration:none">تنزيل PDF</a></div><button id=materials-back style="margin-top:10px;width:100%">رجوع إلى مواد الدراسة</button>';
    document.getElementById('materials-back').onclick=showList;
  }
  showList();
}
/* ---------- plan: 16-31 December ---------- */
var PK='plan.v2',PS={};
try{PS=JSON.parse(localStorage.getItem(PK))||{}}catch(e){PS={}}
PS.d=PS.d||{};
if(PS.v!==2){
  try{
    var _O=JSON.parse(localStorage.getItem('plan.v1'))||{};
    if(_O.d)Object.keys(_O.d).forEach(function(k){var n=+k;if(n>0&&n<=16&&!PS.d[n])PS.d[n]=_O.d[k]});
  }catch(e){}
  var _m={};
  Object.keys(PS.d).forEach(function(k){
    var kn=+k;if(!kn||kn<1)return;
    var n=(kn>=16&&kn<=31)?(kn-15):kn;
    if(n>=1&&n<=16)_m[n]=PS.d[k];
  });
  PS.d=_m;PS.v=2;
  psave();
}
function psave(){try{localStorage.setItem(PK,JSON.stringify(PS))}catch(e){}}
(function syncLocalToEngine(){
  var SRS=window.WZD_SRS;
  if(!SRS||typeof SRS.setDay!=='function'||typeof SRS.getDay!=='function')return;
  if(PS.synced===2)return;
  var days=(window.PLAN&&window.PLAN.days)||[];
  days.forEach(function(d){
    var loc=PS.d[d.n];if(!loc)return;
    if(!(loc.done||(loc.t&&Object.keys(loc.t).length)||(loc.score!==''&&loc.score!=null)))return;
    var g=SRS.getDay(d.n)||{};
    var empty=(!g.done&&!g.check&&!Object.keys(g.t||{}).length);
    if(empty){try{SRS.setDay(d.n,{t:loc.t||{},done:loc.done?1:0,score:loc.score})}catch(e){}}
  });
  PS.synced=2;psave();
})();
function pst(d){
  var n=d.n,SRS=window.WZD_SRS,loc=PS.d[n];
  if(SRS&&typeof SRS.getDay==='function'){
    var g=SRS.getDay(n)||{};
    var eng={t:g.t||{},done:g.done?1:0,score:(g.score==null?'':g.score),check:g.check||null};
    var engEmpty=(!eng.done&&!eng.check&&!Object.keys(eng.t).length);
    if(engEmpty&&loc&&(loc.done||(loc.t&&Object.keys(loc.t).length)))return loc;
    return eng;
  }
  PS.d[n]=PS.d[n]||{t:{},done:0,score:''};PS.d[n].t=PS.d[n].t||{};return PS.d[n];
}
function pset(d,patch){
  var n=d.n,SRS=window.WZD_SRS;
  if(SRS&&typeof SRS.setDay==='function'){try{SRS.setDay(n,patch)}catch(e){}return}
  var st=pst(d);
  if(patch.t)st.t=patch.t;
  if(patch.done!=null)st.done=patch.done?1:0;
  if(patch.score!=null)st.score=patch.score;
  psave();
}
function pneed(d){return Math.min(window.PLAN.meta.target,d.words.length)}
function pticked(d){var st=pst(d),c=0;d.words.forEach(function(w,i){if(st.t&&st.t[i])c++});return c}
function pfull(d){return pticked(d)>=pneed(d)}
function pLessons(d){var m=String(d.ls||'').match(/الدرس\s*(\d+)\s*\+\s*(\d+)/);return m?[+m[1],+m[2]]:[]}
function pLessonsDone(d){var ls=pLessons(d);if(!ls.length)return false;return ls.every(function(n){return !!(S.done&&S.done[n])})}
function pAdvance(lessonN){
  var days=(window.PLAN&&window.PLAN.days)||[],hit=null;
  days.forEach(function(d){if(!hit&&pLessons(d).indexOf(lessonN)>=0&&pLessonsDone(d))hit=d});
  if(hit){var st=pst(hit);if(!st.done)pset(hit,{done:1});return hit.n}
  return -1;
}
function pCurrentDay(){
  var days=(window.PLAN&&window.PLAN.days)||[];
  for(var i=0;i<days.length;i++){if(!pst(days[i]).done)return days[i].n}
  return days.length?days[days.length-1].n:1;
}
function resetProgress(){
  var SRS=window.WZD_SRS,fn=null;
  if(SRS){if(typeof SRS.reset==='function')fn=SRS.reset;else if(typeof SRS.resetAll==='function')fn=SRS.resetAll}
  if(fn){try{fn.call(SRS)}catch(e){}}
  try{localStorage.removeItem('artikel.v1');localStorage.removeItem('plan.v2')}catch(e){}
  S={done:{},w:{},dn:{}};
  PS={d:{}};
  save();psave();
}

function planPlay(f,el){
  if(!f){if(el){var o=el.textContent;el.textContent='لم يُسجَّل بعد';setTimeout(function(){el.textContent=o},1100)}return}
  if(_wa){try{_wa.pause();_wa.currentTime=0}catch(e){}}
  _wa=wzdSay('audio/'+f+'.mp3','',function(){if(el)el.textContent='لم يُسجَّل بعد'});
}
function plan(){
  Array.prototype.forEach.call(document.querySelectorAll('nav button'),function(b){if(b.dataset.t==='plan')b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});
  var P=window.PLAN,days=P.days,m=P.meta,dn=0;
  days.forEach(function(d){if(pst(d).done)dn++});
  var f=days[0].date,l=days[days.length-1].date;
  var h='<h2>الخطة · <bdi dir=ltr>'+f+'–'+l+'</bdi> ديسمبر</h2><p class=dim>'+B(days.length)+' يوم · ثلاث ساعات ونصف مذاكرة + نصف ساعة راحة يوميًا · الهدف 90%</p>';
  h+='<div class=card><div class=bar><i style="width:'+Math.round(dn/days.length*100)+'%"></i></div>';
  var _cnt={};days.forEach(function(d){_cnt[d.date]=(_cnt[d.date]||0)+1});
  var _distinct=Object.keys(_cnt).length,_dblDates=Object.keys(_cnt).filter(function(k){return _cnt[k]>1});
  var _dblTxt=_dblDates.length?(1===_dblDates.length?('يوم واحد فيه جلستان: '+B(_dblDates[0])):(2===_dblDates.length?('يومان فيهما جلستان: '+B(_dblDates[0])+' و '+B(_dblDates[1])):(B(_dblDates.length)+' أيام فيها جلستان: '+_dblDates.map(function(x){return B(x)}).join('، ')))):'';
  h+='<p class=dim style="margin:8px 0 0">'+B(dn)+' من '+B(days.length)+' يوم مكتمل · '+B(days.length)+' جلسة في '+B(_distinct)+' يوم'+(_dblTxt?(' · '+_dblTxt):'')+'</p>';
  h+='<div class=grid style="margin-top:10px"><button id=plk>الروابط</button><button id=plt>طريقة اليوم</button></div>';
  var cd=pCurrentDay();
  h+='<button class=main id=pgo style="width:100%;margin-top:10px">أكمل اليوم '+B(cd)+' ›</button></div>';
  h+='<div class=dim style="margin:14px 0 6px">أيام الخطة</div>';
  days.forEach(function(d){
    var st=pst(d),ck=st.check||null,pc=ck&&ck.pct!=null?Math.max(0,Math.min(100,+ck.pct)):(st.done?100:0);
    h+='<div class="card pd" data-day="'+d.n+'" style="padding:14px">';
    h+='<div class=pdh><div class=pdn>'+d.n+'</div><div style="flex:1;min-width:0"><b>'+d.wd+' '+B(d.date)+' ديسمبر</b><div class=dim style="font-size:.8rem">'+LS(d.title)+'</div><div class=pdl>'+LS(d.ls)+'</div></div>';
    h+='<div class="pds'+(st.done?' on':'')+'">'+(st.done?'✓':'›')+'</div></div>';
    h+='<div class=pdb><div class=bar style="height:6px"><i style="width:'+pc+'%"></i></div>';
    h+='<div class="dim" style="font-size:.75rem;margin-top:4px">'+(st.done?'مكتمل ✓':(ck&&ck.pct!=null?'اختبار '+B(ck.pct)+'٪ — تحتاج إلى <bdi dir=ltr>80٪</bdi>':'لم يبدأ بعد'))+' — اضغط لفتح الدرس</div></div>';
    h+='</div>';
  });
  h+='<div class=card style="border-color:#ff7aa8;margin-top:18px"><b>ابدأ من الأول</b>';
  h+='<p class=dim style="margin:6px 0">هذا يمحو كل تقدمك: أيام الخطة، الخطوات التي أنهيتها في الدروس، الكلمات التي علّمت عليها، وعدّاد الحفظ. لا يمكن التراجع عنه، ولا يمس المحتوى ولا الأصوات ولا ملفات الـ PDF.</p>';
  h+='<button id=prst style="width:100%;border-color:#ff7aa8">امسح كل تقدمي</button></div>';
  V.innerHTML=h;
  Array.prototype.forEach.call(V.querySelectorAll('[data-day]'),function(c){c.onclick=function(){planDay(+c.dataset.day)}});
  var rb=document.getElementById('prst');
  if(rb)rb.onclick=function(){
    if(rb.dataset.c!=='1'){rb.dataset.c='1';rb.textContent='متأكد؟ اضغط مرة أخرى — لا يمكن التراجع';rb.style.background='#ff7aa833';return}
    resetProgress();plan();
  };
  document.getElementById('plk').onclick=planLinks;
  document.getElementById('plt').onclick=planTasks;
  var pg=document.getElementById('pgo');if(pg)pg.onclick=function(){planDay(cd)};
}
function planTasks(){
  var P=window.PLAN,m=P.meta;
  var h='<h2>طريقة اليوم</h2><p class=dim>ثلاث ساعات ونصف مذاكرة + نصف ساعة راحة. نفس الترتيب كل يوم.</p><div class=card><table class=gt>';
  m.tasks.forEach(function(t){h+='<tr><td>'+t[0]+'</td><td class=dim style="white-space:nowrap">'+t[1]+'</td></tr>'});
  h+='</table></div>';
  h+='<div class=card style="border-color:var(--sun)"><div class=dim>مهم</div><p style="margin:4px 0 0">'+m.note+'</p></div>';
  h+='<button class=main id=pback style="margin-top:10px">رجوع إلى الخطة</button>';
  V.innerHTML=h;
  document.getElementById('pback').onclick=plan;
}
function planLinks(){
  var h='<h2>الروابط</h2><p class=dim>اضغط على الرابط ليفتح في نافذة جديدة.</p>';
  window.PLAN.meta.links.forEach(function(l){
    h+='<a class="card plink" href="'+l[1]+'" target=_blank rel=noopener><b>'+l[0]+'</b><div class="dim de" style="font-size:.75rem;overflow-wrap:anywhere">'+l[1]+'</div></a>';
  });
  h+='<button class=main id=pback style="margin-top:10px">رجوع إلى الخطة</button>';
  V.innerHTML=h;
  document.getElementById('pback').onclick=plan;
}
function planDay(n){
  var d=window.PLAN.days[n-1],st=pst(d),ls=pLessons(d);
  var h='<h2>يوم '+B(d.n)+' · '+d.wd+' '+B(d.date)+' ديسمبر</h2>';
  h+='<div class=card><div class=dim>درس اليوم</div><div style="margin-top:2px">'+d.title+'</div>';
  if(ls.length)h+='<div class=pdl style="margin-top:8px">اليوم: '+LS(d.ls)+'</div>';
  h+='<div class=dim style="margin-top:6px">كلمات اليوم: '+d.wl+'</div></div>';
  var ck=st.check||null,done=!!st.done;
  h+='<div class=card>';
  if(done)h+='<div class=dim style="color:#22c55e">✓ تم تسجيل هذا اليوم'+(ck&&ck.pct!=null?' · اختبار '+B(ck.pct)+'٪':'')+'</div>';
  else if(ck&&ck.pct!=null)h+='<div class=dim>آخر محاولة في الاختبار: '+B(ck.pct)+'٪ — يلزم <bdi dir=ltr>80٪</bdi> ليُحتسب اليوم مكتملًا.</div>';
  else h+='<div class=dim>لم يبدأ بعد. الكلمات والقواعد والاستماع والاختبار كلها في درس واحد.</div>';
  h+='<button class=main id=pstart style="width:100%;margin-top:10px">'+(done?'راجع درس اليوم':(ck?'أكمل درس اليوم':'ابدأ درس اليوم'))+'</button></div>';
  h+='<div class=grid><button id=pback2>رجوع إلى الخطة</button><button id=pnext>اليوم التالي</button></div>';
  V.innerHTML=h;
  try{window.scrollTo(0,0);V.scrollTop=0}catch(e){}
  document.getElementById('pstart').onclick=function(){openDay(d.n)};
  document.getElementById('pback2').onclick=plan;
  document.getElementById('pnext').onclick=function(){if(n<window.PLAN.days.length)planDay(n+1);else plan()};
}
var T={home:home,list:list,plan:plan,oral:oral,daily:daily,sounds:sounds,write:function(){var P2=new URLSearchParams(location.search);if(P2.get('iv'))window.WRITE_UI.interview();else if(P2.get('w')!==null&&P2.get('w')!=='')window.WRITE_UI.model(+P2.get('w'));else window.WRITE_UI.list()}};
Array.prototype.forEach.call(document.querySelectorAll('nav button'),function(b){
  b.onclick=function(){
    Array.prototype.forEach.call(document.querySelectorAll('nav button'),function(x){x.removeAttribute('aria-current')});
    b.setAttribute('aria-current','true');
    T[b.dataset.t]();
  };
});
var P=new URLSearchParams(location.search);
if(P.get('ci'))S._ci=+P.get('ci');
var sc=P.get('s');
if(sc==='done')done(+P.get('n')||1);
else if(sc==='lesson')lesson(+P.get('n')||1,+P.get('i')||0);
else if(sc==='horen'||sc==='gram'){var _nb=document.querySelector('nav button[data-t="'+sc+'"]');if(_nb)_nb.click();}
else if(T[sc])T[sc]();
else home();
})();

/* ---- section bar v2: four primary tabs + المزيد sheet ---- */
(function(){
  var bar=document.querySelector('nav');
  if(!bar||bar.dataset.v2)return;
  bar.dataset.v2='1';
  var S='xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" aria-hidden="true"';
  var ICON={
    home:'<path d="M3.2 10.4 10 4l6.8 6.4"/><path d="M5.4 9.6V16h9.2V9.6"/>',
    plan:'<rect x="3.4" y="4.8" width="13.2" height="11.4" rx="2.4"/><path d="M3.4 8.4h13.2M6.9 3.2v3.2M13.1 3.2v3.2"/>',
    list:'<path d="M4 5.2c0-1.1.7-1.7 1.9-1.7H9v11.3H5.9c-1.2 0-1.9.6-1.9 1.7z"/><path d="M16 5.2c0-1.1-.7-1.7-1.9-1.7H11v11.3h3.1c1.2 0 1.9.6 1.9 1.7z"/>',
    daily:'<path d="M3.6 5.6h12.8v7.1H9.3L6 15.4v-2.7H3.6z"/>',
    oral:'<rect x="7.8" y="3.4" width="4.4" height="8" rx="2.2"/><path d="M5.4 9.9a4.6 4.6 0 0 0 9.2 0M10 14.5V16.8"/>',
    horen:'<path d="M3.6 13.2v-3a6.4 6.4 0 0 1 12.8 0v3"/><rect x="2.8" y="12.4" width="3.2" height="5" rx="1.6"/><rect x="14" y="12.4" width="3.2" height="5" rx="1.6"/>',
    write:'<path d="M3.8 16.2l1-3.6L13 4.4l2.6 2.6-8.2 8.2z"/>',
    sounds:'<path d="M4 8.4h2.6L10.2 5.8v8.4L6.6 11.6H4z"/><path d="M12.6 8.2a3.2 3.2 0 0 1 0 3.6"/>',
    gram:'<path d="M7.2 4.2H5.4v11.6h1.8M12.8 4.2h1.8v11.6h-1.8"/>',
    more:'<circle cx="6.2" cy="6.4" r="1.5"/><circle cx="13.8" cy="6.4" r="1.5"/><circle cx="6.2" cy="13.6" r="1.5"/><circle cx="13.8" cy="13.6" r="1.5"/>'
  };
  var PRIMARY=['home','plan','list','oral'];
  var HIDDEN=['daily','horen','write','sounds','gram'];
  var svg=function(k){return '<svg '+S+'>'+ICON[k]+'</svg>'};
  var label=function(b){return (b.textContent||'').replace(/\s+/g,' ').trim()};

  // primary tabs: icon above label
  Array.prototype.forEach.call(bar.querySelectorAll('button[data-t]'),function(b){
    var t=b.dataset.t;
    if(PRIMARY.indexOf(t)>=0){
      var tx=label(b);
      b.innerHTML=svg(t)+'<span>'+tx+'</span>';
    }else if(HIDDEN.indexOf(t)>=0){
      b.classList.add('hidden-tab');
    }
  });

  // المزيد button
  var more=document.createElement('button');
  more.type='button';more.dataset.t='more';
  more.innerHTML=svg('more')+'<span>المزيد</span>';
  bar.appendChild(more);

  // sheet
  var sh=document.createElement('div');
  sh.id='wzdmore';
  sh.innerHTML='<div class="bd"></div><div class="pn" role="dialog" aria-label="كل الأقسام"><h4>كل الأقسام</h4><div class="gr"></div></div>';
  document.body.appendChild(sh);
  var grid=sh.querySelector('.gr');
  var rows=[];
  HIDDEN.forEach(function(t){
    var src=bar.querySelector('button[data-t="'+t+'"]');
    if(!src)return;
    var r=document.createElement('button');
    r.type='button';r.className='it';r.dataset.for=t;
    r.innerHTML=svg(t)+'<span>'+label(src)+'</span>';
    r.onclick=function(){close();try{src.click()}catch(e){}};
    grid.appendChild(r);rows.push(r);
  });
  function open(){sh.classList.add('open')}
  function close(){sh.classList.remove('open')}
  more.onclick=function(e){e.preventDefault();sh.classList.contains('open')?close():open()};
  sh.querySelector('.bd').onclick=close;
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});

  // active state
  var cur='home';
  function mark(t){
    if(t&&t!=='more')cur=t;
    var target=(PRIMARY.indexOf(cur)>=0)?cur:'more';
    Array.prototype.forEach.call(bar.querySelectorAll('button[data-t]'),function(b){
      if(b.dataset.t===target)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');
    });
    rows.forEach(function(r){if(r.dataset.for===cur)r.classList.add('on');else r.classList.remove('on')});
  }
  window.NAVMARK=mark;
  window.addEventListener('click',function(e){
    var n=e.target;
    while(n&&n!==document){
      if(n.tagName==='BUTTON'&&n.dataset&&n.dataset.t){mark(n.dataset.t);return}
      n=n.parentNode;
    }
  },true);
  if(window.MutationObserver){
    var q=false;
    new MutationObserver(function(){
      if(q)return;q=true;
      setTimeout(function(){q=false;mark()},60);
    }).observe(document.body,{childList:true,subtree:true});
  }
  mark('home');
})();
