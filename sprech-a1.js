/* sprech-a1.js — شاشة الموندليش الجديدة (A1)، موديول مستقل بياخد التاب من غير ما يلمس new.js ولا engine.js.
   بيقرا window.SPRECH (sprech-a1-data.js) ويرسم: قايمة المهام ← مهمة ← سؤال ورا سؤال.
   لكل سؤال: اسمع السؤال، سجِّل ردك، اسمع نفسك، وبعدها اطّلع على نموذج الإجابة واسمعها.
   مفيش درجة ولا علامة صح: التسجيل للمقارنة بس. ولو المتصفح فيه تعرّف صوت، بيظهر زرار اختياري
   بيقول «ده اللي المتصفح سمعه» وبيوضّح إنه مش تقييم. ولو مفيش، الزرار مش موجود خالص. */
(function(){
  'use strict';
  if(typeof document === 'undefined') return;
  var V = function(){ return document.getElementById('view'); };
  var state = {task:null, i:0};
  var lastUrl = null;

  var AR='٠١٢٣٤٥٦٧٨٩';
  function B(x){ return String(x).replace(/[0-9]/g,function(d){return AR[+d];}); }
  function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function iso(str){
    return String(str==null?'':str).replace(/[A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß0-9.,!?:\-]*(?:\s+[A-Za-zÄÖÜäöüß0-9][A-Za-zÄÖÜäöüß0-9.,!?:\-]*)*/g,function(m){ return '<bdi dir="ltr">'+m+'</bdi>'; });
  }
  function data(){
    var S=window.SPRECH||{}, out=[];
    ['A1','A2','B1'].forEach(function(k){ if(Array.isArray(S[k])) out=out.concat(S[k]); });
    return out;
  }
  function task(id){ var a=data(); for(var i=0;i<a.length;i++) if(a[i].id===id) return a[i]; return null; }

  function css(){
    if(document.getElementById('spr-css')) return;
    var st=document.createElement('style'); st.id='spr-css';
    st.textContent =
      '.spr-lvl{display:inline-block;font-size:.7rem;color:#d9b46a;border:1px solid #d9b46a55;border-radius:8px;padding:1px 7px;margin-inline-start:6px;vertical-align:middle}'+
      '.spr-q{font-size:1.12rem;font-weight:600;line-height:1.7}'+
      '.spr-ar{color:#9b978f;font-size:.86rem;margin-top:4px}'+
      '.spr-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}'+
      '.spr-row button{flex:1 1 auto;min-width:120px}'+
      '.spr-rec{color:#ff9db4}'+
      '.spr-ok{color:#7ee2a8}'+
      '.spr-note{color:#9b978f;font-size:.78rem;margin-top:6px;line-height:1.6}'+
      '.spr-model{border:1px solid #7ee2a855;background:#0f1712;border-radius:12px;padding:12px;margin-top:10px}'+
      '.spr-step{color:#9b978f;font-size:.78rem}';
    document.head.appendChild(st);
  }

  /* wzdSpeak — one audio entry point for this section.
     Plays the mp3; if it is missing, tries the same file without the leading
     audio/ (older deploys put some clips one level shallower), and only then
     speaks the German line with the browser voice. onFail keeps the old note. */
  function wzdSpeak(file, de, onFail){
    function speak(){
      var ok=false;
      try{
        var ss=window.speechSynthesis;
        if(ss&&typeof ss.speak==='function'&&de){
          var vs=(ss.getVoices&&ss.getVoices())||[], v=null;
          for(var i=0;i<vs.length;i++){ if(String(vs[i].lang||'').toLowerCase().indexOf('de')===0){ v=vs[i]; break; } }
          if(v){
            var u=new SpeechSynthesisUtterance(String(de));
            u.voice=v; u.lang='de-DE'; u.rate=0.9;
            try{ ss.cancel(); }catch(e){}
            ss.speak(u); ok=true;
          }
        }
      }catch(e){}
      if(!ok&&typeof onFail==='function') onFail();
      return ok;
    }
    if(!file){ speak(); return null; }
    var a=null, retried=false;
    function onErr(){
      if(!retried&&String(file).indexOf('audio/')===0){
        retried=true;
        var b=null;
        try{ b=new Audio(String(file).slice(6)); }catch(e){}
        if(b){ b.onerror=function(){ speak(); }; try{ b.play(); return; }catch(e){} }
      }
      speak();
    }
    try{ a=new Audio(file); }catch(e){}
    if(!a){ speak(); return null; }
    a.onerror=onErr;
    try{ a.play(); }catch(e){ onErr(); }
    return a;
  }
  window.wzdSpeak=window.wzdSpeak||wzdSpeak;

  function playFile(path, btn, de){
    var a=wzdSpeak(path, de, function(){ if(btn) btn.textContent='الصوت قيد التسجيل'; });
    if(a) a.onended=function(){ if(btn) btn.dataset.p='0'; };
  }

  function list(){
    css();
    var a=data(), h='<h2>الموندليش — الكلام</h2>';
    h+='<div class="card"><div class="dim">أجزاء الامتحان الرسمية لكل مستوى، وتحتها تدريب إضافي. في كل سؤال: تستمع إلى السؤال، وترد بصوتك، وتسمع نفسك، ثم تستمع إلى النموذج. لا توجد درجة هنا — الهدف أن تتعوّد على سماع صوتك ومقارنته.</div></div>';
    if(!a.length){ h+='<div class="card">المهام قيد التحميل.</div>'; }
    var lastLvl='', lastExam=null;
    a.forEach(function(t){
      if(t.lvl!==lastLvl){ lastLvl=t.lvl; lastExam=null; h+='<div class="dim" style="margin:14px 0 6px">مستوى '+esc(t.lvl)+'</div>'; }
      var grp = t.bank ? 'bank' : (t.exam ? 'exam' : 'extra');
      if(grp!==lastExam){ lastExam=grp; h+='<div class="dim" style="margin:10px 0 4px;color:#d9b46a">'+(grp==='exam'?'أجزاء الامتحان الرسمية':(grp==='bank'?'بنك الأسئلة':'تدريب إضافي'))+'</div>'; }
      h+='<div class="card" data-spr="'+t.id+'"><div><b>'+esc(t.t)+'</b><span class="spr-lvl">'+esc(t.lvl)+'</span></div>'+
         '<div class="dim" style="margin-top:4px">'+iso(esc(t.use))+'</div>'+
         '<div class="dim" style="margin-top:6px;font-size:.8rem">'+B(t.items.length)+' سؤال'+((t.phrases&&t.phrases.length)?(' · '+B(t.phrases.length)+' جملة مفتاحية'):'')+'</div></div>';
    });
    V().innerHTML=h;
    Array.prototype.forEach.call(V().querySelectorAll('[data-spr]'),function(c){
      c.onclick=function(){ open(c.dataset.spr); };
    });
  }

  function open(id){
    var t=task(id); if(!t){ list(); return; }
    state.task=t; state.i=0;
    var h='<h2>'+esc(t.t)+'</h2>';
    h+='<div class="card"><div class="de" style="font-weight:600">'+esc(t.de)+'</div><div class="dim" style="margin-top:6px">'+iso(esc(t.use))+'</div></div>';
    if(t.phrases && t.phrases.length){
      h+='<div class="card"><b>جمل مفتاحية</b>';
      t.phrases.forEach(function(p){ h+='<div style="margin:8px 0"><div class="de" dir="ltr" style="text-align:start">'+esc(p.de)+'</div><div class="dim">'+iso(esc(p.ar))+'</div></div>'; });
      h+='</div>';
    }
    if(t.topicList && t.topicList.length){
      h+='<div class="card"><b>موضوعات تختار منها</b><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">';
      t.topicList.forEach(function(x){ h+='<span class="de" dir="ltr" style="font-size:.8rem;border:1px solid #ffffff22;border-radius:10px;padding:3px 8px">'+esc(x)+'</span>'; });
      h+='</div></div>';
    }
    h+='<div class="grid" style="margin-top:10px"><button class="main" id="spr-go">ابدأ الأسئلة</button><button id="spr-back">رجوع</button></div>';
    V().innerHTML=h;
    document.getElementById('spr-go').onclick=function(){ step(0); };
    document.getElementById('spr-back').onclick=list;
  }

  function step(i){
    var t=state.task; if(!t) return;
    if(i<0) i=0;
    if(i>=t.items.length){ finish(); return; }
    state.i=i;
    var it=t.items[i], n=i+1, total=t.items.length;
    var qf='audio/sprech/'+t.id+'-q'+n+'.mp3', af='audio/sprech/'+t.id+'-a'+n+'.mp3';
    var h='<h2>'+esc(t.t)+'</h2>';
    h+='<div class="card"><div class="spr-step">سؤال '+B(n)+' من '+B(total)+(it.theme?' · '+esc(it.theme):'')+'</div>';
    h+='<div class="spr-q" dir="ltr" style="text-align:start;margin-top:6px">'+esc(it.q)+'</div>';
    h+='<div class="spr-ar">'+iso(esc(it.qar))+'</div>';
    if(t.audioMode!=='answers'){ h+='<div class="spr-row"><button class="mini" id="spr-hear">▶ استمع إلى السؤال</button></div>'; }
    h+='</div>';

    h+='<div class="card"><b>ردّ بصوتك</b>';
    h+='<div class="spr-note">اضغط سجِّل، وتحدّث في الميكروفون، ثم استمع إلى نفسك. لا أحد يصحح هنا — أنت من يقارن.</div>';
    h+='<div class="spr-row"><button class="main" id="spr-rec">سجِّل</button><button id="spr-stop" disabled>إيقاف</button></div>';
    h+='<div id="spr-play"></div>';
    h+='<div id="spr-recnote" class="spr-note"></div>';
    h+='</div>';

    h+='<div class="card"><button id="spr-show">اطّلع على نموذج الإجابة</button><div id="spr-model"></div></div>';

    h+='<div class="grid" style="margin-top:10px"><button id="spr-next">السؤال التالي</button><button id="spr-prev">السابق</button></div>';
    V().innerHTML=h;

    var hearBtn=document.getElementById('spr-hear');
    if(hearBtn) hearBtn.onclick=function(){ playFile(qf,this,it.q); };
    document.getElementById('spr-prev').onclick=function(){ step(i-1); };
    document.getElementById('spr-next').onclick=function(){ step(i+1); };
    document.getElementById('spr-show').onclick=function(){
      var m=document.getElementById('spr-model');
      if(m.dataset.on==='1'){ m.innerHTML=''; m.dataset.on='0'; this.textContent='اطّلع على نموذج الإجابة'; return; }
      m.dataset.on='1'; this.textContent='أخفِ النموذج';
      m.innerHTML='<div class="spr-model"><div class="de" dir="ltr" style="text-align:start">'+esc(it.a)+'</div>'+
        '<div class="spr-ar">'+iso(esc(it.aar))+'</div>'+
        (it.hint?'<div class="spr-note">'+iso(esc(it.hint))+'</div>':'')+
        '<div class="spr-row"><button class="mini" id="spr-model-audio">▶ استمع إلى النموذج</button></div></div>';
      var b=document.getElementById('spr-model-audio');
      b.onclick=function(){ playFile(af,b,it.a); };
    };
    wireRec();
  }

  function wireRec(){
    var recBtn=document.getElementById('spr-rec'), stopBtn=document.getElementById('spr-stop');
    var note=document.getElementById('spr-recnote'), box=document.getElementById('spr-play');
    if(!recBtn) return;
    var mr=null, chunks=[], stream=null;
    var canRecord = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
    if(!canRecord){
      recBtn.disabled=true; stopBtn.disabled=true;
      note.textContent='التسجيل غير متاح في هذا المتصفح. يمكنك الاستماع إلى السؤال والنموذج والتحدث مع نفسك بصوت مرتفع.';
      return;
    }
    recBtn.onclick=function(){
      if(mr) return;
      recBtn.disabled=true; note.textContent='جارٍ تهيئة الميكروفون…';
      navigator.mediaDevices.getUserMedia({audio:true}).then(function(s){
        stream=s; chunks=[];
        var type='';
        try{ if(MediaRecorder.isTypeSupported('audio/webm;codecs=opus')) type='audio/webm;codecs=opus'; }catch(e){}
        mr = type ? new MediaRecorder(s,{mimeType:type}) : new MediaRecorder(s);
        mr.ondataavailable=function(e){ if(e.data && e.data.size) chunks.push(e.data); };
        mr.onstop=function(){
          var blob=new Blob(chunks,{type: chunks.length?chunks[0].type:'audio/webm'});
          if(lastUrl){ try{ URL.revokeObjectURL(lastUrl); }catch(e){} }
          lastUrl=URL.createObjectURL(blob);
          box.innerHTML='<div class="spr-note">تسجيلك:</div><audio controls src="'+lastUrl+'" style="width:100%;margin-top:6px"></audio>';
          note.textContent='استمع إلى نفسك وقارن بالنموذج. لا توجد درجة — أنت من يحكم.';
          recBtn.disabled=false; stopBtn.disabled=true;
          if(stream){ stream.getTracks().forEach(function(t){ t.stop(); }); stream=null; }
          mr=null;
        };
        mr.start();
        recBtn.textContent='جارٍ التسجيل…'; stopBtn.disabled=false;
        note.textContent='تحدّث الآن.';
      }).catch(function(){
        recBtn.disabled=false;
        note.textContent='رفض المتصفح استخدام الميكروفون. يجب السماح بالوصول إليه من إعدادات الموقع.';
      });
    };
    stopBtn.onclick=function(){ if(mr && mr.state!=='inactive'){ try{ mr.stop(); }catch(e){} } recBtn.textContent='سجِّل'; };

    /* تعرّف صوت اختياري: بيظهر بس لو المتصفح بيدعمه، وبينبّه إنه مش تقييم */
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if(SR){
      var row=document.createElement('div');
      row.className='spr-row';
      row.innerHTML='<button class="mini" id="spr-listen">جرّب: ما الذي يسمعه المتصفح</button>';
      note.parentNode.appendChild(row);
      var out=document.createElement('div'); out.className='spr-note'; note.parentNode.appendChild(out);
      document.getElementById('spr-listen').onclick=function(){
        var b=this; out.textContent='جارٍ الاستماع… تحدث الآن.';
        var r=new SR(); r.lang='de-DE'; r.interimResults=false; r.maxAlternatives=1;
        r.onresult=function(e){ var txt=e.results[0][0].transcript||''; out.textContent='سمع المتصفح: «'+txt+'» — هذا ليس تقييمًا، بل للتأكد من وصول النطق.'; };
        r.onerror=function(){ out.textContent='التعرف على الكلام لا يعمل الآن (يحتاج اتصالًا بالإنترنت أو إذن الميكروفون). جرّب التسجيل والمقارنة.'; };
        r.onend=function(){ b.disabled=false; };
        b.disabled=true;
        try{ r.start(); }catch(e){ out.textContent='التعرف على الكلام لا يعمل في هذا المتصفح.'; b.disabled=false; }
      };
    }
  }

  function finish(){
    var t=state.task;
    var h='<h2>أنهيت: '+esc(t.t)+'</h2>';
    h+='<div class="card"><div class="dim">مررت على كل الأسئلة. إذا شعرت أن سؤالًا ما زال صعبًا، فعُد إليه وكرره — التكرار هو ما يثبّت.</div></div>';
    h+='<div class="grid" style="margin-top:10px"><button class="main" id="spr-again">كرر المهمة</button><button id="spr-list">كل المهام</button></div>';
    V().innerHTML=h;
    document.getElementById('spr-again').onclick=function(){ step(0); };
    document.getElementById('spr-list').onclick=list;
  }

  /* خد التاب: بنمسك الضغطة على «الموندليش» قبل ما new.js يشوفها */
  function hook(){
    document.addEventListener('click', function(e){
      var el=e.target;
      while(el && el!==document){
        if(el.tagName==='BUTTON' && el.getAttribute('data-t')==='oral'){
          e.preventDefault(); e.stopPropagation();
          if(e.stopImmediatePropagation) e.stopImmediatePropagation();
          list();
          return;
        }
        el=el.parentNode;
      }
    }, true);
    window.SPRECH_UI = {list:list, open:open, step:step};
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',hook);
  else hook();
})();
