/* section UI: الكتابة والإنترفيو */
(function(){
var V=document.getElementById('view');
function esc(s){return String(s)}
function play(f,btn,de){
  var s=window.wzdSpeak;
  if(s){ s(f,de,function(){ if(btn) btn.textContent='الصوت لسه بيتسجل'; }); return; }
  var a=new Audio(f);
  a.onerror=function(){ if(btn) btn.textContent='الصوت لسه بيتسجل'; };
  try{a.play()}catch(e){}
}
function list(){
  var h='<h2>الكتابة والإنترفيو</h2>';
  h+='<div class=card><div class=dim>قسم لوحده، مش جوه الدروس. نماذج كتابة A2/B1، وبعدها أسئلة إنترفيو Ausbildung.</div></div>';
  (window.WRITE||[]).forEach(function(m,i){
    h+='<div class=card data-w='+i+'><div class=dim>'+m.lvl+'</div><b>'+m.t+'</b><div class=de>'+m.de+'</div></div>';
  });
  h+='<div class=card id=itw style="border-color:var(--sun)"><b>إنترفيو Ausbildung</b><div class=dim>5 أسئلة متكررة + إجابة نموذجية + أخطاء شائعة</div></div>';
  V.innerHTML=h;
  Array.prototype.forEach.call(V.querySelectorAll('[data-w]'),function(c){
    c.onclick=function(){model(+c.dataset.w)};
  });
  document.getElementById('itw').onclick=interview;
}
function model(i){
  var m=window.WRITE[i],h='';
  h+='<h2>'+m.t+'</h2><div class=card><div class=de style="font-weight:600">'+m.de+'</div><div class=dim>'+m.lvl+'</div><p>'+m.use+'</p></div>';
  h+='<div class=card><b>الهيكل</b><ol style="padding-inline-start:20px;margin:8px 0">';
  m.struct.forEach(function(s){h+='<li>'+s+'</li>'});
  h+='</ol></div>';
  h+='<div class=card><b>جمل جاهزة</b>';
  m.phrases.forEach(function(p,k){
    h+='<div style="margin:10px 0"><div class=de>'+p.de+'</div><div class=dim>'+p.ar+'</div><button class=mini data-p="audio/wrt-'+m.id+'-p'+(k+1)+'.mp3" data-de="'+String(p.de).replace(/"/g,'&quot;')+'">▶ اسمع</button></div>';
  });
  h+='</div>';
  h+='<div class=card><b>نص نموذجي</b><div class=de style="line-height:2;margin:8px 0">'+m.model.lines.join('<br>')+'</div>';
  h+='<button class=mini data-p="audio/wrt-'+m.id+'-model.mp3" data-de="'+String((m.model&&m.model.lines||[]).join(' ')).replace(/"/g,'&quot;')+'">▶ اسمع النص كامل</button>';
  h+='<details style="margin-top:10px"><summary class=dim>الترجمة</summary><div class=dim style="margin-top:6px">'+m.model.ar.join('<br>')+'</div></details></div>';
  h+='<div class=card><b>مهمتك</b><p>'+m.task+'</p><textarea style="width:100%;min-height:110px;background:#000;color:var(--ink);border-radius:12px;padding:8px"></textarea></div>';
  h+='<div class=card><b>نصائح</b>';
  m.tips.forEach(function(t){h+='<div class=dim style="margin:6px 0">• '+t+'</div>'});
  h+='</div>';
  h+='<div class=grid style="margin-top:12px"><button id=back>رجوع</button></div>';
  V.innerHTML=h;
  Array.prototype.forEach.call(V.querySelectorAll('[data-p]'),function(b){
    b.onclick=function(){play(b.dataset.p,b,b.dataset.de)};
  });
  document.getElementById('back').onclick=list;
}
function interview(){
  var I=window.INTERVIEW,h='<h2>'+I.title+'</h2><div class=card><p>'+I.intro+'</p></div>';
  I.qs.forEach(function(q,i){
    h+='<div class=card><div class=dim>سؤال '+(i+1)+'</div>';
    h+='<div class=de style="font-weight:600;margin:4px 0">'+q.de+'</div>';
    h+='<div class=dim>'+q.ar+'</div>';
    h+='<button class=mini data-p="itw-q'+(i+1)+'.mp3" data-de="'+String(q.de).replace(/"/g,'&quot;')+'" style="margin:6px 0">▶ اسمع السؤال</button>';
    h+='<div style="margin-top:8px"><b>إجابة نموذجية</b><div class=de style="line-height:1.9;margin:6px 0">'+q.model+'</div>';
    h+='<button class=mini data-p="itw-a'+(i+1)+'.mp3" data-de="'+String(q.model).replace(/"/g,'&quot;')+'">▶ اسمع الإجابة</button>';
    h+='<div class=dim style="margin-top:6px">'+q.modelAr+'</div></div>';
    h+='<div class=dim style="margin-top:8px">• '+q.tip+'</div>';
    q.err.forEach(function(e){
      h+='<div class=card style="background:#1a1214;border-color:#f43f5e55;margin-top:8px"><div class=dim>خطأ شائع</div>';
      h+='<div class=de style="color:#ff9db4">✗ '+e.bad+'</div>';
      h+='<div class=de style="color:#7ee2a8">✓ '+e.good+'</div>';
      h+='<div class=dim>'+e.why+'</div></div>';
    });
    h+='</div>';
  });
  h+='<div class=grid style="margin-top:12px"><button id=back>رجوع</button></div>';
  V.innerHTML=h;
  Array.prototype.forEach.call(V.querySelectorAll('[data-p]'),function(b){
    b.onclick=function(){play(b.dataset.p,b,b.dataset.de)};
  });
  document.getElementById('back').onclick=list;
}
window.WRITE_UI={list:list,model:model,interview:interview};
})();
