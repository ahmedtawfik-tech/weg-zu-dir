/* lesen.js — قسم «القراءة والكتابة»: نصين في تاب واحد.
   بياخد تاب الكتابة القديم (data-t=write) من غير ما يلمس new.js ولا writing.js.
   القراءة: نصوص بترجمات على الكلمات + أسئلة فهم. الكتابة: مهام Leitpunkte + Redemittel + مسودة محفوظة + نموذج،
   وتحتها عناصر الكتابة اللي اتبنت قبل كده (window.WRITE). */
(function(){
  'use strict';
  if(typeof document === 'undefined') return;
  var V=function(){ return document.getElementById('view'); };
  var AR='٠١٢٣٤٥٦٧٨٩';
  function B(x){ return String(x).replace(/[0-9]/g,function(d){ return AR[+d]; }); }
  function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function iso(s){
    return String(s==null?'':s).replace(/[A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß0-9.,!?:'\-]*(?:\s+[A-Za-zÄÖÜäöüß0-9][A-Za-zÄÖÜäöüß0-9.,!?:'\-]*)*/g,function(m){ return '<bdi dir="ltr">'+m+'</bdi>'; });
  }
  function lsGet(k,d){ try{ var v=JSON.parse(localStorage.getItem(k)); return v==null?d:v; }catch(e){ return d; } }
  function lsSet(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} }
  function data(){ return window.LESEN||{lesen:[],schreiben:[]}; }

  function css(){
    if(document.getElementById('ls-css')) return;
    var st=document.createElement('style'); st.id='ls-css';
    st.textContent=
      '.lsw-txt{font-size:1.02rem;line-height:1.9;font-family:Georgia,"Times New Roman",serif}'+
      '.lsw-w{cursor:pointer;border-bottom:1px dotted #d9b46a;padding:0 1px}'+
      '.lsw-gl{min-height:34px;margin:8px 0;padding:6px 10px;border-radius:9px;background:#141a22;border:1px solid #ffffff18}'+
      '.lsw-opt{display:block;width:100%;text-align:start;margin-top:8px}'+
      '.lsw-chip{font-size:.82rem;border:1px solid #ffffff22;border-radius:999px;padding:5px 10px;margin:3px;background:#1b2430;color:inherit}'+
      '.lsw-pt{display:flex;gap:8px;align-items:center;padding:2px 0;font-size:.9rem}'+
      '.lsw-ok{color:#7ee2a8}.lsw-bad{color:#ff9db4}'+
      '.lsw-count{font-size:.8rem;color:#9b978f;text-align:end;margin-top:4px}'+
      '.lsw-half{display:flex;gap:8px;margin:6px 0 12px}'+
      '.lsw-half button{flex:1}'+
      '.lsw-half button[aria-pressed=true]{background:#d9b46a;color:#111;border-color:#d9b46a}'+
      '.lsw-model{white-space:pre-wrap;font-family:Georgia,serif;font-size:.95rem;line-height:1.8}';
    document.head.appendChild(st);
  }

  function home(){
    css();
    var h='<h2>القراءة والكتابة</h2>';
    h+='<div class="card"><div class="dim">نص تقرأه وتفهمه، ومهمة تكتبها بنفسك. القراءة بلا صوت، والكتابة فيها جمل جاهزة يمكن الاستماع إليها.</div></div>';
    h+='<div class="lsw-half"><button class="main" id="lsw-r">القراءة</button><button id="lsw-w">الكتابة</button></div>';
    h+='<div class="card"><b>القراءة</b><div class="dim" style="margin-top:4px">'+B(data().lesen.length)+' نص · كلمات بترجمتها · أسئلة فهم</div></div>';
    h+='<div class="card"><b>الكتابة</b><div class="dim" style="margin-top:4px">'+B(data().schreiben.length + ((window.WRITE||[]).length))+' مهمة · مسودة محفوظة · تصحيح في المحادثة</div></div>';
    V().innerHTML=h;
    document.getElementById('lsw-r').onclick=lesenList;
    document.getElementById('lsw-w').onclick=schreibenList;
  }

  /* ---------- القراءة ---------- */
  function lesenList(){
    var h='<h2>القراءة</h2>';
    h+='<div class="lsw-half"><button class="main" aria-pressed=true>القراءة</button><button id="lsw-w2">الكتابة</button></div>';
    var last='', prog=lsGet('wzd.lesen',{});
    data().lesen.forEach(function(x){
      if(x.lvl!==last){ last=x.lvl; h+='<div class="dim" style="margin:12px 0 4px">مستوى '+esc(x.lvl)+'</div>'; }
      var p=prog[x.id], badge=p?('✓ '+B(p.s)+'/'+B(p.t)):'اقرأ';
      h+='<div class="card" data-lr="'+x.id+'"><div><b>'+esc(x.t)+'</b></div>'+
         '<div class="dim" style="margin-top:4px">'+esc(x.de)+' · '+B(x.qs.length)+' أسئلة</div>'+
         '<div class="dim" style="margin-top:6px;font-size:.8rem;color:#7ee2a8">'+badge+'</div></div>';
    });
    h+='<div class="grid" style="margin-top:10px"><button id="lsw-back">رجوع</button></div>';
    V().innerHTML=h;
    document.getElementById('lsw-w2').onclick=schreibenList;
    document.getElementById('lsw-back').onclick=home;
    Array.prototype.forEach.call(V().querySelectorAll('[data-lr]'),function(c){
      c.onclick=function(){ lesenOpen(c.dataset.lr); };
    });
  }

  function lesenOpen(id){
    var x=null; data().lesen.forEach(function(y){ if(y.id===id) x=y; });
    if(!x){ lesenList(); return; }
    var norm=function(w){ return w.toLowerCase().replace(/[.,!?;:„“"()]/g,''); };
    var body=x.text.split('\n').map(function(line){
      return line.split(/(\s+)/).map(function(tok){
        var g=x.gloss[norm(tok)];
        if(g) return '<span class="lsw-w" data-g="'+esc(g)+'" data-w="'+esc(tok.replace(/[.,!?;:]/g,''))+'">'+esc(tok)+'</span>';
        return esc(tok);
      }).join('');
    }).join('<br>');

    var h='<h2>'+esc(x.t)+'</h2><div class="card"><div class="dim">'+esc(x.de)+' · '+esc(x.lvl)+'</div></div>';
    h+='<div class="card"><div class="lsw-txt" dir="ltr" style="text-align:start">'+body+'</div></div>';
    h+='<div class="lsw-gl dim" id="lsw-gl">اضغط على أي كلمة تحتها خط لترى معناها</div>';
    h+='<div class="card"><b>أسئلة الفهم</b>';
    x.qs.forEach(function(q,i){
      h+='<div style="margin:12px 0"><div class="de" dir="ltr" style="text-align:start;font-weight:600">'+esc(q.q)+'</div>'+
         '<div class="dim">'+esc(q.qar)+'</div>';
      q.opts.forEach(function(o,j){ h+='<button class="mini lsw-opt" data-q="'+i+'" data-o="'+j+'">'+esc(o)+'</button>'; });
      h+='<div class="dim" id="lsw-fb'+i+'" style="margin-top:6px"></div></div>';
    });
    h+='<div id="lsw-fin"></div></div>';
    h+='<div class="grid" style="margin-top:10px"><button id="lsw-back2">رجوع</button></div>';
    V().innerHTML=h;
    document.getElementById('lsw-back2').onclick=lesenList;

    Array.prototype.forEach.call(V().querySelectorAll('.lsw-w'),function(w){
      w.onclick=function(){
        var g=document.getElementById('lsw-gl');
        g.innerHTML='<b dir="ltr">'+esc(w.dataset.w)+'</b> = '+esc(w.dataset.g);
        g.classList.remove('dim');
      };
    });

    var answered=0, score=0, done={};
    Array.prototype.forEach.call(V().querySelectorAll('.lsw-opt'),function(b){
      b.onclick=function(){
        var qi=+b.dataset.q;
        if(done[qi]) return;
        done[qi]=1; answered++;
        var ok=(+b.dataset.o===x.qs[qi].a);
        b.style.borderColor = ok?'#7ee2a8':'#ff9db4';
        if(!ok){ var right=V().querySelector('[data-q="'+qi+'"][data-o="'+x.qs[qi].a+'"]'); if(right) right.style.borderColor='#7ee2a8'; }
        var fb=document.getElementById('lsw-fb'+qi);
        if(fb) fb.textContent = ok?'صحيح.':'لا — الصحيح: '+x.qs[qi].opts[x.qs[qi].a];
        if(ok) score++;
        if(answered===x.qs.length){
          var prog=lsGet('wzd.lesen',{});
          prog[x.id]={s:Math.max(score,(prog[x.id]||{}).s||0),t:x.qs.length};
          lsSet('wzd.lesen',prog);
          var fin=document.getElementById('lsw-fin');
          fin.innerHTML='<div class="card" style="margin-top:10px"><b style="font-size:1.2rem">'+B(score)+' / '+B(x.qs.length)+'</b>'+
            '<div class="dim" style="margin-top:4px">'+(score===x.qs.length?'أحسنت. جرّب نصًا آخر.':'اقرأ النص مرة أخرى وحاول. يزيد الفهم بالقراءة الثانية.')+'</div></div>';
        }
      };
    });
  }

  /* ---------- الكتابة ---------- */
  function schreibenList(){
    var h='<h2>الكتابة</h2>';
    h+='<div class="lsw-half"><button id="lsw-r2">القراءة</button><button class="main" aria-pressed=true>الكتابة</button></div>';
    var last='', prog=lsGet('wzd.schreib',{});
    h+='<div class="dim" style="margin:12px 0 4px">مهام جديدة</div>';
    data().schreiben.forEach(function(x){
      if(x.lvl!==last){ last=x.lvl; h+='<div class="dim" style="margin:10px 0 4px">مستوى '+esc(x.lvl)+'</div>'; }
      var p=prog[x.id], badge=p?('✓ '+B(p.w)+' كلمة'):'اكتب';
      h+='<div class="card" data-sw="'+x.id+'"><div><b>'+esc(x.t)+'</b><span class="spr-lvl" style="display:inline-block;font-size:.7rem;color:#d9b46a;border:1px solid #d9b46a55;border-radius:8px;padding:1px 7px;margin-inline-start:6px">'+esc(x.lvl)+'</span></div>'+
         '<div class="dim" style="margin-top:4px">'+esc(x.de)+'</div>'+
         '<div class="dim" style="margin-top:6px;font-size:.8rem;color:#7ee2a8">'+badge+'</div></div>';
    });
    h+='<div class="dim" style="margin:14px 0 4px">عناصر الكتابة منذ البداية</div>';
    (window.WRITE||[]).forEach(function(m,i){
      h+='<div class="card" data-wr="'+i+'"><div class="dim">'+esc(m.lvl)+'</div><b>'+esc(m.t)+'</b><div class="de" dir="ltr" style="text-align:start">'+esc(m.de)+'</div></div>';
    });
    h+='<div class="grid" style="margin-top:10px"><button id="lsw-back3">رجوع</button></div>';
    V().innerHTML=h;
    document.getElementById('lsw-r2').onclick=lesenList;
    document.getElementById('lsw-back3').onclick=home;
    Array.prototype.forEach.call(V().querySelectorAll('[data-sw]'),function(c){ c.onclick=function(){ schreibenOpen(c.dataset.sw); }; });
    Array.prototype.forEach.call(V().querySelectorAll('[data-wr]'),function(c){ c.onclick=function(){ oldModel(+c.dataset.wr); }; });
  }

  function copyBtn(txt, noteEl){
    var b=document.createElement('button'); b.className='main'; b.type='button'; b.textContent='انسخ ما كتبته';
    b.onclick=function(){
      var t=txt();
      if(!t || !t.trim()){ noteEl.textContent='لا يوجد شيء مكتوب بعد.'; return; }
      var done=function(){ b.textContent='تم النسخ ✓'; noteEl.textContent='تم النسخ. اذهب إلى المحادثة وأرسله ليصححه المدرب.'; setTimeout(function(){ b.textContent='انسخ ما كتبته'; },2500); };
      if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(t).then(done).catch(function(){ noteEl.textContent='تعذر النسخ تلقائيًا — حدد النص وانسخه من الهاتف.'; }); }
      else { noteEl.textContent='تعذر النسخ تلقائيًا — حدد النص وانسخه من الهاتف.'; }
    };
    return b;
  }

  function askWriteText(taskDe, draft){
    var t='سؤال تصحيح من التطبيق — مهمة كتابة\n';
    t+='المهمة: '+taskDe+'\n';
    t+='ما كتبته: '+(draft && draft.trim() ? draft.trim() : '(لم يُكتب بعد)')+'\n';
    t+='هل يمكنك تصحيح ما كتبته وإخباري بالخطأ المتكرر؟';
    return t;
  }
  function askWriteBtn(getTask, getDraft, noteEl){
    var b=document.createElement('button'); b.type='button'; b.textContent='اسأل أحمد';
    b.style.marginInlineStart='8px';
    b.onclick=function(){
      var text=askWriteText(getTask(), getDraft());
      var done=function(){ b.textContent='تم النسخ ✓'; if(noteEl) noteEl.textContent='تم النسخ. الصقه في المحادثة.'; setTimeout(function(){ b.textContent='اسأل أحمد'; },2200); };
      if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(text).then(done).catch(function(){ b.textContent='تعذر النسخ'; }); }
      else { b.textContent='تعذر النسخ'; }
    };
    return b;
  }

  function schreibenOpen(id){
    var x=null; data().schreiben.forEach(function(y){ if(y.id===id) x=y; });
    if(!x){ schreibenList(); return; }
    var key='wzd.draft.'+x.id;
    var h='<h2>'+esc(x.t)+'</h2><div class="card"><div class="dim">'+esc(x.de)+' · '+esc(x.lvl)+'</div><div style="margin-top:8px">'+iso(esc(x.taskAr))+'</div></div>';
    h+='<div class="card"><b>المهمة بالألماني</b><div class="de" dir="ltr" style="text-align:start;margin-top:6px">'+esc(x.task)+'</div></div>';
    h+='<div class="card"><b>النقاط المطلوبة</b><div id="lsw-pts" style="margin-top:6px"></div></div>';
    h+='<div class="card"><b>جمل جاهزة</b><div style="margin-top:6px">';
    x.chips.forEach(function(c,i){ h+='<button class="lsw-chip" data-chip="'+i+'">'+esc(c)+'</button>'; });
    h+='</div><div class="dim" style="margin-top:6px;font-size:.78rem">اضغط على الجملة لتُضاف إلى النص.</div></div>';
    h+='<div class="card"><b>اكتب هنا</b><textarea id="lsw-ta" dir="ltr" spellcheck="false" lang="de" style="width:100%;min-height:150px;background:#000;color:var(--ink);border-radius:12px;padding:10px;border:1px solid #ffffff22"></textarea>';
    h+='<div class="lsw-count" id="lsw-cn"></div>';
    h+='<div class="spr-row" style="margin-top:8px"><button class="main" id="lsw-check">راجع نقاطي</button><button id="lsw-model">النموذج</button><button id="lsw-clear">امسح</button></div>';
    h+='<div class="dim" style="margin-top:6px;font-size:.78rem">هذه المراجعة تخبرك هل غطيت النقاط أم لا — وليست تصحيحًا للغة. التصحيح في المحادثة.</div>';
    h+='<div id="lsw-res"></div><div id="lsw-mo"></div>';
    h+='<div id="lsw-copy" style="margin-top:10px"></div>';
    h+='</div>';
    h+='<div class="grid" style="margin-top:10px"><button id="lsw-back4">رجوع</button></div>';
    V().innerHTML=h;
    document.getElementById('lsw-back4').onclick=schreibenList;

    var ta=document.getElementById('lsw-ta');
    ta.value=lsGet(key,'');
    var words=function(){ return ta.value.trim().split(/\s+/).filter(Boolean).length; };
    function live(){
      var n=words();
      document.getElementById('lsw-cn').innerHTML=B(n)+' كلمة · الحد الأدنى '+B(x.min);
      var box=document.getElementById('lsw-pts');
      box.innerHTML='';
      x.points.forEach(function(p){
        var ok=p[1].test(ta.value);
        var d=document.createElement('div'); d.className='lsw-pt';
        d.innerHTML='<i>'+(ok?'✓':'○')+'</i><span class="'+(ok?'lsw-ok':'')+'">'+esc(p[0])+'</span>';
        box.appendChild(d);
      });
      lsSet(key, ta.value);
      var pr=lsGet('wzd.schreib',{}); pr[x.id]={w:n}; lsSet('wzd.schreib',pr);
    }
    ta.oninput=live; live();

    Array.prototype.forEach.call(V().querySelectorAll('[data-chip]'),function(b){
      b.onclick=function(){
        var t=x.chips[+b.dataset.chip], pos=ta.selectionStart!=null?ta.selectionStart:ta.value.length;
        var pre=ta.value.slice(0,pos), post=ta.value.slice(pos);
        var sep = (pre && !/\s$/.test(pre)) ? ' ' : '';
        ta.value=pre+sep+t+' '+post;
        ta.focus(); live();
      };
    });
    document.getElementById('lsw-check').onclick=function(){
      var v=ta.value.trim(), n=words(), rows=[];
      function add(ok,label){ rows.push('<div class="lsw-pt"><i class="'+(ok?'lsw-ok':'lsw-bad')+'">'+(ok?'✓':'✗')+'</i><span class="'+(ok?'lsw-ok':'lsw-bad')+'">'+esc(label)+'</span></div>'); }
      add(n>=x.min, 'الطول: '+n+' كلمة (الحد '+x.min+')');
      if(!x.noGreeting){
        add(x.formal?/^sehr geehrte/i.test(v):/^(hallo|hi|liebe|lieber|guten (tag|morgen|abend)|sehr geehrte)/i.test(v),
            x.formal?'التحية الرسمية (Sehr geehrte ...)':'التحية (Hallo ... / Liebe ...)');
        add(x.formal?/mit freundlichen grüßen/i.test(v):/(viele grüße|liebe grüße|herzliche grüße|bis bald|tschüss|mit freundlichen grüßen)/i.test(v),
            x.formal?'الخاتمة الرسمية (Mit freundlichen Grüßen)':'الخاتمة (Viele Grüße / Bis bald)');
      }
      x.points.forEach(function(p){ add(p[1].test(v), p[0]); });
      add(/^[A-ZÄÖÜ]/.test(v), 'حرف كبير في أول الجملة');
      add(/[.!?]/.test(v), 'علامة ترقيم (. ! ?)');
      var okCount=rows.filter(function(r){ return r.indexOf('lsw-ok')>-1; }).length;
      document.getElementById('lsw-res').innerHTML='<div class="card" style="margin-top:10px"><b>'+B(okCount)+' / '+B(rows.length)+'</b>'+rows.join('')+'</div>';
    };
    document.getElementById('lsw-model').onclick=function(){
      var mo=document.getElementById('lsw-mo');
      if(mo.innerHTML){ mo.innerHTML=''; this.textContent='النموذج'; return; }
      this.textContent='أخفِ النموذج';
      mo.innerHTML='<div class="card" style="margin-top:10px"><b>النموذج</b>'+
        '<div class="spr-row" style="margin-top:6px"><button class="mini" id="lsw-mplay">▶ استمع إلى النموذج</button></div>'+
        '<div class="lsw-model de" dir="ltr" style="text-align:start;margin-top:8px">'+esc(x.model)+'</div></div>';
      var b=document.getElementById('lsw-mplay');
      b.onclick=function(){
        var sp=window.wzdSpeak;
        if(sp){ sp('schreib/'+x.id+'-m.mp3', Array.isArray(x.model)?x.model.join(' '):x.model, function(){ b.style.display='none'; }); return; }
        var a=new Audio('schreib/'+x.id+'-m.mp3');
        a.onerror=function(){ b.style.display='none'; };
        try{ a.play(); }catch(e){ b.style.display='none'; }
      };
    };
    document.getElementById('lsw-clear').onclick=function(){ ta.value=''; live(); document.getElementById('lsw-res').innerHTML=''; };

    var note=document.createElement('div'); note.className='dim'; note.style.marginTop='6px';
    note.textContent='انسخه وأرسله في المحادثة ليصححه المدرب.';
    var cp=document.getElementById('lsw-copy');
    cp.appendChild(copyBtn(function(){ return ta.value; }, note));
    cp.appendChild(askWriteBtn(function(){ return x.task; }, function(){ return ta.value; }, note));
    cp.appendChild(note);
  }

  /* ---------- عناصر الكتابة القديمة (window.WRITE) ---------- */
  function oldModel(i){
    var m=(window.WRITE||[])[i]; if(!m){ schreibenList(); return; }
    var h='<h2>'+esc(m.t)+'</h2><div class="card"><div class="de" dir="ltr" style="text-align:start;font-weight:600">'+esc(m.de)+'</div><div class="dim">'+esc(m.lvl)+'</div><p>'+iso(esc(m.use))+'</p></div>';
    h+='<div class="card"><b>الهيكل</b><ol style="padding-inline-start:20px;margin:8px 0">';
    (m.struct||[]).forEach(function(s){ h+='<li>'+iso(esc(s))+'</li>'; });
    h+='</ol></div>';
    h+='<div class="card"><b>جمل جاهزة</b>';
    (m.phrases||[]).forEach(function(p,k){
      h+='<div style="margin:10px 0"><div class="de" dir="ltr" style="text-align:start">'+esc(p.de)+'</div><div class="dim">'+esc(p.ar)+'</div>'+
         '<button class="mini" data-op="audio/wrt-'+m.id+'-p'+(k+1)+'.mp3" data-de="'+String(p.de).replace(/"/g,'&quot;')+'" style="margin-top:4px">▶ استمع</button></div>';
    });
    h+='</div>';
    h+='<div class="card"><b>نص نموذجي</b><div class="de" dir="ltr" style="text-align:start;line-height:2;margin:8px 0">'+(m.model.lines||[]).join('<br>')+'</div>'+
       '<button class="mini" data-op="audio/wrt-'+m.id+'-model.mp3" data-de="'+String((m.model&&m.model.lines||[]).join(' ')).replace(/"/g,'&quot;')+'">▶ استمع إلى النص كاملًا</button>';
    h+='<details style="margin-top:10px"><summary class="dim">الترجمة</summary><div class="dim" style="margin-top:6px">'+(m.model.ar||[]).join('<br>')+'</div></details></div>';
    h+='<div class="card"><b>مهمتك</b><p>'+iso(esc(m.task))+'</p><textarea id="lsw-ta2" dir="ltr" style="width:100%;min-height:110px;background:#000;color:var(--ink);border-radius:12px;padding:8px"></textarea><div id="lsw-copy2" style="margin-top:8px"></div></div>';
    if(m.tips && m.tips.length){
      h+='<div class="card"><b>نصائح</b>';
      m.tips.forEach(function(t){ h+='<div class="dim" style="margin:6px 0">• '+iso(esc(t))+'</div>'; });
      h+='</div>';
    }
    h+='<div class="grid" style="margin-top:10px"><button id="lsw-back5">رجوع</button></div>';
    V().innerHTML=h;
    document.getElementById('lsw-back5').onclick=schreibenList;
    Array.prototype.forEach.call(V().querySelectorAll('[data-op]'),function(b){
      b.onclick=function(){
        var sp=window.wzdSpeak; if(sp){ sp(b.dataset.op, b.dataset.de, function(){ b.style.display='none'; }); return; }
        var a=new Audio(b.dataset.op);
        a.onerror=function(){ b.style.display='none'; };
        try{ a.play(); }catch(e){ b.style.display='none'; }
      };
    });
    var ta2=document.getElementById('lsw-ta2');
    var note=document.createElement('div'); note.className='dim'; note.style.marginTop='6px';
    note.textContent='انسخه وأرسله في المحادثة ليصححه المدرب.';
    var cp=document.getElementById('lsw-copy2');
    cp.appendChild(copyBtn(function(){ return ta2.value; }, note));
    cp.appendChild(askWriteBtn(function(){ return m.task; }, function(){ return ta2.value; }, note));
    cp.appendChild(note);
  }

  function hook(){
    document.addEventListener('click',function(e){
      var el=e.target;
      while(el && el!==document){
        if(el.tagName==='BUTTON' && el.getAttribute('data-t')==='write'){
          e.preventDefault(); e.stopPropagation();
          if(e.stopImmediatePropagation) e.stopImmediatePropagation();
          home(); return;
        }
        el=el.parentNode;
      }
    },true);
    window.LESEN_UI={home:home, lesen:lesenList, schreiben:schreibenList, openLesen:lesenOpen, openSchreiben:schreibenOpen};
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',hook);
  else hook();
})();
