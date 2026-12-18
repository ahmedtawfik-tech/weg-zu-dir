/* grammar-view.js — شاشة القاعدة العميقة لـ«Weg zu dir»
   بيتعرّف على نفسه كـwindow.GRAMMAR_VIEW عشان محرّك الدرس يناديه:
     window.GRAMMAR_VIEW.render(lessonNo)  -> HTML لدرس واحد (بيترجع string)
     window.GRAMMAR_VIEW.wire(dayNo)       -> يوصّل أزرار التمارين بعد ما الصفحة تترسم
   البيانات في grammar-deep.js (window.GDEEP). الدرس اللي مالوش GDEEP المحرّك
   بيرسمه بالشكل القديم زي ما هو. */
(function(){
  'use strict';
  function DEEP(){ return window.GDEEP || {}; }
  var AR = '٠١٢٣٤٥٦٧٨٩';
  function B(x){ return String(x).replace(/[0-9]/g, function(d){ return AR[+d]; }); }
  function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

  function css(){
    if(document.getElementById('gv-css')) return;
    var st = document.createElement('style');
    st.id = 'gv-css';
    st.textContent =
      '.gv-t{color:#d9b46a;font-weight:700;font-size:.95rem}' +
      '.gv-sec{font-size:1.12rem;margin:22px 0 8px;color:#f5f3ee}' +
      '.gv-sec small{display:block;color:#9b978f;font-size:.78rem;font-weight:400;margin-top:2px}' +
      '.gv-m{border-bottom:1px solid #ffffff14;padding:10px 0}' +
      '.gv-m:last-child{border-bottom:0}' +
      '.gv-wr{color:#ff8fa3;font-size:.9rem}' +
      '.gv-rt{color:#7ee2a8;font-size:.9rem;margin-top:2px}' +
      '.gv-why{color:#9b978f;font-size:.8rem;margin-top:4px}' +
      '.gv-tag{display:inline-block;font-size:.68rem;color:#d9b46a;border:1px solid #d9b46a55;border-radius:8px;padding:0 6px;margin-inline-end:6px;vertical-align:middle}' +
      '.gv-ex{margin:6px 0 10px}' +
      '.gv-q{color:#9b978f;font-size:.75rem;margin-top:12px}' +
      '.gv-ans{margin-top:8px;font-size:.85rem}' +
      '.gv-tbl{overflow-x:auto;-webkit-overflow-scrolling:touch}' +
      '.gv-count{color:#9b978f;font-size:.78rem;margin-top:2px}' +
      '.gv-w5 td{font-size:.75rem;padding:7px 5px}' +
      '.gv-tbl table{font-size:.85rem;border-collapse:separate;border-spacing:0;width:100%}' +
      '.gv-tbl td{padding:9px 8px;vertical-align:middle;border-bottom:1px solid #8883}' +
      '.gv-tbl td:first-child{white-space:nowrap}' +
      '.gv-tbl td+td{border-inline-start:1px solid #8883}' +
      '.gv-tbl tr:first-child td{color:#9b978f;font-size:.75rem;border-bottom:1px solid #d9b46a60}';
    document.head.appendChild(st);
  }

  function tbl(head, rows){
    var wide = (head && head.length >= 5) ? ' gv-w5' : '';
    var h = '<div class="gv-tbl"><table dir="ltr" class="'+wide.trim()+'">';
    if(head && head.length){
      h += '<tr>';
      for(var i=0;i<head.length;i++) h += '<td>'+esc(head[i])+'</td>';
      h += '</tr>';
    }
    for(var r=0;r<rows.length;r++){
      h += '<tr>';
      for(var c=0;c<rows[r].length;c++) h += '<td'+(c===0?' class="de"':'')+'>'+esc(rows[r][c])+'</td>';
      h += '</tr>';
    }
    return h + '</table></div>';
  }

  function tableCard(t){
    return '<div class="card"><div class="gv-t">'+esc(t.t)+'</div>'
      + (t.note ? '<div class="dim" style="margin:2px 0 8px">'+esc(t.note)+'</div>' : '')
      + tbl(t.head, t.rows) + '</div>';
  }

  function exItem(L, i, it){
    var h = '<div class="card" style="padding:14px">';
    h += '<div class="gv-q"><span class="gv-tag">'+esc(it.type||'تمرين')+'</span>'+B(i+1)+'</div>';
    h += '<div class="gv-ex" dir="auto">'+esc(it.q)+'</div>';
    for(var k=0;k<it.o.length;k++){
      h += '<button class="opt de" data-gl="'+L+'" data-gx="'+i+'" data-gk="'+k+'">'+esc(it.o[k])+'</button>';
    }
    h += '<div class="gv-ans dim" id="gxr'+L+'_'+i+'" style="display:none"></div></div>';
    return h;
  }

  /* دمج تمارين الدرس في window.DRILL — بيحصل وقت الرسم مش وقت التحميل،
     فترتيب drills.js مالوش أي تأثير. بيدمج مش بيستبدل، ومابيكررش نفس السؤال. */
  function mergeDrill(L){
    var d = DEEP()[L];
    if(!d || !d.ex || !d.ex.length) return;
    window.DRILL = window.DRILL || {};
    var have = window.DRILL[L];
    /* للدرس اللي GDEEP بيملكه، البنك = تمارين الملف بالظبط: نفس العدد ونفس الترتيب.
       أي حاجة قديمة من drills.js للدرس ده بتتشال، والدروس التانية مابتتلمسش. */
    if(Array.isArray(have) && have.length === d.ex.length && have.every(function(x, i){
      return x && x.gd && x.q === d.ex[i].q;
    })) return;
    window.DRILL[L] = d.ex.map(function(it){
      return {q: it.q, o: it.o, a: it.a, why: it.why, type: it.type, gd: 1};
    });
  }
  function mergeAll(){
    var all = DEEP();
    for(var k in all) if(Object.prototype.hasOwnProperty.call(all, k)) mergeDrill(k);
  }

  function render(L){
    mergeAll();
    var d = DEEP()[L];
    if(!d) return '';
    css();
    var h = '<h2 style="margin:6px 0 2px">'+esc(d.t)+'</h2>';
    h += '<div class="de dim">'+esc(d.de)+'</div>';
    h += '<div class="dim" style="margin-top:4px">المرجع: '+esc(d.ref)+'</div>';

    h += '<div class="card" style="margin-top:12px"><div class="gv-t">الفكرة قبل القاعدة</div>';
    for(var i=0;i<d.why.length;i++) h += '<p style="margin:9px 0 0">'+esc(d.why[i])+'</p>';
    h += '</div>';

    h += '<div class="gv-sec">الجداول كاملة<small>كل ضمير، وكل شكل، ولا يوجد «إلى آخره»</small></div>';
    for(var t=0;t<d.tables.length;t++) h += tableCard(d.tables[t]);

    h += '<div class="gv-sec">أفعال على كل نمط<small>عشرين فعل على الأقل لكل نمط، والمعنى بالعربية</small></div>';
    for(var v=0;v<d.verbs.length;v++) h += tableCard(d.verbs[v]);

    h += '<div class="gv-sec">أخطاء العربي<small>الأخطاء التي تتكرر بسبب عادة العربية نفسها، والخطأ والصواب جنبًا إلى جنب</small></div>';
    h += '<div class="card">';
    for(var m=0;m<d.mistakes.length;m++){
      var x = d.mistakes[m];
      h += '<div class="gv-m"><div class="gv-wr de" dir="ltr"><span class="gv-tag">✗</span>'+esc(x.wrong)+'</div>'
         + '<div class="gv-rt de" dir="ltr"><span class="gv-tag">✓</span>'+esc(x.right)+'</div>'
         + '<div class="gv-why">'+esc(x.why)+'</div></div>';
    }
    h += '</div>';

    var order = [], map = {};
    for(var e=0;e<d.ex.length;e++){
      var pt = d.ex[e].pt || 'تمارين';
      if(!map[pt]){ map[pt] = []; order.push(pt); }
      map[pt].push(e);
    }
    h += '<div class="gv-sec">التمارين<small>'+B(d.ex.length)+' تمرين. أجب، ثم اطّلع على الإجابة والسبب.</small></div>';
    for(var g=0;g<order.length;g++){
      var key = order[g], idxs = map[key];
      h += '<div class="card" style="padding:12px 16px"><div class="gv-t">'+esc(key)+'</div>'
         + '<div class="gv-count">'+B(idxs.length)+' تمرين</div></div>';
      for(var q=0;q<idxs.length;q++) h += exItem(L, idxs[q], d.ex[idxs[q]]);
    }
    return h;
  }

  function wire(){
    var btns = document.querySelectorAll('[data-gx]');
    Array.prototype.forEach.call(btns, function(b){
      b.onclick = function(){
        var L = b.getAttribute('data-gl'), i = +b.getAttribute('data-gx');
        var d = DEEP()[L]; if(!d || !d.ex[i]) return;
        var it = d.ex[i];
        Array.prototype.forEach.call(document.querySelectorAll('[data-gl="'+L+'"][data-gx="'+i+'"]'), function(x){
          x.classList.remove('ok','no');
        });
        b.classList.add(+b.getAttribute('data-gk') === it.a ? 'ok' : 'no');
        var box = document.getElementById('gxr'+L+'_'+i);
        if(box){
          box.style.display = 'block';
          box.innerHTML = '<b style="color:#7ee2a8">الإجابة: '+esc(it.o[it.a])+'</b>'
            + '<div style="margin-top:4px">السبب: '+esc(it.why)+'</div>';
        }
      };
    });
  }

  window.GRAMMAR_VIEW = {render: render, wire: wire, ensure: ensure,
    has: function(L){ return !!DEEP()[L]; }};

  /* ensure() بيملى بنك التمارين لكل الدروس اللي ليها GDEEP، وبيتنادى مع كل
     دخول للتطبيق: التحميل، الرجوع للتطبيق، وأي ضغطة (بحد أدنى ثانيتين بينهم).
     كده لو دخل على «تمارين» من النقط فوق على طول، البنك كامل برضه.
     الدمج idempotent وبيرجع يدمج لو drills.js مسح المصفوفة، فالتكرار آمن. */
  function ensure(){ mergeAll(); }
  var _last = 0;
  function onClick(){
    var t = Date.now();
    if(t - _last < 1500) return;
    _last = t;
    mergeAll();
  }
  function boot(){
    ensure();
    document.addEventListener('click', onClick, true);
    document.addEventListener('visibilitychange', function(){ if(!document.hidden) ensure(); });
  }
  if(document.readyState === 'complete') boot();
  else window.addEventListener('load', boot);
})();
