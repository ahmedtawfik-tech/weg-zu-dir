/* Weg zu dir — practice engine.
   Two globals:
     WZD_SRS : the one versioned store (words, sentences, plan day state)
     ENGINE  : the practice screen (SRS sessions + exercises)
   No network, no build step, no dependencies. */
(function(){
'use strict';

/* ================= store ================= */
var KEY='wzd.srs.v1', VER=1, SES='wzd.srs.ses.v1', MIN=60000, DAY=86400000;
var ART=['der','die','das'];
function headword(x){return x.p?x.w:(ART[x.a]||'')+' '+x.w}
var listeners=[];

function blank(){return {v:VER,items:{},days:{},mig:{}}}
function isObj(x){return x&&typeof x==='object'&&!Array.isArray(x)}
function norm(t){return String(t==null?'':t).toLowerCase().replace(/\s+/g,' ').trim()}

function load(){
  var s=null;
  try{s=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){s=null}
  if(!isObj(s))s=blank();
  if(s.v!==VER)s.v=VER;
  if(!isObj(s.items))s.items={};
  if(!isObj(s.days))s.days={};
  if(!isObj(s.mig))s.mig={};
  // drop anything that is not a usable record
  Object.keys(s.items).forEach(function(k){if(!isObj(s.items[k]))delete s.items[k]});
  return s;
}
function save(s){
  try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}
  for(var i=0;i<listeners.length;i++){try{listeners[i](s)}catch(e){}}
  return s;
}
function rec(id,meta){
  var de=(meta&&meta.de)||'', ar=(meta&&meta.ar)||'';
  return {de:de,ar:ar,day:(meta&&meta.day)||null,src:(meta&&meta.src)||'',
    seen:0,ok:0,bad:0,last:0,iv:0,ef:2.5,reps:0,lapses:0,due:0};
}
function get(id){var s=load();return s.items[id]||null}
function all(){return load().items}

/* SM-2. Correct on the first try is quality 5, a miss is quality 2. */
function grade(id,correct,meta){
  var s=load(), r=s.items[id];
  if(!isObj(r)){r=rec(id,meta);s.items[id]=r}
  if(meta&&meta.de&&!r.de)r.de=meta.de;
  if(meta&&meta.ar&&!r.ar)r.ar=meta.ar;
  if(meta&&meta.day&&!r.day)r.day=meta.day;
  if(meta&&meta.src&&!r.src)r.src=meta.src;
  var q=correct?5:2;
  r.ef=Math.max(1.3,r.ef+(0.1-(5-q)*(0.08+(5-q)*0.02)));
  r.seen=(r.seen||0)+1;
  r.last=Date.now();
  if(correct){
    r.ok=(r.ok||0)+1;
    r.reps=(r.reps||0)+1;
    if(r.reps===1)r.iv=1;
    else if(r.reps===2)r.iv=3;
    else r.iv=Math.max(1,Math.round((r.iv||1)*r.ef));
    r.due=Date.now()+r.iv*DAY;
  }else{
    r.bad=(r.bad||0)+1;
    r.lapses=(r.lapses||0)+1;
    r.reps=0;r.iv=0;
    r.due=Date.now()+10*MIN;
  }
  save(s);
  return r;
}
function dueList(now){
  var s=load(), t=now||Date.now(), out=[];
  Object.keys(s.items).forEach(function(k){var r=s.items[k];if(r.seen&&r.due&&r.due<=t)out.push({id:k,rec:r})});
  out.sort(function(a,b){return a.rec.due-b.rec.due});
  return out;
}
function counts(){
  var s=load(), t=Date.now(), c={total:0,seen:0,due:0,new:0};
  Object.keys(s.items).forEach(function(k){
    var r=s.items[k];c.total++;
    if(r.seen){c.seen++;if(r.due&&r.due<=t)c.due++}else c.new++;
  });
  return c;
}

/* plan day state lives in the same store; ticks are coverage, never mastery */
function getDay(n){
  var s=load(), d=s.days[String(n)];
  if(!isObj(d))d={};
  return {t:isObj(d.t)?d.t:{},done:d.done?1:0,score:(d.score==null?'':d.score),
          parts:isObj(d.parts)?d.parts:{},check:isObj(d.check)?d.check:null,skipped:d.skipped?1:0};
}
function setDay(n,patch){
  var s=load(), k=String(n);
  if(!isObj(s.days[k]))s.days[k]={};
  var d=s.days[k], p=patch||{};
  if(p.t)d.t=p.t;
  if(p.done!=null)d.done=p.done?1:0;
  if(p.score!=null)d.score=p.score;
  if(isObj(p.parts)){d.parts=isObj(d.parts)?d.parts:{};for(var x in p.parts)d.parts[x]=p.parts[x]}
  if(isObj(p.check)){d.check=isObj(d.check)?d.check:{};for(var y in p.check)d.check[y]=p.check[y]}
  if(p.skipped!=null)d.skipped=p.skipped?1:0;
  if(p.skippedAt)d.skippedAt=p.skippedAt;
  save(s);
  return getDay(n);
}

/* read-once legacy import: artikel.v1 word ticks, plan.v2 day ticks.
   Never writes either legacy key, never deletes them, safe to re-run. */
function lessonsOfDay(d){
  var m=String((d&&d.ls)||'').match(/\d+/g);
  if(!m)return [];
  return m.map(Number).filter(function(x){return x>=1&&x<=50}).slice(0,2);
}
function migrate(){
  var s=load(), changed=false;
  if(s.resetAt)return s;   // an explicit reset must not be undone by a re-import
  // one keyspace: day numbers 1..16. date keys from an old migration are removed.
  Object.keys(s.days).forEach(function(k){
    var q=parseInt(k,10);
    if(String(q)===String(k)&&q>16){delete s.days[k];changed=true}
  });
  // a date-keyed twin is removed only when its plan.v2 record was already copied onto the day number
  var _p=null;
  try{_p=JSON.parse(localStorage.getItem('plan.v2')||'null')}catch(e){_p=null}
  if(isObj(_p)&&isObj(_p.d)){
    var _byDate={};
    ((window.PLAN||{}).days||[]).forEach(function(d){_byDate[String(d.date)]=d.n});
    Object.keys(_p.d).forEach(function(k){
      var v=_p.d[k], n=_byDate[k];
      if(!n||!isObj(v)||!isObj(s.days[String(n)]))return;
      var twin=s.days[k];
      if(!isObj(twin))return;
      var sameTwin=(JSON.stringify(twin.t||{})===JSON.stringify(v.t||{}))&&((twin.done?1:0)===(v.done?1:0))&&((twin.score==null?'':String(twin.score))===(v.score==null?'':String(v.score)));
      if(sameTwin){delete s.days[k];changed=true}
    });
  }
  // a marker set against an empty store means an earlier migration ran and imported nothing
  if(s.mig.artikel&&!Object.keys(s.items).length){s.mig.artikel=0;changed=true}
  if(s.mig.plan2&&!Object.keys(s.days).length){s.mig.plan2=0;changed=true}

  if(!s.mig.artikel){
    var old=null;
    try{old=JSON.parse(localStorage.getItem('artikel.v1')||'null')}catch(e){old=null}
    if(!isObj(old)){
      s.mig.artikel=1;changed=true;            // nothing to import
    }else{
      var imported=0;
      var w=isObj(old.w)?old.w:{};
      (window.WORDS||[]).forEach(function(x){
        var r=w[x.i];
        if(!isObj(r))return;
        var de=headword(x), id=norm(de);
        if(!id||s.items[id])return;
        s.items[id]={de:de,ar:x.ar||'',day:null,src:'lesson',
          seen:r.seen||0,ok:r.ok||0,bad:r.bad||0,last:r.last||0,
          iv:r.iv||0,ef:r.ef||2.5,reps:r.reps||0,lapses:r.lapses||0,due:r.due||0};
        imported++;
      });
      // artikel.v1 also records which lessons he finished; carry those onto their plan days
      var doneLessons=[];
      if(isObj(old.done))Object.keys(old.done).forEach(function(k){if(old.done[k])doneLessons.push(+k)});
      if(doneLessons.length){
        ((window.PLAN||{}).days||[]).forEach(function(d){
          var ls=lessonsOfDay(d);
          if(!ls.length)return;
          var got=ls.filter(function(x){return doneLessons.indexOf(x)>=0});
          if(!got.length)return;
          var k=String(d.n);
          if(!isObj(s.days[k]))s.days[k]={};
          s.days[k].lessons=isObj(s.days[k].lessons)?s.days[k].lessons:{};
          got.forEach(function(x){s.days[k].lessons[x]=1});
          if(got.length===ls.length)s.days[k].done=1;
          imported++;
        });
      }
      if(imported){s.mig.artikel=1;changed=true}
      // imported 0 from a non-empty source: leave the marker off so it can retry later
    }
  }

  if(!s.mig.plan2){
    var p=null;
    try{p=JSON.parse(localStorage.getItem('plan.v2')||'null')}catch(e){p=null}
    if(!isObj(p)){
      s.mig.plan2=1;s.mig.plan=1;changed=true;
    }else{
      var dd=isObj(p.d)?p.d:{}, imported2=0;
      var byDate={};
      ((window.PLAN||{}).days||[]).forEach(function(d){byDate[String(d.date)]=d.n});
      Object.keys(dd).forEach(function(k){
        var v=dd[k];
        if(!isObj(v))return;
        var num=byDate[k]||(function(x){var q=parseInt(x,10);return (q>=1&&q<=16)?q:0})(k);
        if(!num)return;
        var kk=String(num);
        if(!isObj(s.days[kk]))s.days[kk]={};
        if(isObj(v.t))s.days[kk].t=v.t;
        if(v.done)s.days[kk].done=1;
        if(v.score!=null&&v.score!=='')s.days[kk].score=v.score;
        imported2++;
      });
      // a numeric key that also exists as a plan.v2 date and holds the same content is a date-keyed twin
      Object.keys(s.days).forEach(function(k){
        var q=parseInt(k,10);
        if(String(q)!==String(k))return;
        if(q>16){delete s.days[k];changed=true;return}
        var v=dd[k];
        if(!isObj(v))return;
        var a=s.days[k]||{};
        var same=(JSON.stringify(a.t||{})===JSON.stringify(v.t||{}))&&((a.done?1:0)===(v.done?1:0))&&((a.score==null?'':String(a.score))===(v.score==null?'':String(v.score)));
        if(same){delete s.days[k];changed=true}
      });
      if(imported2){s.mig.plan2=1;s.mig.plan=1;changed=true}
    }
  }
  if(changed)save(s);
  return s;
}
function reset(){
  var s=blank();
  s.mig={artikel:1,plan:1,plan2:1,reset:1};
  s.resetAt=Date.now();
  try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}
  try{localStorage.removeItem(SES)}catch(e){}
  for(var i=0;i<listeners.length;i++){try{listeners[i](s)}catch(e){}}
  return s;
}

