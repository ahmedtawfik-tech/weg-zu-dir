/* write-a1.js — عناصر قسم الكتابة للمستوى A1
   نفس شكل window.WRITE بالظبط: نموذج، هيكل، جمل جاهزة، مهمة، نصائح.
   كل جملة ألمانية هنا مكتوبة للتطبيق: مستوى A1، جمل قصيرة، كلمات من الدروس 1-20.
   بيتضاف في أول القايمة عشان A1 يبقى أول اللي يشوفه، وidempotent بالـid. */
window.WRITE_A1 = [
{id:'a1-steckbrief', t:'البيانات الشخصية', de:'Der Steckbrief', lvl:'A1',
 use:'أول شيء يُفعل في الدورة أو في أي استمارة: تعرّف بنفسك في ست جمل.',
 struct:['التحية والاسم','البلد','السن','السكن','الشغل','اللغات'],
 phrases:[
  {de:'Ich heiße Ahmed Tawfik.', ar:'اسمي أحمد توفيق.'},
  {de:'Ich komme aus Ägypten.', ar:'أنا من مصر.'},
  {de:'Ich wohne in Kairo.', ar:'ساكن في القاهرة.'},
  {de:'Ich spreche Arabisch und ein bisschen Deutsch.', ar:'أتحدث العربية وقليلًا من الألمانية.'}],
 model:{lines:['Hallo, ich heiße Ahmed Tawfik.','Ich komme aus Ägypten.','Ich bin 24 Jahre alt.','Ich wohne in Kairo.','Ich arbeite in einer Firma.','Ich spreche Arabisch und ein bisschen Deutsch.'],
  ar:['أهلاً، اسمي أحمد توفيق.','أنا من مصر.','عندي ٢٤ سنة.','ساكن في القاهرة.','أعمل في شركة.','أتحدث العربية وقليلًا من الألمانية.']},
 task:'اكتب ست جمل تعرّف بنفسك: اسمك، بلدك، سنك، سكنك، عملك، واللغات التي تتكلمها.',
 tips:['بعد «heißen» الاسم في حالة الفاعل، ومن غير Artikel.','السن بنقولها بـ«Jahre alt»، والرقم قبلها.']},

{id:'a1-postkarte', t:'كارت من رحلة', de:'Die Postkarte', lvl:'A1',
 use:'كارت قصير من مكان بعيد: أنت أين، والجو والأكل كيف حالهما، وسترجع متى.',
 struct:['التحية','أنت أين','شيء عن الجو','شيء عن الأكل','امتى ترجع','الخاتمة والاسم'],
 phrases:[
  {de:'Ich bin in Berlin.', ar:'أنا في برلين.'},
  {de:'Das Wetter ist sehr gut.', ar:'الجو جميل جدًا.'},
  {de:'Das Essen ist lecker.', ar:'الأكل لذيذ.'},
  {de:'Ich komme am Freitag zurück.', ar:'هرجع يوم الجمعة.'}],
 model:{lines:['Liebe Mama,','ich bin in Berlin. Die Stadt ist sehr schön.','Das Wetter ist gut. Ich bin jeden Tag draußen.','Das Essen ist lecker.','Ich komme am Freitag zurück.','Viele Grüße','Ahmed'],
  ar:['ماما العزيزة،','أنا في برلين. المدينة حلوة جداً.','الجو جميل. أنا في الخارج كل يوم.','الأكل لذيذ.','هرجع يوم الجمعة.','تحياتي','أحمد']},
 task:'اكتب كارتًا من رحلة: أنت أين، الجو كيف، الأكل كيف، وسترجع متى.',
 tips:['على الكارت بنكتب جمل قصيرة جداً، سطر لكل فكرة.','«Liebe» للأهل والأصحاب، و«Lieber» إن كان الذي تكتب له رجلًا.']},

{id:'a1-verabreden', t:'اتفاق على خروج', de:'Sich verabreden', lvl:'A1',
 use:'رسالة قصيرة لصديقك لتتفقوا على الخروج: اليوم، الساعة، والمكان.',
 struct:['التحية','سؤال عن الوقت','الاقتراح','الساعة','طلب الرد','الخاتمة'],
 phrases:[
  {de:'Hast du am Samstag Zeit?', ar:'عندك وقت يوم السبت؟'},
  {de:'Wir können ins Kino gehen.', ar:'نقدر نروح السينما.'},
  {de:'Der Film beginnt um 19 Uhr.', ar:'الفيلم يبدأ الساعة ٧ بالليل.'},
  {de:'Schreib mir bitte.', ar:'ابعتلي لو سمحت.'}],
 model:{lines:['Hallo Ali,','hast du am Samstag Zeit?','Wir können ins Kino gehen.','Der Film beginnt um 19 Uhr.','Schreib mir bitte.','Bis bald, Ahmed'],
  ar:['أهلاً علي،','عندك وقت يوم السبت؟','نقدر نروح السينما.','الفيلم يبدأ الساعة ٧.','ابعتلي لو سمحت.','سلام، أحمد']},
 task:'اكتب رسالة لصاحبك تقترح عليه تخرجوا يوم السبت، وتقول الساعة والمكان.',
 tips:['السؤال «عندك وقت؟» أسهل وأوضح من «تحب أن تجيء؟» في A1.','اليوم بـam، والساعة بـum.']},

{id:'a1-einladung', t:'دعوة عيد ميلاد', de:'Die Einladung', lvl:'A1',
 use:'دعوة قصيرة لعيد ميلادك: اليوم، المكان، الساعة، وسؤال إن كان سيأتي.',
 struct:['التحية','المناسبة','المكان','الساعة','الدعوة','الخاتمة'],
 phrases:[
  {de:'Am Samstag habe ich Geburtstag.', ar:'يوم السبت عيد ميلادي.'},
  {de:'Ich mache eine kleine Party.', ar:'سأعمل حفلة صغيرة.'},
  {de:'Die Party beginnt um 18 Uhr.', ar:'الحفلة تبدأ الساعة ٦.'},
  {de:'Kommst du?', ar:'أنت قادم؟'}],
 model:{lines:['Liebe Sara,','am Samstag habe ich Geburtstag.','Ich mache eine kleine Party bei mir zu Hause.','Die Party beginnt um 18 Uhr.','Kommst du?','Viele Grüße, Ahmed'],
  ar:['سارة العزيزة،','يوم السبت عيد ميلادي.','سأعمل حفلة صغيرة عندي في البيت.','الحفلة تبدأ الساعة ٦.','أنت قادمة؟','تحياتي، أحمد']},
 task:'اكتب دعوة لعيد ميلادك: اليوم، المكان، الساعة، واسأل صديقك إن كان سيأتي.',
 tips:['«bei mir zu Hause» معناها عندي في البيت.','لو المكان مقهى، اكتب اسمه بعد «im» أو «in der».']},

{id:'a1-entschuldigung', t:'اعتذار عن حضور حصة', de:'Die Entschuldigung', lvl:'A1',
 use:'رسالة قصيرة للمدرّس: لن تستطيع أن تحضر، والسبب، ومتى سترجع.',
 struct:['التحية','لن تستطيع أن تحضر','السبب','امتى ترجع','اعتذار وخاتمة'],
 phrases:[
  {de:'Ich kann am Montag nicht zum Kurs kommen.', ar:'لن أستطيع أن أحضر الدورة يوم الاثنين.'},
  {de:'Ich bin krank.', ar:'أنا عيان.'},
  {de:'Ich komme am Mittwoch wieder.', ar:'هرجع يوم الأربعاء.'},
  {de:'Entschuldigung.', ar:'آسف.'}],
 model:{lines:['Hallo Frau Berger,','ich kann am Montag nicht zum Kurs kommen.','Ich bin krank.','Ich komme am Mittwoch wieder.','Entschuldigung.','Viele Grüße, Ahmed'],
  ar:['أهلاً مدام بيرجر،','لن أستطيع أن أحضر الدورة يوم الاثنين.','أنا عيان.','هرجع يوم الأربعاء.','آسف.','تحياتي، أحمد']},
 task:'اكتب اعتذارًا للمدرّسة: لن تحضر يوم الاثنين لأنك مريض، وسترجع يوم الأربعاء.',
 tips:['«nicht zum Kurs kommen» تركيبة جاهزة، لا تحتاج تفكيرًا.','السبب جملة قصيرة كفاية: «Ich bin krank.»']},

{id:'a1-einkaufsliste', t:'قايمة مشتريات ورسالة', de:'Die Einkaufsliste', lvl:'A1',
 use:'رسالة قصيرة لجارك أو من يسكن معك: لن تكون موجودًا، واطلب منه أن يشتري أشياء.',
 struct:['التحية','غير موجود','الطلب','شيء عملي','شكر'],
 phrases:[
  {de:'Bitte kaufe Brot und Milch.', ar:'اشتري عيش ولبن لو سمحت.'},
  {de:'Ich bin heute Abend nicht zu Hause.', ar:'لن أكون في البيت بالليل اليوم.'},
  {de:'Das Geld liegt auf dem Tisch.', ar:'الفلوس على الترابيزة.'},
  {de:'Danke!', ar:'شكراً!'}],
 model:{lines:['Hallo Omar,','ich bin heute Abend nicht zu Hause.','Bitte kaufe: Brot, Milch, Tomaten und Käse.','Das Geld liegt auf dem Tisch.','Danke!','Ahmed'],
  ar:['أهلاً عمر،','لن أكون في البيت بالليل اليوم.','اشتري لو سمحت: عيش، لبن، طماطم وجبنة.','الفلوس على الترابيزة.','شكراً!','أحمد']},
 task:'اكتب رسالة لجارك: لن تكون في البيت بالليل، واطلب منه أن يشتري أربعة أشياء، وقل له أين النقود.',
 tips:['بعد «bitte kaufe» الحاجات في حالة المفعول.','القائمة تُفصل بفواصل، و«und» قبل آخر شيء.']},

{id:'a1-arzt', t:'رسالة لعيادة الدكتور', de:'Die Nachricht an die Praxis', lvl:'A1',
 use:'عندك موعد ولن تستطيع أن تجيء: اعتذر واطلب موعدًا آخر.',
 struct:['التحية','الميعاد الحالي','لن تستطيع','السبب','طلب موعد جديد','الخاتمة'],
 phrases:[
  {de:'Ich habe am Dienstag einen Termin.', ar:'عندي موعد يوم الثلاثاء.'},
  {de:'Leider kann ich nicht kommen.', ar:'للأسف لن أستطيع أن آتي.'},
  {de:'Kann ich am Donnerstag kommen?', ar:'أقدر أجي يوم الخميس؟'},
  {de:'Kann ich den Termin verschieben?', ar:'أقدر أجّل الميعاد؟'}],
 model:{lines:['Hallo,','ich habe am Dienstag einen Termin.','Leider kann ich nicht kommen.','Ich bin krank.','Kann ich am Donnerstag kommen?','Viele Grüße, Ahmed'],
  ar:['أهلاً،','عندي موعد يوم الثلاثاء.','للأسف لن أستطيع أن آتي.','أنا عيان.','أقدر أجي يوم الخميس؟','تحياتي، أحمد']},
 task:'اكتب للعيادة: عندك موعد الثلاثاء، لن تستطيع أن تجيء، واسأل عن الخميس.',
 tips:['«einen Termin haben» معناها عنده موعد، والـTermin مذكر في حالة المفعول.','«Kann ich …?» أسهل طريقة تطلب بيها.']},

{id:'a1-wohnung', t:'رد على إعلان شقة', de:'Antwort auf eine Wohnungsanzeige', lvl:'A1',
 use:'رأيت إعلان شقة وتريد أن تسأل: ما زالت فاضية؟ ومتى تراها؟',
 struct:['التحية','الاهتمام بالإعلان','سؤال إن كانت ما زالت فاضية','طلب معاينة','رقم التليفون','الخاتمة'],
 phrases:[
  {de:'Ich interessiere mich für die Wohnung.', ar:'أنا مهتم بالشقة.'},
  {de:'Ist die Wohnung noch frei?', ar:'الشقة ما زالت فاضية؟'},
  {de:'Wann kann ich sie sehen?', ar:'أقدر أشوفها امتى؟'},
  {de:'Meine Nummer ist 0151 23456789.', ar:'رقمي ٠١٥١ ٢٣٤٥٦٧٨٩.'}],
 model:{lines:['Hallo,','ich interessiere mich für die Wohnung.','Ist die Wohnung noch frei?','Wann kann ich sie sehen?','Meine Nummer ist 0151 23456789.','Viele Grüße, Ahmed'],
  ar:['أهلاً،','أنا مهتم بالشقة.','الشقة ما زالت فاضية؟','أقدر أشوفها امتى؟','رقمي ٠١٥١ ٢٣٤٥٦٧٨٩.','تحياتي، أحمد']},
 task:'اكتب ردًا قصيرًا على إعلان شقة: مهتم، اسأل إن كانت ما زالت فاضية، واطلب أن تراها، واترك رقمك.',
 tips:['«sie» في «sie sehen» ترجع على الشقة.','رقم التليفون بيتقال في مجموعات صغيرة.']},

{id:'a1-kursanfrage', t:'سؤال مدرسة لغات', de:'Die Anfrage an die Sprachschule', lvl:'A1',
 use:'إيميل قصير تسأل فيه عن كورس ألماني: متى يبدأ، وبكم.',
 struct:['التحية','الطلب','سؤال عن البداية','سؤال عن السعر','طلب معلومات','شكر وخاتمة'],
 phrases:[
  {de:'Ich möchte einen Deutschkurs machen.', ar:'أريد أن أعمل دورة ألمانية.'},
  {de:'Wann beginnt der Kurs?', ar:'الكورس يبدأ امتى؟'},
  {de:'Was kostet der Kurs?', ar:'الدورة بكم؟'},
  {de:'Bitte schicken Sie mir Informationen.', ar:'ابعتوا لي معلومات لو سمحتم.'}],
 model:{lines:['Hallo,','ich möchte einen Deutschkurs machen.','Wann beginnt der Kurs?','Was kostet der Kurs?','Bitte schicken Sie mir Informationen.','Vielen Dank, Ahmed Tawfik'],
  ar:['أهلاً،','أريد أن أعمل دورة ألمانية.','الكورس يبدأ امتى؟','الدورة بكم؟','ابعتوا لي معلومات لو سمحتم.','شكراً جزيلاً، أحمد توفيق']},
 task:'اكتب إيميلًا قصيرًا لمدرسة لغات: أريد دورة ألمانية، واسأل عن البداية والسعر.',
 tips:['في الرسمي «Sie» بتتكتب بحرف كبير.','«Was kostet …?» سؤال السعر.']},

{id:'a1-formular', t:'استمارة تسجيل', de:'Das Formular', lvl:'A1',
 use:'أول استمارة في ألمانيا: بياناتك في سطور قصيرة، من غير جمل.',
 struct:['الاسم الأخير','الاسم الأول','تاريخ الميلاد','مكان الميلاد','الجنسية','المهنة','التليفون'],
 phrases:[
  {de:'Familienname: Tawfik', ar:'الاسم الأخير: توفيق'},
  {de:'Geburtsdatum: 21.06.2002', ar:'تاريخ الميلاد: ٢١‏٠٦‏٢٠٠٢'},
  {de:'Staatsangehörigkeit: ägyptisch', ar:'الجنسية: مصري'},
  {de:'Beruf: Techniker', ar:'المهنة: فني'}],
 model:{lines:['Familienname: Tawfik','Vorname: Ahmed','Geburtsdatum: 21.06.2002','Geburtsort: Kairo','Staatsangehörigkeit: ägyptisch','Beruf: Techniker','Telefon: 0151 23456789'],
  ar:['الاسم الأخير: توفيق','الاسم الأول: أحمد','تاريخ الميلاد: ٢١‏٠٦‏٢٠٠٢','مكان الميلاد: القاهرة','الجنسية: مصري','المهنة: فني','التليفون: ٠١٥١ ٢٣٤٥٦٧٨٩']},
 task:'املأ استمارة بنفسك: اسمك الأول والأخير، تاريخ ومكان الميلاد، الجنسية، المهنة، والتليفون.',
 tips:['التاريخ بالأرقام: يوم.شهر.سنة.','الجنسية بتتكتب صفة بحرف صغير، والبلد بحرف كبير.']}
];

