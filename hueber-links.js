/* كتب ومراجع — official Hueber product pages, their free sample chapters, and his own Drive copies.
   Nothing of the books themselves is hosted here: links only. */
(function(){
  var P=[
    ['Hören & Sprechen A1','978-3-19-907493-9','9783199074939_Muster.pdf'],
    ['Hören & Sprechen A2','978-3-19-897493-3','9783198974933_Muster.pdf'],
    ['Hören & Sprechen B1','978-3-19-817493-7','9783198174937_Muster.pdf'],
    ['Lesen & Schreiben A1','978-3-19-467493-6','9783194674936_Muster.pdf'],
    ['Lesen & Schreiben A2','978-3-19-517493-0','9783195174930_Muster.pdf'],
    ['Lesen & Schreiben B1','978-3-19-577493-2','9783195774932_Muster_1.pdf']
  ];
  function row(title,url,label){
    return '<a href="'+url+'" target=_blank rel=noopener style="display:block;padding:9px 2px;border-bottom:1px solid #ffffff14;text-decoration:none;color:var(--ink)">'+
      '<span style="display:block">'+title+'</span>'+
      '<span class=dim style="font-size:.72rem">'+label+'</span></a>';
  }
  function html(){
    var h='<h2>كتب ومراجع</h2>';
    h+='<p class=dim style="margin:0 0 8px">صفحات الكتب الرسمية عند الناشر، ونماذج مجانية منها. الكتب نفسها مدفوعة ومحمية بحقوق النشر، فلا يوجد أي كتاب متاح داخل التطبيق — المفردات فقط هي التي تُتدرَّب هنا.</p>';

    h+='<div class=card><div class=dim style="margin-bottom:4px">الكتاب كامل — من عند Hueber</div>';
    P.forEach(function(b){ h+=row(b[0], 'https://shop.hueber.de/de/isbn/'+b[1], 'صفحة الكتاب على Hueber · '+b[1]); });
    h+='</div>';
    h+='<div class=card><div class=dim style="margin-bottom:4px">نموذج مجاني رسمي (فصل تجريبي) من Hueber</div>';
    P.forEach(function(b){ h+=row(b[0]+' — Leseprobe', 'https://shop.hueber.de/media/hueber_dateien/Internet_Muster/Red7/'+b[2], 'PDF مجاني من الناشر'); });
    h+='</div>';
    h+='<div class=card style="border-color:var(--sun)"><div class=dim>إن كانت معك نسخة من الكتاب</div><p style="margin:6px 0 0">كتب Hueber الكاملة تُشترى منهم. الكلمات والمفردات نفسها موجودة داخل التطبيق للتدريب، لكن لا يوجد أي كتاب أو صفحة أو صوت من الكتب متاحًا هنا.</p></div>';
    return h;
  }
  function inject(){
    var v=document.getElementById('view');
    if(!v||document.getElementById('hueber-grp'))return;
    var h2=v.querySelector('h2');
    if(!h2||h2.textContent.indexOf('اللينكات')<0)return;
    var d=document.createElement('div');
    d.id='hueber-grp';
    d.innerHTML=html();
    var back=document.getElementById('pback')||document.getElementById('pback2');
    if(back&&back.parentNode===v)v.insertBefore(d,back);else v.appendChild(d);
  }
  function start(){
    var v=document.getElementById('view');
    if(!v)return;
    new MutationObserver(inject).observe(v,{childList:true});
    inject();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);
  else start();
})();