function dayOpen(n){
  var s=load();
  if(n<=1)return true;
  var prev=s.days[String(n-1)]||{}, cur=s.days[String(n)]||{};
  return !!(prev.done||prev.skipped||cur.skipped||cur.done);
}
function skipDay(n){setDay(n,{skipped:1,done:0,skippedAt:Date.now()});return getDay(n)}
window.WZD_SRS={
  key:KEY, version:VER, dayOpen:dayOpen, skipDay:skipDay, planDay:planDay, reset:reset,
  load:load, save:save, get:get, all:all, itemId:norm,
  grade:grade, dueList:dueList, counts:counts,
  getDay:getDay, setDay:setDay, migrate:migrate,
  subscribe:function(fn){if(typeof fn==='function')listeners.push(fn)}
};

/* ================= content ================= */
var PAD=function(n){var s=String(n);while(s.length<4)s='0'+s;return s};
var POOL=null, POSMAP=null;
function posMap(){
  if(POSMAP)return POSMAP;
  POSMAP={};
  (window.WORDS||[]).forEach(function(x){POSMAP[norm(headword(x))]=x.p||''});
  return POSMAP;
}
function pool(){
  if(POOL)return POOL;
  var out=[], seen={}, pm=posMap();
  var A_SET={};
  (window.ALLTAG_A||[]).forEach(function(n){A_SET[n]=1});
  function add(de,ar,day,src,audio,ex,exar){
    var id=norm(de);
    if(!id||seen[id]||!ar)return;
    seen[id]=1;
    var pos='x', art='';
    var m=/^(der|die|das)\s+/i.exec(de);
    if(m){pos='noun';art=m[1].toLowerCase()}
    else if(pm[id]){pos=pm[id]==='n'?'noun':pm[id]}
    out.push({id:id,de:de,ar:ar,day:day||null,src:src,audio:audio||null,ex:ex||null,exar:exar||null,pos:pos,art:art});
  }
  var P=window.PLAN||{};
  (P.days||[]).forEach(function(d){
    (d.words||[]).forEach(function(w){add(w.d,w.a,d.n,'plan',w.f?'audio/'+w.f+'.mp3':null)});
  });
  var A=window.ALLTAG||{};
  (A.it||[]).forEach(function(x){
    add(x.de,x.ar,null,'sentence',A_SET[x.n]?'audio/'+PAD(x.n)+'.mp3':null);
  });
  /* جمل اليوم نفسه: حوار الدرس ونصه القصير، لا بنك جمل خارجي */
  var SER=window.SERIES||{}, RD=window.READ||{};
  (P.days||[]).forEach(function(d){
    lessonsOfDay(d).forEach(function(L){
      var se=SER[L];
      if(se&&se.lines)se.lines.forEach(function(ln){add(ln.de,ln.ar,d.n,'daysent',ln.a?'nicos/'+ln.a+'.mp3':null)});
      var rd=RD[L];
      if(rd&&rd.t)rd.t.forEach(function(x,k){add(x,(rd.ar||[])[k],d.n,'daysent',null)});
    });
  });
  (window.WORDS||[]).forEach(function(x){
    add(headword(x),x.ar,null,'lesson',x.f?'audio/'+x.f+'.mp3':'audio/w'+x.i+'.mp3',x.ex,x.exar);
  });
  POOL=out;
  return POOL;
}
function planDay(){
  var days=(window.PLAN||{}).days||[], today=new Date().getDate();
  for(var i=0;i<days.length;i++)if(days[i].date===today)return days[i].n;
  return days.length?days[0].n:1;
}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function words(t){return String(t||'').trim().split(/\s+/).filter(Boolean)}
function nrm(t){
  return String(t==null?'':t).toLowerCase()
    .replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss')
    .replace(/[.,!?;:"'’„“()]/g,'').replace(/\s+/g,' ').trim();
}

/* ---------- card builders ---------- */
function optsFrom(it,n,P,field,want){
  var used={};
  used[want]=1;
  var samePos=[],sameSrc=[],rest=[];
  for(var i=0;i<P.length;i++){
    var x=P[i];
    if(x.id===it.id)continue;
    var v=x[field];
    if(!v||used[v])continue;
    if(field==='de'&&/[\u0600-\u06FF]/.test(v))continue;
    if(field==='ar'&&/[A-Za-z]/.test(v)&&!/[\u0600-\u06FF]/.test(v))continue;
    if(x.pos===it.pos&&it.pos!=='x')samePos.push(x);
    else if(x.src===it.src)sameSrc.push(x);
    else rest.push(x);
  }
  shuffle(samePos);shuffle(sameSrc);shuffle(rest);
  var list=samePos.concat(sameSrc).concat(rest), out=[want];
  for(var k=0;k<list.length&&out.length<n;k++){var v2=list[k][field];if(v2&&!used[v2]){used[v2]=1;out.push(v2)}}
  return out;
}
function cbase(kind,it,extra){
  var c={kind:kind,id:it.id,de:it.de,ar:it.ar,audio:it.audio,day:it.day,src:it.src,pos:it.pos};
  for(var k in extra)c[k]=extra[k];
  return c;
}
function makeMC(it,P,dir){
  if(dir==='ar_de'){
    var o=optsFrom(it,4,P,'de',it.de);
    if(o.length<2)return null;
    return cbase('mc_ar_de',it,{prompt:it.ar,opts:shuffle(o),answer:it.de});
  }
  var o2=optsFrom(it,4,P,'ar',it.ar);
  if(o2.length<2)return null;
  return cbase('mc_de_ar',it,{prompt:it.de,opts:shuffle(o2),answer:it.ar});
}
function makeArticle(it){
  if(it.pos!=='noun'||!it.art)return null;
  var rest=it.de.replace(/^(der|die|das)\s+/i,'');
  return cbase('article',it,{prompt:'___ '+rest,opts:['der','die','das'],answer:it.art,hint:it.ar});
}
function makeFill(it){
  if(isSent(it)){
    var t=words(it.de);
    if(t.length<4)return null;
    var idx=-1;
    for(var i=1;i<t.length;i++){
      var w=t[i].replace(/[.,!?;:]$/,'');
      if(w.length>=3&&!/^(und|oder|aber|nicht|sehr|auch|ich|du|er|sie|es|wir|ihr)$/i.test(w)){idx=i;break}
    }
    if(idx<0)return null;
    var ans=t[idx].replace(/[.,!?;:]$/,'');
    var shown=t.slice();shown[idx]='___';
    return cbase('fill',it,{prompt:shown.join(' '),answer:ans,hint:it.ar});
  }
  if(it.ex){
    var head=it.de.replace(/^(der|die|das)\s+/i,'');
    var re=new RegExp('\\b'+head.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','i');
    if(re.test(it.ex))return cbase('fill',it,{prompt:it.ex.replace(re,'___'),answer:head,hint:it.ar});
  }
  return null;
}
function makeScramble(it){
  if(!isSent(it))return null;
  var t=words(it.de);
  if(t.length<4||t.length>9)return null;
  return cbase('scramble',it,{prompt:it.ar,tokens:shuffle(t.slice()),answer:it.de,hint:it.ar});
}
function makeListen(it){
  if(!it.audio)return null;
  return cbase('listen',it,{prompt:'',answer:it.de,hint:it.ar});
}
function make(kind,it,P){
  if(kind==='mc_de_ar')return makeMC(it,P,'de_ar');
  if(kind==='mc_ar_de')return makeMC(it,P,'ar_de');
  if(kind==='article')return makeArticle(it);
  if(kind==='fill')return makeFill(it);
  if(kind==='scramble')return makeScramble(it);
  if(kind==='listen')return makeListen(it);
  return null;
}
function isSent(it){return it.src==='sentence'||it.src==='daysent'}
function kindsFor(it){
  var k=['mc_de_ar','mc_ar_de'];
  if(it.audio)k.push('listen');
  if(it.pos==='noun'&&it.art&&/^(der|die|das)\s+\S+$/i.test(it.de))k.push('article');
  if(isSent(it)){
    var n=words(it.de).length;
    if(n>=4&&n<=9)k.push('scramble');
    k.push('fill');
  }else if(it.ex)k.push('fill');
  return k;
}

/* ---------- session ---------- */
function newSession(dayNum){
  var s=WZD_SRS.load(), P=pool(), t=Date.now();
  var day=dayNum||planDay();
  var reviews=[], wordsDay=[], sents=[], daySents=[];
  for(var i=0;i<P.length;i++){
    var it=P[i], r=s.items[it.id];
    if(r&&r.seen){if(r.due&&r.due<=t)reviews.push({it:it,due:r.due})}
    else if(it.src==='plan'&&it.day===day)wordsDay.push(it);
    else if(it.src==='daysent'&&it.day===day)daySents.push(it);
    else if(it.src==='sentence')sents.push(it);
  }
  reviews.sort(function(a,b){return a.due-b.due});
  shuffle(wordsDay);shuffle(sents);shuffle(daySents);
  var picked=[];
  picked=picked.concat(reviews.slice(0,12).map(function(x){return x.it}));
  picked=picked.concat(wordsDay.slice(0,12));
  picked=picked.concat(daySents.slice(0,8));
  if(picked.length<20)picked=picked.concat(sents.slice(0,20-picked.length));
  if(picked.length<12){
    picked=picked.concat(reviews.slice(12).map(function(x){return x.it}));
    picked=picked.concat(wordsDay.slice(12));
    picked=picked.concat(sents.slice(8));
  }
  if(!picked.length){
    var seenItems=[];
    for(var j=0;j<P.length;j++){var rr=s.items[P[j].id];if(rr&&rr.seen)seenItems.push(P[j])}
    shuffle(seenItems);picked=seenItems.slice(0,10);
  }
  picked=picked.slice(0,20);
  var used={}, q=[];
  for(var k=0;k<picked.length;k++){
    var item=picked[k];
    var ks=kindsFor(item).slice();
    ks.sort(function(a,b){return (used[a]||0)-(used[b]||0)});
    var card=null;
    for(var m=0;m<ks.length&&!card;m++){
      card=make(ks[m],item,P);
      if(card)used[ks[m]]=(used[ks[m]]||0)+1;
    }
    if(!card)card=make('mc_de_ar',item,P);
    if(card)q.push(card);
  }
  return {q:q,i:0,total:q.length,right:0,wrong:0,wrongIds:{},day:day,started:Date.now()};
}
function loadSes(){
  try{
    var s=JSON.parse(localStorage.getItem(SES)||'null');
    if(isObj(s)&&s.q instanceof Array&&s.q.length&&s.i<s.q.length&&s.q[0]&&s.q[0].kind)return s;
  }catch(e){}
  return null;
}
function saveSes(s){try{localStorage.setItem(SES,JSON.stringify(s))}catch(e){}}
function clearSes(){try{localStorage.removeItem(SES)}catch(e){}}

/* ================= screen ================= */
var V=function(){return document.getElementById('view')};
var SRC={plan:'من الخطة',sentence:'جملة يومية',lesson:'من الدرس'};
var ASK={mc_de_ar:'اختر المعنى الصحيح',mc_ar_de:'اختر الكلمة الألمانية الصحيحة',article:'اختر أداة التعريف الصحيحة',fill:'أكمل الفراغ بالألمانية',listen:'استمع واكتب بالألمانية',scramble:'رتّب الكلمات'};

function style(){
  if(document.getElementById('wzd-style'))return;
  var s=document.createElement('style');
  s.id='wzd-style';
  s.textContent=
  '.wzd-h{display:flex;align-items:center;gap:10px;margin:2px 0 12px}'+
  '.wzd-h .wzd-p{flex:1;height:8px;background:#ffffff1f;border-radius:9px;overflow:hidden}'+
  '.wzd-h .wzd-p i{display:block;height:100%;background:var(--sun)}'+
  '.wzd-h .wzd-n{font-size:.8rem;color:var(--mute);font-variant-numeric:tabular-nums}'+
  '.wzd-x{border:1px solid #ffffff26;border-radius:12px;padding:6px 12px;font-size:.9rem;line-height:1}'+
  '.wzd-card{background:var(--card);border:1px solid #d9b46a40;border-radius:18px;padding:16px}'+
  '.wzd-src{font-size:.72rem;color:var(--sun);margin-bottom:6px}'+
  '.wzd-kind{font-size:.72rem;color:var(--mute);border:1px solid #ffffff26;border-radius:8px;padding:1px 7px;margin-inline-start:6px}'+
  '.wzd-de{font-size:1.6rem;font-weight:700;line-height:1.35;direction:ltr;text-align:left;unicode-bidi:isolate;overflow-wrap:anywhere;margin-bottom:4px}'+
  '.wzd-ar{font-size:1.5rem;font-weight:700;line-height:1.4;margin-bottom:4px}'+
  '.wzd-sent{font-size:1.15rem}'+
  '.wzd-play{font-size:.85rem;padding:2px 10px;margin-inline-start:8px;border:1px solid #d9b46a66;border-radius:10px;color:var(--sun);vertical-align:middle}'+
  '.wzd-bigplay{display:block;width:100%;padding:26px;font-size:1.1rem;border:2px solid #d9b46a66;border-radius:16px;background:#0b0b0d;color:var(--sun);margin:6px 0 4px}'+
  '.wzd-ask{font-size:.82rem;color:var(--mute);margin:10px 0 10px}'+
  '.wzd-hint{font-size:.85rem;color:var(--mute);margin-top:2px}'+
  '.wzd-opt{display:block;width:100%;text-align:right;padding:14px;margin-bottom:9px;border:2px solid #ffffff1f;border-radius:14px;background:#0b0b0d;font-size:1rem;line-height:1.4;min-height:54px}'+
  '.wzd-opt.de{direction:ltr;text-align:left;unicode-bidi:isolate}'+
  '.wzd-opt.wzd-ok{border-color:var(--das);background:#22c55e26}'+
  '.wzd-opt.wzd-bad{border-color:var(--die);background:#f43f5e26}'+
  '.wzd-in{width:100%;padding:14px;border-radius:14px;border:2px solid #ffffff26;background:#0b0b0d;color:var(--ink);font-size:1.05rem;direction:ltr;text-align:left}'+
  '.wzd-in.wzd-ok{border-color:var(--das)}.wzd-in.wzd-bad{border-color:var(--die)}'+
  '.wzd-chips{display:flex;flex-wrap:wrap;gap:7px;min-height:52px;padding:8px;border:2px dashed #ffffff26;border-radius:14px;margin-bottom:10px}'+
  '.wzd-chip{font-size:.95rem;padding:8px 12px;border-radius:11px;border:1px solid #ffffff2e;background:#0b0b0d;direction:ltr}'+
  '.wzd-chip.on{border-color:var(--sun);color:var(--sun)}'+
  '.wzd-fb{min-height:26px;font-size:.9rem;margin:2px 0 10px}'+
  '.wzd-fb.wzd-good{color:var(--das)}.wzd-fb.wzd-bad{color:var(--die)}'+
  '.wzd-next{width:100%;padding:14px;font-weight:700;border-radius:14px;background:var(--sun);color:#000}'+
  '.wzd-big{font-size:2.4rem;font-weight:700;margin:6px 0;text-align:center}'+
  '.wzd-row{display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid #ffffff14;font-size:.92rem}'+
  '.wzd-row:last-child{border-bottom:0}'+
  '.wzd-dim{color:var(--mute);font-size:.85rem}';
  document.head.appendChild(s);
}

function head(s){
  if(!s.total||s.total>s.q.length)s.total=s.q.length;
  var shown=Math.min(s.i+1,s.total);
  var pct=Math.round(Math.min(1,s.i/Math.max(1,s.total))*100);
  return '<div class="wzd-h"><button class="wzd-x" id="wzd-x">✕</button>'+
    '<div class="wzd-p"><i style="width:'+pct+'%"></i></div>'+
    '<div class="wzd-n" dir="ltr">'+(s.i<s.total?shown+' / '+s.total:'مراجعة')+'</div></div>';
}

function promptHTML(c){
  var h='';
  var sent=(c.de||'').length>22?' wzd-sent':'';
  if(c.kind==='mc_de_ar'){
    h+='<div class="wzd-de'+sent+'">'+art(c.prompt)+(c.audio?' <button class="wzd-play" id="wzd-play">▶</button>':'')+'</div>';
  }else if(c.kind==='mc_ar_de'){
    h+='<div class="wzd-ar">'+esc(c.prompt)+'</div>';
  }else if(c.kind==='article'){
    h+='<div class="wzd-de">'+art(c.prompt)+' <button class="wzd-play" id="wzd-play">▶</button></div>';
    h+='<div class="wzd-hint">'+esc(c.hint)+'</div>';
  }else if(c.kind==='fill'){
    h+='<div class="wzd-de'+sent+'">'+art(c.prompt)+'</div>';
    h+='<div class="wzd-hint">'+esc(c.hint)+'</div>';
  }else if(c.kind==='listen'){
    h+='<button class="wzd-bigplay" id="wzd-play">▶ استمع مرة أخرى</button>';
    h+='<div class="wzd-hint" style="text-align:center">'+esc(c.hint)+'</div>';
  }else if(c.kind==='scramble'){
    h+='<div class="wzd-ar">'+esc(c.prompt)+'</div>';
  }
  return h;
}

function answerHTML(c){
  var h='';
  if(c.kind==='mc_de_ar'||c.kind==='mc_ar_de'||c.kind==='article'){
    var deCls=(c.kind==='mc_ar_de'||c.kind==='article')?' de':'';
    for(var i=0;i<c.opts.length;i++){
      h+='<button class="wzd-opt'+deCls+'" data-i="'+i+'">'+art(c.opts[i])+'</button>';
    }
  }else if(c.kind==='fill'||c.kind==='listen'){
    h+='<input class="wzd-in" id="wzd-in" dir="ltr" inputmode="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="اكتب بالألمانية…">';
    h+='<button class="wzd-next" id="wzd-check" style="margin-top:10px">تحقق</button>';
  }else if(c.kind==='scramble'){
    h+='<div class="wzd-chips" id="wzd-ans"></div>';
    h+='<div class="wzd-chips" id="wzd-pool">';
    for(var k=0;k<c.tokens.length;k++)h+='<button class="wzd-chip" data-k="'+k+'">'+esc(c.tokens[k])+'</button>';
    h+='</div>';
    h+='<button class="wzd-next" id="wzd-check">تحقق</button>';
  }
  return h;
}

function render(s){
  style();
  var v=V(); if(!v)return;
  if(s.i>=s.q.length)return finish(s);
  var c=s.q[s.i];
  var h=head(s);
  h+='<div class="wzd-card">';
  h+='<div class="wzd-src">'+(SRC[c.src]||'')+(c.day?' · يوم '+c.day:'')+'<span class="wzd-kind">'+esc(ASK[c.kind]||'')+'</span></div>';
  h+=promptHTML(c);
  if(c.kind!=='scramble')h+='<div class="wzd-ask">'+esc(ASK[c.kind]||'')+'</div>';
  else h+='<div class="wzd-ask">اضغط على الكلمات بالترتيب</div>';
  h+='<div id="wzd-answer">'+answerHTML(c)+'</div>';
  h+='<div class="wzd-fb" id="wzd-fb"></div>';
  h+='<button class="wzd-next" id="wzd-next" style="display:none">التالي</button>';
  h+='</div>';
  v.innerHTML=h;
  window.scrollTo(0,0);
  document.getElementById('wzd-x').onclick=function(){saveSes(s);goHome()};
  var pl=document.getElementById('wzd-play');
  if(pl)pl.onclick=function(){play(c.audio,pl)};
  if(c.kind==='mc_de_ar'||c.kind==='mc_ar_de'||c.kind==='article'){
    Array.prototype.forEach.call(v.querySelectorAll('.wzd-opt'),function(b){
      b.onclick=function(){answerChoice(s,+b.dataset.i)};
    });
  }else if(c.kind==='fill'||c.kind==='listen'){
    var inp=document.getElementById('wzd-in');
    document.getElementById('wzd-check').onclick=function(){answerTyped(s)};
    inp.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();answerTyped(s)}});
    if(c.kind==='listen')setTimeout(function(){play(c.audio,null)},250);
  }else if(c.kind==='scramble'){
    wireScramble(s,c);
  }
}