(function(){
  'use strict';
  function apply(){
    var W = window.WRITE;
    if(!Array.isArray(W) || !window.WRITE_A1) return;
    var have = {};
    W.forEach(function(x){ if(x && x.id) have[x.id] = 1; });
    var add = window.WRITE_A1.filter(function(x){ return x && x.id && !have[x.id]; });
    if(add.length){
      window.WRITE = add.concat(W);
      if(window.WRITE_UI && typeof window.WRITE_UI.list === 'function'){ /* الواجهة بتقرا WRITE وقت الرسم */ }
    }
    window.WRITE_A1_APPLIED = add.length;
  }
  apply();
  if(typeof document !== 'undefined' && document.readyState !== 'complete' && window.addEventListener){
    window.addEventListener('load', apply);
  }
})();

/* واجهة صغيرة: (١) تصلّح سطر العنوان في قسم الكتابة عشان يقول A1–B1،
   (٢) تضيف زرار «انسخ» وسطر يوجّهه للشات تحت مهمة الكتابة.
   مابتعملش أي تعديل على ملفات التطبيق — بتشتغل على الصفحة بعد ما تترسم. */
(function(){
  'use strict';
  if(typeof document === 'undefined') return;
  var done = {};
  function copyText(txt){
    if(navigator.clipboard && navigator.clipboard.writeText){
      return navigator.clipboard.writeText(txt);
    }
    return new Promise(function(res,rej){
      try{
        var t=document.createElement('textarea');
        t.value=txt; t.style.position='fixed'; t.style.opacity='0';
        document.body.appendChild(t); t.select();
        var ok=document.execCommand('copy');
        document.body.removeChild(t);
        ok?res():rej(new Error('copy failed'));
      }catch(e){ rej(e); }
    });
  }
  function patch(){
    var view=document.getElementById('view');
    if(!view) return;
    var h2=view.querySelector('h2');
    var head=h2?h2.textContent.trim():'';
    /* (١) عنوان القسم */
    if(head.indexOf('الكتابة')>=0 && !done.head){
      var dims=view.querySelectorAll('.dim');
      for(var i=0;i<dims.length;i++){
        if(dims[i].textContent.indexOf('A2/B1')>=0){
          dims[i].textContent='نماذج كتابة لكل المستويات، من الأول لحد الأعلى: نموذج، وهيكل، وجمل جاهزة، ومهمة تكتبها بنفسك.';
          done.head=1; break;
        }
      }
    }
    /* (٢) زرار النسخ تحت مهمة الكتابة */
    var ta=view.querySelector('textarea');
    if(ta && !ta.dataset.wzdCopy){
      ta.dataset.wzdCopy='1';
      var wrap=document.createElement('div');
      wrap.style.marginTop='8px';
      var b=document.createElement('button');
      b.className='main'; b.type='button'; b.textContent='انسخ الذي كتبته';
      var note=document.createElement('div');
      note.className='dim'; note.style.marginTop='6px';
      note.textContent='انسخه وابعثه في الشات حتى أصححه لك.';
      b.onclick=function(){
        var txt=ta.value||'';
        if(!txt.trim()){ note.textContent='ما زال لا شيء مكتوبًا. اكتب أولًا ثم انسخ.'; return; }
        copyText(txt).then(function(){
          b.textContent='اتنسخ ✓';
          note.textContent='نُسخ. اذهب إلى الشات وابعثه حتى أصححه.';
          setTimeout(function(){ b.textContent='انسخ الذي كتبته'; }, 2500);
        }).catch(function(){
          ta.focus(); ta.select();
          note.textContent='مقدرتش أنسخ لوحده. النص متحدد — اضغط نسخ من الموبايل.';
        });
      };
      wrap.appendChild(b); wrap.appendChild(note);
      ta.parentNode.appendChild(wrap);
    }
  }
  function boot(){
    patch();
    try{
      var mo=new MutationObserver(function(){ patch(); });
      mo.observe(document.body,{childList:true,subtree:true});
    }catch(e){}
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot);
  else boot();
})();
