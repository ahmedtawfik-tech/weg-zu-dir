/* horen.js — قسم «الاستماع» لوحده: ٩ حوارات، سطر سطر، مع أسئلة فهم.
   بياخد زر التنقل data-t=horen من غير ما يلمس new.js ولا engine.js. */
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
  function css(){
    if(document.getElementById('hr-css')) return;
    var st=document.createElement('style'); st.id='hr-css';
    st.textContent='.spr-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.spr-row button{flex:1 1 auto;min-width:120px}'+
      '.spr-note{color:#9b978f;font-size:.78rem;line-height:1.6;margin-top:6px}'+
      '.spr-lvl{display:inline-block;font-size:.7rem;color:#d9b46a;border:1px solid #d9b46a55;border-radius:8px;padding:1px 7px;margin-inline-start:6px}';
    document.head.appendChild(st);
  }
  /* ================= الاستماع (Hören) ================= */
  var HKEY='wzd.horen';
  function hprog(){ try{ return JSON.parse(localStorage.getItem(HKEY))||{}; }catch(e){ return {}; } }
  function hsave(o){ try{ localStorage.setItem(HKEY,JSON.stringify(o)); }catch(e){} }

  /* مسار واحد للتعرف على الكلام — لو المتصفح مش بيدعمه بنرجّع supported:false ومفيش زرار بيظهر */
  function listenDe(text, cb){
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if(!SR){ cb({supported:false}); return; }
    var r=new SR(); r.lang='de-DE'; r.interimResults=false; r.maxAlternatives=3;
    var done=false;
    r.onresult=function(e){
      done=true; var best=null;
      for(var i=0;i<e.results[0].length;i++){
        var c=wordCompare(text, e.results[0][i].transcript);
        if(!best || c.pct>best.pct) best=c;
      }
      cb({supported:true, ok:true, pct:best?best.pct:0, html:best?best.html:''});
    };
    r.onerror=function(e){ done=true; cb({supported:true, ok:false, error:(e&&e.error)||'error'}); };
    r.onend=function(){ if(!done) cb({supported:true, ok:false, error:'nothing'}); };
    try{ r.start(); }catch(e){ cb({supported:true, ok:false, error:'start'}); }
  }
  function normWords(s){
    return String(s||'').toLowerCase().replace(/[.,!?;:„“"']/g,' ').replace(/\s+/g,' ').trim().split(' ').filter(Boolean);
  }
  function wordCompare(target, spoken){
    var t=normWords(target), s=normWords(spoken), pool=s.slice(), hit=0;
    var html=t.map(function(w){
      var k=pool.indexOf(w);
      if(k>-1){ pool.splice(k,1); hit++; return '<span style="color:#7ee2a8;font-weight:600">'+esc(w)+'</span>'; }
      return '<span style="color:#ff9db4;text-decoration:underline wavy">'+esc(w)+'</span>';
    }).join(' ');
    return {pct: t.length?Math.round(hit/t.length*100):0, html:html};
  }

  function horenSection(){
    if(!window.HOREN || !window.HOREN.length) return '';
    var p=hprog(), h='<div class="dim" style="margin:14px 0 6px;color:#d9b46a">الاستماع</div>';
    h+='<div class="card"><div class="dim">تستمع إلى الحوار سطرًا سطرًا، ثم تسمع نفسك، وبعدها تجيب عن سؤالَي فهم. وإذا لم يكن لسطر تسجيل صوتي، يختفي الزر.</div></div>';
    var last='';
    window.HOREN.forEach(function(x){
      if(x.lvl!==last){ last=x.lvl; h+='<div class="dim" style="margin:10px 0 4px">مستوى '+esc(x.lvl)+'</div>'; }
      var pr=p[x.id]||{}, badge = (pr.quiz!=null)?('✓ '+B(pr.quiz)+'/'+B(x.quiz.length)):'ابدأ';
      h+='<div class="card" data-hr="'+x.id+'"><div><b>'+iso(esc(x.t))+'</b></div>'+
         '<div class="dim" style="margin-top:4px">'+esc(x.de)+' · '+B(x.lines.length)+' سطور</div>'+
         '<div class="dim" style="margin-top:6px;font-size:.8rem;color:#7ee2a8">'+badge+'</div></div>';
    });
    return h;
  }

  function horenOpen(id){
    var H=window.HOREN||[], x=null;
    for(var i=0;i<H.length;i++) if(H[i].id===id) x=H[i];
    if(!x){ list(); return; }
    var h='<h2>'+iso(esc(x.t))+'</h2><div class="card"><div class="dim">'+esc(x.de)+' · '+esc(x.lvl)+'</div></div>';
    h+='<div class="card"><div class="spr-row"><button class="main" id="hr-all">▶ استمع إلى الحوار كاملًا</button><button id="hr-stop">إيقاف</button></div></div>';
    x.lines.forEach(function(l,i){
      h+='<div class="card" id="hrl'+i+'"><div class="dim" style="font-size:.78rem">'+esc(l.who)+'</div>'+
         '<div class="de" dir="ltr" style="text-align:start;margin-top:4px">'+esc(l.de)+'</div>'+
         '<div class="dim" style="margin-top:4px">'+esc(l.ar)+'</div>'+
         '<div class="spr-row"><button class="mini" data-hp="'+i+'">▶ استمع</button>'+
         '<button class="mini" data-hm="'+i+'">🎤 قلها</button>'+
         '<button class="mini" data-hrr="'+i+'">⏺ سجِّل</button></div>'+
         '<div class="spr-note" id="hrr'+i+'"></div></div>';
    });
    h+='<div class="grid" style="margin-top:10px"><button class="main" id="hr-quiz">أسئلة الفهم</button><button id="hr-back">رجوع</button></div>';
    V().innerHTML=h;
    var stopAll=function(){};
    document.getElementById('hr-all').onclick=function(){ playAll(); };
    document.getElementById('hr-stop').onclick=function(){ stopAll(); };
    document.getElementById('hr-back').onclick=list;
    document.getElementById('hr-quiz').onclick=function(){ horenQuiz(x,0,0); };

    function lineAudio(i){
      var a=new Audio('horen/'+x.id+'-l'+(i+1)+'.mp3');
      a.onerror=function(){ if(window.wzdSay) window.wzdSay('', (x.lines[i]||{}).de, null); };
      return a;
    }
    function playAll(){
      var i=0; stopAll();
      function next(){
        if(i>=x.lines.length) return;
        var a=lineAudio(i), row=document.getElementById('hrl'+i);
        if(row) row.style.borderColor='#d9b46a';
        a.onended=function(){ if(row) row.style.borderColor=''; i++; setTimeout(next,320); };
        a.onerror=function(){ if(window.wzdSay) window.wzdSay('', (x.lines[i]||{}).de, null); if(row) row.style.borderColor=''; i++; setTimeout(next,420); };
        try{ a.play(); }catch(e){ i++; setTimeout(next,120); }
      }
      stopAll=function(){ i=x.lines.length; };
      next();
    }
    Array.prototype.forEach.call(V().querySelectorAll('[data-hp]'),function(b){
      b.onclick=function(){
        var a=lineAudio(+b.dataset.hp);
        a.onerror=function(){ if(window.wzdSay) window.wzdSay('', (x.lines[+b.dataset.hp]||{}).de, function(){ b.style.display='none'; }); };
        try{ a.play(); }catch(e){ if(window.wzdSay) window.wzdSay('', (x.lines[+b.dataset.hp]||{}).de, null); }
      };
    });
    Array.prototype.forEach.call(V().querySelectorAll('[data-hm]'),function(b){
      b.onclick=function(){
        var i=+b.dataset.hm, out=document.getElementById('hrr'+i);
        out.textContent='جارٍ الاستماع… تحدث الآن.';
        listenDe(x.lines[i].de, function(r){
          if(!r.supported){ b.style.display='none'; out.textContent=''; return; }
          if(!r.ok){ out.textContent='لم يُسمع أي كلام. حاول مرة أخرى، أو استخدم التسجيل والمقارنة.'; return; }
          var col = r.pct>=80?'#7ee2a8':(r.pct>=50?'#d9b46a':'#ff9db4');
          out.innerHTML='<span style="color:'+col+';font-weight:700">'+B(r.pct)+'%</span> — '+r.html+
            '<div style="margin-top:4px">هذا ما سمعه المتصفح، وليس تقييمًا نهائيًا. الكلمات التي تحتها خط ناقصة أو مختلفة.</div>';
          var pp=hprog(); pp[id]=pp[id]||{}; pp[id]['s'+i]=Math.max(r.pct, pp[id]['s'+i]||0); hsave(pp);
        });
      };
    });
    Array.prototype.forEach.call(V().querySelectorAll('[data-hrr]'),function(b){
      b.onclick=function(){ recordLine(x, +b.dataset.hrr, b); };
    });
  }

  function recordLine(x, i, btn){
    var out=document.getElementById('hrr'+i);
    var canRec=!!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
    if(!canRec){ btn.style.display='none'; return; }
    if(btn.dataset.on==='1'){ try{ if(window._hrRec) window._hrRec.stop(); }catch(e){} return; }
    navigator.mediaDevices.getUserMedia({audio:true}).then(function(st){
      var ch=[], mr;
      try{ mr=new MediaRecorder(st); }catch(e){ btn.style.display='none'; return; }
      window._hrRec=mr; btn.dataset.on='1'; btn.textContent='⏹ إيقاف';
      mr.ondataavailable=function(e){ if(e.data&&e.data.size) ch.push(e.data); };
      mr.onstop=function(){
        st.getTracks().forEach(function(t){ t.stop(); });
        btn.dataset.on='0'; btn.textContent='⏺ سجِّل';
        var url=URL.createObjectURL(new Blob(ch));
        out.innerHTML='<div class="spr-note">تسجيلك:</div><audio controls src="'+url+'" style="width:100%;margin-top:6px"></audio>';
        if(window.wzdSay) window.wzdSay('horen/'+x.id+'-l'+(i+1)+'.mp3', (x.lines[i]||{}).de, null);
        else{ var a=new Audio('horen/'+x.id+'-l'+(i+1)+'.mp3'); a.onerror=function(){}; try{ a.play(); }catch(e){} }
      };
      mr.start();
    }).catch(function(){ btn.style.display='none'; });
  }

  function horenQuiz(x, n, score){
    if(n>=x.quiz.length){
      var p=hprog(); p[x.id]=p[x.id]||{}; p[x.id].quiz=Math.max(score, p[x.id].quiz||0); hsave(p);
      V().innerHTML='<h2>نتيجة الفهم</h2><div class="card"><div style="font-size:1.6rem;font-weight:700">'+B(score)+' / '+B(x.quiz.length)+'</div>'+
        '<div class="dim" style="margin-top:6px">'+(score===x.quiz.length?'أحسنت. جرّب حوارًا آخر.':'استمع إلى الحوار مرة أخرى وحاول. تتحسن مهارة الاستماع بالتكرار.')+'</div></div>'+
        '<div class="grid" style="margin-top:10px"><button class="main" id="hq-again">حاول مرة أخرى</button><button id="hq-lesson">إلى الحوار</button><button id="hq-back">كل الحوارات</button></div>';
      document.getElementById('hq-again').onclick=function(){ horenQuiz(x,0,0); };
      document.getElementById('hq-lesson').onclick=function(){ horenOpen(x.id); };
      document.getElementById('hq-back').onclick=list;
      return;
    }
    var q=x.quiz[n];
    var h='<h2>فهم المسموع '+B(n+1)+'/'+B(x.quiz.length)+'</h2>';
    h+='<div class="card"><div class="spr-row"><button class="main" id="hq-play">▶ استمع</button></div>';
    h+='<div class="de" dir="ltr" style="text-align:start;margin-top:10px;font-weight:600">'+esc(q.q)+'</div>';
    h+='<div class="dim">'+esc(q.qar)+'</div>';
    q.opts.forEach(function(o,i){ h+='<button class="mini" data-hq="'+i+'" style="display:block;width:100%;text-align:start;margin-top:8px">'+esc(o)+'</button>'; });
    h+='<div class="spr-note" id="hq-fb"></div></div>';
    h+='<div class="grid" style="margin-top:10px"><button id="hq-exit">رجوع</button></div>';
    V().innerHTML=h;
    document.getElementById('hq-exit').onclick=function(){ horenOpen(x.id); };
    var playQ=function(){
      if(window.wzdSay){ window.wzdSay('horen/'+x.id+'-q'+(n+1)+'.mp3', q.q, function(){ var b=document.getElementById('hq-play'); if(b) b.style.display='none'; }); return; }
      var a=new Audio('horen/'+x.id+'-q'+(n+1)+'.mp3');
      a.onerror=function(){ var b=document.getElementById('hq-play'); if(b) b.style.display='none'; };
      try{ a.play(); }catch(e){ var b=document.getElementById('hq-play'); if(b) b.style.display='none'; }
    };
    document.getElementById('hq-play').onclick=playQ;
    setTimeout(playQ,300);
    var locked=false;
    Array.prototype.forEach.call(V().querySelectorAll('[data-hq]'),function(b){
      b.onclick=function(){
        if(locked) return; locked=true;
        var i=+b.dataset.hq, ok=(i===q.a), fb=document.getElementById('hq-fb');
        b.style.borderColor = ok?'#7ee2a8':'#ff9db4';
        if(!ok){ var right=V().querySelector('[data-hq="'+q.a+'"]'); if(right) right.style.borderColor='#7ee2a8'; }
        fb.textContent = ok?'صحيح.':'لا — الإجابة الصحيحة: '+q.opts[q.a];
        setTimeout(function(){ horenQuiz(x, n+1, score+(ok?1:0)); }, 1100);
      };
    });
  }

  function list(){
    css();
    V().innerHTML=horenSection();
    Array.prototype.forEach.call(V().querySelectorAll('[data-hr]'),function(c){
      if(c.dataset.hr) c.onclick=function(){ horenOpen(c.dataset.hr); };
    });
  }
  function hook(){
    document.addEventListener('click',function(e){
      var el=e.target;
      while(el && el!==document){
        if(el.tagName==='BUTTON' && el.getAttribute('data-t')==='horen'){
          e.preventDefault(); e.stopPropagation();
          if(e.stopImmediatePropagation) e.stopImmediatePropagation();
          list(); return;
        }
        el=el.parentNode;
      }
    },true);
    window.HOREN_UI={list:list, open:horenOpen};
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',hook);
  else hook();
})();