/* ---------- answering ---------- */
function markChoice(c,idx,ok){
  Array.prototype.forEach.call(V().querySelectorAll('.wzd-opt'),function(b,i){
    b.disabled=true;
    if(c.opts[i]===c.answer)b.className='wzd-opt'+(c.kind==='mc_de_ar'?'':' de')+' wzd-ok';
    else if(i===idx)b.className='wzd-opt'+(c.kind==='mc_de_ar'?'':' de')+' wzd-bad';
  });
}
function gradeCard(s,c,ok){
  s.seenIds=s.seenIds||{};
  var first=!s.seenIds[c.id];
  s.seenIds[c.id]=1;
  if(ok){if(first)s.right++}else{if(first)s.wrong++}
  WZD_SRS.grade(c.id,ok,{de:c.de,ar:c.ar,day:c.day,src:c.src});
  if(!ok&&first){
    s.wrongIds[c.id]=1;
    var it={id:c.id,de:c.de,ar:c.ar,day:c.day,src:c.src,audio:c.audio,pos:c.pos,art:c.art,ex:null};
    var again=make(c.kind,it,pool());
    if(again)s.q.push(again);
  }
  s.i++;
  saveSes(s);
  var fb=document.getElementById('wzd-fb');
  fb.className='wzd-fb '+(ok?'wzd-good':'wzd-bad');
  fb.textContent=ok?'صحيح ✓':('خطأ — الصحيح: '+(c.kind==='mc_ar_de'?c.answer:c.answer));
  var nx=document.getElementById('wzd-next');
  nx.style.display='block';
  nx.textContent=(s.i>=s.q.length)?'إنهاء':(s.i>=s.total?'راجع ما أخطأت فيه':'التالي');
  nx.onclick=function(){if(s.i>=s.q.length)finish(s);else render(s)};
  return ok;
}
function answerChoice(s,idx){
  var c=s.q[s.i];
  var opts=V().querySelectorAll('.wzd-opt');
  if(!opts.length||opts[0].disabled)return;
  var ok=c.opts[idx]===c.answer;
  markChoice(c,idx,ok);
  gradeCard(s,c,ok);
}
function answerTyped(s){
  var c=s.q[s.i], inp=document.getElementById('wzd-in');
  if(!inp||inp.disabled)return;
  var ok=nrm(inp.value)===nrm(c.answer);
  inp.disabled=true;
  inp.className='wzd-in '+(ok?'wzd-ok':'wzd-bad');
  document.getElementById('wzd-check').style.display='none';
  gradeCard(s,c,ok);
}
function wireScramble(s,c){
  var ansEl=document.getElementById('wzd-ans'), poolEl=document.getElementById('wzd-pool');
  var chosen=[];
  function paint(){
    ansEl.innerHTML='';
    chosen.forEach(function(k,pos){
      var b=document.createElement('button');
      b.className='wzd-chip on';b.textContent=c.tokens[k];
      b.onclick=function(){chosen.splice(pos,1);paint()};
      ansEl.appendChild(b);
    });
  }
  Array.prototype.forEach.call(poolEl.querySelectorAll('.wzd-chip'),function(b){
    b.onclick=function(){
      if(b.disabled)return;
      chosen.push(+b.dataset.k);b.disabled=true;b.style.opacity=.35;paint();
    };
  });
  document.getElementById('wzd-check').onclick=function(){
    if(!chosen.length)return;
    var built=chosen.map(function(k){return c.tokens[k]}).join(' ');
    var ok=nrm(built)===nrm(c.answer);
    Array.prototype.forEach.call(poolEl.querySelectorAll('.wzd-chip'),function(b){b.disabled=true});
    ansEl.querySelectorAll('button').forEach(function(b){b.disabled=true});
    document.getElementById('wzd-check').style.display='none';
    gradeCard(s,c,ok);
  };
}

