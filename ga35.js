/* ga35.js — قسم «القواعد»: 35 درس من ملف المستخدم، مع تكرار متباعد وامتحان عشوائي ومسودة حرة وإحصاءات.
   وكمان بيحط بلوك صغير جوه درس التطبيق المطابق (23 درس من 35) عشان القاعدة تلاقيه وهو بيدرس.
   مابيلمسش new.js ولا engine.js. */
(function(){
  'use strict';
  if(typeof document === 'undefined') return;
  var V=function(){ return document.getElementById('view'); };
  var AR='٠١٢٣٤٥٦٧٨٩';
  function B(x){ return String(x).replace(/[0-9]/g,function(d){ return AR[+d]; }); }
  function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function iso(s){ return String(s==null?'':s).replace(/[A-Za-zÄÖÜäöüß][A-Za-zÖäöüß0-9.,!?:'\-]*(?:\s+[A-Za-zÄÖÜäöüß0-9][A-Za-zÄÖÜäöüß0-9.,!?:'\-]*)*/g,function(m){ return '<bdi dir="ltr">'+m+'</bdi>'; }); }
  function lsGet(k,d){ try{ var v=JSON.parse(localStorage.getItem(k)); return v==null?d:v; }catch(e){ return d; } }
  function lsSet(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} }
  function data(){ return window.GA35||[]; }
  function byN(n){ var a=data(); for(var i=0;i<a.length;i++) if(a[i].n===n) return a[i]; return null; }

  var SK='wzd.ga35';
  function state(){ return lsGet(SK,{done:{},rev:{},notes:''}); }
  function save(s){ lsSet(SK,s); }

  function css(){
    if(document.getElementById('ga35-css')) return;
    var st=document.createElement('style'); st.id='ga35-css';
    st.textContent=
      '.g35-q{border:1px solid #ffffff18;border-radius:12px;padding:10px;margin-top:10px}'+
      '.g35-opt{display:block;width:100%;text-align:start;margin-top:6px}'+
      '.g35-why{font-size:.82rem;color:#9b978f;margin-top:6px;line-height:1.6}'+
      '.g35-ok{color:#7ee2a8}.g35-bad{color:#ff9db4}'+
      '.g35-chip{font-size:.78rem;border:1px solid #ffffff22;border-radius:999px;padding:2px 8px;margin-inline-start:6px}'+
      '.g35-ex{font-family:Georgia,serif;font-size:1rem;line-height:1.8}'+
      '#view .grid>button{width:100%}';
    document.head.appendChild(st);
  }

  /* ---------- قايمة ---------- */
  function list(){
    css();
    var s=state(), a=data();
    var h='<h2>القواعد</h2>';
    h+='<div class="card"><div class="dim">'+B(a.length)+' درس قواعد من A1 إلى C1. كل درس شرح، ومثال يمكن الاستماع إليه، وأربعة أسئلة مع سبب لكل إجابة. والتكرار المتباعد يعيد إليك ما يحتاج إلى مراجعة.</div></div>';
    h+='<div class="grid" style="margin-top:8px"><button class="main" id="g35-exam">امتحان عشوائي (٢٠ سؤال)</button><button id="g35-notes">مسودة حرة</button></div>';
    h+='<div class="grid" style="margin-top:8px"><button id="g35-place">حدد نقطة بدايتك</button><button id="g35-tutor">اسأل القواعد</button></div>';
    var sug=state().level;
    if(sug){ h+='<div class="card" style="margin-top:8px"><div class="dim">مستوى البداية المقترح: <b>'+esc(sug)+'</b></div></div>'; }
    var prio=priorities();
    if(prio.length){
      h+='<div class="card"><b>أولويات التدريب المقترحة</b><div class="dim" style="margin-top:4px">دروس إجابتها أقل من ٧٥٪</div>';
      prio.forEach(function(l){ h+='<div class="dim" style="margin-top:6px">• '+iso(esc(l.t))+' — '+B((state().done[l.n]||{}).pct||0)+'%</div>'; });
      h+='</div>';
    }
    var due=dueList();
    if(due.length){
      h+='<div class="card" style="border-color:#d9b46a55"><b>مستحق للمراجعة</b><div class="dim" style="margin-top:4px">'+B(due.length)+' درس مستحق</div><div class="grid" style="margin-top:8px"><button class="main" id="g35-due">راجع المستحق</button></div></div>';
    }
    var last='';
    a.forEach(function(l){
      if(l.lvl!==last){ last=l.lvl; h+='<div class="dim" style="margin:14px 0 4px">مستوى '+esc(l.lvl)+'</div>'; }
      var d=s.done[l.n]||{}, badge = d.pct!=null?(B(d.pct)+'%'):'';
      h+='<div class="card" data-g35="'+l.n+'"><div><b>'+iso(esc(l.t))+'</b>'+(badge?'<span class="g35-chip">'+badge+'</span>':'')+'</div>'+
         '<div class="dim" style="margin-top:3px">'+iso(esc(l.sub))+' · '+iso(esc(l.cat))+'</div>'+
         (l.app?('<div class="dim" style="margin-top:4px;font-size:.78rem">يظهر أيضًا في الدرس '+B(l.app)+'</div>'):'')+
         '</div>';
    });
    h+='<div class="card"><b>الإحصاءات</b><div class="dim" style="margin-top:6px">دروس أنهيتها: '+B(Object.keys(s.done).length)+' من '+B(a.length)+'</div>'+
       '<div class="dim">أسئلة صحيحة: '+B(totalRight())+' من '+B(a.reduce(function(x,y){return x+y.q.length;},0))+'</div></div>';
    V().innerHTML=h;
    document.getElementById('g35-exam').onclick=examStart;
    document.getElementById('g35-place').onclick=placement;
    document.getElementById('g35-tutor').onclick=tutor;
    document.getElementById('g35-notes').onclick=notes;
    var dueBtn=document.getElementById('g35-due'); if(dueBtn) dueBtn.onclick=function(){ reviewDue(); };
    Array.prototype.forEach.call(V().querySelectorAll('[data-g35]'),function(c){ c.onclick=function(){ open(+c.dataset.g35); }; });
  }

  function priorities(){
    var s=state(), out=[];
    data().forEach(function(l){ var d=s.done[l.n]; if(d && d.pct!=null && d.pct<75) out.push(l); });
    return out.slice(0,5);
  }

  /* نقطة البداية: ١٠ أسئلة موزعة، والاقتراح من نتيجتها */
  function placement(){
    var pool=[];
    data().forEach(function(l){ l.q.forEach(function(q){ pool.push({l:l,q:q}); }); });
    for(var i=pool.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=pool[i]; pool[i]=pool[j]; pool[j]=t; }
    var set=pool.slice(0,10), score={A1:0,A2:0,B1:0,B2:0,C1:0}, asked={A1:0,A2:0,B1:0,B2:0,C1:0}, done=0;
    var h='<h2>نقطة البداية</h2><div class="card"><div class="dim">١٠ أسئلة من كل المستويات. النتيجة تخبرك من أي مستوى تبدأ في القسم.</div></div><div id="g35-pl"></div><div id="g35-plfin"></div>';
    h+='<div class="grid" style="margin-top:10px"><button id="g35-plback">رجوع</button></div>';
    V().innerHTML=h;
    document.getElementById('g35-plback').onclick=list;
    var box=document.getElementById('g35-pl');
    set.forEach(function(item){
      var q=item.q, d=document.createElement('div'); d.className='g35-q';
      d.innerHTML='<div class="dim" style="font-size:.76rem">'+esc(item.l.lvl)+'</div><div dir="ltr" style="text-align:start;font-weight:600;margin-top:4px">'+esc(q.q)+'</div>';
      q.o.forEach(function(o,oi){
        var b=document.createElement('button'); b.className='mini g35-opt'; b.textContent=o;
        b.onclick=function(){
          if(d.dataset.done) return; d.dataset.done='1'; done++;
          asked[item.l.lvl]=(asked[item.l.lvl]||0)+1;
          var ok=(oi===q.a);
          b.style.borderColor=ok?'#7ee2a8':'#ff9db4';
          if(!ok){ var all=d.querySelectorAll('.g35-opt'); if(all[q.a]) all[q.a].style.borderColor='#7ee2a8'; }
          if(ok) score[item.l.lvl]=(score[item.l.lvl]||0)+1;
          if(done===set.length){
            var order=['A1','A2','B1','B2','C1'], pick='A1';
            for(var k=0;k<order.length;k++){
              var lv=order[k], a=asked[lv]||0, r=score[lv]||0;
              if(a>0 && r/a>=0.6){ pick=order[Math.min(k+1,order.length-1)]; }
            }
            var st=state(); st.level=pick; save(st);
            document.getElementById('g35-plfin').innerHTML='<div class="card" style="margin-top:10px"><b>مستوى البداية المقترح: '+esc(pick)+'</b>'+
              '<div class="dim" style="margin-top:6px">ابدأ من دروس '+esc(pick)+' في القائمة، وارجع إلى الأقل إذا شعرت أنه سهل.</div></div>';
          }
        };
        d.appendChild(b);
      });
      box.appendChild(d);
    });
  }

  function totalRight(){ var s=state(), n=0; for(var k in s.done) n+=(s.done[k].right||0); return n; }
  function dueList(){
    var s=state(), now=Date.now(), out=[];
    data().forEach(function(l){ var r=s.rev[l.n]; if(r && r.due && r.due<=now) out.push(l.n); });
    return out;
  }
  function reviewDue(){
    var d=dueList(); if(!d.length){ list(); return; }
    open(d[0]);
  }

  /* ---------- درس ---------- */
  function open(n){
    css();
    var l=byN(n); if(!l){ list(); return; }
    var h='<h2>'+iso(esc(l.t))+'</h2>';
    h+='<div class="card"><div class="dim">'+iso(esc(l.sub))+' · '+esc(l.lvl)+' · '+iso(esc(l.cat))+'</div>'+
       '<div style="margin-top:8px">'+iso(esc(l.why))+'</div>';
    var _gd=(window.GDEEP||{})[l.app];
    if(_gd&&_gd.ref){ h+='<div class="dim" style="margin-top:8px;color:#d9b46a">المرجع: '+esc(_gd.ref)+'</div>'; }
    h+='</div>';
    h+='<div class="card"><b>مثال</b><div class="g35-ex" dir="ltr" style="text-align:start;margin-top:6px">'+esc(l.de)+'</div>'+
       '<div class="dim" style="margin-top:4px">'+esc(l.ar)+'</div>'+
       '<div class="spr-row" style="margin-top:8px"><button class="mini" id="g35-play">▶ استمع إلى المثال</button></div></div>';
    h+='<div class="card"><b>أسئلة</b><div id="g35-qs"></div><div id="g35-fin"></div></div>';
    h+='<div class="grid" style="margin-top:10px"><button id="g35-back">رجوع</button></div>';
    V().innerHTML=h;
    document.getElementById('g35-back').onclick=list;
    var pb=document.getElementById('g35-play');
    pb.onclick=function(){
      if(window.wzdSay){ window.wzdSay('ga35/'+l.n+'.mp3', l.de, function(){ pb.style.display='none'; }); return; }
      var a=new Audio('ga35/'+l.n+'.mp3');
      a.onerror=function(){ pb.style.display='none'; };
      try{ a.play(); }catch(e){ pb.style.display='none'; }
    };
    quizInline(l);
  }

  function quizInline(l){
    var box=document.getElementById('g35-qs'), right=0, answered=0;
    l.q.forEach(function(q,qi){
      var d=document.createElement('div'); d.className='g35-q';
      d.innerHTML='<div dir="ltr" style="text-align:start;font-weight:600">'+esc(q.q)+'</div>';
      q.o.forEach(function(o,oi){
        var b=document.createElement('button'); b.className='mini g35-opt'; b.textContent=o;
        b.onclick=function(){
          if(d.dataset.done) return; d.dataset.done='1'; answered++;
          var ok=(oi===q.a);
          b.style.borderColor = ok?'#7ee2a8':'#ff9db4';
          if(!ok){ var all=d.querySelectorAll('.g35-opt'); if(all[q.a]) all[q.a].style.borderColor='#7ee2a8'; }
          if(ok) right++;
          var w=document.createElement('div'); w.className='g35-why '+(ok?'g35-ok':'g35-bad');
          w.textContent=(ok?'صحيح. ':'لا — الصحيح: '+q.o[q.a]+'. ')+(q.why||'');
          d.appendChild(w);
          if(answered===l.q.length) finish();
        };
        d.appendChild(b);
      });
      box.appendChild(d);
    });
    function finish(){
      var pct=Math.round(right/l.q.length*100);
      var s=state();
      s.done[l.n]=s.done[l.n]||{};
      s.done[l.n].pct=Math.max(pct, s.done[l.n].pct||0);
      s.done[l.n].right=Math.max(right, s.done[l.n].right||0);
      /* تكرار متباعد بسيط: ١، ٢، ٤، ٧، ١٤، ٣٠ يوم */
      var step=(s.rev[l.n]&&s.rev[l.n].step)||0;
      var ladder=[2,4,7,14,30];
      if(pct>=75){ step=Math.min(step+1, ladder.length-1); }
      else { step=0; }
      s.rev[l.n]={step:step, due:Date.now()+ladder[step]*86400000};
      save(s);
      var f=document.getElementById('g35-fin');
      f.innerHTML='<div class="card" style="margin-top:10px"><b>'+B(right)+' من '+B(l.q.length)+'</b>'+
        '<div class="dim" style="margin-top:4px">'+(pct===100?'أحسنت. سيعود إليك للمراجعة بعد '+B(ladder[step])+' يوم.':'راجعه مرة أخرى بعد '+B(ladder[step])+' يوم.')+'</div></div>';
    }
  }

  /* ---------- امتحان عشوائي ---------- */
  function examStart(){
    var pool=[];
    data().forEach(function(l){ l.q.forEach(function(q){ pool.push({l:l,q:q}); }); });
    for(var i=pool.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=pool[i]; pool[i]=pool[j]; pool[j]=t; }
    var set=pool.slice(0,20), right=0;
    var h='<h2>امتحان عشوائي</h2><div class="card"><div class="dim">٢٠ سؤالًا من كل المستويات. بعد كل إجابة يخبرك بالسبب.</div></div><div id="g35-ex"></div><div id="g35-exfin"></div>';
    h+='<div class="grid" style="margin-top:10px"><button id="g35-exback">رجوع</button></div>';
    V().innerHTML=h;
    document.getElementById('g35-exback').onclick=list;
    var box=document.getElementById('g35-ex'), answered=0;
    set.forEach(function(item,qi){
      var q=item.q, d=document.createElement('div'); d.className='g35-q';
      d.innerHTML='<div class="dim" style="font-size:.76rem">'+iso(esc(item.l.t))+' · '+esc(item.l.lvl)+'</div><div dir="ltr" style="text-align:start;font-weight:600;margin-top:4px">'+esc(q.q)+'</div>';
      q.o.forEach(function(o,oi){
        var b=document.createElement('button'); b.className='mini g35-opt'; b.textContent=o;
        b.onclick=function(){
          if(d.dataset.done) return; d.dataset.done='1'; answered++;
          var ok=(oi===q.a);
          b.style.borderColor = ok?'#7ee2a8':'#ff9db4';
          if(!ok){ var all=d.querySelectorAll('.g35-opt'); if(all[q.a]) all[q.a].style.borderColor='#7ee2a8'; }
          if(ok) right++;
          var w=document.createElement('div'); w.className='g35-why '+(ok?'g35-ok':'g35-bad');
          w.textContent=(ok?'صحيح. ':'لا. ')+(q.why||'');
          d.appendChild(w);
          if(answered===set.length){
            document.getElementById('g35-exfin').innerHTML='<div class="card" style="margin-top:10px"><b style="font-size:1.2rem">'+B(right)+' من '+B(set.length)+'</b>'+
              '<div class="dim" style="margin-top:4px">'+(right>=16?'أحسنت.':'ما أخطأت فيه راجعه في القائمة.')+'</div></div>';
          }
        };
        d.appendChild(b);
      });
      box.appendChild(d);
    });
  }

  /* ---------- مسودة حرة ---------- */
  function notes(){
    var s=state();
    var h='<h2>مسودة حرة</h2><div class="card"><div class="dim">اكتب هنا أي شيء: قاعدة فهمتها، أو جملة تريد حفظها، أو سؤال. يُحفظ على جهازك.</div>'+
      '<textarea id="g35-ta" dir="ltr" style="width:100%;min-height:220px;margin-top:8px;background:#000;color:var(--ink);border-radius:12px;padding:10px;border:1px solid #ffffff22"></textarea>'+
      '<div class="dim" id="g35-note" style="margin-top:6px"></div></div>'+
      '<div class="grid" style="margin-top:10px"><button id="g35-nback">رجوع</button></div>';
    V().innerHTML=h;
    var ta=document.getElementById('g35-ta'); ta.value=s.notes||'';
    var t;
    ta.oninput=function(){ clearTimeout(t); t=setTimeout(function(){ var st=state(); st.notes=ta.value; save(st); document.getElementById('g35-note').textContent='تم الحفظ.'; },400); };
    document.getElementById('g35-nback').onclick=list;
  }

  /* ---------- المعلّم بلا إنترنت: بحث في الدروس نفسها ---------- */
  function normWords(t){
    return String(t||'').toLowerCase().replace(/[^\u0621-\u064Aa-zA-Zäöüß0-9 ]/g,' ').split(/\s+/).filter(function(w){ return w.length>1; });
  }
  function score(l, words){
    var hay = normWords([l.t,l.sub,l.cat,l.why,l.de,l.ar].join(' '));
    var bag = {};
    hay.forEach(function(w){ bag[w]=(bag[w]||0)+1; });
    var sc=0;
    words.forEach(function(w){
      if(bag[w]) sc+=2;
      else hay.forEach(function(h){ if(h.indexOf(w)===0 || w.indexOf(h)===0) sc+=1; });
    });
    return sc;
  }
  function tutor(){
    css();
    var h='<h2>اسأل القواعد</h2>';
    h+='<div class="card"><div class="dim">اكتب كلمة أو سؤالًا (مثل: الماضي، الكلام غير المباشر، wegen، حروف الجر). البحث داخل الدروس الـ٣٥ فقط — وإذا لم يوجد شيء مطابق فسيخبرك، ويعرض أقرب ثلاثة دروس. لا يوجد تخمين.</div>'+
       '<input id="g35-q" placeholder="اكتب كلمة أو سؤال…" style="width:100%;margin-top:8px;background:#000;color:var(--ink);border-radius:12px;padding:10px;border:1px solid #ffffff22">'+
       '<div class="spr-row" style="margin-top:8px"><button class="main" id="g35-go">ابحث</button></div></div>';
    h+='<div id="g35-out"></div>';
    if(window.GA35_LOCAL){
      h+='<div class="card" style="margin-top:10px"><b>مدرس محلي (اختياري)</b><div class="dim" style="margin-top:4px">نموذج صغير داخل المتصفح، يُنزَّل مرة واحدة بحجم يقارب ٤٠٠ ميجابايت. ليس ضروريًا لهذا القسم — البحث أعلاه يعمل بدونه.</div>'+
         '<div class="grid" style="margin-top:8px"><button id="g35-local-start">افحص جهازي</button></div>'+
         '<div id="g35l-probe" style="margin-top:8px;font-size:.84rem;line-height:1.7"></div>'+
         '<div id="g35l-out" style="margin-top:8px"></div>'+
         '<div style="margin-top:8px"><button class="main" id="g35l-go" style="display:none">نزّل النموذج وابدأ</button></div></div>';
    }
    h+='<div class="grid" style="margin-top:10px"><button id="g35-tback">رجوع</button></div>';
    V().innerHTML=h;
    document.getElementById('g35-tback').onclick=list;
    var inp=document.getElementById('g35-q');
    var run=function(){
      var q=inp.value.trim();
      var out=document.getElementById('g35-out');
      if(!q){ out.innerHTML='<div class="card"><div class="dim">اكتب شيئًا أولًا.</div></div>'; return; }
      var words=normWords(q);
      var scored=data().map(function(l){ return {l:l, s:score(l,words)}; }).sort(function(a,b){ return b.s-a.s; });
      var need=Math.max(2, words.length*2);
      var hits=scored.filter(function(x){ return x.s>=need; });
      if(hits.length){
        out.innerHTML='';
        hits.slice(0,3).forEach(function(x){
          var l=x.l;
          out.innerHTML+='<div class="card"><div class="dim" style="font-size:.76rem">'+esc(l.lvl)+' · '+iso(esc(l.cat))+'</div>'+
            '<div><b>'+iso(esc(l.t))+'</b> — '+iso(esc(l.sub))+'</div>'+
            '<div style="margin-top:6px">'+iso(esc(l.why))+'</div>'+
            '<div class="g35-ex" dir="ltr" style="text-align:start;margin-top:8px">'+esc(l.de)+'</div>'+
            '<div class="dim" style="margin-top:4px">'+esc(l.ar)+'</div>'+
            '<div class="spr-row" style="margin-top:8px"><button class="mini" data-go="'+l.n+'">افتح الدرس والأسئلة</button><button class="mini" data-ask="'+l.n+'">اسأل أحمد</button></div></div>';
        });
      } else {
        out.innerHTML='<div class="card"><b>لا يوجد درس مطابق</b><div class="dim" style="margin-top:4px">لا توجد قاعدة في الدروس الـ٣٥ تتحدث عن «'+esc(q)+'». هذه أقرب ثلاثة دروس، وليست إجابة:</div></div>';
        scored.slice(0,3).forEach(function(x){
          out.innerHTML+='<div class="card" data-go="'+x.l.n+'"><div><b>'+iso(esc(x.l.t))+'</b></div><div class="dim" style="margin-top:3px">'+iso(esc(x.l.sub))+'</div></div>';
        });
      }
      Array.prototype.forEach.call(out.querySelectorAll('[data-go]'),function(b){ b.onclick=function(){ open(+b.dataset.go); }; });
      Array.prototype.forEach.call(out.querySelectorAll('[data-ask]'),function(b){
        b.onclick=function(){ askAhmed(byN(+b.dataset.ask), '', b); };
      });
    };
    document.getElementById('g35-go').onclick=run;
    var ls=document.getElementById('g35-local-start');
    if(ls && window.GA35_LOCAL){
      ls.onclick=function(){ window.GA35_LOCAL.start(); };
      var gob=document.getElementById('g35l-go');
      if(gob) gob.onclick=function(){ window.GA35_LOCAL.load(); };
    }
    inp.onkeydown=function(e){ if(e.key==='Enter') run(); };
  }

  /* ---------- اسأل أحمد: بلوك جاهز على الكليبورد ---------- */
  function askText(l, extra){
    var t='سؤال قواعد من التطبيق — '+(l?('الدرس '+l.n+': '+l.t+' ('+l.lvl+')'):'')+'\n';
    if(l) t+='القاعدة: '+l.why+'\nالمثال: '+l.de+' — '+l.ar+'\n';
    if(extra) t+='ما كتبته: '+extra+'\n';
    t+='هل يمكنك تصحيح ما كتبته وإخباري بالخطأ المتكرر؟';
    return t;
  }
  function askAhmed(l, extra, btn){
    var text=askText(l, extra);
    var done=function(){ if(btn){ var old=btn.textContent; btn.textContent='تم النسخ ✓'; setTimeout(function(){ btn.textContent=old; },2200); } };
    if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(text).then(done).catch(function(){ if(btn) btn.textContent='تعذر النسخ'; }); }
    else if(btn){ btn.textContent='تعذر النسخ'; }
  }

  /* ---------- بلوك جوه درس التطبيق ---------- */
  var injectedFor=null;
  function lessonEmbed(){
    var v=V(); if(!v) return;
    /* only inside the grammar section of the lesson: never in listening, reading or practice */
    var t0=(v.innerText||'');
    if(!/الجزء\s*\d+\s*من\s*8\s*·\s*القاعدة/.test(t0) && !/^\s*القاعدة\s*$/m.test(t0.split('\n').slice(0,6).join('\n'))) return;
    var m=t0.match(/الدرس (\d+)/);
    if(!m) return;
    var n=+m[1];
    if(injectedFor===n) return;
    var list=[]; data().forEach(function(x){ if(x.app===n) list.push(x); });
    if(!list.length) return;
    var first=true;
    window.G35_ERR=[];
    list.forEach(function(l){
      if(v.querySelector('#g35-embed-'+l.n)) return;
      try{ embedOne(v, l, first); }catch(err){ window.G35_ERR.push(l.n+': '+err.message); }
      first=false;
    });
  }

  function embedOne(v, l, isFirst){
    var card=document.createElement('div');
    card.className='card'; card.id='g35-embed-'+l.n;
    card.innerHTML='<div class="dim" style="font-size:.76rem">القاعدة · '+iso(esc(l.t))+'</div>'+
      '<div style="margin-top:6px">'+iso(esc(l.why))+'</div>'+
      '<div class="g35-ex" dir="ltr" style="text-align:start;margin-top:8px">'+esc(l.de)+'</div>'+
      '<div class="dim" style="margin-top:4px">'+esc(l.ar)+'</div>'+
      '<div class="spr-row" style="margin-top:8px"><button class="mini" id="g35-embed-play">▶ استمع</button><button class="mini" id="g35-embed-open">الدرس كامل في القواعد</button></div>';
    /* القاعدة بتاعتنا الأول، وشاشة القواعد القديمة تتحول لـ«تفاصيل أكثر» تحتها */
    var cards=[].slice.call(v.querySelectorAll('.card'));
    var oldCard=null;
    cards.forEach(function(c){ if(!oldCard && c!==card && (c.innerText||'').indexOf('القاعدة')>-1) oldCard=c; });
    if(isFirst && oldCard && oldCard.parentNode && !v.querySelector('details.g35-more')){
      oldCard.parentNode.insertBefore(card, oldCard);
      var det=document.createElement('details');
      det.className='g35-more';
      det.style.margin='8px 0';
      var sum=document.createElement('summary');
      sum.className='dim'; sum.textContent='تفاصيل أكثر';
      det.appendChild(sum);
      oldCard.parentNode.insertBefore(det, oldCard.nextSibling);
      det.appendChild(oldCard);
    } else {
      /* الدرس التاني اللي بينتمي لنفس درس التطبيق: بيتحط بعد البلوك الأول */
      var prev=v.querySelector('[id^="g35-embed-"]:not([id^="g35-embed-q"]):not([id="g35-embed-play"]):not([id="g35-embed-open"])');
      if(prev && prev.parentNode) prev.parentNode.insertBefore(card, prev.nextSibling);
      else v.appendChild(card);
    }
    /* أربع أسئلة الملف جوه الدرس */
    var qbox=document.getElementById('g35-embed-q-'+l.n);
    if(qbox) l.q.forEach(function(q){
      var d=document.createElement('div'); d.className='g35-q';
      d.innerHTML='<div dir="ltr" style="text-align:start;font-weight:600">'+esc(q.q)+'</div>';
      q.o.forEach(function(o,oi){
        var b=document.createElement('button'); b.className='mini g35-opt'; b.textContent=o;
        b.onclick=function(){
          if(d.dataset.done) return; d.dataset.done='1';
          var ok=(oi===q.a);
          b.style.borderColor=ok?'#7ee2a8':'#ff9db4';
          if(!ok){ var all=d.querySelectorAll('.g35-opt'); if(all[q.a]) all[q.a].style.borderColor='#7ee2a8'; }
          var w=document.createElement('div'); w.className='g35-why '+(ok?'g35-ok':'g35-bad');
          w.textContent=(ok?'صحيح. ':'لا — الصحيح: '+q.o[q.a]+'. ')+(q.why||'');
          d.appendChild(w);
        };
        d.appendChild(b);
      });
      qbox.appendChild(d);
    });
    injectedFor=n;
    document.getElementById('g35-embed-play').onclick=function(){
      if(window.wzdSay){ window.wzdSay('ga35/'+l.n+'.mp3', l.de, null); return; }
      var a=new Audio('ga35/'+l.n+'.mp3');
      a.onerror=function(){ this.style.display='none'; };
      try{ a.play(); }catch(e){}
    };
    document.getElementById('g35-embed-open').onclick=function(){ open(l.n); };
    var askBtn=document.getElementById('g35-embed-ask');
    if(askBtn) askBtn.onclick=function(){ askAhmed(l, '', askBtn); };
  }

  function hook(){
    document.addEventListener('click',function(e){
      var el=e.target;
      while(el && el!==document){
        if(el.tagName==='BUTTON' && el.getAttribute('data-t')==='gram'){
          e.preventDefault(); e.stopPropagation();
          if(e.stopImmediatePropagation) e.stopImmediatePropagation();
          list(); return;
        }
        el=el.parentNode;
      }
    },true);
    try{
      var mo=new MutationObserver(function(){ lessonEmbed(); });
      mo.observe(document.body,{childList:true,subtree:true});
    }catch(e){}
    window.GA35_UI={list:list, open:open, exam:examStart, notes:notes, tutor:tutor, ask:askText};
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',hook);
  else hook();
})();