var finishHook=null;
function finish(s){
  style();
  var v=V(); if(!v)return;
  var total=Math.max(s.total||0,s.right+s.wrong), pct=total?Math.round(s.right/total*100):0;
  if(finishHook){var fn=finishHook;finishHook=null;try{fn({right:s.right,wrong:s.wrong,total:total,pct:pct,day:s.day})}catch(e){}return}
  var wrong=[];
  Object.keys(s.wrongIds).forEach(function(id){var r=WZD_SRS.get(id);if(r)wrong.push(r)});
  var h='<div class="wzd-card"><div class="wzd-dim">أنهيت التمرين</div>'+
    '<div class="wzd-big" dir="ltr">'+s.right+' / '+total+'</div>'+
    '<div class="wzd-dim">'+s.right+' صحيحة · '+s.wrong+' خاطئة</div>'+
    '<div class="wzd-dim">النتيجة '+pct+'٪</div>';
  if(wrong.length){
    h+='<div class="wzd-dim" style="margin:14px 0 4px">كلمات أخطأت فيها</div>';
    wrong.slice(0,10).forEach(function(r){
      h+='<div class="wzd-row"><span class="wzd-de" style="font-size:1rem;margin:0;flex:1;text-align:left">'+art(r.de)+'</span><span class="wzd-dim" style="flex:1;text-align:right">'+esc(r.ar)+'</span></div>';
    });
    if(wrong.length>10)h+='<div class="wzd-dim" style="margin-top:6px">و '+(wrong.length-10)+' كلمة أخرى</div>';
  }
  h+='<button class="wzd-next" id="wzd-say" style="margin-top:16px;background:#121214;color:var(--sun);border:2px solid #d9b46a66">تدريب النطق — 5 جمل</button>'+
     '<button class="wzd-next" id="wzd-again" style="margin-top:10px">تمرين جديد</button>'+
     '<button id="wzd-home" style="width:100%;margin-top:10px;padding:12px;border-radius:14px">الرئيسية</button></div>';
  v.innerHTML=h;
  window.scrollTo(0,0);
  clearSes();
  document.getElementById('wzd-say').onclick=function(){readAloud(s)};
  document.getElementById('wzd-again').onclick=function(){open()};
  document.getElementById('wzd-home').onclick=goHome;
}

/* ---------- read aloud: hear it, repeat it, no scoring ---------- */
function readAloud(s){
  style();
  var P=pool(), day=s.day||planDay(), list=[];
  for(var i=0;i<P.length&&list.length<5;i++){
    var it=P[i];
    if(it.src==='sentence'&&it.audio)list.push(it);
  }
  if(!list.length){goHome();return}
  var n=0;
  function paint(){
    var v=V();
    if(n>=list.length){
      v.innerHTML='<div class="wzd-card"><div class="wzd-dim">أنهيت الترديد</div><div class="wzd-big">5 / 5</div><div class="wzd-dim">استمع إلى الجملة، وكررها بصوت عالٍ، ثم تابع.</div><button class="wzd-next" id="wzd-home" style="margin-top:14px">الرئيسية</button></div>';
      document.getElementById('wzd-home').onclick=goHome;
      return;
    }
    var it=list[n];
    v.innerHTML='<div class="wzd-h"><button class="wzd-x" id="wzd-x">✕</button><div class="wzd-p"><i style="width:'+Math.round(n/list.length*100)+'%"></i></div><div class="wzd-n" dir="ltr">'+(n+1)+' / '+list.length+'</div></div>'+
      '<div class="wzd-card"><div class="wzd-src">ترديد · استمع وكرر</div>'+
      '<button class="wzd-bigplay" id="wzd-play">▶ استمع إلى الجملة</button>'+
      '<div class="wzd-de wzd-sent" style="margin-top:10px">'+art(it.de)+'</div>'+
      '<div class="wzd-dim">'+esc(it.ar)+'</div>'+
      '<button class="wzd-next" id="wzd-said" style="margin-top:16px">كررتها بصوت عالٍ ✓</button>'+
      '<div class="wzd-dim" style="margin-top:8px;text-align:center">لا يوجد تقييم للنطق هنا — استمع وكرر، والتقييم مع أحمد في المحادثة.</div></div>';
    document.getElementById('wzd-x').onclick=goHome;
    document.getElementById('wzd-play').onclick=function(){play(it.audio,document.getElementById('wzd-play'))};
    document.getElementById('wzd-said').onclick=function(){n++;paint()};
    play(it.audio,null);
  }
  paint();
}

function goHome(){
  var b=document.querySelector('nav button[data-t=home]');
  if(b){b.click();return}
  try{window.location.search='?s=home'}catch(e){}
}
function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
/* colour only the article, and only when a capitalised noun follows.
   classes come from the stylesheet: .ar.der / .ar.die / .ar.das */
var ARTRE=/(^|[\s(\u201E"'\u2019\u060C,;:])([Dd]er|[Dd]ie|[Dd]as)(\s+)(?=[A-Z\u00C4\u00D6\u00DC])/g;
function art(t){
  return esc(t).replace(ARTRE,function(m,pre,a,sp){
    return pre+'<span class="ar '+a.toLowerCase()+'">'+a+'</span>'+sp;
  });
}
window.WZD_ART=art;
var _a=null;
function play(file,el){
  if(!file)return;
  try{if(_a){_a.pause();_a.currentTime=0}}catch(e){}
  var a=new Audio(file);_a=a;
  a.onerror=function(){if(el){var o=el.textContent;el.textContent='الصوت غير متوفر';setTimeout(function(){el.textContent=o},1100)}};
  try{a.play()}catch(e){}
}

function open(dayNum){
  var s=loadSes();
  if(!s){s=newSession(dayNum);if(s)saveSes(s)}
  if(!s||!s.q||!s.q.length){
    style();
    var v=V();
    if(v)v.innerHTML='<div class="wzd-card"><b>لا توجد كلمات للتمرين الآن</b><div class="wzd-dim" style="margin-top:6px">افتح درسًا أو يومًا من الخطة أولًا.</div><button class="wzd-next" id="wzd-home" style="margin-top:12px">الرئيسية</button></div>';
    var b=document.getElementById('wzd-home');if(b)b.onclick=goHome;
    return;
  }
  render(s);
}

/* ================= bidi isolation =================
   Inside an Arabic paragraph a Latin run must behave as one left-to-right unit,
   otherwise the bidi algorithm moves it to the line edge and splits the Arabic
   around it. Every such run is wrapped in <bdi>, in whatever screen renders it. */
(function(){
  var LAT=/[A-Za-z\u00C4\u00D6\u00DC\u00E4\u00F6\u00FC\u00DF0-9]/;
  var AR=/[\u0600-\u06FF]/;
  var RUN=/(^|[^A-Za-z\u00C4\u00D6\u00DC\u00E4\u00F6\u00FC\u00DF0-9])([A-Za-z\u00C4\u00D6\u00DC\u00E4\u00F6\u00FC\u00DF0-9][A-Za-z\u00C4\u00D6\u00DC\u00E4\u00F6\u00FC\u00DF0-9'’.,;:!?()\-\/+ =&\u2192\u2190\u2194\u00D7\u00B0\u060C\u061B\u061F\u00AB\u00BB]*[A-Za-z\u00C4\u00D6\u00DC\u00E4\u00F6\u00FC\u00DF0-9.)!?])/g;
  var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,BDI:1,OPTION:1};
  function skipParent(p){
    if(!p||!p.nodeName)return true;
    if(SKIP[p.nodeName.toUpperCase()])return true;
    if(p.getAttribute&&(p.getAttribute('dir')||'').toLowerCase()==='ltr')return true;
    if(p.closest){try{if(p.closest('[dir=ltr],[dir="ltr"],[dir=LTR]'))return true}catch(e){}}
    return false;
  }
  function fixText(tn){
    var t=tn.nodeValue;
    if(!t||t.length<2)return;
    if(!LAT.test(t)||!AR.test(t))return;
    var p=tn.parentNode;
    if(skipParent(p))return;
    RUN.lastIndex=0;
    var m=RUN.exec(t);
    if(!m)return;
    var frag=document.createDocumentFragment(), last=0;
    RUN.lastIndex=0;
    while((m=RUN.exec(t))){
      var pre=m[1]||'', run=(m[2]||'').replace(/\s+$/,'');
      if(!run)continue;
      var st=m.index+pre.length;
      if(st>last)frag.appendChild(document.createTextNode(t.slice(last,st)));
      var b=document.createElement('bdi');
      b.textContent=run;
      frag.appendChild(b);
      last=st+run.length;
      RUN.lastIndex=last;
    }
    if(last<t.length)frag.appendChild(document.createTextNode(t.slice(last)));
    p.replaceChild(frag,tn);
  }
  function fix(root){
    if(!root)return;
    var walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null,false);
    var nodes=[],n;
    while((n=walker.nextNode()))nodes.push(n);
    for(var i=0;i<nodes.length;i++){try{fixText(nodes[i])}catch(e){}}
  }
  var pending=false;
  function schedule(root){
    if(pending)return;
    pending=true;
    setTimeout(function(){pending=false;fix(root||document.getElementById('view')||document.body)},0);
  }
  window.WZD_BIDI={fix:fix,schedule:schedule};
  function boot(){
    var v=document.getElementById('view');
    if(!v){setTimeout(boot,120);return}
    fix(v);
    var mo=new MutationObserver(function(){schedule(v)});
    mo.observe(v,{childList:true,subtree:true,characterData:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);
  else boot();
})();

/* ================= boot ================= */
function deepLink(){
  try{
    var q=new URLSearchParams(location.search);
    if(q.get('s')==='lesson'){
      var n=parseInt(q.get('n')||'1',10)||1;
      setTimeout(function(){if(window.LESSON)window.LESSON.open(n)},500);
    }
  }catch(e){}
}
function watch(){
  deepLink();
}

function openCheck(dayNum,cb){
  clearSes();
  finishHook=cb||null;
  open(dayNum);
}
window.ENGINE={open:open,openCheck:openCheck,counts:WZD_SRS.counts,newSession:newSession,pool:pool,planDay:planDay};

try{WZD_SRS.migrate()}catch(e){}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watch);
else watch();
})();

/* Weg zu dir — day lesson: input → comprehension → vocabulary → grammar →
   controlled practice → production → check. Data-driven, no per-lesson screens.
   window.LESSON.open(n) */
(function(){
'use strict';
var V=function(){return document.getElementById('view')};
function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function art(t){return window.WZD_ART?window.WZD_ART(t):esc(t)}
/* colour only the article, and only when a capitalised noun follows.
   classes come from the stylesheet: .ar.der / .ar.die / .ar.das */
var ARTRE=/(^|[\s(\u201E"'\u2019\u060C,;:])([Dd]er|[Dd]ie|[Dd]as)(\s+)(?=[A-Z\u00C4\u00D6\u00DC])/g;
function art(t){
  return esc(t).replace(ARTRE,function(m,pre,a,sp){
    return pre+'<span class="ar '+a.toLowerCase()+'">'+a+'</span>'+sp;
  });
}
window.WZD_ART=art;
function days(){return ((window.PLAN||{}).days)||[]}
function dayObj(n){return days()[n-1]}
function lessonsFor(n){
  var d=dayObj(n); if(!d)return [];
  if(n>10)return [];
  var m=String(d.ls||'').match(/\d+/g)||[];
  return m.map(Number).filter(function(x){return x>=1&&x<=50}).slice(0,2);
}
function S(){return window.WZD_SRS}
var _a=null;
function play(file,el){
  if(!file){if(el)el.textContent='الصوت غير متوفر';return}
  try{if(_a){_a.pause();_a.currentTime=0}}catch(e){}
  var a=new Audio(file);_a=a;
  a.onerror=function(){if(el){var o=el.textContent;el.textContent='الصوت غير متوفر';setTimeout(function(){el.textContent=o},1200)}};
  try{a.play()}catch(e){}
}
function style(){
  if(document.getElementById('lsn-style'))return;
  var s=document.createElement('style');s.id='lsn-style';
  s.textContent=
  '.lsn-parts{display:flex;gap:5px;margin:6px 0 14px}'+
  '.lsn-parts i{flex:1;height:6px;border-radius:9px;background:#ffffff22;cursor:pointer}'+
  '.lsn-parts i.on{background:var(--sun)}'+
  '.lsn-parts i.done{background:#4ccb78}'+
  '.lsn-line{display:flex;gap:8px;align-items:flex-start;padding:7px 0;border-bottom:1px solid #ffffff12}'+
  '.lsn-line:last-child{border-bottom:0}'+
  '.lsn-line .b{flex:1;min-width:0}'+
  '.lsn-line .de{font-weight:600}'+
  '.lsn-line .lsn-ar{font-size:.85rem;color:var(--mute)}'+
  '.lsn-play{flex:0 0 auto;width:38px;height:38px;border-radius:50%;border:1px solid #d9b46a66;background:#0b0b0d;color:var(--sun);font-size:.9rem}'+
  '.lsn-q{font-size:1rem;font-weight:600;direction:ltr;text-align:left;margin:0 0 8px}'+
  '.lsn-why{font-size:.85rem;color:var(--mute);margin-top:6px;display:none}'+
  '.lsn-why.on{display:block}'+
  '.lsn-opt{display:block;width:100%;text-align:right;padding:11px 13px;margin-bottom:7px;border:2px solid #ffffff1f;border-radius:12px;background:#0b0b0d;font-size:.95rem;direction:ltr}'+
  '.lsn-opt.ok{border-color:var(--das);background:#22c55e26}'+
  '.lsn-opt.no{border-color:var(--die);background:#f43f5e26}'+
  '.lsn-tick{width:44px;height:44px;border-radius:12px;border:2px solid #ffffff26;background:#0b0b0d;color:var(--mute);flex:0 0 auto}'+
  '.lsn-tick.on{border-color:var(--das);color:var(--das);background:#22c55e26}'+
  '.lsn-w{display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid #ffffff12}'+
  '.lsn-w:last-child{border-bottom:0}'+
  '.lsn-ta{width:100%;min-height:110px;background:#0b0b0d;color:var(--ink);border:1px solid #ffffff26;border-radius:12px;padding:10px;font:inherit;direction:ltr;text-align:left}'+
  '.lsn-copy{width:100%;padding:13px;border-radius:13px;background:var(--sun);color:#000;font-weight:700;margin-top:10px}'+
  '.lsn-rule{font-size:.95rem;line-height:1.8}'+
  '.lsn-tbl{width:100%;border-collapse:collapse;font-size:.9rem}'+
  '.lsn-tbl td{padding:6px;border-bottom:1px solid #ffffff14}'+
  '.lsn-tbl td:first-child{color:var(--mute);white-space:nowrap}'+
  '.lsn-pill{display:inline-block;font-size:.72rem;border:1px solid #d9b46a66;color:var(--sun);border-radius:8px;padding:1px 8px;margin-inline-start:6px}';
  document.head.appendChild(s);
}
var CAP={1:'في نهاية الدرس تستطيع أن تعرّف بنفسك وتسأل شخصًا عن حاله.'};
function head(n,i,parts){
  var d=dayObj(n)||{};
  var st=S().getDay(n);
  var h='<h2>يوم '+n+' · '+esc(d.wd||'')+' '+esc(d.date||'')+' ديسمبر</h2>';
  h+='<div class="dim" style="margin-top:-6px">'+esc(d.title||'')+'</div>';
  if(i===0&&CAP[n])h+='<div class="card" style="margin-top:8px;border-color:#d9b46a66"><div class="dim">ما ستقدر عليه بعد الدرس</div><div class="lsn-rule" style="margin-top:2px">'+esc(CAP[n])+'</div></div>';
  if(d.wl)h+='<div style="margin-top:6px"><span class="lsn-pill">'+esc(d.wl)+'</span></div>';
  h+='<div class="lsn-parts">';
  parts.forEach(function(p,k){
    var cls=k===i?'on':(st.parts&&st.parts[p.id]?'done':'');
    h+='<i class="'+cls+'" data-p="'+k+'"></i>';
  });
  h+='</div>';
  h+='<div class="dim" style="margin-bottom:8px">الجزء '+(i+1)+' من '+parts.length+' · '+esc(parts[i].t)+'</div>';
  return h;
}
function navFooter(n,i,parts,extra){
  var h='<div style="margin-top:14px">';
  if(extra)h+=extra;
  h+='<div class="grid"><button id="lsn-prev"'+(i===0?' style="opacity:.4"':'')+'>السابق</button>';
  h+='<button class="main" id="lsn-next">'+(i>=parts.length-1?'أنهيت اليوم':'التالي')+'</button></div></div>';
  return h;
}

/* ---------- 1. input ---------- */
var LISTEN_HINT='استمع أولًا: حواران قصيران للتعارف. انتبه إلى من يتحدث، وإلى ما يقول كل واحد عن نفسه، قبل أن تنزل إلى الأسئلة.';
/* أسئلة فهم مبنية على الحوار المسموع نفسه، سطرًا بسطر — لا على نص آخر */
var LQ={
 1:[
  {q:'Wen begrüßt er mit «Guten Morgen»?',o:['Frau Lena','Herr Müller'],a:1,why:'السطر الأول: Guten Morgen, Herr Müller.'},
  {q:'Wie fragt er Herrn Müller, wie es ihm geht?',o:['Wie heißt du?','Wie geht es Ihnen?'],a:1,why:'السطران الأول والثاني: wie geht es Ihnen؟'},
  {q:'Wen begrüßt er mit «Hey»?',o:['Lena','Herr Müller'],a:0,why:'السطر الثالث: Hey, Lena!'},
  {q:'Was ist schön?',o:['Das Buch','Die Tasche'],a:1,why:'السطر الرابع: Die Tasche ist schön!'}
 ],
 2:[
  {q:'Wie heißt der Junge?',o:['Yara','Nico'],a:1,why:'السطر الأول: Mein Name ist Nico.'},
  {q:'Nach wem fragt er?',o:['nach Yara','nach Nico'],a:0,why:'السطر الثاني: Wer ist Yara؟'},
  {q:'Was will er von dem anderen wissen?',o:['die Telefonnummer','die Adresse'],a:1,why:'السطر الثالث: Hast du die Adresse؟ Straße, Hausnummer؟'},
  {q:'Was sagt er am Ende?',o:['Wir warten hier','Wir helfen dir'],a:1,why:'السطر الرابع: Komm, wir helfen dir!'}
 ]
};
function blockDialogue(ls,pre){
  var h='';
  ls.forEach(function(L,li){
    var ser=(window.SERIES||{})[L];
    var info=(window.LESSON_INFO||{})[L]||{};
    h+='<div class="card"><div class="dim">الدرس '+L+(info.t?' · '+esc(info.t):'')+'</div>';
    if(pre&&li===0)h+='<div class="lsn-rule" style="margin:8px 0;padding-inline-start:9px;border-inline-start:3px solid var(--sun)">'+esc(pre)+'</div>';
    if(ser&&ser.lines&&ser.lines.length){
      h+='<div style="margin:4px 0 8px"><b>'+esc(ser.title||'')+'</b> <span class="lsn-pill">حلقة</span></div>';
      ser.lines.forEach(function(ln,k){
        h+='<div class="lsn-line"><button class="lsn-play" data-a="nicos/'+esc(ln.a)+'.mp3">▶</button><div class="b"><div class="de">'+art(ln.de)+'</div><div class="lsn-ar">'+esc(ln.ar||'')+'</div></div></div>';
      });
    }else{
      h+='<div style="margin:4px 0 8px"><b>حوار استماع</b> <span class="lsn-pill">بدلًا من الحلقة</span></div>';
      var l3=(window.LS3||[])[L-1];
      if(l3&&l3.lines){
        l3.lines.forEach(function(ln){
          h+='<div class="lsn-line"><button class="lsn-play" data-a="lsit/'+esc(ln.f)+'.mp3">▶</button><div class="b"><div class="de">'+art(ln.de)+'</div></div></div>';
        });
      }else h+='<div class="dim">لا يوجد حوار لهذا الدرس.</div>';
    }
    h+='</div>';
  });
  return h;
}
function blockRead(ls){
  var h='';
  ls.forEach(function(L){
    var rd=(window.READ||{})[L];
    if(!rd||!rd.t)return;
    h+='<div class="card"><div class="dim">الدرس '+L+'</div>';
    h+='<div style="margin-top:4px"><b>نص قصير</b> <span class="lsn-pill">اقرأ</span></div>';
    rd.t.forEach(function(x){h+='<div class="de" style="margin-top:4px">'+art(x)+'</div>'});
    h+='<button class="mini" id="lsn-tr-'+L+'" style="margin-top:8px">اعرض الترجمة</button>';
    h+='<div id="lsn-trx-'+L+'" class="dim" style="display:none;margin-top:6px">'+(rd.ar||[]).map(esc).join('<br>')+'</div>';
    if(rd.q&&rd.q.length){
      h+='<div class="dim" style="margin:12px 0 4px">أسئلة على النص</div>';
      rd.q.forEach(function(x,k){h+=qBlock(x.q,x.o,x.a,'','r'+L+'_'+k)});
    }
    h+='</div>';
  });
  return h;
}
function blockHq(n,ls){
  var h='';
  ls.forEach(function(L){
    var qq=LQ[L]||(((window.SKILLS||{})[L]||{}).hq||[]);
    if(!qq.length)return;
    h+='<div class="card"><div class="dim">الدرس '+L+' · أسئلة الفهم بعد الاستماع</div>';
    qq.forEach(function(x,k){h+=qBlock(x.q,x.o,x.a,x.why,'h'+L+'_'+k)});
    h+='</div>';
  });
  return h;
}
function partInput(n,ls){return blockDialogue(ls)+blockRead(ls)}
function partListen(n,ls){return blockDialogue(ls,LISTEN_HINT)+blockHq(n,ls)}
function partReadWrite(n,ls){return blockRead(ls)+partProduction(n,ls)}
function partWordPractice(n,ls){
  var c=(S().counts?S().counts():null)||{};
  var h='<div class="card"><div class="dim">تمرين الكلمات</div>';
  h+='<div class="lsn-rule" style="margin:8px 0">عشرون سؤالًا على كلمات اليوم: من الألمانية إلى العربية، ومن العربية إلى الألمانية، مع ترتيب الجمل.</div>';
  if(c&&c.total)h+='<div class="dim" style="margin-bottom:8px">'+esc(String(c.due||0))+' كلمة مستحقة اليوم · '+esc(String(c.total||0))+' كلمة في مخزونك.</div>';
  h+='<button class="main" id="lsn-srs" style="margin-top:6px">ابدأ تمرين الكلمات (20 سؤالًا)</button></div>';
  return h;
}
function wireQuestions(){
  Array.prototype.forEach.call(V().querySelectorAll('[data-q]'),function(card){
    var opts=card.querySelectorAll('.lsn-opt'),why=card.querySelector('.lsn-why'),a=+card.dataset.a;
    Array.prototype.forEach.call(opts,function(b,k){
      b.onclick=function(){
        if(opts[0].disabled)return;
        Array.prototype.forEach.call(opts,function(x,i){
          x.disabled=true;
          x.className='lsn-opt'+(i===a?' ok':(i===k?' no':''));
        });
        if(why)why.classList.add('on');
      };
    });
  });
}
function wireInput(n,ls){
  Array.prototype.forEach.call(V().querySelectorAll('.lsn-play'),function(b){
    b.onclick=function(){play(b.dataset.a,b)};
  });
  wireQuestions();
  ls.forEach(function(L){
    var b=document.getElementById('lsn-tr-'+L);
    if(b)b.onclick=function(){var x=document.getElementById('lsn-trx-'+L);x.style.display=x.style.display==='none'?'block':'none'};
  });
}

/* ---------- 2. comprehension ---------- */
function qBlock(q,opts,a,why,id){
  var h='<div class="card" data-q="'+id+'" data-a="'+a+'"><div class="lsn-q">'+art(q)+'</div>';
  opts.forEach(function(o,k){h+='<button class="lsn-opt" data-k="'+k+'">'+art(o)+'</button>'});
  h+='<div class="lsn-why">'+esc(why||'')+'</div></div>';
  return h;
}
function partComp(n,ls){
  var h='<div class="dim" style="margin-bottom:8px">أجب بالألمانية — إن احتجت معنى السؤال، يظهر الشرح العربي بعد الإجابة.</div>';
  ls.forEach(function(L){
    var sk=(window.SKILLS||{})[L]||{}, rd=(window.READ||{})[L];
    if(sk.hq&&sk.hq.length){
      h+='<div class="dim" style="margin:10px 0 4px">الدرس '+L+' · فهم الاستماع</div>';
      sk.hq.forEach(function(x,k){h+=qBlock(x.q,x.o,x.a,x.why,'h'+L+'_'+k)});
    }
    if(rd&&rd.q&&rd.q.length){
      h+='<div class="dim" style="margin:10px 0 4px">الدرس '+L+' · فهم النص</div>';
      rd.q.forEach(function(x,k){h+=qBlock(x.q,x.o,x.a,'','r'+L+'_'+k)});
    }
  });
  return h;
}
function wireComp(){
  Array.prototype.forEach.call(V().querySelectorAll('[data-q]'),function(card){
    var opts=card.querySelectorAll('.lsn-opt'),why=card.querySelector('.lsn-why');
    Array.prototype.forEach.call(opts,function(b,k){
      b.onclick=function(){
        if(opts[0].disabled)return;
        var a=+card.dataset.a;
        Array.prototype.forEach.call(opts,function(x,i){
          x.disabled=true;
          x.className='lsn-opt'+(i===a?' ok':(i===k?' no':''));
        });
        if(why)why.classList.add('on');
      };
    });
  });
}

/* ---------- 3. vocabulary ---------- */
function partVocab(n){
  var d=dayObj(n)||{}, ws=d.words||[], st=S().getDay(n);
  var need=Math.min(((window.PLAN||{}).meta||{}).target||35,ws.length);
  var done=0;ws.forEach(function(w,i){if(st.t[i])done++});
  var h='<div class="card"><div class="dim">كلمات اليوم · '+esc(d.wl||'')+'</div>';
  h+='<div class="bar" style="height:8px;margin:8px 0 4px"><i id="lsn-vbar" style="width:'+Math.round(Math.min(done,need)/need*100)+'%"></i></div>';
  h+='<div class="dim" id="lsn-vc">'+done+' من '+need+' كلمة معلّمة</div>';
  h+='<div class="dim" style="margin-top:8px">اضغط ▶ لسماع الكلمة، وعلّم عليها عندما تشعر أنك حفظتها.</div></div>';
  h+='<div class="card" style="padding:10px 14px">';
  ws.forEach(function(w,i){
    var on=!!st.t[i], au='audio/'+esc(w.f)+'.mp3';
    h+='<div class="lsn-w"><button class="lsn-play" data-a="'+au+'">▶</button>'+
       '<button class="lsn-play lsn-rep" data-a="'+au+'" aria-label="إعادة الاستماع">↻</button>'+
       '<div style="flex:1;min-width:0"><div class="de">'+art(w.d)+'</div><div class="dim">'+esc(w.a)+(w.pl?' · <span class="de">'+art(w.pl)+'</span>':'')+'</div></div>'+
       '<button class="lsn-tick'+(on?' on':'')+'" data-i="'+i+'">✓</button></div>';
  });
  h+='</div>';
  return h;
}
function wireVocab(n){
  var d=dayObj(n)||{}, ws=d.words||[];
  var need=Math.min(((window.PLAN||{}).meta||{}).target||35,ws.length);
  Array.prototype.forEach.call(V().querySelectorAll('.lsn-play'),function(b){b.onclick=function(){play(b.dataset.a,b)}});
  Array.prototype.forEach.call(V().querySelectorAll('.lsn-tick'),function(b){
    b.onclick=function(){
      var i=+b.dataset.i, st=S().getDay(n), t={};
      for(var k in st.t)t[k]=st.t[k];
      if(t[i])delete t[i];else t[i]=1;
      S().setDay(n,{t:t});
      b.classList.toggle('on');
      var c=0;for(var j=0;j<ws.length;j++)if(t[j])c++;
      var bar=document.getElementById('lsn-vbar'),vc=document.getElementById('lsn-vc');
      if(bar)bar.style.width=Math.round(Math.min(c,need)/need*100)+'%';
      if(vc)vc.textContent=c+' من '+need+' كلمة معلّمة';
    };
  });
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

/* CSS, already in new.css:
.vid{padding:14px}
.vidframe{position:relative;border-radius:14px;overflow:hidden;background:#000}
.vidframe video{display:block;width:100%;height:auto;border-radius:14px}
.vidsk{position:absolute;inset:0;border-radius:14px;background:linear-gradient(90deg,#ffffff0d,#ffffff1c,#ffffff0d);background-size:200% 100%;animation:sk 1.1s linear infinite}
*/

/* ---------- 4. grammar ---------- */
function partGrammar(n,ls){
  var h='';
  ls.forEach(function(L){
    var g=((window.L3||{})[L]||{}).g;
    var deep=(window.GDEEP||{})[L];
    if(deep&&window.GRAMMAR_VIEW&&typeof window.GRAMMAR_VIEW.has==='function'&&window.GRAMMAR_VIEW.has(L)){
      try{h+='<div class="card"><div class="dim">الدرس '+L+'</div>'+window.GRAMMAR_VIEW.render(L)+'</div>';h+=videoBlock(L);return}catch(e){}
    }
    h+='<div class="card"><div class="dim">الدرس '+L+'</div>';
    if(!g){h+='<div class="dim">لا توجد قاعدة لهذا الدرس.</div></div>';return}
    h+='<h2 style="margin:4px 0 2px">'+esc(g.de)+'</h2><div class="dim">'+esc(g.t||'')+'</div>';
    h+='<div class="lsn-rule" style="margin-top:8px">'+esc(g.rule||'')+'</div>';
    var headRow=[].concat(g.head||[]), rows=[].concat(g.rows||[]);
    if(headRow.length&&rows.length){
      h+='<table class="lsn-tbl" style="margin-top:10px"><tr>'+headRow.map(function(x){return '<td>'+esc(x)+'</td>'}).join('')+'</tr>';
      rows.forEach(function(r){h+='<tr>'+[].concat(r).map(function(x){return '<td class="de">'+esc(x)+'</td>'}).join('')+'</tr>'});
      h+='</table>';
    }
    if([].concat(g.ex||[]).length){
      h+='<div class="dim" style="margin-top:10px">أمثلة</div>';
      [].concat(g.ex).forEach(function(e){h+='<div class="lsn-line"><div class="b"><div class="de">'+art(e[0])+'</div><div class="lsn-ar">'+esc(e[1]||'')+'</div></div></div>'});
    }
    var warns=[].concat(g.warn||[]).filter(Boolean);
    if(warns.length){
      h+='<div class="dim" style="margin-top:10px">تنبيه</div>';
      warns.forEach(function(w){h+='<div class="lsn-rule" style="color:#ffb3c1">'+esc(w)+'</div>'});
    }
    if(g.ref)h+='<div class="dim" style="margin-top:8px">مرجع: '+esc(g.ref)+'</div>';
    h+='</div>';
    h+=videoBlock(L);
  });
  return h;
}


function wireVideos(ls){
  var boxes=[].slice.call(document.querySelectorAll('.vid[data-n]'));
  if(!boxes.length)return;
  var kept=[];
  ls.forEach(function(L){
    var target=null;
    boxes.forEach(function(b){if(+b.getAttribute('data-n')===L)target=b});
    if(!target||target.getAttribute('data-wired'))return;
    boxes.forEach(function(b){b.id=(b===target)?'vidbox':'vidbox-other'});
    try{wireVideo(L)}catch(e){}
    target.setAttribute('data-wired','1');
    kept.push(target);
  });
  boxes.forEach(function(b){
    if(!b.getAttribute('data-wired')){if(b.parentNode)b.parentNode.removeChild(b)}
    else b.id='vidbox-'+b.getAttribute('data-n');
  });
}

/* ---------- 5. controlled practice ---------- */
function partPractice(n,ls){
  var h='<div class="dim" style="margin-bottom:8px">تمارين القاعدة، ثم تمارين المراجعة بالكلمات.</div>';
  ls.forEach(function(L){
    var dr=(window.DRILL||{})[L]||[];
    if(!dr.length)return;
    h+='<div class="dim" style="margin:10px 0 4px">الدرس '+L+' · حلّ واشرح</div>';
    dr.forEach(function(x,k){
      h+='<div class="card" data-d="'+L+'_'+k+'" data-a="'+x.a+'"><div class="lsn-q">'+art(x.q)+'</div>';
      x.o.forEach(function(o,j){h+='<button class="lsn-opt" data-k="'+j+'">'+art(o)+'</button>'});
      h+='<div class="lsn-why">'+esc(x.why||'')+'</div></div>';
    });
  });
  if(n!==1)h+='<button class="main" id="lsn-srs" style="margin-top:6px">افتح تمارين الكلمات (20 سؤالًا)</button>';
  return h;
}
function wirePractice(n){
  Array.prototype.forEach.call(V().querySelectorAll('[data-d]'),function(card){
    var opts=card.querySelectorAll('.lsn-opt'),why=card.querySelector('.lsn-why'),a=+card.dataset.a;
    Array.prototype.forEach.call(opts,function(b,k){
      b.onclick=function(){
        if(opts[0].disabled)return;
        Array.prototype.forEach.call(opts,function(x,i){
          x.disabled=true;
          x.className='lsn-opt'+(i===a?' ok':(i===k?' no':''));
        });
        if(why)why.classList.add('on');
      };
    });
  });
  var b=document.getElementById('lsn-srs');
  if(b)b.onclick=function(){window.ENGINE.open(n)};
}

/* ---------- 6. production ---------- */
function partProduction(n,ls){
  var h='<div class="dim" style="margin-bottom:8px">اكتب بالألمانية، ثم انسخ ما كتبته وأرسله في المحادثة ليصححه أحمد.</div>';
  ls.forEach(function(L){
    var l3=(window.L3||{})[L]||{}, sk=(window.SKILLS||{})[L]||{};
    h+='<div class="card"><div class="dim">الدرس '+L+'</div>';
    if(l3.w)h+='<div class="lsn-rule" style="margin:4px 0 8px">'+esc(l3.w)+'</div>';
    if(sk.w2&&sk.w2.task)h+='<div class="dim" style="margin-bottom:8px">مهمة إضافية: '+esc(sk.w2.task)+'</div>';
    h+='<textarea class="lsn-ta" id="lsn-ta-'+L+'" placeholder="اكتب هنا بالألمانية…"></textarea>';
    h+='<button class="lsn-copy" data-l="'+L+'">انسخ إجابتي</button>';
    h+='<div class="dim" id="lsn-cp-'+L+'" style="margin-top:6px;text-align:center">ستلصقها في المحادثة ويصححها لك أحمد.</div>';
    if(sk.w2&&sk.w2.de&&sk.w2.de.length){
      h+='<button class="mini" id="lsn-m-'+L+'" style="margin-top:10px">اعرض نموذج إجابة</button>';
      h+='<div id="lsn-mx-'+L+'" class="dim" style="display:none;margin-top:6px"><div class="de" style="line-height:1.9">'+sk.w2.de.map(art).join('<br>')+'</div><div style="margin-top:6px">'+(sk.w2.ar||[]).map(esc).join('<br>')+'</div></div>';
    }
    h+='</div>';
  });
  return h;
}
function wireProduction(n,ls){
  ls.forEach(function(L){
    var m=document.getElementById('lsn-m-'+L);
    if(m)m.onclick=function(){var x=document.getElementById('lsn-mx-'+L);x.style.display=x.style.display==='none'?'block':'none'};
  });
  Array.prototype.forEach.call(V().querySelectorAll('.lsn-copy'),function(b){
    b.onclick=function(){
      var L=b.dataset.l, ta=document.getElementById('lsn-ta-'+L), msg=document.getElementById('lsn-cp-'+L);
      var text=(ta&&ta.value||'').trim();
      if(!text){if(msg)msg.textContent='اكتب إجابتك أولًا.';return}
      var done=false;
      function ok(){if(done)return;done=true;if(msg)msg.textContent='نُسخت ✓ الصقها في المحادثة ويصححها أحمد.'}
      function fb(){
        if(done)return;
        try{ta.select();document.execCommand('copy');ok()}catch(e){done=true;if(msg)msg.textContent='حدد النص وانسخه يدويًا.'}
      }
      if(navigator.clipboard&&navigator.clipboard.writeText){
        try{navigator.clipboard.writeText(text).then(ok,fb)}catch(e){fb()}
        setTimeout(fb,700);
      }else fb();
    };
  });
}

/* ---------- 7. check ---------- */
function partCheck(n){
  var st=S().getDay(n);
  var h='<div class="card"><div class="dim">اختبار اليوم</div>';
  h+='<div class="lsn-rule" style="margin:6px 0">20 سؤالًا متنوعًا على كلمات اليوم والمراجعة. تحتاج 80٪ أو أكثر ليُحتسب اليوم منتهيًا.</div>';
  if(st.check&&st.check.pct!=null){
    h+='<div class="dim">آخر محاولة: '+st.check.pct+'٪ '+(st.check.passed?'· ناجح ✓':'· ما زلت تحتاج 80٪')+'</div>';
  }
  h+='<button class="main" id="lsn-check" style="margin-top:12px">ابدأ اختبار اليوم</button></div>';
  return h;
}
function wireCheck(n){
  var b=document.getElementById('lsn-check');
  if(b)b.onclick=function(){
    window.ENGINE.openCheck(n,function(res){
      var pass=res.pct>=80;
      S().setDay(n,{check:{pct:res.pct,right:res.right,total:res.total,passed:pass?1:0,at:Date.now()},score:res.pct,done:pass?1:0});
      var v=V();
      v.innerHTML='<div class="card" style="text-align:center"><div class="dim">اختبار يوم '+n+'</div>'+
        '<div style="font-size:2.4rem;font-weight:700;direction:ltr">'+res.right+' / '+res.total+'</div>'+
        '<div class="dim">'+res.pct+'٪</div>'+
        '<div style="margin-top:10px;font-size:1.05rem;color:'+(pass?'var(--das)':'var(--die)')+'">'+(pass?'نجحت — انتهى اليوم ✓':'تحتاج 80٪ — حاول مرة أخرى')+'</div>'+
        '<button class="main" id="lsn-again" style="margin-top:16px">'+(pass?'راجع التمرين':'حاول مرة أخرى')+'</button>'+
        '<button id="lsn-back" style="width:100%;margin-top:10px;padding:12px;border-radius:14px">رجوع للدرس</button></div>';
      document.getElementById('lsn-again').onclick=function(){open(n)};
      document.getElementById('lsn-back').onclick=function(){open(n)};
    });
  };
}

/* ---------- 6. Sprechen ---------- */
function partSprechen(n,ls){
  var h='<div class="dim" style="margin-bottom:8px">استمع إليها وكررها بصوت عالٍ. لا يوجد تقييم للنطق — سجّل نفسك على هاتفك إن أردت.</div>';
  ls.forEach(function(L){
    var l3=(window.L3||{})[L]||{}, sk=(window.SKILLS||{})[L]||{};
    h+='<div class="card"><div class="dim">الدرس '+L+'</div>';
    if(l3.s)h+='<div class="lsn-rule" style="margin:4px 0 10px">'+esc(l3.s)+'</div>';
    if(l3.sit&&l3.sit.keys&&l3.sit.keys.length){
      h+='<div class="dim" style="margin-bottom:4px">نماذج استمع إليها وكررها</div>';
      l3.sit.keys.forEach(function(k){
        h+='<div class="lsn-line"><button class="lsn-play" data-a="lsit/'+esc(k.f)+'.mp3">▶</button><div class="b"><div class="de">'+art(k.de)+'</div><div class="lsn-ar">'+esc(k.ar||'')+'</div></div></div>';
      });
    }
    if(sk.sp&&sk.sp.length){
      h+='<div class="dim" style="margin:12px 0 4px">جمل تقولها بنفسك</div>';
      sk.sp.forEach(function(x){
        h+='<div class="lsn-line"><div class="b"><div class="de">'+art(x.de)+'</div><div class="lsn-ar">'+esc(x.ar||'')+'</div></div></div>';
      });
    }
    h+='</div>';
  });
  return h;
}
function wireSprechen(){
  Array.prototype.forEach.call(V().querySelectorAll('.lsn-play'),function(b){b.onclick=function(){play(b.dataset.a,b)}});
}

/* ---------- 7. Hören ---------- */
function partHoren(n,ls){
  var h='<div class="dim" style="margin-bottom:8px">استمع إلى الحوار مرة أخرى، ثم أجب. هذه أسئلة الاستماع على الحوار نفسه الذي سمعته في أول الدرس.</div>';
  ls.forEach(function(L){
    var l3=(window.LS3||[])[L-1], sk=(window.SKILLS||{})[L]||{};
    h+='<div class="card"><div class="dim">الدرس '+L+(l3&&l3.lab?' · '+esc(l3.lab):'')+'</div>';
    if(l3&&l3.lines){
      h+='<button class="lsn-copy" id="lsn-all-'+L+'" style="margin:8px 0">▶ استمع إلى الحوار كاملًا</button>';
      l3.lines.forEach(function(ln){
        h+='<div class="lsn-line"><button class="lsn-play" data-a="lsit/'+esc(ln.f)+'.mp3">▶</button><div class="b"><div class="de">'+art(ln.de)+'</div></div></div>';
      });
    }
    if(sk.hq&&sk.hq.length){
      h+='<div class="dim" style="margin:12px 0 4px">أسئلة الاستماع</div>';
      sk.hq.forEach(function(x,k){h+=qBlock(x.q,x.o,x.a,x.why,'h'+L+'_'+k)});
    }else h+='<div class="dim">لا توجد أسئلة استماع لهذا الدرس.</div>';
    h+='</div>';
  });
  return h;
}
function wireHoren(n,ls){
  Array.prototype.forEach.call(V().querySelectorAll('.lsn-play'),function(b){b.onclick=function(){play(b.dataset.a,b)}});
  ls.forEach(function(L){
    var b=document.getElementById('lsn-all-'+L), l3=(window.LS3||[])[L-1];
    if(b&&l3&&l3.lines){
      b.onclick=function(){
        var i=0;
        (function next(){
          if(i>=l3.lines.length)return;
          play('lsit/'+l3.lines[i].f+'.mp3',null);
          var a=window.__lsnA;
          i++;
          setTimeout(next,2600);
        })();
      };
    }
  });
  wireQuestions();
}

/* ---------- review days (11-16) ---------- */
function partRevDue(n){
  var c=S().counts();
  var h='<div class="card"><div class="dim">مراجعة المستحق</div>';
  h+='<div class="lsn-rule" style="margin:6px 0">لديك '+c.due+' كلمة تنتظر المراجعة، و'+c.seen+' كلمة دخلت المراجعة من '+c.total+'.</div>';
  h+='<button class="main" id="lsn-rev-open" style="margin-top:8px">ابدأ مراجعة المستحق</button></div>';
  return h;
}
function wireRevDue(n){
  var b=document.getElementById('lsn-rev-open');
  if(b)b.onclick=function(){window.ENGINE.open(n)};
}
function partRevWrong(n){
  var all=S().all(), rows=[];
  for(var k in all){var r=all[k];if(r&&r.bad)rows.push(r)}
  rows.sort(function(a,b){return (b.bad||0)-(a.bad||0)});
  var h='<div class="card"><div class="dim">الكلمات التي تخطئ فيها أكثر</div>';
  if(!rows.length)h+='<div class="lsn-rule" style="margin-top:6px">لا توجد أخطاء مسجلة حتى الآن.</div>';
  rows.slice(0,15).forEach(function(r){
    h+='<div class="lsn-w"><div style="flex:1;min-width:0"><div class="de">'+esc(r.de)+'</div><div class="dim">'+esc(r.ar)+'</div></div><span class="dim">'+r.bad+' خطأ</span></div>';
  });
  h+='</div>';
  return h;
}
function partRevMix(n){
  return partCheck(n);
}

/* ---------- shell ---------- */
var TEACH=[
  {id:'vocab',t:'كلمات اليوم',render:partVocab,wire:wireVocab},
  {id:'input',t:'الموضوع والاستماع',render:partInput,wire:wireInput},
  {id:'grammar',t:'القاعدة',render:partGrammar,wire:function(n,ls){if(window.GRAMMAR_VIEW&&typeof window.GRAMMAR_VIEW.wire==='function'){try{window.GRAMMAR_VIEW.wire()}catch(e){}}wireVideos(ls||[])}},
  {id:'practice',t:'تمارين',render:partPractice,wire:wirePractice},
  {id:'production',t:'الكتابة',render:partProduction,wire:wireProduction},
  {id:'sprechen',t:'الكلام',render:partSprechen,wire:wireSprechen},
  {id:'hoeren',t:'الاستماع (اختبار)',render:partHoren,wire:wireHoren},
  {id:'check',t:'اختبار اليوم',render:partCheck,wire:wireCheck}
];
var REVIEW=[
  {id:'due',t:'مراجعة المستحق',render:partRevDue,wire:wireRevDue},
  {id:'wrong',t:'الأخطاء',render:partRevWrong,wire:null},
  {id:'check',t:'اختبار مختلط',render:partRevMix,wire:wireCheck}
];
var TEACH1=[
  {id:'vocab',t:'كلمات الدرس',render:partVocab,wire:wireVocab},
  {id:'input',t:'استماع أولًا',render:partListen,wire:wireInput},
  {id:'grammar',t:'القاعدة والفيديو',render:partGrammar,wire:function(n,ls){if(window.GRAMMAR_VIEW&&typeof window.GRAMMAR_VIEW.wire==='function'){try{window.GRAMMAR_VIEW.wire()}catch(e){}}wireVideos(ls||[])}},
  {id:'practice',t:'جمل من القاعدة',render:partPractice,wire:wirePractice},
  {id:'sprechen',t:'قلّها بصوت عالٍ',render:partSprechen,wire:wireSprechen},
  {id:'production',t:'اقرأ واكتب',render:partReadWrite,wire:function(n,ls){wireInput(n,ls);wireProduction(n,ls)}},
  {id:'srs',t:'تمرين الكلمات',render:partWordPractice,wire:wirePractice},
  {id:'check',t:'مراجعة واختبار اليوم',render:partCheck,wire:wireCheck}
];
function partsFor(n){if(n===1)return TEACH1;return n<=10?TEACH:REVIEW}
var cur={n:1,i:0};

function render(){
  style();
  var n=cur.n,i=cur.i,ls=lessonsFor(n),parts=partsFor(n),p=parts[i],v=V();
  if(!v)return;
  var h=head(n,i,parts);
  h+='<div id="lsn-body">'+p.render(n,ls)+'</div>';
  h+=navFooter(n,i,parts);
  v.innerHTML=h;
  window.scrollTo(0,0);
  if(p.wire)p.wire(n,ls);
  Array.prototype.forEach.call(v.querySelectorAll('.lsn-parts i'),function(el,k){
    el.onclick=function(){cur.i=k;render()};
  });
  document.getElementById('lsn-prev').onclick=function(){if(i>0){cur.i=i-1;render()}};
  document.getElementById('lsn-next').onclick=function(){
    var st=S().getDay(n),pp={};pp[p.id]=1;
    S().setDay(n,{parts:pp});
    if(i<parts.length-1){cur.i=i+1;render()}
    else{
      var st2=S().getDay(n);
      var _end='<div class="card"><div class="dim">يوم '+n+'</div><h2>'+(st2.done?'انتهى اليوم ✓':'أنهيت أجزاء اليوم')+'</h2>'+
        '<div class="dim" style="margin-top:6px">'+(st2.done?'الاختبار تجاوز 80٪، واليوم محتسب.':'الاختبار لم يتم بعد — تحتاج 80٪ ليُحتسب اليوم.')+'</div></div>';
      var _ser=window.SERIES||{},_sf=null;
      lessonsFor(n).forEach(function(L){if(!_sf&&_ser[L])_sf=_ser[L]});
      if(_sf){
        _end+='<div class="card"><div class="dim">حلقة السلسلة</div><b class="de">'+esc(_sf.title||'Nicos Weg')+'</b>'+
          '<div class="dim" style="margin-top:4px">شاهد الحلقة كاملة على DW، ثم استمع إلى أسطرها في أول الدرس.</div>'+
          (_sf.url?'<a href="'+esc(_sf.url)+'" target=_blank rel=noopener><button class="main" style="width:100%;margin-top:8px">شاهد الحلقة على DW</button></a>':'')+
          '<div class="dim" style="margin-top:6px">learngerman.dw.com</div></div>';
      }
      var _li=(window.LIEBE||[])[n-1];
      if(_li){
        _end+='<div class="card" style="border-color:var(--die)"><div class="dim">رسالة إلى رحاب — أرسلها إليها</div>'+
          '<h2 class="de" style="margin:6px 0">'+esc(_li.de)+'</h2><p style="margin:0">'+esc(_li.ar)+'</p></div>';
      }
      _end+='<button class="main" id="lsn-done-home" style="margin-top:14px">الرئيسية</button>';
      v.innerHTML=_end;
      document.getElementById('lsn-done-home').onclick=function(){
        var b=document.querySelector('nav button[data-t=home]');if(b)b.click();
      };
    }
  };
}
function open(n){
  cur={n:n||1,i:0};
  if(!dayObj(cur.n)){var v=V();if(v)v.innerHTML='<div class="card">هذا اليوم غير موجود.</div>';return}
  render();
}
window.LESSON={open:open,parts:function(n){return partsFor(n||1).map(function(p){return p.id})},teaching:function(n){return (n||1)<=10}};
})();
