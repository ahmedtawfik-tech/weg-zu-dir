/* netzwerk-grammar.js — طبقة Netzwerk neu على قواعد «Weg zu dir»
   بيقرا window.NETZ (netzwerk-data.js) ويضيف:
   1) قواعد Netzwerk اللي مش موجودة في التطبيق كشرح عميق (window.GDEEP[n]) — بس للدروس اللي
      مالهاش GDEEP أصلاً. أي درس عنده شرح عميق موجود مابيتلمسش.
   2) سطر المرجع: بيضيف «Netzwerk neu A1/A2/B1 — Kapitel n» لسطر المرجع في GDEEP والدروس العادية.
   3) لو درس عنده تمارين قديمة في window.DRILL، تمارينه بتتحفظ وبتتضاف قبل تمارين Netzwerk.
   الملف idempotent: تحميله مرتين مابيضاعفش حاجة. */
(function(){
  'use strict';
  var G = window.GDEEP = window.GDEEP || {};
  var NETZ = window.NETZ || {chapters:[], lessons:{}};
  var CH = {};
  for (var i=0;i<NETZ.chapters.length;i++) CH[NETZ.chapters[i].id] = NETZ.chapters[i];
  function label(id){ var c=CH[id]; return c ? ('Netzwerk neu '+c.lvl+' — Kapitel '+c.k+' ('+c.t+')') : ''; }
  function refFor(L){
    var m = NETZ.lessons[L]; if(!m || !m.ch || !m.ch.length) return '';
    var out=[]; for(var j=0;j<m.ch.length;j++){ var s=label(m.ch[j]); if(s) out.push(s); }
    return out.join(' · ');
  }
  function addRef(obj, L){
    if(!obj || typeof obj.ref!=='string' || !obj.ref) return;
    var r=refFor(L); if(!r) return;
    if(obj.ref.indexOf('Netzwerk neu')>=0) return;
    obj.ref = obj.ref + ' · ' + r;
  }
  function keepOldDrills(L, e){
    var old = (window.DRILL||{})[L];
    if(!Array.isArray(old) || !old.length) return e;
    var seen={}; e.ex.forEach(function(x){ seen[x.q]=1; });
    var extra=[];
    old.forEach(function(x){
      if(!x || !x.q || seen[x.q]) return;
      if(!Array.isArray(x.o) || !x.o.length || typeof x.a!=='number') return;
      extra.push({pt:'تمارين الدرس', type:x.type||'اختيار', q:x.q, o:x.o, a:x.a, why:x.why||''});
    });
    if(extra.length) e.ex = extra.concat(e.ex);
    return e;
  }
  var NEW = {};
window.NETZ_G = window.NETZ_G || {};
window.NETZ_G[28] = {
de: 'Adjektive nach dem unbestimmten Artikel · das Verb werden',
t: 'الصفة بعد ein/eine — و«يبقى» بالفعل werden',
ref: 'Netzwerk neu A2 — Kapitel 6 (Adjektive nach dem unbestimmten Artikel, werden)',
why:[
'لما تحط صفة قبل الاسم في الألماني، الصفة بتاخد نهاية. النهاية مش مزاج: بتتحدد بتلات حاجات — الأداة اللي قبلها، وجنس الاسم، وحالته في الجملة. المشكلة مع أدوات النكرة إن الأداة نفسها مش بتوضّح الجنس، فالصفة هي اللي بتحمل العلامة، والأمثلة في الجدول تحت.',
'القاعدة اللي بتمشي عليها: لو الأداة مش موضّحة الجنس، الصفة بتاخد العلامة القوية: للمذكر، وللمحايد، وللمؤنث. ولو الأداة موضّحة، الصفة بتاخد نهاية قصيرة بس. وفي حالة المفعول المباشر المذكر بيتغير الحرف لوحده، فيبقى النهاية الطويلة.',
'الجزء التاني من الدرس فعل «يبقى». تصريفه شاذ شوية وبيتعلم بالسمع. مع الصفة بيقول إن الحاجة بتتغير، ومع المهنة بيقول إن حد بقى حاجة، ومع المصدر بيبني المستقبل.',
'خد بالك من الفرق: «يكون» بتقول حالة ثابتة، و«يبقى» بتقول تغيّر. الجو حلو حاجة، والجو بيتحسن حاجة تانية. ولو عايز المستقبل، بتجمع الاتنين: هيبقى + صفة.'
],
tables:[
 {t:'أمثلة — الصفة بعد أداة النكرة، وفعل يبقى', note:'الألماني على الشمال والمعنى على اليمين', head:['الألماني','المعنى'],
  rows:[
['ein guter Plan','خطة كويسة (مذكر)'],
['eine gute Idee','فكرة كويسة (مؤنث)'],
['ein gutes Buch','كتاب كويس (محايد)'],
['einen guten Job','وظيفة كويسة (مفعول مذكر)'],
['Das Wetter wird besser.','الجو بيتحسن'],
['Ich werde Fachinformatiker.','هبقى فني معلومات'],
['Ich werde nach Berlin fliegen.','هسافر برلين (مستقبل)']
]},
  {t:'الصفة بعد ein/eine: الجدول كامل', note:'الفكرة: الصفة بتشيل العلامة اللي الـArtikel مش شايلها', head:['','مذكر','مؤنث','محايد','جمع'],
  rows:[['Nominativ','ein guter Mann','eine gute Frau','ein gutes Kind','keine guten Leute'],['Akkusativ','einen guten Mann','eine gute Frau','ein gutes Kind','keine guten Leute'],['Dativ','einem guten Mann','einer guten Frau','einem guten Kind','keinen guten Leuten']]},
 {t:'تصريف werden', note:'شبه الأفعال الشاذة القديمة، احفظها بالسمع', head:['الضمير','werden','مثال'],
  rows:[['ich','werde','Ich werde Lehrer.'],['du','wirst','Du wirst besser.'],['er/sie/es','wird','Das Wetter wird kalt.'],['wir','werden','Wir werden fertig.'],['ihr','werdet','Ihr werdet müde.'],['sie/Sie','werden','Sie werden Ärzte.']]},
 {t:'sein ولا werden؟', note:'حالة ثابتة مقابل تغيّر', head:['sein (حالة)','werden (تغيّر)'],
  rows:[['Ich bin müde.','Ich werde müde. (بدأت أتعب)'],['Das Wetter ist schön.','Das Wetter wird schön. (بيتحسن)'],['Er ist Lehrer.','Er wird Lehrer. (بيبقى)'],['Die Wohnung ist teuer.','Die Wohnung wird teuer. (بتغلى)']]}
],
verbs: [
 {t:'١٢ صفة مع الاسم بعد ein', note:'نفس الصفة، والنهاية بتتغير مع الجنس', head:['الصفة','مذكر (Nom)','مؤنث (Nom)','محايد (Nom)'],
  rows:[['gut','ein guter Plan','eine gute Idee','ein gutes Buch'],['neu','ein neuer Job','eine neue Wohnung','ein neues Handy'],['alt','ein alter Freund','eine alte Schule','ein altes Auto'],['groß','ein großer Raum','eine große Stadt','ein großes Haus'],['klein','ein kleiner Fehler','eine kleine Küche','ein kleines Zimmer'],['schnell','ein schneller Zug','eine schnelle Antwort','ein schnelles Auto'],['billig','ein billiger Flug','eine billige Wohnung','ein billiges Ticket'],['teuer','ein teurer Kurs','eine teure Jacke','ein teures Hotel'],['wichtig','ein wichtiger Termin','eine wichtige Frage','ein wichtiges Dokument'],['schwer','ein schwerer Test','eine schwere Aufgabe','ein schweres Wort'],['ruhig','ein ruhiger Ort','eine ruhige Straße','ein ruhiges Zimmer'],['freundlich','ein freundlicher Kollege','eine freundliche Frau','ein freundliches Team']]}
],
mistakes: [
 {wrong:'ein gute Mann', right:'ein guter Mann', why:'ein مش بتوضح الجنس، فالصفة لازم تشيل العلامة: -er للمذكر.'},
 {wrong:'eine gutes Kind', right:'ein gutes Kind', why:'Kind محايد → ein، والصفة -es. «eine» للمؤنث بس.'},
 {wrong:'Ich habe einen gute Plan.', right:'Ich habe einen guten Plan.', why:'في الـAkkusativ المذكر بعد einen، الصفة -en دايمًا.'},
 {wrong:'Das Wetter ist besser geworden? (خطأ في الاستخدام)', right:'Das Wetter wird besser.', why:'«بيتحسن» = wird + صفة. ist besser = «أحسن» حالة ثابتة.'},
 {wrong:'Ich werde ein Lehrer.', right:'Ich werde Lehrer.', why:'مع المهنة بعد werden مفيش Artikel: Ich werde Lehrer.'},
 {wrong:'Du wird müde.', right:'Du wirst müde.', why:'du + werden = wirst، مش wird.'}
],
ex: [
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Das ist ein ___ Plan.', o:['guter','gute','gutes'], a:0, why:'Plan مذكر، بعد ein → الصفة -er.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Das ist eine ___ Idee.', o:['gute','guter','gutes'], a:0, why:'Idee مؤنث، بعد eine → -e.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich habe ein ___ Handy gekauft.', o:['neues','neue','neuer'], a:0, why:'Handy محايد، وفي الـAkkusativ المحايد ما بيتغيرش: -es.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich suche einen ___ Job.', o:['neuen','neuer','neues'], a:0, why:'Akkusativ مذكر بعد einen → -en.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Er wohnt in einer ___ Wohnung.', o:['kleinen','kleine','kleiner'], a:0, why:'Dativ مؤنث بعد einer → -en.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Wir sprechen mit einem ___ Kollegen.', o:['netten','nette','netter'], a:0, why:'Dativ مذكر → -en.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Das Wetter ___ morgen besser.', o:['wird','werde','wirst'], a:0, why:'das Wetter → er/sie/es → wird.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich ___ nächstes Jahr nach Deutschland fliegen.', o:['werde','wird','werden'], a:0, why:'ich + werden = werde، + Infinitiv fliegen للمستقبل.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Du ___ immer besser in Deutsch.', o:['wirst','wird','werde'], a:0, why:'du → wirst.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Nach dem Kurs ___ ich müde.', o:['werde','bin','wird'], a:0, why:'التعب جه بعد الكورس (تغيّر) → werde. «bin müde» حالة ثابتة.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: ein / das / ist / neues / Handy / .', o:['Das ist ein neues Handy.','Das ist ein neue Handy.','Das ist ein neuer Handy.'], a:0, why:'Handy محايد، بعد ein → -es.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: , / ich / werde / nächstes Jahr / Fachinformatiker', o:['Nächstes Jahr werde ich Fachinformatiker.','Nächstes Jahr ich werde Fachinformatiker.','Nächstes Jahr werde Fachinformatiker ich.'], a:0, why:'العنصر الأول (نächstes Jahr) خد المكان الأول، فالفعل werde تاني، ثم الفاعل. ومن غير Artikel قبل المهنة.'}
]};

window.NETZ_G = window.NETZ_G || {};
window.NETZ_G[29] = {
de: 'Nebensätze mit weil und dass · Verbstellung',
t: 'الجمل الوصلية بـ weil و dass — والفعل بيقف في الآخر',
ref: 'Netzwerk neu A2 — Kapitel 1 (Nebensatz mit weil) · Kapitel 3 (Nebensatz mit dass)',
why:[
'لحد دلوقتي كنت بتحط فعل واحد في الجملة، ومكانه معروف: تاني عنصر. لما تعوز تقول السبب، هتحتاج جملتين، والجملة التانية ليها قانون تاني: الفعل بتاعها بيروح آخرها. الألماني بيحطه آخر كلمة في الجملة الوصلية، مش بعد الفاعل زي العربي.',
'فيه أداة تانية بتعمل نفس الترتيب بالظبط، بس وظيفتها مش السبب: هي بتكمّل فعل زي يعتقد، يفتكر، يعرف، يقول، يتمنى، أو تعبير زي «مهم». يعني اللي بعدها هو المحتوى اللي بتفكر فيه أو بتقوله. لو سألت نفسك «ليه؟» يبقى الأولى، ولو سألت «إيه اللي بتفكر فيه؟» يبقى التانية.',
'الفعل في الآخر معناه إن أي حاجة كانت هتتقسم هتتقسم في الآخر برضه: مع الفعل المساعد، المساعد هو آخر كلمة، ومع الماضي التام، المساعد هو الأخير. ولو الجملة الوصلية جت في الأول، الجملة الرئيسية بعد الفاصلة بتبدأ بالفعل على طول، مش بالفاعل.',
'آخر حاجة: الفاصلة قبل الأداتين مش اختيار. هي اللي بتفصل الجملتين، وفي الامتحان غيابها غلط حتى لو الكلمات كلها صح.'
],
tables:[
  {t:'أمثلة — السبب والمحتوى', note:'لاحظ مكان الفعل في كل جملة', head:['الألماني','المعنى'],
  rows:[
['Ich komme nicht, weil ich müde bin.','مش جاي عشان أنا تعبان'],
['Ich glaube, dass er Recht hat.','بفكر إنه معاه حق'],
['Weil ich müde bin, gehe ich schlafen.','عشان تعبان، هنام'],
['Er sagt, dass er morgen kommt.','بيقول إنه جاي بكرة'],
['Ich lerne Deutsch, weil ich in Deutschland arbeiten will.','بتعلم ألماني عشان عايز أشتغل في ألمانيا']
]},
  {t:'مكان الفعل: جملة عادية مقابل جملة وصلية', note:'شوف اللي بيحصل للفعل في التلات حالات', head:['الجملة','الفعل فين'],
  rows:[['Ich komme heute nicht.','komme = تاني عنصر'],['Ich komme heute nicht, weil ich krank bin.','bin = آخر الكلمة'],['Weil ich krank bin, komme ich heute nicht.','bin آخر الجملة الوصلية، وkomme بعد الفاصلة'],['Ich glaube, dass er Recht hat.','hat = آخر الكلمة']]},
 {t:'weil ولا dass ولا denn ولا deshalb؟', note:'الأربعة معناهم قريب، والفرق في ترتيب الكلمات', head:['الكلمة','معناها','الترتيب'],
  rows:[['weil','عشان / لأن','الفعل في آخر الجملة الوصلية'],['dass','إنّ','الفعل في آخر الجملة الوصلية'],['denn','لأن (تأكيد)','ترتيب عادي: فاعل + فعل'],['deshalb','عشان كده','الفعل بعدها على طول: Deshalb komme ich nicht.']]},
 {t:'أفعال وتعبيرات بتاخد dass', note:'لو الفعل من دول جه، اللي بعده جملة بـdass', head:['الألماني','بالعربي','مثال'],
  rows:[['glauben','يعتقد','Ich glaube, dass es stimmt.'],['denken','يفتكر','Ich denke, dass er kommt.'],['wissen','يعرف','Ich weiß, dass du recht hast.'],['sagen','يقول','Er sagt, dass er keine Zeit hat.'],['hoffen','يتمنى','Ich hoffe, dass du kommst.'],['finden','شايف/يرى','Ich finde, dass das gut ist.'],['wichtig sein','مهم','Es ist wichtig, dass du übst.'],['sicher sein','متأكد','Ich bin sicher, dass sie kommt.']]}
],
verbs: [
 {t:'عشرة أفعال بتظهر كتير جوه الجملة الوصلية', note:'الفعل بيتصرّف عادي، بس مكانه آخر الجملة', head:['الفعل','جوه weil','جوه dass'],
  rows:[['sein','…, weil ich müde bin','…, dass ich müde bin'],['haben','…, weil er Zeit hat','…, dass er Zeit hat'],['kommen','…, weil sie später kommt','…, dass sie später kommt'],['arbeiten','…, weil ich viel arbeite','…, dass ich viel arbeite'],['wohnen','…, weil wir in Kairo wohnen','…, dass wir in Kairo wohnen'],['lernen','…, weil du Deutsch lernst','…, dass du Deutsch lernst'],['brauchen','…, weil ich Hilfe brauche','…, dass ich Hilfe brauche'],['können','…, weil ich nicht kommen kann','…, dass ich nicht kommen kann'],['müssen','…, weil wir früh los müssen','…, dass wir früh los müssen'],['verpassen','…, weil er den Bus verpasst hat','…, dass er den Bus verpasst hat']]}
],
mistakes: [
 {wrong:'Ich komme nicht, weil ich bin müde.', right:'Ich komme nicht, weil ich müde bin.', why:'بعد weil الفعل بيتنقل لآخر الجملة. «ich bin müde» ترتيب الجملة الرئيسية، وweil مش بتقبله.'},
 {wrong:'Ich glaube, dass er hat Recht.', right:'Ich glaube, dass er Recht hat.', why:'dass بتعمل نفس الحكاية: hat آخر كلمة في الجملة الوصلية.'},
 {wrong:'Weil ich müde bin, ich gehe schlafen.', right:'Weil ich müde bin, gehe ich schlafen.', why:'لما الجملة الوصلية تبدأ الكلام، الجملة الرئيسية بعد الفاصلة بتبدأ بالفعل مش بالفاعل.'},
 {wrong:'Ich bleibe zu Hause, denn ich müde bin.', right:'Ich bleibe zu Hause, denn ich bin müde.', why:'denn بتحافظ على الترتيب العادي: فاعل ثم فعل. اللي بيقلب الترتيب هو weil/dass بس.'},
 {wrong:'Deshalb ich lerne Deutsch.', right:'Deshalb lerne ich Deutsch.', why:'deshalb زي أي عنصر في أول الجملة: الفعل بياخد المكان التاني، يعني بعدها على طول.'},
 {wrong:'Ich komme nicht weil ich müde bin.', right:'Ich komme nicht, weil ich müde bin.', why:'الفاصلة قبل weil مش زينة؛ بيفصل بين الجملتين، وفي الامتحان غيابها غلط.'}
],
ex: [
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich komme heute nicht, weil ich krank ___ .', o:['bin','ist','sein'], a:0, why:'weil + الفاعل ich + الفعل في الآخر: bin.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Er sagt, dass er morgen ___ .', o:['kommt','kommen','komme'], a:0, why:'dass + er، والفعل بتاع er بياخد -t: kommt.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ ich müde bin, gehe ich früh ins Bett.', o:['Weil','Denn','Deshalb'], a:0, why:'بعدها bin في الآخر، يعني جملة وصلية: weil. وdenn/deshalb بيجيبوا ترتيب عادي.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich lerne Deutsch, ___ ich in Deutschland arbeiten will.', o:['weil','denn','deshalb'], a:0, why:'will في آخر الجملة، فالرابط لازم يكون weil.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich habe keine Zeit, denn ich ___ arbeiten.', o:['muss','müssen','musst'], a:0, why:'denn ترتيب عادي: ich muss، مش «muss ich» ولا مصدر لوحده.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Sie glaubt, ___ sie die Prüfung besteht.', o:['dass','weil','denn'], a:0, why:'glauben بتاخد dass، والـbesteht في الآخر زي ما dass بتطلب.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich weiß, dass du heute ___ .', o:['kommst','komm','kommen'], a:0, why:'du بياخد -st: kommst، وفي الآخر بسبب dass.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Weil es heute regnet, ___ wir zu Hause.', o:['bleiben','bleiben wir','wir bleiben'], a:0, why:'الجملة الرئيسية بعد الفاصلة بتبدأ بالفعل: bleiben wir. «wir bleiben» ترتيب غلط بعد جملة وصلية.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Er ist zu spät gekommen, weil er den Bus ___ .', o:['verpasst hat','hat verpasst','verpasst'], a:0, why:'Perfekt جوه weil: Partizip الأول وhat في الآخر.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich finde, dass das eine gute Idee ___ .', o:['ist','sein','bist'], a:0, why:'das مفرد → ist، وفي آخر الجملة الوصلية.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: kann / ich / weil / heute / arbeiten / muss / , / nicht / kommen', o:['Ich kann nicht kommen, weil ich heute arbeiten muss.','Ich kann nicht kommen, weil ich muss heute arbeiten.','Weil ich heute arbeiten muss, ich kann nicht kommen.'], a:0, why:'weil خدت الفعل muss لآخرها، والجملة الرئيسية فضلت بترتيبها: الفعل kann تاني عنصر.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: es / wichtig / ist / , / dass / jeden Tag / du / übst', o:['Es ist wichtig, dass du jeden Tag übst.','Es ist wichtig, dass du übst jeden Tag.','Es ist wichtig, du dass jeden Tag übst.'], a:0, why:'dass + فاعل du + باقي الكلام + الفعل übst في الآخر.'}
]};

window.NETZ_G = window.NETZ_G || {};
window.NETZ_G[30] = {
de: 'Nebensatz mit wenn · reflexive Verben',
t: 'wenn الشرطية والأفعال اللي بترجع على صاحبها (sich)',
ref: 'Netzwerk neu A2 — Kapitel 4 (Nebensatz mit wenn, reflexive Verben)',
why:[
'أداة «لما» اللي بتتكرر أو «لو» اللي لسه محصلش بتعمل نفس حكاية الفعل في الآخر. ولو جت في أول الجملة، الجملة التانية بتبدأ بالفعل. الفرق بينها وبين أداة الماضي إن دي للمرة الواحدة اللي عدّت، والتانية للمتكرر والمستقبل والشرط.',
'تاني حاجة في الدرس: أفعال بترجع على صاحبها. العربي بيقول «أنا مبسوط» من غير فعل، فالمتعلم بيدور على كلمة واحدة. الألماني محتاج فعل + ضمير انعكاسي، والضمير بيتغير مع الفاعل، والفعل نفسه بيتصرّف زي أي فعل عادي.',
'فيه أفعال ضميرها في حالة المفعول غير المباشر مش المباشر، ودي اللي بتتلخبط: غسل الإيدين، نظّف السنان، شاف حاجة لنفسه. القاعدة السريعة: لو فيه مفعول تاني في الجملة، الضمير يبقى في الحالة غير المباشرة.',
'أشهر أفعال بتحتاجها كل يوم: يفرح، يتضايق، يهتم بـ، يفتكر، يتقابل مع، يحس، يستعجل، يرتاح، يسجّل نفسه، يقرر. بعضها بياخد حرف جر ثابت، والحرف ده بيتحفظ مع الفعل نفسه.'
],
tables:[
  {t:'أمثلة — الشرط والأفعال اللي بترجع على صاحبها', note:'كل جملة ومعناها', head:['الألماني','المعنى'],
  rows:[
['Wenn es regnet, bleiben wir zu Hause.','لما بتمطر، بنقعد في البيت'],
['Ich freue mich auf den Urlaub.','مستني الأجازة بفارغ الصبر'],
['Er interessiert sich für Fußball.','مهتم بكورة القدم'],
['Ich wasche mir die Hände.','بغسل إيديا'],
['Sie ärgert sich über den Lärm.','متضايقة من الدوشة'],
['Wenn du müde bist, geh ins Bett.','لو تعبان، روح نام']
]},
  {t:'wenn: الترتيب في الحالتين', note:'نفس قانون weil بالظبط', head:['الجملة','الفعل فين'],
  rows:[['Wenn es regnet, bleiben wir zu Hause.','regnet آخر الجملة الوصلية، bleiben بعد الفاصلة'],['Ich rufe dich an, wenn ich ankomme.','ankomme آخر الجملة (وankommen فعل منفصل: an + komme)'],['Wenn du müde bist, geh ins Bett.','bist آخر الجملة، وgeh أمر بعد الفاصلة']]},
 {t:'الضمير الانعكاسي مع كل فاعل', note:'الشكلين: Akkusativ (الأساسي) وDativ (لما فيه مفعول تاني)', head:['الفاعل','Akkusativ','Dativ','مثال'],
  rows:[['ich','mich','mir','Ich freue mich. / Ich wasche mir die Hände.'],['du','dich','dir','Du freust dich. / Du putzt dir die Zähne.'],['er/sie/es','sich','sich','Er freut sich. / Er wäscht sich die Hände.'],['wir','uns','uns','Wir freuen uns.'],['ihr','euch','euch','Ihr freut euch.'],['sie/Sie','sich','sich','Sie freuen sich.']]},
 {t:'أفعال انعكاسية بحرف جر ثابت', note:'الحرف والـKasus جزء من الفعل — احفظهم مع بعض', head:['الفعل','الحرف','مثال'],
  rows:[['sich freuen','über + Akk (حاجة حصلت) / auf + Akk (حاجة جاية)','Ich freue mich über das Geschenk. / Ich freue mich auf den Urlaub.'],['sich ärgern','über + Akk','Sie ärgert sich über den Lärm.'],['sich interessieren','für + Akk','Er interessiert sich für Fußball.'],['sich erinnern','an + Akk','Ich erinnere mich an meinen Lehrer.'],['sich treffen','mit + Dativ','Ich treffe mich mit Ali.'],['sich entscheiden','für + Akk','Wir entscheiden uns für das blaue Auto.'],['sich anmelden','für + Akk / bei + Dativ','Ich melde mich für den Kurs an.'],['sich beschweren','über + Akk / bei + Dativ','Er beschwert sich beim Chef über die Zeit.']]}
],
verbs: [
 {t:'عشرة أفعال انعكاسية بتتصرّف زي أي فعل عادي', note:'النهاية هي اللي بتتغير، والـsich بيتغير معاها', head:['المصدر','ich','du','er/sie/es'],
  rows:[['sich freuen','freue mich','freust dich','freut sich'],['sich ärgern','ärgere mich','ärgerst dich','ärgert sich'],['sich fühlen','fühle mich','fühlst dich','fühlt sich'],['sich beeilen','beeile mich','beeilst dich','beeilt sich'],['sich ausruhen','ruhe mich aus','ruhst dich aus','ruht sich aus'],['sich anmelden','melde mich an','meldest dich an','meldet sich an'],['sich entscheiden','entscheide mich','entscheidest dich','entscheidet sich'],['sich erinnern','erinnere mich','erinnerst dich','erinnert sich'],['sich interessieren','interessiere mich','interessierst dich','interessiert sich'],['sich treffen','treffe mich','triffst dich','trifft sich']]}
],
mistakes: [
 {wrong:'Wenn ich bin müde, ich gehe schlafen.', right:'Wenn ich müde bin, gehe ich schlafen.', why:'wenn بتاخد الفعل لآخر الجملة الوصلية، والجملة التانية بعد الفاصلة بتبدأ بالفعل.'},
 {wrong:'Ich interessiere für Musik.', right:'Ich interessiere mich für Musik.', why:'interessieren فعل انعكاسي: لازم sich (هنا mich) قبل für.'},
 {wrong:'Sie ärgert über den Lärm.', right:'Sie ärgert sich über den Lärm.', why:'ärgern بترجع على صاحبها: sich. من غيرها الفعل بيبقى ناقص.'},
 {wrong:'Ich wasche mich die Hände.', right:'Ich wasche mir die Hände.', why:'فيه مفعول تاني (die Hände)، فالـsich يبقى Dativ: mir.'},
 {wrong:'Ich erinnere mich an mein Lehrer.', right:'Ich erinnere mich an meinen Lehrer.', why:'an بتاخد Akkusativ: meinen Lehrer مش mein Lehrer.'},
 {wrong:'Wenn du kommst, ich freue mich.', right:'Wenn du kommst, freue ich mich.', why:'بعد الجملة الوصلية الفعل الأول: freue ich mich.'}
],
ex: [
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ es regnet, bleiben wir zu Hause.', o:['Wenn','Weil','Dass'], a:0, why:'شرط متكرر (لما بتمطر) → wenn، والفعل regnet في الآخر.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich freue ___ auf den Urlaub.', o:['mich','mir','dich'], a:0, why:'sich freuen auf: الضمير في الـAkkusativ، ومع ich يبقى mich.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Er interessiert ___ für Fußball.', o:['sich','ihn','ihm'], a:0, why:'الفاعل er → الضمير الانعكاسي sich.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Wir ärgern ___ über das Wetter.', o:['uns','sich','euch'], a:0, why:'wir → uns.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Wenn ich Zeit ___ , lese ich.', o:['habe','hat','haben'], a:0, why:'ich + haben = habe، وفي آخر الجملة الوصلية.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich fühle ___ heute nicht gut.', o:['mich','mir','sich'], a:0, why:'sich fühlen + Akkusativ، ومع ich يبقى mich.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Du musst ___ beeilen.', o:['dich','dir','sich'], a:0, why:'sich beeilen + Akkusativ، ومع du يبقى dich.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Sie erinnert ___ an ihre Schule.', o:['sich','ihr','sie'], a:0, why:'الفاعل sie (هي) → sich، وبعدها an + Akkusativ.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich wasche ___ die Hände.', o:['mir','mich','sich'], a:0, why:'فيه مفعول تاني (die Hände)، فالضمير الانعكاسي Dativ: mir.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Wenn du müde ___ , geh ins Bett.', o:['bist','bist du','sein'], a:0, why:'du + sein = bist، وbist آخر الجملة الوصلية.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: , / wenn / ich / ankomme / dich / rufe / an / ich', o:['Ich rufe dich an, wenn ich ankomme.','Ich rufe dich an, wenn ich komme an.','Wenn ich ankomme, ich rufe dich an.'], a:0, why:'الفعل المنفصل ankommen: an في آخر الجملة الوصلية وkomme قبلها.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: , / wir / wenn / uns / haben / Zeit / treffen / wir', o:['Wenn wir Zeit haben, treffen wir uns.','Wenn wir haben Zeit, wir treffen uns.','Wenn wir Zeit haben, wir treffen uns.'], a:0, why:'haben آخر الجملة الوصلية، وبعد الفاصلة الفعل treffen الأول ثم wir ثم uns.'}
]};

window.NETZ_G = window.NETZ_G || {};
window.NETZ_G[31] = {
de: 'Verben mit Präposition · W-Fragen mit Präposition (worauf, auf wen)',
t: 'الأفعال اللي بتيجي بحرف جر — وإزاي تسأل عنها',
ref: 'Netzwerk neu A2 — Kapitel 11 (Verben mit Präposition, W-Fragen mit Präposition)',
why:[
'فيه أفعال الحرف اللي بعدها جزء منها. العربي بيقول «بستنى الأتوبيس» من غير حرف، والألماني لازم يحط حرف. مفيش منطق تترجمه، فيه اتفاق. عشان كده كل فعل من دول بيتحفظ كوحدة واحدة مع حرفه.',
'الحرف هو اللي بيحدد حالة الاسم، مش الفعل. أكتر الأفعال دي بتاخد المفعول المباشر، وفيه حروف بتيجي مع الحالة غير المباشرة بطبيعتها. يعني لما تحفظ الفعل، احفظ معاه الحرف والحالة.',
'السؤال عن الحاجة اللي بعد الحرف ليه شكلين: لو اللي بتسأل عنه حاجة، بتدمج الحرف مع أداة السؤال في كلمة واحدة؛ ولو شخص، الحرف بيفضل لوحده والضمير بييجي بعده. الأمثلة في الجدول تحت.',
'نفس الحكاية في الجملة الوصلية، والفعل بيروح الآخر زي أي جملة وصلية. وفيه كلمات مركبة بترجع على حاجة اتقالت قبل كده، وبتحتاجها كتير في الكلام اليومي والإيميلات.'
],
tables:[
 {t:'أمثلة — الفعل وحرفه، والسؤال عنهم', note:'الحرف جزء من الفعل مش زينة', head:['الألماني','المعنى'],
  rows:[
['Ich warte auf den Bus.','بستنى الأتوبيس'],
['Wir sprechen über den Film.','بنتكلم عن الفيلم'],
['Er hat Angst vor der Prüfung.','خايف من الامتحان'],
['Worauf wartest du?','بتستنى إيه؟'],
['Auf wen wartest du?','بتستنى مين؟'],
['Ich nehme am Kurs teil.','بشارك في الكورس']
]},
  {t:'أشهر ١٢ فعل بحرف جر ثابت', note:'الحرف والحالة جزء من الفعل', head:['الفعل','الحرف + الحالة','مثال'],
  rows:[['warten','auf + Akk','Ich warte auf den Bus.'],['denken','an + Akk','Ich denke oft an meine Familie.'],['sprechen','über + Akk / von + Dativ','Wir sprechen über den Film.'],['sich freuen','über + Akk / auf + Akk','Ich freue mich auf das Wochenende.'],['Angst haben','vor + Dativ','Er hat Angst vor der Prüfung.'],['bitten','um + Akk','Sie bittet um Hilfe.'],['teilnehmen','an + Dativ','Ich nehme am Kurs teil.'],['sich bewerben','um + Akk / bei + Dativ','Er bewirbt sich um die Stelle.'],['sich beschäftigen','mit + Dativ','Sie beschäftigt sich mit Musik.'],['gehören','zu + Dativ','Das gehört zu meiner Arbeit.'],['abhängen','von + Dativ','Das hängt vom Wetter ab.'],['sich interessieren','für + Akk','Ich interessiere mich für Technik.']]},
 {t:'السؤال: حاجة ولا شخص؟', note:'حاجة = wor- ، شخص = حرف + ضمير', head:['حاجة (Sache)','شخص (Person)','مثال'],
  rows:[['worauf','auf wen','Worauf wartest du? / Auf wen wartest du?'],['woran','an wen','Woran denkst du? / An wen denkst du?'],['womit','mit wem','Womit fährst du? / Mit wem fährst du?'],['wovon','von wem','Wovon sprichst du? / Von wem sprichst du?'],['wofür','für wen','Wofür ist das? / Für wen ist das?'],['worüber','über wen','Worüber lachst du? / Über wen lachst du?']]},
 {t:'da- + حرف: بترجع على حاجة اتقالت', note:'مفيدة جداً في الكلام والكتابة', head:['الكلمة','المعنى','مثال'],
  rows:[['darauf','على كده','Ich warte darauf.'],['daran','فيه / عليه','Ich denke daran.'],['damit','بيه','Ich fahre damit zur Arbeit.'],['dafür','عشان كده','Dafür brauche ich Zeit.'],['davon','منه','Ich habe davon gehört.'],['darüber','عنه','Wir sprechen darüber.']]}
],
verbs: [
 {t:'١٢ فعل بحرفهم في جملة كاملة', note:'الضمير في الجملة بيتحدد حسب اللي بتحكي عنه', head:['الفعل','مع ich','مع du'],
  rows:[['warten auf','warte auf','wartest auf'],['denken an','denke an','denkst an'],['sprechen über','spreche über','sprichst über'],['sich freuen auf','freue mich auf','freust dich auf'],['Angst haben vor','habe Angst vor','hast Angst vor'],['bitten um','bitte um','bittest um'],['teilnehmen an','nehme teil an','nimmst teil an'],['sich bewerben um','bewerbe mich um','bewirbst dich um'],['sich beschäftigen mit','beschäftige mich mit','beschäftigst dich mit'],['gehören zu','gehöre zu','gehörst zu'],['abhängen von','hänge ab von','hängst ab von'],['sich interessieren für','interessiere mich für','interessierst dich für']]}
],
mistakes: [
 {wrong:'Ich warte den Bus.', right:'Ich warte auf den Bus.', why:'warten بتيجي دايمًا بـauf + Akkusativ. من غير الحرف الفعل ناقص.'},
 {wrong:'Ich denke über meine Familie.', right:'Ich denke an meine Familie.', why:'denken an = يفكر في (حد/حاجة). über بتيجي مع sprechen/nachdenken في سياق تاني.'},
 {wrong:'Auf was wartest du?', right:'Worauf wartest du?', why:'السؤال عن حاجة بيدمج الحرف مع wo-: worauf. «auf was» كلام شوارع مش امتحان.'},
 {wrong:'Ich freue mich für den Urlaub.', right:'Ich freue mich auf den Urlaub.', why:'sich freuen auf + Akk للحاجة الجاية. für هنا غلط.'},
 {wrong:'Ich nehme an dem Kurs.', right:'Ich nehme an dem Kurs teil.', why:'teilnehmen فعل منفصل: teil في الآخر. وan + Dativ.'},
 {wrong:'Worauf wartest du auf Ali?', right:'Auf wen wartest du?', why:'لو اللي بتسأل عنه شخص، الحرف بيفضل لوحده والضمير بعده: auf wen. مفيش worauf مع شخص.'}
],
ex: [
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich warte ___ den Bus.', o:['auf','für','an'], a:0, why:'warten auf + Akkusativ.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Wir sprechen ___ den neuen Film.', o:['über','auf','von'], a:0, why:'sprechen über + Akk = يتكلم عن. (von + Dativ برضه صح بس المعنى «من غير تفصيل».)'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Sie hat Angst ___ der Prüfung.', o:['vor','von','für'], a:0, why:'Angst haben vor + Dativ: vor der Prüfung.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich nehme ___ Kurs teil.', o:['am','an den','im'], a:0, why:'teilnehmen an + Dativ، وan + dem = am.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ wartest du? — Auf den Zug.', o:['Worauf','Auf wen','Wofür'], a:0, why:'الرد على حاجة (den Zug) → worauf. الشخص بياخد auf wen.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ denkst du? — An meinen Bruder.', o:['An wen','Woran','Womit'], a:0, why:'الرد شخص (meinen Bruder) → an wen.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich interessiere mich ___ Technik.', o:['für','auf','über'], a:0, why:'sich interessieren für + Akk.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Das hängt ___ Wetter ab.', o:['vom','von der','aus dem'], a:0, why:'abhängen von + Dativ، وvon + dem = vom.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich weiß nicht, ___ er wartet.', o:['worauf','auf was','auf wen'], a:0, why:'جملة وصلية والسؤال عن حاجة: worauf، والفعل wartet في الآخر.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Er bewirbt sich ___ die Stelle.', o:['um','für','auf'], a:0, why:'sich bewerben um + Akk (على وظيفة).'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: mich / für / interessiere / ich / Musik / .', o:['Ich interessiere mich für Musik.','Ich interessiere für mich Musik.','Ich mich interessiere für Musik.'], a:0, why:'sich interessieren für: الفعل تاني عنصر، والـmich بعده، ثم für + Akk.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: nicht / ich / weiß / , / er / worauf / wartet', o:['Ich weiß nicht, worauf er wartet.','Ich weiß nicht, worauf wartet er.','Ich nicht weiß, worauf er wartet.'], a:0, why:'الجملة الوصلية بتاخد الفعل في الآخر: worauf er wartet.'}
]};

window.NETZ_G = window.NETZ_G || {};
window.NETZ_G[33] = {
de: 'Relativsätze im Nominativ und Akkusativ · Indefinitpronomen (man, jemand, alles …)',
t: 'جملة الوصل اللي بتوصف اسم — والضمائر المطاطة',
ref: 'Netzwerk neu A2 — Kapitel 12 (Relativsätze im Nominativ und Akkusativ, Indefinitpronomen)',
why:[
'عشان توصف اسم من غير ما تعمل جملة جديدة، الألماني بيحط جملة وراه بتبدأ بضمير وصل. الضمير ده شبه أداة التعريف، بس بيفرق في حاجة واحدة: بياخد الحالة اللي يستحقها جوه الجملة الوصلية، مش حالة الاسم اللي قبله.',
'شكله في حالة الفاعل أربع صور حسب الجنس والعدد، وفي حالة المفعول المباشر بيتغير واحد بس. عشان كده أهم حاجة تسأل نفسك سؤال واحد: مين اللي بيعمل الفعل جوه الجملة الوصلية؟ لو الضمير هو الفاعل، يبقى شكله الفاعلي، ولو الفعل واقع عليه، يبقى شكل المفعول.',
'الترتيب زي أي جملة وصلية: الفعل في الآخر، وفاصلة قبل الضمير، وفاصلة تانية بعد الجملة لو جت في نص الكلام.',
'الجزء التاني ضمائر بتتكلم عن حاجة غير محددة: «الواحد» أو «الناس»، و«حد»، و«محد»، و«كل حاجة»، و«حاجة»، و«ولا حاجة». وكلهم بيعاملوا معاملة المفرد في الفعل.'
],
tables:[
 {t:'أمثلة — جملة الوصل والضمائر العامة', note:'شوف الضمير وحالته', head:['الألماني','المعنى'],
  rows:[
['Das ist der Mann, der hier arbeitet.','ده الراجل اللي بيشتغل هنا'],
['Das ist der Mann, den ich kenne.','ده الراجل اللي أنا أعرفه'],
['Die Frau, die neben mir wohnt, ist Ärztin.','الست اللي ساكنة جنبي دكتورة'],
['Das Buch, das ich lese, ist gut.','الكتاب اللي بقراه كويس'],
['In Deutschland trinkt man viel Kaffee.','في ألمانيا الناس بتشرب قهوة كتير'],
['Nichts funktioniert.','ولا حاجة شغالة']
]},
  {t:'ضمير الوصل: Nominativ وAkkusativ', note:'der بيتغير لـden في الـAkkusativ، والباقي ثابت', head:['الجنس','Nominativ','Akkusativ','مثال'],
  rows:[['مذكر','der','den','Der Mann, den ich kenne, ist Lehrer.'],['مؤنث','die','die','Die Frau, die hier arbeitet, ist Ärztin.'],['محايد','das','das','Das Buch, das ich lese, ist gut.'],['جمع','die','die','Die Leute, die ich treffe, sind nett.']]},
 {t:'إزاي تختار؟ سؤال واحد', note:'شوف وظيفة الضمير جوه الجملة الوصلية', head:['الجملة الوصلية','الضمير','ليه'],
  rows:[['…, der hier arbeitet','der','الضمير هو اللي بيعمل arbeitet → Nominativ'],['…, den ich kenne','den','أنا بعرفه → مفعول → Akkusativ'],['…, die ich anrufe','die','أنا برن عليها → مفعول مؤنث'],['…, das mir gehört','das','هو اللي بيخصني → فاعل محايد']]},
 {t:'الضمائر غير المحددة', note:'كلها بتاخد فعل مفرد', head:['الضمير','المعنى','مثال'],
  rows:[['man','الواحد / الناس','In Deutschland trinkt man viel Kaffee.'],['jemand','حد','Jemand hat angerufen.'],['niemand','محد','Niemand ist hier.'],['alles','كل حاجة','Alles ist teuer.'],['etwas','حاجة','Ich habe etwas gekauft.'],['nichts','ولا حاجة','Nichts funktioniert.']]}
],
verbs: [
 {t:'أفعال بتظهر كتير جوه جملة الوصل', note:'الفعل بيتصرّف مع الضمير الواصل، ومكانه الآخر', head:['الفعل','مثال (مذكر)','مثال (جمع)'],
  rows:[['arbeiten','der Mann, der hier arbeitet','die Leute, die hier arbeiten'],['kennen','der Mann, den ich kenne','die Leute, die ich kenne'],['treffen','der Freund, den ich treffe','die Freunde, die ich treffe'],['anrufen','der Chef, den ich anrufe','die Kollegen, die ich anrufe'],['helfen','der Kollege, dem ich helfe','die Kollegen, die ich … (Dativ لاحقاً)'],['gehören','das Handy, das mir gehört','die Sachen, die mir gehören'],['kaufen','das Auto, das ich gekauft habe','die Schuhe, die ich gekauft habe'],['wohnen','die Frau, die neben mir wohnt','die Familien, die hier wohnen']]}
],
mistakes: [
 {wrong:'Das ist der Mann, der ich kenne.', right:'Das ist der Mann, den ich kenne.', why:'أنا اللي بعرفه: الضمير مفعول، فيبقى den مش der.'},
 {wrong:'Das ist die Frau, den hier arbeitet.', right:'Das ist die Frau, die hier arbeitet.', why:'مؤنث فاعل → die. den للمذكر المفعول بس.'},
 {wrong:'Das Buch, das ich lese es, ist gut.', right:'Das Buch, das ich lese, ist gut.', why:'الضمير الواصل بديل عن es؛ مش بنكتب الاتنين.'},
 {wrong:'Der Mann, den ich kenne wohnt hier.', right:'Der Mann, den ich kenne, wohnt hier.', why:'الجملة الوصلية محتاجة فاصلة بعدها كمان، مش قبلها بس.'},
 {wrong:'Man sind viele Leute hier.', right:'Man ist viele Leute hier. / Viele Leute sind hier.', why:'man دايمًا مفرد: man ist، man kann، man sagt.'},
 {wrong:'Alles sind gut.', right:'Alles ist gut.', why:'alles/etwas/nichts بيعاملوا معاملة المفرد.'}
],
ex: [
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Das ist der Mann, ___ hier arbeitet.', o:['der','den','die'], a:0, why:'الضمير فاعل جوه الجملة الوصلية (هو اللي بيعمل arbeitet) → der.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Das ist der Mann, ___ ich gestern getroffen habe.', o:['den','der','das'], a:0, why:'أنا اللي قابلته → مفعول مذكر → den.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Die Frau, ___ neben mir wohnt, ist Ärztin.', o:['die','den','der'], a:0, why:'مؤنث فاعل → die.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Das Handy, ___ ich gekauft habe, war teuer.', o:['das','den','dem'], a:0, why:'محايد مفعول → das (المحايد ما بيتغيرش في الـAkkusativ).'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Die Schuhe, ___ hier stehen, sind neu.', o:['die','der','den'], a:0, why:'جمع فاعل → die.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'In Deutschland trinkt ___ viel Kaffee.', o:['man','jemand','alle'], a:0, why:'man = الناس عامةً، وفعلها مفرد: trinkt.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ funktioniert hier. Der Drucker ist kaputt.', o:['Nichts','Niemand','Etwas'], a:0, why:'مفيش حاجة شغالة → nichts (والفعل مفرد).'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich habe ___ für dich gekauft.', o:['etwas','alles','niemand'], a:0, why:'حاجة معينة مش محددة → etwas. niemand شخص ومينفعش مفعول هنا بالشكل ده.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ hat angerufen, aber ich weiß nicht, wer.', o:['Jemand','Etwas','Alles'], a:0, why:'شخص مش معروف → jemand.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Die Kollegen, ___ ich gut kenne, sind nett.', o:['die','den','der'], a:0, why:'جمع + مفعول → die (الجمع ما بيتغيرش).'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: , / das / ich / Buch / gestern / gekauft / habe / ist / gut', o:['Das Buch, das ich gestern gekauft habe, ist gut.','Das Buch, das ich habe gestern gekauft, ist gut.','Das Buch, ich das gestern gekauft habe, ist gut.'], a:0, why:'الضمير الواصل das، والفعل في آخر الجملة الوصلية (gekauft habe).'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: , / der / Mann / den / kenne / ich / wohnt / hier', o:['Der Mann, den ich kenne, wohnt hier.','Der Mann, der ich kenne, wohnt hier.','Der Mann, den ich kenne wohnt hier.'], a:0, why:'den لأن الضمير مفعول، وفاصلة بعد الجملة الوصلية قبل wohnt.'}
]};

window.NETZ_G = window.NETZ_G || {};
window.NETZ_G[34] = {
de: 'Sätze verbinden: deshalb und trotzdem · Verben mit Dativ und Akkusativ',
t: 'deshalb و trotzdem — النتيجة والتناقض',
ref: 'Netzwerk neu A2 — Kapitel 9 (deshalb, trotzdem; Verben mit Dativ und Akkusativ)',
why:[
'لما تحكي حاجة وبعدها نتيجة، الكلمة اللي بتوصلهم هي «عشان كده». ولو الحاجة اللي بعدها عكس المتوقع، الكلمة «برغم كده». الاتنين ليهم نفس السلوك في الترتيب: بيقفوا أول الجملة، والفعل بييجي بعدهم على طول، مش الفاعل.',
'الفرق بينهم وبين أدوات السبب والتناقض التانية مش في المعنى بس، في الشكل: أدوات السبب بتجيب جملة وصلية والفعل في الآخر، والاتنين دول بيجيبوا جملة رئيسية عادية. نفس الفكرة ممكن تتقال بالاتجاهين، ولو مش متأكد: فيه أداة وصلية؟ يبقى الفعل في الآخر. جملة رئيسية؟ يبقى الفعل بعد الكلمة على طول.',
'الجزء التاني: أفعال بتاخد مفعولين، واحد للشخص وواحد للحاجة. الترتيب الطبيعي: الشخص قبل الحاجة. ولو الاتنين ضمائر، ضمير الحاجة بييجي الأول.',
'القاعدة اللي بتنجي في الامتحان: اسم واحد؟ يبقى مفعول مباشر عادي. اسمين؟ الأول للشخص والتاني للحاجة. وفيه ضمير؟ الضمير بيسبق الاسم.'
],
tables:[
 {t:'أمثلة — النتيجة والتناقض، والمفعولين', note:'كل جملة ومعناها', head:['الألماني','المعنى'],
  rows:[
['Ich war krank. Deshalb bin ich zu Hause geblieben.','كنت عيان، عشان كده قعدت في البيت'],
['Es hat geregnet. Trotzdem sind wir gegangen.','كانت بتمطر، وبرغم كده خرجنا'],
['Ich gebe dem Kind das Buch.','بدي الكتاب للطفل'],
['Kannst du mir den Weg zeigen?','تقدر توريني الطريق؟'],
['Ich gebe es ihm.','بديهوله']
]},
  {t:'أربع كلمات، ترتيبين', note:'شوف الفعل بيقف فين بعد كل كلمة', head:['الكلمة','معناها','الترتيب بعدها'],
  rows:[['weil','لأن','جملة وصلية: الفعل في الآخر'],['obwohl','مع إن','جملة وصلية: الفعل في الآخر'],['deshalb','عشان كده','جملة رئيسية: الفعل بعدها على طول'],['trotzdem','برغم كده','جملة رئيسية: الفعل بعدها على طول']]},
 {t:'نفس المعنى من الاتجاهين', note:'الاختيار على حسب اللي تحبه في الكلام', head:['بـweil / obwohl','بـdeshalb / trotzdem'],
  rows:[['Ich blieb zu Hause, weil ich krank war.','Ich war krank. Deshalb blieb ich zu Hause.'],['Ich ging zur Arbeit, obwohl ich krank war.','Ich war krank. Trotzdem ging ich zur Arbeit.'],['Er lernt viel, weil er die Prüfung schaffen will.','Er will die Prüfung schaffen. Deshalb lernt er viel.'],['Sie kam, obwohl sie keine Zeit hatte.','Sie hatte keine Zeit. Trotzdem kam sie.']]},
 {t:'فعل + Dativ + Akkusativ', note:'Dativ = اللي بياخد، Akkusativ = الحاجة', head:['الفعل','مثال','مع ضمير'],
  rows:[['geben','Ich gebe dem Kind das Buch.','Ich gebe es ihm.'],['schenken','Er schenkt seiner Mutter Blumen.','Er schenkt sie ihr.'],['zeigen','Sie zeigt mir den Weg.','Sie zeigt ihn mir.'],['erklären','Der Lehrer erklärt uns die Regel.','Der Lehrer erklärt sie uns.'],['empfehlen','Ich empfehle dir den Film.','Ich empfehle ihn dir.'],['bringen','Er bringt seinem Vater Kaffee.','Er bringt ihn ihm.'],['schicken','Ich schicke der Firma die Rechnung.','Ich schicke sie ihr.'],['leihen','Sie leiht ihrem Freund das Auto.','Sie leiht es ihm.']]}
],
verbs: [
 {t:'أفعال بتيجي بمفعولين', note:'لو نسيت الترتيب، فكر: اللي بياخد الأول', head:['الفعل','المعنى','مع ich'],
  rows:[['geben','يدي','gebe'],['schenken','يهدي','schenke'],['zeigen','يوري','zeige'],['erklären','يشرح','erkläre'],['empfehlen','ينصح بـ','empfehle'],['bringen','يجيب','bringe'],['schicken','يبعت','schicke'],['leihen','يسلّف','leihe'],['erzählen','يحكي','erzähle'],['kaufen','يشتري','kaufe'],['bestellen','يطلب','bestelle'],['anbieten','يعرض','biete an']]}
],
mistakes: [
 {wrong:'Ich war krank, deshalb ich bin zu Hause geblieben.', right:'Ich war krank, deshalb bin ich zu Hause geblieben.', why:'deshalb في أول الجملة، فالفعل بياخد المكان التاني: bin ich.'},
 {wrong:'Deshalb weil ich krank war, blieb ich zu Hause.', right:'Weil ich krank war, blieb ich zu Hause.', why:'deshalb وweil مش بيجوا مع بعض؛ اختار واحد: جملة وصلية (weil) أو نتيجة (deshalb).'},
 {wrong:'Obwohl ich krank war, deshalb blieb ich zu Hause.', right:'Obwohl ich krank war, blieb ich zu Hause.', why:'obwohl لوحدها كفاية، وdeshalb مش بتتحط معاها.'},
 {wrong:'Ich gebe dem Kind den Buch.', right:'Ich gebe dem Kind das Buch.', why:'das Buch محايد، والـAkkusativ المحايد ما بيتغيرش: das مش den.'},
 {wrong:'Ich gebe ihm es.', right:'Ich gebe es ihm.', why:'لو الاتنين ضمائر، الـAkkusativ بيسبق الـDativ: es ihm.'},
 {wrong:'Ich erkläre die Regel ihm.', right:'Ich erkläre ihm die Regel.', why:'لو فيه اسمين، الـDativ بييجي الأول: ihm die Regel.'}
],
ex: [
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich war krank, ___ bin ich zu Hause geblieben.', o:['deshalb','weil','obwohl'], a:0, why:'بعدها الفعل مباشرة (bin ich) وده ترتيب الجملة الرئيسية: deshalb.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ ich krank war, bin ich zur Arbeit gegangen.', o:['Obwohl','Deshalb','Trotzdem'], a:0, why:'جملة وصلية (war في الآخر) + معنى التناقض: obwohl. deshalb/trotzdem بيجيبوا ترتيب عادي.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Es hat stark geregnet. ___ sind wir zu Hause geblieben.', o:['Deshalb','Trotzdem','Obwohl'], a:0, why:'نتيجة طبيعية للمطر: deshalb.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Es hat stark geregnet. ___ sind wir spazieren gegangen.', o:['Trotzdem','Deshalb','Weil'], a:0, why:'عكس المتوقع (مطر وبرضه خرجنا) → trotzdem.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich gebe ___ Kind das Buch.', o:['dem','den','das'], a:0, why:'Kind مفعول أول → Dativ: dem Kind.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich schenke meiner Mutter ___ Blumen.', o:['die','der','den'], a:0, why:'Blumen جمع مؤنث، مفعول تاني → Akkusativ: die Blumen.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Kannst du ___ den Weg zeigen? — نعم، للشخص اللي بتكلمه.', o:['mir','mich','ich'], a:0, why:'zeigen بياخد Dativ للشخص: mir.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Der Lehrer erklärt ___ die Regel.', o:['uns','wir','unser'], a:0, why:'Dativ للشخص: uns.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich habe das Buch. Ich gebe ___ ihm.', o:['es','ihn','das'], a:0, why:'das Buch → الضمير es، وبييجي قبل ihm.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Er hat keine Zeit, ___ kommt er mit.', o:['trotzdem','deshalb','weil'], a:0, why:'عكس المتوقع → trotzdem، والفعل بعده على طول (kommt er).'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: , / war / krank / ich / deshalb / geblieben / bin / zu Hause / ich', o:['Ich war krank, deshalb bin ich zu Hause geblieben.','Ich war krank, deshalb ich bin zu Hause geblieben.','Ich war krank deshalb bin ich zu Hause geblieben.'], a:0, why:'deshalb + الفعل (bin) + الفاعل، وفاصلة قبلها.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: / es / ihm / gebe / ich / .', o:['Ich gebe es ihm.','Ich gebe ihm es.','Ich gebe es ihn.'], a:0, why:'لو المفعولين ضمائر، الـAkkusativ (es) بيسبق الـDativ (ihm).'}
]};

window.NETZ_G = window.NETZ_G || {};
window.NETZ_G[35] = {
de: 'Adjektive nach dem bestimmten Artikel · ohne + Akkusativ, mit + Dativ · Konjunktiv II: könnte',
t: 'الصفة بعد der/die/das — والطلب المؤدب بـkönnte',
ref: 'Netzwerk neu A2 — Kapitel 5 (Adjektive nach dem bestimmten Artikel, ohne + Akk, mit + Dativ, könnte)',
why:[
'لما الأداة تكون معرّفة، هي نفسها بتقول الجنس والعدد، فالصفة مش محتاجة تشيل العلامة القوية. النتيجة إن النهايات بتبقى أهدى، والفرق الوحيد الملحوظ عن أدوات النكرة في حالة الفاعل: المذكر والمحايد بياخدوا نهاية قصيرة.',
'في حالة المفعول المباشر بيتغير المذكر بس، والمؤنث والمحايد والجمع زي حالة الفاعل. وفي الحالة غير المباشرة كله بياخد نفس النهاية. يعني لو شفت النهاية الطويلة بعد أداة معرّفة، فيه احتمال كبير إنك في المفعول المذكر أو في الحالة غير المباشرة.',
'حرفين مهمين: «من غير» دايمًا بتاخد المفعول المباشر، و«مع» دايمًا بتاخد الحالة غير المباشرة. ولو الاسم من غير أداة، الحرف بيفضل هو اللي بيحدد، مش الاسم.',
'وآخر حاجة: صيغة الاحتمال والطلب المؤدب من الفعل المساعد «يقدر». الفرق إن الصيغة العادية بتقول القدرة بشكل مباشر، والمؤدبة بتقولها باحتمال أو بلطف، ودي اللي بتستخدمها في المصالح والمواقف الرسمية.'
],
tables:[
 {t:'أمثلة — الصفة بعد الأداة المعرّفة، والطلب المؤدب', note:'قارن النهايات', head:['الألماني','المعنى'],
  rows:[
['Der gute Mann arbeitet hier.','الراجل الطيب بيشتغل هنا'],
['Ich kenne den neuen Lehrer.','أنا أعرف المدرس الجديد'],
['Ich wohne in der kleinen Wohnung.','ساكن في الشقة الصغيرة'],
['Ich trinke Kaffee ohne Milch.','بشرب قهوة من غير لبن'],
['Ich fahre mit dem Bus.','بروح بالأتوبيس'],
['Könnten Sie mir bitte helfen?','تقدر حضرتك تساعدني لو سمحت؟']
]},
  {t:'الصفة بعد der/die/das', note:'لاحظ الـ-e في الـNominativ للمذكر والمحايد', head:['','مذكر','مؤنث','محايد','جمع'],
  rows:[['Nominativ','der gute Mann','die gute Frau','das gute Kind','die guten Leute'],['Akkusativ','den guten Mann','die gute Frau','das gute Kind','die guten Leute'],['Dativ','dem guten Mann','der guten Frau','dem guten Kind','den guten Leuten']]},
 {t:'ein-words وder-words جانب بعض', note:'نفس الصفة، نهايات مختلفة', head:['الحالة','بعد ein','بعد der'],
  rows:[['Nom مذكر','ein guter Plan','der gute Plan'],['Nom محايد','ein gutes Buch','das gute Buch'],['Akk مذكر','einen guten Plan','den guten Plan'],['Dativ مؤنث','einer guten Frau','der guten Frau']]},
 {t:'ohne و mit', note:'الحرف بيحدد الحالة', head:['التعبير','المعنى','مثال'],
  rows:[['ohne + Akk','من غير','Ich trinke Kaffee ohne Milch.'],['ohne + Akk','من غير','Wir gehen ohne ihn.'],['mit + Dativ','مع / بـ','Ich fahre mit dem Bus.'],['mit + Dativ','مع','Ich komme mit meiner Schwester.'],['könnte','ممكن / طلب مؤدب','Könnten Sie das wiederholen?'],['könnte','احتمال','Das könnte funktionieren.']]}
],
verbs: [
 {t:'نهايات الصفة بعد Artikel معرّف', note:'نفس الصفات، وشوف النهاية بتتغير إزاي', head:['الصفة','Nom مذكر','Akk مذكر','Dativ مؤنث'],
  rows:[['gut','der gute Plan','den guten Plan','der guten Idee'],['neu','der neue Job','den neuen Job','der neuen Wohnung'],['alt','der alte Freund','den alten Freund','der alten Schule'],['groß','der große Raum','den großen Raum','der großen Stadt'],['klein','der kleine Fehler','den kleinen Fehler','der kleinen Küche'],['teuer','der teure Kurs','den teuren Kurs','der teuren Jacke'],['wichtig','der wichtige Termin','den wichtigen Termin','der wichtigen Frage'],['ruhig','der ruhige Ort','den ruhigen Ort','der ruhigen Straße']]}
],
mistakes: [
 {wrong:'der gute Mann (Nom) / لكن: der guten Mann', right:'der gute Mann', why:'في الـNominativ المذكر بعد der، الصفة -e مش -en.'},
 {wrong:'das gutes Kind', right:'das gute Kind', why:'بعد Artikel معرّف، المحايد بياخد -e في الـNominativ والـAkkusativ.'},
 {wrong:'Ich fahre mit dem Bus? (الصح) / Ich fahre mit der Bus', right:'Ich fahre mit dem Bus', why:'Bus مذكر، وmit + Dativ → dem.'},
 {wrong:'Ich komme ohne meinen Termin? / ohne einen Termin صح، لكن: ohne Termin', right:'Ich komme ohne Termin', why:'ohne + Akkusativ، ولو الاسم عام من غير Artikel بيفضل Akkusativ من غير Artikel.'},
 {wrong:'Kannst du mir helfen? (مباشر شوية) / Könnten Sie mir helfen?', right:'Könnten Sie mir helfen?', why:'في المواقف الرسمية والمصالح، könnte أأدب من kann.'},
 {wrong:'Ich gehe mit meiner Schwester? / mit meine Schwester', right:'mit meiner Schwester', why:'mit + Dativ، والضمير/الـArtikel بيتغير: meine → meiner.'}
],
ex: [
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Der ___ Mann arbeitet hier.', o:['gute','guter','guten'], a:0, why:'Nominativ مذكر بعد der → -e.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich kenne den ___ Mann.', o:['guten','gute','guter'], a:0, why:'Akkusativ مذكر بعد den → -en.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Das ist das ___ Kind.', o:['kleine','kleiner','kleines'], a:0, why:'محايد بعد das → -e.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Die ___ Leute sind nett.', o:['guten','gute','guter'], a:0, why:'جمع بعد die → -en.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich wohne in der ___ Wohnung.', o:['kleinen','kleine','kleiner'], a:0, why:'Dativ مؤنث بعد der → -en.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Er spricht mit dem ___ Kollegen.', o:['netten','nette','netter'], a:0, why:'Dativ مذكر → -en.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich trinke Kaffee ___ Milch.', o:['ohne','mit','für'], a:0, why:'ohne + Akkusativ = من غير.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich fahre ___ Bus zur Arbeit.', o:['mit dem','mit der','ohne den'], a:0, why:'mit + Dativ، وBus مذكر → mit dem.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ Sie mir bitte helfen?', o:['Könnten','Kann','Könnte'], a:0, why:'Sie → könnten، والطلب المؤدب بـKonjunktiv II.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Das ___ funktionieren, ich bin nicht sicher.', o:['könnte','kann','könnte nicht'], a:0, why:'احتمال مش متأكد منه → könnte.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: / den / kenne / ich / neuen / Lehrer / .', o:['Ich kenne den neuen Lehrer.','Ich kenne den neue Lehrer.','Ich kenne den neuer Lehrer.'], a:0, why:'Akkusativ مذكر بعد den → -en.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: / mit / ich / dem / fahre / Bus / .', o:['Ich fahre mit dem Bus.','Ich fahre mit der Bus.','Ich fahre mit den Bus.'], a:0, why:'mit + Dativ، وBus مذكر → dem.'}
]};

window.NETZ_G = window.NETZ_G || {};
window.NETZ_G[37] = {
de: 'Plusquamperfekt · temporale Nebensätze: nachdem, bevor, während, seit, bis',
t: 'الماضي اللي قبل الماضي — وترتيب الأحداث',
ref: 'Netzwerk neu B1 — Kapitel 7 (Plusquamperfekt, temporale Nebensätze nachdem/bevor/während/seit/bis)',
why:[
'لو بتحكي قصة في الماضي، ومحتاج تحكي حاجة حصلت قبلها، محتاج زمن تالت. شكله بسيط: الفعل المساعد في الماضي + اسم المفعول. الفرق عن الماضي التام العادي إن المساعد نفسه في الماضي مش في المضارع.',
'أهم استخدام عملي ليه هو «بعد ما». القاعدة اللي بتتسأل في الامتحان: الجزء اللي فيه «بعد ما» بياخد الزمن الأقدم، والجملة التانية في الماضي العادي. السبب منطقي: الحدث الأول أقدم، فبياخد الزمن الأقدم.',
'باقي الروابط الزمنية: «قبل ما» مفيش شرط زمني صارم، و«بينما» لحاجتين في نفس الوقت، و«من ساعة ما» لبداية ممتدة للآن، و«لحد ما» لنهاية. وكلهم بياخدوا الفعل في آخر الجملة الوصلية.',
'نقطة بتتلخبط: أداة الماضي للحدث الواحد اللي عدّى، وأداة «لما» للمتكرر أو المستقبل. في المستوى الأعلى بيتسألوا مع بعض كتير، والفرق بيبان من السياق: مرة واحدة ولا عادة؟'
],
tables:[
 {t:'أمثلة — ترتيب الأحداث في الماضي', note:'مين حصل الأول ومين بعده', head:['الألماني','المعنى'],
  rows:[
['Nachdem ich gegessen hatte, ging ich raus.','بعد ما أكلت، خرجت'],
['Nachdem er in Kairo angekommen war, rief er mich an.','بعد ما وصل القاهرة، كلمني'],
['Während ich koche, hört er Musik.','بينما أنا بطبخ، هو بيسمع موسيقى'],
['Ich warte, bis du fertig bist.','هستنى لحد ما تخلص'],
['Seitdem ich in Berlin wohne, lerne ich mehr Deutsch.','من ساعة ما سكنت برلين، بتعلم ألماني أكتر'],
['Als ich Kind war, wohnten wir in Kairo.','لما كنت طفل، كنا ساكنين في القاهرة']
]},
  {t:'الزمن التالت: Plusquamperfekt', note:'hatte/war + Partizip II', head:['الفعل','Plusquamperfekt','مثال'],
  rows:[['essen','hatte gegessen','Ich hatte schon gegessen.'],['gehen','war gegangen','Er war schon gegangen.'],['kommen','war gekommen','Sie war früher gekommen.'],['arbeiten','hatte gearbeitet','Wir hatten lange gearbeitet.'],['bleiben','war geblieben','Ich war zu Hause geblieben.'],['sehen','hatte gesehen','Ich hatte den Film gesehen.']]},
 {t:'الروابط الزمنية ومعانيها', note:'كلهم بياخدوا الفعل في الآخر', head:['الرابط','المعنى','مثال'],
  rows:[['nachdem','بعد ما (+ Plusquamperfekt)','Nachdem ich gegessen hatte, ging ich raus.'],['bevor','قبل ما','Bevor ich gehe, rufe ich dich an.'],['während','بينما (متزامن)','Während ich koche, hört er Musik.'],['seit/seitdem','من ساعة ما','Seitdem ich in Berlin wohne, lerne ich mehr Deutsch.'],['bis','لحد ما','Ich warte, bis du fertig bist.'],['als','لما (مرة واحدة في الماضي)','Als ich klein war, wohnten wir in Kairo.'],['wenn','لما (متكرر/مستقبل)','Wenn es regnet, bleibe ich zu Hause.']]},
 {t:'ترتيب الحدثين', note:'مين قبل مين؟', head:['الحدث الأول','الحدث التاني','الجملة'],
  rows:[['أكل','خرج','Nachdem ich gegessen hatte, ging ich raus.'],['وصل القاهرة','اتصل بيا','Nachdem er in Kairo angekommen war, rief er mich an.'],['خلص الشغل','راح البيت','Nachdem er die Arbeit beendet hatte, fuhr er nach Hause.']]}
],
verbs: [
 {t:'١٢ فعل في Plusquamperfekt', note:'الجزء الصعب هو اختيار hatte ولا war', head:['الفعل','Plusquamperfekt (ich)','حركة ولا مش حركة'],
  rows:[['arbeiten','hatte gearbeitet','مش حركة → hatte'],['lernen','hatte gelernt','مش حركة → hatte'],['essen','hatte gegessen','مش حركة → hatte'],['trinken','hatte getrunken','مش حركة → hatte'],['sehen','hatte gesehen','مش حركة → hatte'],['machen','hatte gemacht','مش حركة → hatte'],['gehen','war gegangen','حركة → war'],['kommen','war gekommen','حركة → war'],['fahren','war gefahren','حركة → war'],['fliegen','war geflogen','حركة → war'],['bleiben','war geblieben','تغيّر مكان/حالة → war'],['aufstehen','war aufgestanden','حركة → war']]}
],
mistakes: [
 {wrong:'Nachdem ich gegessen habe, ging ich raus.', right:'Nachdem ich gegessen hatte, ging ich raus.', why:'nachdem بتطلب Plusquamperfekt في الجملة الوصلية، والجملة التانية ماضي عادي.'},
 {wrong:'Nachdem ich gegessen hatte, gehe ich raus.', right:'Nachdem ich gegessen hatte, ging ich raus.', why:'الحدثين في الماضي؛ مينفعش الجملة التانية في المضارع.'},
 {wrong:'Ich war schon gegessen.', right:'Ich hatte schon gegessen.', why:'essen مش فعل حركة، فبتاخد hatte مش war.'},
 {wrong:'Während ich koche, er hört Musik.', right:'Während ich koche, hört er Musik.', why:'بعد الجملة الوصلية الفعل بييجي الأول: hört er.'},
 {wrong:'Als ich in Berlin wohne, lerne ich viel.', right:'Seitdem ich in Berlin wohne, lerne ich viel.', why:'als للماضي؛ لو الكلام ممتد للآن استخدم seit/seitdem.'},
 {wrong:'Ich warte, bis du fertig wirst.', right:'Ich warte, bis du fertig bist.', why:'bis + حالة، مش تغيّر: fertig sein.'}
],
ex: [
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Nachdem ich gegessen ___ , ging ich raus.', o:['hatte','habe','war'], a:0, why:'essen مش حركة → hatte، وnachdem بتطلب Plusquamperfekt.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Nachdem er nach Berlin ___ , rief er mich an.', o:['gefahren war','gefahren hatte','fährt'], a:0, why:'fahren حركة → war + gefahren.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ ich koche, hört mein Bruder Musik.', o:['Während','Nachdem','Bevor'], a:0, why:'حاجتين في نفس الوقت → während.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ ich gehe, schalte ich das Licht aus.', o:['Bevor','Nachdem','Seitdem'], a:0, why:'قبل ما أخرج → bevor.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ ich in Deutschland wohne, habe ich viele Freunde gefunden.', o:['Seitdem','Bevor','Bis'], a:0, why:'من ساعة ما + ممتد للآن → seitdem.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich warte hier, ___ du zurückkommst.', o:['bis','bevor','nachdem'], a:0, why:'لحد ما ترجع → bis.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Als ich Kind ___ , wohnten wir in Kairo.', o:['war','bin','gewesen bin'], a:0, why:'als للماضي مرة واحدة، وsein في الماضي = war.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Immer ___ es regnet, bleibe ich zu Hause.', o:['wenn','als','bis'], a:0, why:'عادة متكررة → wenn.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Er hatte die Prüfung bestanden, ___ er die Stelle bekam.', o:['bevor','nachdem','während'], a:0, why:'النجاح جه قبل الوظيفة، والجملة التانية بعدها زمنيًا → bevor (من غير Plusquamperfekt إجباري).'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Nachdem sie den Kurs ___ , suchte sie einen Job.', o:['beendet hatte','beendet hat','beendet'], a:0, why:'Plusquamperfekt: Partizip + hatte في الآخر.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: / ich / nachdem / hatte / gegessen / , / ging / ich / raus', o:['Nachdem ich gegessen hatte, ging ich raus.','Nachdem ich hatte gegessen, ging ich raus.','Nachdem ich gegessen hatte, ich ging raus.'], a:0, why:'nachdem + الفعل في الآخر، وبعد الفاصلة الفعل ging الأول.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: / während / ich / arbeite / , / hört / Musik / er', o:['Während ich arbeite, hört er Musik.','Während ich arbeite, er hört Musik.','Während ich arbeite, hört Musik er.'], a:0, why:'بعد الجملة الوصلية: الفعل hört ثم الفاعل er.'}
]};

window.NETZ_G = window.NETZ_G || {};
window.NETZ_G[39] = {
de: 'Konjunktiv II der Modalverben · irreale Bedingungssätze',
t: 'الصيغة الافتراضية — «لو كنت… كنت هعمل»',
ref: 'Netzwerk neu B1 — Kapitel 4 (Konjunktiv II der Modalverben, irreale Bedingungssätze)',
why:[
'الصيغة الافتراضية بتقول حاجة مش حقيقية: أمنية، أو شرط مش متحقق، أو طلب مؤدب. الأفعال المساعدة ليها شكل خاص، وأغلبها بياخد علامة فوق الحرف المتحرك. والأفعال العادية بتعملها بفعل مساعد + المصدر.',
'أهم تلات كلمات في الدرس: صيغة «يكون»، وصيغة «عنده»، وفعل «هيعمل» المساعد. يعني «لو كنت غني»، و«لو كان عندي وقت»، و«كنت هسافر». ولاحظ إن الفعل في الجملة الوصلية بيروح الآخر زي أي جملة وصلية.',
'الشرط غير الحقيقي ليه شكلين: الشكل العادي بيبدأ بأداة الشرط، والشكل الأعلى بيحذفها ويقلب الفعل للأول. الاتنين صح، والتاني بيتسأل في المستوى الأعلى وبيبان في الكلام الرسمي والكتابة.',
'في مقابلة التدريب المهني هتستخدمه كتير: لو جاتلي الوظيفة هبقى مبسوط، وكنت عايز أتحمل مسؤولية أكتر. وكمان في الطلبات المؤدبة في المصالح.'
],
tables:[
 {t:'أمثلة — الافتراض والطلب المؤدب', note:'الجملة ومعناها', head:['الألماني','المعنى'],
  rows:[
['Wenn ich mehr Zeit hätte, würde ich mehr lernen.','لو كان عندي وقت أكتر، كنت هتعلم أكتر'],
['Wenn ich reich wäre, würde ich reisen.','لو كنت غني، كنت هسافر'],
['Hätte ich mehr Zeit, würde ich mehr lesen.','لو كان عندي وقت، كنت هقرا أكتر'],
['Ich würde gern nach Deutschland fliegen.','كنت عايز أسافر ألمانيا'],
['Könnten Sie mir bitte helfen?','تقدر حضرتك تساعدني لو سمحت؟'],
['Du solltest mehr lernen.','كان المفروض تذاكر أكتر']
]},
  {t:'Konjunktiv II للأفعال المساعدة', note:'الشكل بيتحفظ زي ما هو', head:['الأصل','Konjunktiv II','مثال'],
  rows:[['können','könnte','Ich könnte dir helfen.'],['müssen','müsste','Du müsstest mehr lernen.'],['sollen','sollte','Du solltest zum Arzt gehen.'],['dürfen','dürfte','Dürfte ich kurz stören?'],['wollen','wollte','Ich wollte dich fragen.'],['mögen','möchte','Ich möchte einen Kaffee.'],['sein','wäre','Wenn ich du wäre …'],['haben','hätte','Wenn ich Zeit hätte …'],['werden','würde','Ich würde gern kommen.']]},
 {t:'الشرط غير الحقيقي: شكلين', note:'نفس المعنى، ترتيب مختلف', head:['الشكل','الجملة'],
  rows:[['wenn في الأول','Wenn ich mehr Zeit hätte, würde ich mehr lernen.'],['wenn محذوفة','Hätte ich mehr Zeit, würde ich mehr lernen.'],['مع könnte','Wenn ich besser Deutsch könnte, könnte ich die Stelle bekommen.'],['مع wäre','Wenn ich in Deutschland wäre, würde ich dich besuchen.']]},
 {t:'Konjunktiv II ولا Indicative؟', note:'الفرق في الحقيقة', head:['حقيقي','افتراضي'],
  rows:[['Wenn ich Zeit habe, lerne ich.','Wenn ich Zeit hätte, würde ich lernen.'],['Ich kann nicht kommen.','Ich könnte kommen, wenn …'],['Ich muss arbeiten.','Ich müsste arbeiten, aber …'],['Ich bin müde.','Ich wäre müde, wenn …']]}
],
verbs: [
 {t:'١٢ فعل في جملة شرطية', note:'الفعل العادي: würde + مصدر', head:['الفعل','الجملة','ملاحظة'],
  rows:[['kommen','Ich würde kommen.','عادي → würde'],['lernen','Ich würde mehr lernen.','عادي → würde'],['arbeiten','Ich würde in Deutschland arbeiten.','عادي → würde'],['fliegen','Ich würde nach Berlin fliegen.','عادي → würde'],['helfen','Ich würde dir helfen.','عادي → würde'],['kaufen','Ich würde das kaufen.','عادي → würde'],['sein','Ich wäre gern dort.','شكل خاص: wäre'],['haben','Ich hätte gern mehr Zeit.','شكل خاص: hätte'],['können','Ich könnte das machen.','Modal → könnte'],['müssen','Ich müsste früher aufstehen.','Modal → müsste'],['dürfen','Ich dürfte das nicht.','Modal → dürfte'],['werden','Ich würde Lehrer werden.','würde + werden']]}
],
mistakes: [
 {wrong:'Wenn ich Zeit hätte, ich würde lernen.', right:'Wenn ich Zeit hätte, würde ich lernen.', why:'بعد الجملة الوصلية الفعل بييجي الأول: würde ich.'},
 {wrong:'Wenn ich reich bin, würde ich reisen.', right:'Wenn ich reich wäre, würde ich reisen.', why:'الشرط مش حقيقي، فالمطلوب Konjunktiv II (wäre) مش المضارع.'},
 {wrong:'Ich würde gern komme.', right:'Ich würde gern kommen.', why:'würde بياخد المصدر في الآخر، مش صيغة مصرّفة.'},
 {wrong:'Ich hätte Zeit, wenn ich nicht arbeiten muss.', right:'Ich hätte Zeit, wenn ich nicht arbeiten müsste.', why:'في الشرط غير الحقيقي، الـModal في الجزء التاني بيبقى Konjunktiv II كمان.'},
 {wrong:'Könnte ich Ihnen helfen? (معناها غلط هنا)', right:'Könnten Sie mir helfen?', why:'könnte مع ich = «أقدر أساعدك؟»؛ الطلب المؤدب للمخاطب بـkönnten Sie.'},
 {wrong:'Wenn ich du wäre, ich würde das nicht machen.', right:'Wenn ich du wäre, würde ich das nicht machen.', why:'نفس قاعدة الفعل بعد الفاصلة.'}
],
ex: [
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Wenn ich mehr Zeit ___ , würde ich mehr lesen.', o:['hätte','habe','hatte'], a:0, why:'شرط غير حقيقي → Konjunktiv II من haben: hätte.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Wenn ich reich ___ , würde ich um die Welt reisen.', o:['wäre','bin','war'], a:0, why:'sein في Konjunktiv II = wäre.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ ich mehr Zeit, würde ich mehr lesen.', o:['Hätte','Hab','Habe'], a:0, why:'wenn محذوفة والفعل في الأول: Hätte ich …'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich ___ gern nach Deutschland fliegen.', o:['würde','werde','wurde'], a:0, why:'أمنية/خطة افتراضية → würde + Infinitiv.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Du ___ mehr lernen, sonst schaffst du die Prüfung nicht.', o:['solltest','sollst','sollte'], a:0, why:'نصيحة بـsollen في Konjunktiv II: solltest (مع du).'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ Sie mir bitte das Formular geben?', o:['Könnten','Könnte','Kann'], a:0, why:'Sie → könnten، وطلب مؤدب.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Wenn ich in Deutschland ___ , würde ich dich jeden Tag besuchen.', o:['wäre','bin','würde sein'], a:0, why:'sein في الشرط → wäre (مش würde sein في الاستخدام العادي).'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich ___ dir helfen, aber ich habe keine Zeit.', o:['würde','werde','wurde'], a:0, why:'افتراض مع «لكن» → würde.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Wenn ich die Stelle bekommen ___ , würde ich mich freuen.', o:['würde','werde','wurde'], a:0, why:'جملة شرطية افتراضية: bekommen würde (würde + مصدر في الآخر).'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Du ___ früher aufstehen, wenn du den Zug nehmen willst.', o:['müsstest','musst','müsste'], a:0, why:'du + müssen في Konjunktiv II = müsstest.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: / wenn / ich / hätte / Zeit / , / würde / ich / lernen / mehr', o:['Wenn ich Zeit hätte, würde ich mehr lernen.','Wenn ich Zeit hätte, ich würde mehr lernen.','Wenn ich hätte Zeit, würde ich mehr lernen.'], a:0, why:'hätte في آخر الجملة الوصلية، وبعد الفاصلة würde ich.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: / ich / wäre / wenn / du / , / würde / ich / das / nicht / machen', o:['Wenn ich du wäre, würde ich das nicht machen.','Wenn ich du wäre, ich würde das nicht machen.','Wenn ich wäre du, würde ich das nicht machen.'], a:0, why:'wäre آخر الجملة الوصلية، ثم würde ich.'}
]};

window.NETZ_G = window.NETZ_G || {};
window.NETZ_G[40] = {
de: 'Futur I · Relativsätze mit Dativ und mit Präposition',
t: 'المستقبل بـwerden — وجملة الوصل في الـDativ',
ref: 'Netzwerk neu B1 — Kapitel 6 (Futur I, Relativsätze im Dativ und mit Präposition)',
why:[
'المستقبل شكله بسيط: فعل «هيبقى» + المصدر في الآخر. بيستخدم لتلات حاجات: خطة في المستقبل، وتوقع، ووعد. لكن في الكلام اليومي الألماني بيفضلوا المضارع مع كلمة زمن، فمتستغربش لو سمعت المضارع وهو بيتكلم عن بكرة.',
'الجزء التاني مهم أكتر: جملة الوصل لما الضمير يبقى في الحالة غير المباشرة. لو الفعل جوه الجملة الوصلية محتاج الحالة دي، الضمير بياخد شكلها.',
'ولو الفعل بياخد حرف جر، الحرف بييجي قبل الضمير. والحرف هو اللي بيحدد الحالة، فتشوف الحرف الأول وبعدها تختار شكل الضمير.',
'جدول الضمير كامل أربع حالات، وأكتر حاجة هتستخدمها: الحالة غير المباشرة والمفعول المباشر.'
],
tables:[
 {t:'أمثلة — المستقبل وجملة الوصل', note:'لاحظ الحرف قبل الضمير', head:['الألماني','المعنى'],
  rows:[
['Ich werde nach Deutschland fliegen.','هسافر ألمانيا'],
['Er wird wohl krank sein.','غالبًا هو عيان'],
['Der Kollege, dem ich helfe, ist nett.','الزميل اللي بساعده طيب'],
['Die Firma, bei der ich arbeite, ist groß.','الشركة اللي بشتغل فيها كبيرة'],
['Das Thema, über das wir sprechen, ist schwer.','الموضوع اللي بنتكلم فيه صعب'],
['Die Leute, denen ich danke, sind meine Nachbarn.','الناس اللي بشكرهم جيراني']
]},
  {t:'ضمير الوصل في الأربع حالات', note:'الجدول ده بتحتاجه في B1 كله', head:['الجنس','Nominativ','Akkusativ','Dativ','Genitiv'],
  rows:[['مذكر','der','den','dem','dessen'],['مؤنث','die','die','der','deren'],['محايد','das','das','dem','dessen'],['جمع','die','die','denen','deren']]},
 {t:'حرف جر + ضمير وصل', note:'الحرف بيحدد الحالة', head:['التعبير','مثال','الحالة'],
  rows:[['bei + Dativ','Die Firma, bei der ich arbeite, ist groß.','Dativ'],['mit + Dativ','Der Freund, mit dem ich wohne, ist nett.','Dativ'],['für + Akk','Das Projekt, für das ich arbeite, ist wichtig.','Akkusativ'],['über + Akk','Das Thema, über das wir sprechen, ist schwer.','Akkusativ'],['in + Dativ','Die Stadt, in der ich lebe, ist klein.','Dativ'],['von + Dativ','Der Kollege, von dem ich spreche, kommt später.','Dativ']]},
 {t:'Futur I: werden + Infinitiv', note:'werden بيتصرّف، والفعل الأساسي مصدر في الآخر', head:['الجملة','المعنى'],
  rows:[['Ich werde nach Deutschland fliegen.','خطة'],['Er wird wohl krank sein.','توقع'],['Wir werden dir helfen.','وعد'],['Morgen fahre ich nach Berlin.','المضارع + زمن (شائع أكتر في الكلام)']]}
],
verbs: [
 {t:'١٢ فعل في Futur I', note:'كلهم بنفس الشكل: werden + مصدر', head:['الفعل','Futur I (ich)','ملاحظة'],
  rows:[['fliegen','werde fliegen','حركة'],['fahren','werde fahren','حركة'],['kommen','werde kommen','حركة'],['arbeiten','werde arbeiten','شغل'],['lernen','werde lernen','دراسة'],['machen','werde machen','عام'],['helfen','werde helfen','مساعدة'],['besuchen','werde besuchen','زيارة'],['anfangen','werde anfangen','بداية'],['verdienen','werde verdienen','فلوس'],['bleiben','werde bleiben','بقاء'],['schreiben','werde schreiben','كتابة']]}
],
mistakes: [
 {wrong:'Ich werde nach Deutschland fliege.', right:'Ich werde nach Deutschland fliegen.', why:'بعد werden الفعل مصدر في الآخر، مش مصرّف.'},
 {wrong:'Ich werde fliegen nach Deutschland.', right:'Ich werde nach Deutschland fliegen.', why:'المصدر بيروح آخر الجملة.'},
 {wrong:'Der Kollege, der ich helfe, ist nett.', right:'Der Kollege, dem ich helfe, ist nett.', why:'helfen بياخد Dativ، فالضمير dem مش der.'},
 {wrong:'Die Firma, bei die ich arbeite, ist groß.', right:'Die Firma, bei der ich arbeite, ist groß.', why:'bei + Dativ، والمؤنث في الـDativ = der.'},
 {wrong:'Das Thema, über dem wir sprechen, ist schwer.', right:'Das Thema, über das wir sprechen, ist schwer.', why:'über بياخد Akkusativ في سياق «عن»، فالمحايد = das.'},
 {wrong:'Ich wird nach Berlin fahren.', right:'Ich werde nach Berlin fahren.', why:'ich + werden = werde.'}
],
ex: [
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Nächstes Jahr ___ ich nach Deutschland fliegen.', o:['werde','wird','werden'], a:0, why:'ich + werden = werde، + مصدر في الآخر.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Der Kollege, ___ ich helfe, ist sehr nett.', o:['dem','der','den'], a:0, why:'helfen + Dativ، ومذكر → dem.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Die Firma, bei ___ ich arbeite, ist in München.', o:['der','die','dem'], a:0, why:'bei + Dativ، ومؤنث → der.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Das Thema, über ___ wir sprechen, ist kompliziert.', o:['das','dem','den'], a:0, why:'über + Akkusativ، ومحايد → das.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Die Leute, ___ ich danke, sind meine Nachbarn.', o:['denen','die','der'], a:0, why:'danken + Dativ، وجمع → denen.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Der Freund, mit ___ ich wohne, kommt aus Ägypten.', o:['dem','den','der'], a:0, why:'mit + Dativ، ومذكر → dem.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Sie ___ morgen früh ankommen.', o:['wird','werden','werde'], a:0, why:'sie (هي) → wird. ولو الجمع: werden. هنا «Sie» مفرد رسمي = wird.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Wir ___ dir bei der Bewerbung helfen.', o:['werden','wird','werdet'], a:0, why:'wir + werden.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Das Buch, ___ ich dir empfohlen habe, ist gut.', o:['das','dem','den'], a:0, why:'Akkusativ محايد → das، وempfehlen هنا خد مفعولين.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Die Stadt, in ___ ich lebe, ist sehr ruhig.', o:['der','die','den'], a:0, why:'in + Dativ (مكان)، ومؤنث → der.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: / ich / werde / in Deutschland / arbeiten / .', o:['Ich werde in Deutschland arbeiten.','Ich werde arbeiten in Deutschland.','Ich werde in Deutschland arbeite.'], a:0, why:'werden + مصدر في آخر الجملة.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: , / der Mann / dem / ich / danke / ist / mein Chef / .', o:['Der Mann, dem ich danke, ist mein Chef.','Der Mann, der ich danke, ist mein Chef.','Der Mann, den ich danke, ist mein Chef.'], a:0, why:'danken + Dativ → dem، وفاصلة بعد الجملة الوصلية.'}
]};

window.NETZ_G = window.NETZ_G || {};
window.NETZ_G[41] = {
de: 'Artikelwörter als Pronomen (einer, keiner, meiner) · Adjektive als Substantive · Relativpronomen was und wo',
t: 'لما الاسم يختفي — والضمائر einer وkeiner وwas وwo',
ref: 'Netzwerk neu B1 — Kapitel 11 (Artikelwörter als Pronomen, Adjektive als Substantive, Relativpronomen was/wo)',
why:[
'في الكلام الطبيعي مش بتعيد الاسم كل مرة. بدل ما تكرر الاسم مرتين، بتستخدم كلمة واحدة بدالها، وبتاخد نهاية الأداة. الفرق بينها وبين أداة النكرة إن دي بتنفع تقف لوحدها في الجملة.',
'الصفة ممكن تبقى اسم. بتكتبها بحرف كبير وبتاخد نهاية الأداة، وده أسلوب راقي بيظهر في الامتحان وفي الإعلانات.',
'ضمير الوصل «إيه» و«فين» بيرجعوا على حاجة كاملة أو على مكان، مش على اسم محدد. الفرق إن الضمير العادي بيرجع على اسم محدد، ودول على حاجة مبهمة أو على جملة كاملة.',
'قاعدة عملية للامتحان: لو الكلمة اللي قبل الضمير اسم محدد بجنس، يبقى الضمير العادي. لو الكلمة «كل حاجة» أو «حاجة» أو «ولا حاجة» أو «أحسن حاجة»، يبقى الضمير العام. ولو مكان، يبقى ضمير المكان.'
],
tables:[
 {t:'أمثلة — الضمير البديل والصفة كاسم', note:'كل جملة ومعناها', head:['الألماني','المعنى'],
  rows:[
['Hast du ein Auto? — Ja, ich habe eins.','عندك عربية؟ أيوه عندي واحدة'],
['Ich habe kein Geld. Ich habe keins.','معنديش فلوس، معنديش ولا واحد'],
['Das ist alles, was ich weiß.','ده كل اللي أنا عارفه'],
['Das Beste, was passieren kann, ist ein Job.','أحسن حاجة ممكن تحصل هي وظيفة'],
['Die Stadt, wo ich wohne, ist klein.','المدينة اللي ساكن فيها صغيرة'],
['Ich habe etwas Neues gelernt.','اتعلمت حاجة جديدة']
]},
  {t:'einer / keiner / meiner بدل الاسم', note:'الاسم بيتشال والضمير بياخد النهاية', head:['الجنس','einer','keiner','meiner'],
  rows:[['مذكر','Hast du einen? — Ja, ich habe einen.','Ich habe keinen.','Ich nehme meinen.'],['مؤنث','Hast du eine? — Ja, ich habe eine.','Ich habe keine.','Ich nehme meine.'],['محايد','Hast du eins? — Ja, ich habe eins.','Ich habe keins.','Ich nehme meins.'],['جمع','Hast du welche? — Ja, ich habe welche.','Ich habe keine.','Ich nehme meine.']]},
 {t:'الصفة كاسم', note:'حرف كبير + نهاية', head:['التعبير','المعنى','مثال'],
  rows:[['der Bekannte','المعروف','Ein Bekannter von mir wohnt in Berlin.'],['eine Deutsche','ألمانية','Sie ist eine Deutsche.'],['etwas Neues','حاجة جديدة','Ich habe etwas Neues gelernt.'],['nichts Wichtiges','ولا حاجة مهمة','Es gibt nichts Wichtiges zu sagen.'],['alles Gute','كل خير','Alles Gute zum Geburtstag!'],['das Beste','أحسن حاجة','Das Beste ist, dass wir zusammen sind.']]},
 {t:'was ولا wo ولا der/die/das؟', note:'شوف اللي قبل الضمير', head:['اللي قبله','الضمير','مثال'],
  rows:[['اسم محدد','der/die/das','Das Buch, das ich lese, ist gut.'],['alles / etwas / nichts','was','Das ist alles, was ich weiß.'],['das Beste / das Einzige','was','Das Beste, was du machen kannst …'],['مكان','wo','Die Stadt, wo ich wohne, ist klein.'],['جملة كاملة','was','Er ist zu spät, was mich ärgert.']]}
],
verbs: [
 {t:'١٢ تعبير بـeiner/keiner/meiner', note:'كلهم بيقفوا بدل الاسم', head:['التعبير','المعنى'],
  rows:[['Ich habe einen.','عندي واحد (مذكر)'],['Ich habe keine.','معنديش (مؤنث/جمع)'],['Ich nehme meinen.','هاخد بتاعي'],['Hast du eins?','عندك واحد؟ (محايد)'],['Ich brauche keins.','مش محتاج واحد'],['Das ist meins.','ده بتاعي'],['Ich kenne keinen.','مش عارف حد'],['Wir haben welche.','عندنا كام واحد'],['Er hat keinen.','هو معندوش'],['Sie nimmt ihre.','هي هتاخد بتاعتها'],['Das ist einer von uns.','ده واحد مننا'],['Ich möchte einen Kaffee. — Ich auch einen.','أنا كمان واحد']]}
],
mistakes: [
 {wrong:'Hast du ein Auto? Ja, ich habe ein.', right:'Hast du ein Auto? Ja, ich habe eins.', why:'ein مابتنفعش تقف لوحدها؛ المحايد بيبقى eins.'},
 {wrong:'Ich habe kein Auto. Ich habe kein.', right:'Ich habe kein Auto. Ich habe keins.', why:'kein لوحدها = keins (محايد).'},
 {wrong:'Das ist alles, das ich weiß.', right:'Das ist alles, was ich weiß.', why:'بعد alles بييجي was مش das.'},
 {wrong:'Ich habe etwas neu gelernt.', right:'Ich habe etwas Neues gelernt.', why:'بعد etwas الصفة بتبقى اسم بحرف كبير ونهاية -es.'},
 {wrong:'Die Stadt, wo ich geboren bin.', right:'Die Stadt, in der ich geboren bin.', why:'wo مقبولة في الكلام، لكن الكتابة الرسمية تفضّل in der.'},
 {wrong:'Alles gut zum Geburtstag!', right:'Alles Gute zum Geburtstag!', why:'بعد alles الصفة اسم: Gute.'}
],
ex: [
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Hast du ein Handy? — Ja, ich habe ___ .', o:['eins','ein','einen'], a:0, why:'Handy محايد، والضمير البديل = eins.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Hast du einen Stift? — Nein, ich habe ___ .', o:['keinen','kein','keins'], a:0, why:'Stift مذكر مفعول → keinen.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich brauche ein Auto. Ich nehme ___ .', o:['meins','mein','meinen'], a:0, why:'Auto محايد → meins.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Das ist alles, ___ ich weiß.', o:['was','das','wo'], a:0, why:'بعد alles → was.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Das Beste, ___ passieren kann, ist ein Job.', o:['was','das','wo'], a:0, why:'بعد das Beste → was.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Die Stadt, ___ ich wohne, ist sehr ruhig.', o:['wo','was','das'], a:0, why:'مكان → wo.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich habe ___ Neues gelernt.', o:['etwas','einen','nichts'], a:0, why:'etwas + صفة بحرف كبير ونهاية -es: etwas Neues.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Es gibt ___ Wichtiges zu besprechen.', o:['nichts','kein','nicht'], a:0, why:'nichts + صفة اسم: nichts Wichtiges.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ein ___ von mir arbeitet bei Siemens.', o:['Bekannter','Bekannte','Bekannt'], a:0, why:'الصفة كاسم: ein Bekannter (مذكر Nominativ).'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Wir haben keine Äpfel mehr. Hast du noch ___ ?', o:['welche','einen','eins'], a:0, why:'جمع → welche.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: , / das / alles / ist / was / ich / weiß / .', o:['Das ist alles, was ich weiß.','Das ist alles, das ich weiß.','Das ist alles, wo ich weiß.'], a:0, why:'بعد alles: was، وفاصلة قبل الجملة الوصلية.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: / ich / habe / Neues / etwas / gelernt / .', o:['Ich habe etwas Neues gelernt.','Ich habe etwas neu gelernt.','Ich habe Neues etwas gelernt.'], a:0, why:'etwas + صفة اسم (Neues) في الـAkkusativ.'}
]};

window.NETZ_G = window.NETZ_G || {};
window.NETZ_G[42] = {
de: 'nicht/kein/nur + brauchen + zu · zweiteilige Konnektoren',
t: '«مش محتاج تعمل» — والروابط المزدوجة',
ref: 'Netzwerk neu B1 — Kapitel 8 (brauchen + zu, zweiteilige Konnektoren)',
why:[
'عشان تقول «مش محتاج تعمل كذا» بطريقة أهدى من «لازم»، بتستخدم فعل «يحتاج» + المصدر مع أداة المصدر. الفعل بييجي في الآخر، والنفي أو «بس» بييجي قبل الفعل المساعد.',
'المعنى قريب من «مش لازم»، بس النبرة أخف: مش محتاج حاجة، ومش مضطر حاجة تانية.',
'الجزء التاني: روابط مزدوجة بتيجي على شكلين متقابلين. كلها بتوصل بين حاجتين متساويتين في الجملة، والجزء الأول بياخد مكانه والجزء التاني بياخد مكانه.',
'مع النفي المزدوج مفيش داعي لأداة نفي تانية. ولو الرابط في أول الجملة، الفعل بياخد المكان التاني.'
],
tables:[
 {t:'أمثلة — مش محتاج، والروابط المزدوجة', note:'الرابطين مع بعض', head:['الألماني','المعنى'],
  rows:[
['Du brauchst nicht zu kommen.','مش محتاج تيجي'],
['Er braucht nur zu fragen.','يكفي إنه يسأل'],
['Ich habe weder Zeit noch Geld.','معنديش وقت ولا فلوس'],
['Ich spreche sowohl Deutsch als auch Englisch.','بتكلم ألماني وإنجليزي كمان'],
['Ich bin zwar müde, aber ich komme mit.','صح إني تعبان، بس هجي معاك'],
['Entweder komme ich zu dir, oder wir treffen uns in der Stadt.','إما أجي عندك، أو نتقابل في البلد']
]},
  {t:'brauchen + zu', note:'الفعل في الآخر مصدر مع zu', head:['الجملة','المعنى'],
  rows:[['Du brauchst nicht zu kommen.','مش محتاج تيجي'],['Er braucht nur zu fragen.','يكفي إنه يسأل'],['Wir brauchen heute nicht zu arbeiten.','مش محتاجين نشتغل النهاردة'],['Ich brauche das nicht zu machen.','مش محتاج أعمل ده'],['Du brauchst keine Angst zu haben.','مش محتاج تخاف (kein)']]},
 {t:'الروابط المزدوجة', note:'كل واحد ليه جزءين', head:['الرابط','المعنى','مثال'],
  rows:[['entweder … oder','إما … أو','Entweder komme ich, oder ich rufe an.'],['sowohl … als auch','وكمان','Ich spreche sowohl Deutsch als auch Englisch.'],['weder … noch','لا … ولا','Ich habe weder Zeit noch Geld.'],['zwar … aber','صح إن … بس','Ich bin zwar müde, aber ich komme.'],['nicht nur … sondern auch','مش بس … كمان','Er ist nicht nur klug, sondern auch fleißig.']]},
 {t:'الفرق بين brauchen وmüssen', note:'نفس الفكرة، نبرة مختلفة', head:['müssen','brauchen + zu'],
  rows:[['Du musst nicht kommen.','Du brauchst nicht zu kommen.'],['Ich muss das nicht machen.','Ich brauche das nicht zu machen.'],['Er muss nur fragen.','Er braucht nur zu fragen.']]}
],
verbs: [
 {t:'١٢ فعل بعد brauchen + zu', note:'دائماً مصدر في آخر الجملة', head:['الفعل','الجملة'],
  rows:[['kommen','Du brauchst nicht zu kommen.'],['arbeiten','Wir brauchen nicht zu arbeiten.'],['warten','Sie brauchen nicht zu warten.'],['zahlen','Ich brauche nichts zu zahlen.'],['sorgen','Du brauchst dich nicht zu sorgen.'],['fragen','Er braucht nur zu fragen.'],['lernen','Ihr braucht nicht alles zu lernen.'],['mitkommen','Du brauchst nicht mitzukommen.'],['anrufen','Ich brauche ihn nicht anzurufen.'],['aufstehen','Du brauchst nicht früh aufzustehen.'],['machen','Das brauchst du nicht zu machen.'],['sagen','Du brauchst nichts zu sagen.']]}
],
mistakes: [
 {wrong:'Du brauchst nicht kommen.', right:'Du brauchst nicht zu kommen.', why:'brauchen + zu + مصدر في الآخر. من غير zu الجملة ناقصة.'},
 {wrong:'Du brauchst zu nicht kommen.', right:'Du brauchst nicht zu kommen.', why:'الـnicht بييجي قبل zu، مش بعدها.'},
 {wrong:'Ich habe weder Zeit nicht noch Geld.', right:'Ich habe weder Zeit noch Geld.', why:'weder … noch نفي مزدوج؛ مفيش nicht كمان.'},
 {wrong:'Ich habe weder Zeit, noch habe ich kein Geld.', right:'Ich habe weder Zeit noch Geld.', why:'weder … noch نفي مزدوج، ومفيش «kein» ولا «nicht» كمان.'},
 {wrong:'Sowohl ich spreche Deutsch als auch Englisch.', right:'Ich spreche sowohl Deutsch als auch Englisch.', why:'sowohl … als auch بيربطوا الحاجات، مش الجمل؛ الجزء الأول بيقف قبل الحاجة الأولى.'},
 {wrong:'Ich bin zwar müde, trotzdem ich komme.', right:'Ich bin zwar müde, aber ich komme.', why:'zwar بياخد aber مش trotzdem. (trotzdem بترتيب تاني: trotzdem komme ich.)'}
],
ex: [
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Du ___ heute nicht zu arbeiten.', o:['brauchst','brauchst du','müsst'], a:0, why:'brauchen + zu + مصدر في الآخر، وdu → brauchst.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Du brauchst nicht ___ .', o:['zu kommen','kommen','kommst'], a:0, why:'بعد brauchen لازم zu + مصدر.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich habe ___ Zeit ___ Geld.', o:['weder … noch','entweder … oder','sowohl … als auch'], a:0, why:'نفي مزدوج (لا وقت ولا فلوس) → weder … noch.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich spreche ___ Deutsch ___ Englisch.', o:['sowohl … als auch','weder … noch','entweder … oder'], a:0, why:'الاتنين مع بعض → sowohl … als auch.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich bin ___ müde, ___ ich komme mit.', o:['zwar … aber','weder … noch','entweder … oder'], a:0, why:'اعتراف + استدراك → zwar … aber.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ komme ich zu dir, ___ wir treffen uns in der Stadt.', o:['Entweder … oder','Zwar … aber','Sowohl … als auch'], a:0, why:'اختيار بين حاجتين → entweder … oder.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Er ist ___ klug, ___ auch sehr fleißig.', o:['nicht nur … sondern','weder … noch','zwar … aber'], a:0, why:'إضافة مش نفي → nicht nur … sondern auch.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Du brauchst keine Angst ___ .', o:['zu haben','haben','hast'], a:0, why:'brauchen + zu + مصدر، والـkein بدل nicht.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Wir brauchen nicht so früh ___ .', o:['aufzustehen','aufstehen','aufgestanden'], a:0, why:'الفعل المنفصل بيرجع زي ما هو مع zu: aufzustehen.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Sie brauchen nur ___ .', o:['zu fragen','fragen','fragt'], a:0, why:'brauchen + zu + مصدر.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: / du / brauchst / nicht / zu / kommen / .', o:['Du brauchst nicht zu kommen.','Du brauchst zu nicht kommen.','Du brauchst nicht kommen.'], a:0, why:'الترتيب الثابت: brauchen + nicht + zu + مصدر.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: / ich / sowohl / als auch / Deutsch / Englisch / spreche', o:['Ich spreche sowohl Deutsch als auch Englisch.','Ich sowohl spreche Deutsch als auch Englisch.','Ich spreche sowohl Deutsch Englisch als auch.'], a:0, why:'sowohl قبل الحاجة الأولى وals auch قبل التانية، والفعل في مكانه الطبيعي.'}
]};

window.NETZ_G = window.NETZ_G || {};
window.NETZ_G[43] = {
de: 'um … zu und damit · Komparativ/Superlativ vor Substantiven · n-Deklination',
t: '«عشان» بالهدف — والصفة المقارنة قبل الاسم',
ref: 'Netzwerk neu B1 — Kapitel 5 (Nebensatz mit da, um … zu/damit, Komparativ/Superlativ vor Substantiven, n-Deklination)',
why:[
'عشان تقول هدف، عندك أداتين. لو الفاعل واحد في الجملتين، بتستخدم أداة الهدف + المصدر مع أداة المصدر. ولو الفاعل مختلف، لازم أداة تانية + جملة كاملة. القاعدة: نفس الفاعل يبقى الأولى، فاعل مختلف يبقى التانية. دي أكتر نقطة بتتسأل في المستوى ده.',
'الصفة المقارنة قبل الاسم بتاخد نهاية زي أي صفة، والتفضيل قبل الاسم بيبقى شكل تالت مش «على الأكتر».',
'مجموعة أسماء مذكر بتاخد نهاية في كل الحالات ما عدا حالة الفاعل المفرد: الزميل، والإنسان، والطالب، والولد، والجار، والعميل، والشرطي. السبب إن دي أسماء أصلها ضعيف، فبتاخد علامة الحالة على نفسها.',
'وكلمة «بما إن» كسبب: زي أداة السبب بالظبط في الترتيب، بس نبرتها «بما إن الأمر كده»، وبتيجي غالبًا في الأول.'
],
tables:[
 {t:'أمثلة — الهدف، والمقارنة، والأسماء الضعيفة', note:'كل جملة ومعناها', head:['الألماني','المعنى'],
  rows:[
['Ich lerne Deutsch, um in Deutschland zu arbeiten.','بتعلم ألماني عشان أشتغل في ألمانيا'],
['Ich spreche langsam, damit du mich verstehst.','بتكلم بالراحة عشان تفهمني'],
['Das ist der bessere Plan.','ده أحسن خطة'],
['Ich helfe dem Kollegen.','بساعد الزميل'],
['Ich kenne den Studenten gut.','أعرف الطالب كويس'],
['Da es heute regnet, bleiben wir zu Hause.','بما إنها بتمطر النهاردة، بنقعد في البيت']
]},
  {t:'um … zu ولا damit؟', note:'الفاعل هو اللي بيحدد', head:['الحالة','الشكل','مثال'],
  rows:[['نفس الفاعل','um … zu + مصدر','Ich lerne Deutsch, um die Prüfung zu bestehen.'],['فاعل مختلف','damit + جملة','Ich spreche langsam, damit du mich verstehst.'],['نفس الفاعل + نفي','um … nicht zu','Ich gehe früh, um nicht zu spät zu kommen.'],['فاعل مختلف + نفي','damit … nicht','Ich schreibe es auf, damit du es nicht vergisst.']]},
 {t:'Komparativ/Superlativ قبل الاسم', note:'النهاية بتتبع الـArtikel', head:['الأصل','Komparativ + اسم','Superlativ + اسم'],
  rows:[['gut','der bessere Plan','der beste Plan'],['schnell','die schnellere Lösung','die schnellste Lösung'],['groß','ein größeres Haus','das größte Haus'],['alt','der ältere Kollege','der älteste Kollege'],['wichtig','die wichtigere Frage','die wichtigste Frage'],['hoch','die höhere Miete','die höchste Miete']]},
 {t:'n-Deklination', note:'-en في كل الحالات ما عدا Nominativ المفرد', head:['Nominativ','Akkusativ','Dativ'],
  rows:[['der Kollege','den Kollegen','dem Kollegen'],['der Mensch','den Menschen','dem Menschen'],['der Student','den Studenten','dem Studenten'],['der Junge','den Jungen','dem Jungen'],['der Nachbar','den Nachbarn','dem Nachbarn'],['der Kunde','den Kunden','dem Kunden']]}
],
verbs: [
 {t:'١٢ فعل شائع مع um … zu', note:'نفس الفاعل، والهدف في الآخر', head:['الفعل','مثال'],
  rows:[['lernen','Ich lerne Deutsch, um zu arbeiten.'],['arbeiten','Ich arbeite, um Geld zu verdienen.'],['verdienen','Ich arbeite, um Geld zu verdienen.'],['fahren','Ich fahre früh los, um pünktlich zu sein.'],['aufstehen','Ich stehe früh auf, um zu joggen.'],['sparen','Ich spare, um ein Auto zu kaufen.'],['üben','Ich übe jeden Tag, um besser zu werden.'],['bewerben','Ich bewerbe mich, um die Stelle zu bekommen.'],['helfen','Ich komme, um dir zu helfen.'],['verstehen','Ich lese langsam, um alles zu verstehen.'],['treffen','Ich gehe raus, um Freunde zu treffen.'],['verbessern','Ich lerne, um mein Deutsch zu verbessern.']]}
],
mistakes: [
 {wrong:'Ich lerne Deutsch, um ich in Deutschland arbeiten kann.', right:'Ich lerne Deutsch, um in Deutschland zu arbeiten.', why:'مع نفس الفاعل مفيش جملة كاملة بعد um؛ مصدر + zu.'},
 {wrong:'Ich spreche langsam, um du mich verstehst.', right:'Ich spreche langsam, damit du mich verstehst.', why:'الفاعل مختلف (أنا/أنت) → damit + جملة كاملة.'},
 {wrong:'Ich gehe früh, um nicht spät zu kommen? / um zu nicht spät kommen', right:'Ich gehe früh, um nicht spät zu kommen.', why:'nicht بييجي قبل zu + المصدر.'},
 {wrong:'der besser Plan', right:'der bessere Plan', why:'الصفة قبل الاسم لازم تاخد نهاية: bessere.'},
 {wrong:'Ich helfe dem Kollege.', right:'Ich helfe dem Kollegen.', why:'Kollege من n-Deklination: -n في الـDativ.'},
 {wrong:'Ich kenne den Student.', right:'Ich kenne den Studenten.', why:'Student من n-Deklination: -en في الـAkkusativ.'}
],
ex: [
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich lerne Deutsch, ___ in Deutschland zu arbeiten.', o:['um','damit','dass'], a:0, why:'نفس الفاعل + مصدر في الآخر → um … zu.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich spreche langsam, ___ du mich verstehst.', o:['damit','um','dass'], a:0, why:'فاعل مختلف (ich/du) → damit + جملة كاملة.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich stehe früh auf, ___ pünktlich zu sein.', o:['um','damit','weil'], a:0, why:'نفس الفاعل → um … zu.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Das ist der ___ Plan.', o:['bessere','besser','besten'], a:0, why:'مقارنة قبل الاسم بعد der → bessere.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Das ist die ___ Lösung.', o:['schnellste','schnellere','schnell'], a:0, why:'Superlativ قبل الاسم بعد die → schnellste.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich helfe dem ___ .', o:['Kollegen','Kollege','Kolleg'], a:0, why:'Kollege من n-Deklination: Dativ = Kollegen.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich kenne den ___ gut.', o:['Studenten','Student','Studente'], a:0, why:'Student → Akkusativ Studenten.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich gehe früh, ___ nicht zu spät zu kommen.', o:['um','damit','dass'], a:0, why:'نفس الفاعل + نفي: um nicht zu + مصدر.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ es heute regnet, bleiben wir zu Hause.', o:['Da','Damit','Um'], a:0, why:'سبب معروف مقدمًا → da (زي weil في الترتيب).'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Wir sparen, ___ ein Haus zu kaufen.', o:['um','damit','dass'], a:0, why:'نفس الفاعل wir → um … zu.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: , / ich / lerne / um / zu / bestehen / die Prüfung', o:['Ich lerne, um die Prüfung zu bestehen.','Ich lerne, um zu die Prüfung bestehen.','Ich lerne, damit die Prüfung zu bestehen.'], a:0, why:'um + الهدف + zu + مصدر في الآخر.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: / ich / helfe / dem / Kollegen / .', o:['Ich helfe dem Kollegen.','Ich helfe dem Kollege.','Ich helfe den Kollegen.'], a:0, why:'helfen + Dativ، وKollege من n-Deklination: dem Kollegen.'}
]};

window.NETZ_G = window.NETZ_G || {};
window.NETZ_G[44] = {
de: 'Nebensatz mit obwohl · Genitiv · Präpositionen wegen und trotz',
t: 'obwohl — والـGenitiv مع wegen و trotz',
ref: 'Netzwerk neu B1 — Kapitel 2 (Nebensatz mit obwohl, Genitiv, wegen/trotz)',
why:[
'أداة «مع إن» بتفتح جملة وصلية والفعل بيروح الآخر. الفرق عن أداة السبب إن دي بتقول الحاجة اللي كان المفروض تمنع النتيجة: المتكلم بيقول إن الحاجة كانت المفروض تحصل عكس كده، بس حصلت.',
'حالة الملكية هي الحالة اللي بتقول «بتاع». للمذكر والمحايد بتاخد أداة خاصة وعلامة على الاسم نفسه، وللمؤنث والجمع أداة تانية. وهي الحالة الوحيدة اللي بتحط علامة على الاسم مش على الأداة بس.',
'حروف الجر اللي بتاخد الحالة دي قليلة لكن مهمة: بسبب، وبرغم، وأثناء، وخلال، وبره، وبدل. وفي الكلام السريع الناس بتستخدم الحالة غير المباشرة بدالها، وده مقبول شفويًا بس الامتحان بيفضّل الأصل.',
'الفايدة العملية: الحروف دي بتخلوك تختصر جملة كاملة في تعبير قصير، وده اللي بيميّز الكتابة في المستوى الأعلى.'
],
tables:[
  {t:'أمثلة — مع إن، وحالة الملكية', note:'شوف الأداة والعلامة على الاسم', head:['الألماني','المعنى'],
  rows:[
['Obwohl es teuer war, habe ich es gekauft.','مع إنه كان غالي، اشتريته'],
['Wegen des Regens bleiben wir zu Hause.','بسبب المطر بنقعد في البيت'],
['Trotz des Regens gehen wir spazieren.','برغم المطر بنخرج نتمشى'],
['Das ist das Auto meines Vaters.','دي عربية والدي'],
['Die Farbe des Hauses ist weiß.','لون البيت أبيض'],
['Während des Kurses darf man nicht telefonieren.','أثناء الكورس ممنوع التليفون']
]},
  {t:'الـGenitiv: الأشكال', note:'المذكر والمحايد بياخدوا -s على الاسم', head:['الجنس','الـArtikel','مثال'],
  rows:[['مذكر','des','das Auto des Mannes / des Vaters'],['محايد','des','die Farbe des Hauses / des Kindes'],['مؤنث','der','die Idee der Frau'],['جمع','der','die Meinung der Leute']]},
 {t:'حروف جر + Genitiv', note:'دي اللي بتظهر في الامتحان', head:['الحرف','المعنى','مثال'],
  rows:[['wegen','بسبب','Wegen des Regens bleiben wir zu Hause.'],['trotz','برغم','Trotz des Regens gehen wir spazieren.'],['während','أثناء','Während des Kurses darf man nicht telefonieren.'],['innerhalb','خلال / جوه','Innerhalb einer Woche bekommst du Antwort.'],['außerhalb','بره','Außerhalb der Stadt ist es ruhiger.'],['statt','بدل','Statt eines Autos kaufe ich ein Fahrrad.']]},
 {t:'obwohl مقابل trotz', note:'نفس المعنى، شكلين', head:['جملة وصلية','تعبير مختصر'],
  rows:[['Obwohl es geregnet hat, sind wir gegangen.','Trotz des Regens sind wir gegangen.'],['Obwohl er müde war, hat er gearbeitet.','Trotz seiner Müdigkeit hat er gearbeitet.'],['Obwohl sie keine Zeit hatte, kam sie.','Trotz fehlender Zeit kam sie.']]}
],
verbs: [
 {t:'١٢ تعبير بـGenitiv', note:'احفظهم كوحدة', head:['التعبير','المعنى'],
  rows:[['wegen des Wetters','بسبب الجو'],['trotz der Arbeit','برغم الشغل'],['während des Unterrichts','أثناء الدرس'],['innerhalb eines Monats','خلال شهر'],['außerhalb der Arbeitszeit','بره وقت الشغل'],['statt eines Termins','بدل ميعاد'],['die Meinung des Chefs','رأي المدير'],['die Adresse der Firma','عنوان الشركة'],['der Preis des Autos','سعر العربية'],['das Ende des Kurses','نهاية الكورس'],['die Kosten des Projekts','تكاليف المشروع'],['die Dauer des Vertrags','مدة العقد']]}
],
mistakes: [
 {wrong:'Obwohl es teuer war, aber ich habe es gekauft.', right:'Obwohl es teuer war, habe ich es gekauft.', why:'obwohl لوحدها كفاية؛ مفيش «aber» بعدها.'},
 {wrong:'Wegen dem Regen bleiben wir zu Hause.', right:'Wegen des Regens bleiben wir zu Hause.', why:'wegen + Genitiv في الكتابة والامتحان. «wegen dem» كلام شفوي بس.'},
 {wrong:'Trotz des Regen gehen wir raus.', right:'Trotz des Regens gehen wir raus.', why:'المذكر بياخد -s في الـGenitiv: des Regens.'},
 {wrong:'Das Auto von meines Vaters.', right:'Das Auto meines Vaters.', why:'مش بنجمع von مع Genitiv؛ اختار واحد.'},
 {wrong:'Während dem Kurs darf man nicht telefonieren.', right:'Während des Kurses', why:'während + Genitiv.'},
 {wrong:'Die Farbe der Haus.', right:'Die Farbe des Hauses.', why:'Haus محايد → des + -s.'}
],
ex: [
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ es teuer war, habe ich es gekauft.', o:['Obwohl','Trotz','Wegen'], a:0, why:'جملة وصلية (war في الآخر) → obwohl. trotz/wegen بيجوا مع اسم.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ des Regens bleiben wir zu Hause.', o:['Wegen','Obwohl','Damit'], a:0, why:'wegen + Genitiv = بسبب.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ des schlechten Wetters sind wir gewandert.', o:['Trotz','Wegen','Statt'], a:0, why:'عكس المتوقع (برغم الجو) → trotz.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Das ist das Auto ___ Vaters.', o:['meines','meinem','meinen'], a:0, why:'Genitiv مذكر: meines Vaters (+ -s على الاسم).'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Die Farbe ___ Hauses ist weiß.', o:['des','dem','der'], a:0, why:'Haus محايد → des Hauses.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Die Meinung ___ Frau ist wichtig.', o:['der','die','des'], a:0, why:'مؤنث في الـGenitiv → der.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ des Kurses darf man nicht telefonieren.', o:['Während','Wegen','Trotz'], a:0, why:'أثناء الدرس → während + Genitiv.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ einer Woche bekommst du eine Antwort.', o:['Innerhalb','Außerhalb','Statt'], a:0, why:'خلال أسبوع → innerhalb.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Er arbeitet, ___ er krank ist.', o:['obwohl','trotz','wegen'], a:0, why:'جملة وصلية (ist في الآخر) → obwohl.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ des schlechten Wetters hat das Fest Spaß gemacht.', o:['Trotz','Wegen','Obwohl'], a:0, why:'+ اسم في الـGenitiv (des Wetters) → trotz.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: / obwohl / ich / müde / war / , / ich / bin / gegangen', o:['Obwohl ich müde war, bin ich gegangen.','Obwohl ich war müde, bin ich gegangen.','Obwohl ich müde war, ich bin gegangen.'], a:0, why:'war آخر الجملة الوصلية، وبعد الفاصلة الفعل bin.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: / wegen / des / wir / bleiben / Regens / zu Hause', o:['Wegen des Regens bleiben wir zu Hause.','Wegen des Regens wir bleiben zu Hause.','Wegen dem Regen bleiben wir zu Hause.'], a:0, why:'wegen + Genitiv، والفعل بعد التعبير الأول: bleiben wir.'}
]};

window.NETZ_G = window.NETZ_G || {};
window.NETZ_G[45] = {
de: 'Infinitiv mit zu · das Verb lassen',
t: 'المصدر مع zu — والفعل lassen',
ref: 'Netzwerk neu B1 — Kapitel 1 (Infinitiv mit zu, Verb lassen)',
why:[
'فيه أفعال وتعبيرات لو جت، الفعل اللي بعدها بييجي مصدر مع أداة المصدر في الآخر: يحاول، يتمنى، يخطط، ينسى، يبدأ، ناوي، عنده نفس، مهم، صعب.',
'ولو الفعل منفصل، أداة المصدر بتدخل بين المقطعين. ولو الفعل مش منفصل، بتقف قبله عادي. ولو الجملة فيها فعل مساعد، مفيش أداة مصدر خالص.',
'فعل «يخلي» صغير لكنه بيعمل حاجات كتير: يخلي حد يعمل حاجة، أو يسيب، أو يسمح. وفي الماضي بيفضل مصدر في الآخر، مش اسم مفعول.',
'ودي نقطة امتحان مشهورة: في الماضي مع «يخلي» الفعل بيفضل مصدر.'
],
tables:[
 {t:'أمثلة — المصدر مع الأداة، وفعل يخلي', note:'الفعل في الآخر', head:['الألماني','المعنى'],
  rows:[
['Ich versuche, mehr zu lernen.','بحاول أتعلم أكتر'],
['Ich habe vergessen, ihn anzurufen.','نسيت أكلمه'],
['Ich muss früh aufstehen.','لازم أصحى بدري'],
['Ich lasse mein Auto reparieren.','بخلي حد يصلح عربيتي'],
['Lass mich in Ruhe.','سيبني في حالي'],
['Ich habe das reparieren lassen.','خليت حد يصلحه']
]},
  {t:'أفعال وتعبيرات + zu + مصدر', note:'كلهم بيفتحوا مجال للمصدر', head:['التعبير','مثال'],
  rows:[['versuchen','Ich versuche, früher zu schlafen.'],['hoffen','Ich hoffe, dich bald zu sehen.'],['planen','Wir planen, nach Deutschland zu fahren.'],['vergessen','Er hat vergessen, mich anzurufen.'],['anfangen','Sie fängt an, Deutsch zu lernen.'],['vorhaben','Ich habe vor, die Prüfung zu machen.'],['Lust haben','Hast du Lust, ins Kino zu gehen?'],['wichtig sein','Es ist wichtig, jeden Tag zu üben.']]},
 {t:'lassen في التلات معانيه', note:'نفس الفعل، وظائف مختلفة', head:['المعنى','مثال'],
  rows:[['يخلي حد يعمل حاجة','Ich lasse mein Auto reparieren.'],['يسيب / يترك','Lass mich in Ruhe.'],['يسمح','Meine Eltern lassen mich ausgehen.'],['ماضي','Ich ließ das reparieren.'],['Perfekt','Ich habe das reparieren lassen.']]},
 {t:'zu ولا من غير zu؟', note:'الـModalverb بيلغي zu', head:['مع zu','من غير zu'],
  rows:[['Ich versuche zu kommen.','Ich muss kommen.'],['Ich hoffe zu bestehen.','Ich will bestehen.'],['Ich plane zu fliegen.','Ich kann fliegen.']]}
],
verbs: [
 {t:'١٢ فعل مع zu (وشكل المنفصل)', note:'الـzu بيدخل جوه الفعل المنفصل', head:['الفعل','مع zu','مثال'],
  rows:[['lernen','zu lernen','Ich versuche, mehr zu lernen.'],['kommen','zu kommen','Ich hoffe, pünktlich zu kommen.'],['machen','zu machen','Ich plane, die Prüfung zu machen.'],['arbeiten','zu arbeiten','Er versucht, in Deutschland zu arbeiten.'],['anrufen','anzurufen','Ich habe vergessen, dich anzurufen.'],['aufstehen','aufzustehen','Ich versuche, früh aufzustehen.'],['einkaufen','einzukaufen','Wir planen, heute einzukaufen.'],['anfangen','anzufangen','Ich habe vor, sofort anzufangen.'],['mitkommen','mitzukommen','Hast du Lust, mitzukommen?'],['aufhören','aufzuhören','Er versucht, mit dem Rauchen aufzuhören.'],['bewerben','sich zu bewerben','Ich plane, mich zu bewerben.'],['verbessern','zu verbessern','Ich hoffe, mein Deutsch zu verbessern.']]}
],
mistakes: [
 {wrong:'Ich versuche mehr zu lernen. (ناقصة الفاصلة)', right:'Ich versuche, mehr zu lernen.', why:'الفاصلة قبل جملة المصدر لما تكون الجملة طويلة أو بعد versuchen/hoffen.'},
 {wrong:'Ich versuche anzurufen ihn.', right:'Ich versuche, ihn anzurufen.', why:'الفعل مع zu بيروح الآخر، والمفعول قبله.'},
 {wrong:'Ich muss zu lernen.', right:'Ich muss lernen.', why:'بعد الـModalverb مفيش zu.'},
 {wrong:'Ich habe mein Auto reparieren gelassen.', right:'Ich habe mein Auto reparieren lassen.', why:'في الـPerfekt مع lassen، بيفضل مصدر في الآخر مش Partizip.'},
 {wrong:'Ich lasse mich das Auto reparieren.', right:'Ich lasse mein Auto reparieren.', why:'اللي بيحصل عليه الفعل هو العربية، مش أنا: mein Auto.'},
 {wrong:'Ich habe vergessen dich anzurufen.', right:'Ich habe vergessen, dich anzurufen.', why:'فاصلة + المفعول قبل الفعل مع zu.'}
],
ex: [
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich versuche, mehr Deutsch ___ .', o:['zu lernen','lernen','lerne'], a:0, why:'versuchen + zu + مصدر في الآخر.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich habe vergessen, dich ___ .', o:['anzurufen','zu anrufen','anrufen'], a:0, why:'anrufen فعل منفصل: الـzu بيدخل جوه: anzurufen.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich muss heute früh ___ .', o:['aufstehen','aufzustehen','zu aufstehen'], a:0, why:'بعد muss مفيش zu: muss … aufstehen.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Hast du Lust, ins Kino ___ ?', o:['zu gehen','gehen','gehst'], a:0, why:'Lust haben + zu + مصدر.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich lasse mein Auto ___ .', o:['reparieren','zu reparieren','repariert'], a:0, why:'lassen + مصدر: lasse … reparieren.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ mich in Ruhe!', o:['Lass','Lässt','Lassen'], a:0, why:'أمر مع du من lassen: Lass.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich habe mein Auto reparieren ___ .', o:['lassen','gelassen','zu lassen'], a:0, why:'في الـPerfekt lassen بيفضل مصدر.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Es ist wichtig, jeden Tag ___ .', o:['zu üben','üben','übst'], a:0, why:'wichtig sein + zu + مصدر.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Wir planen, nach Deutschland ___ .', o:['zu fahren','fahren','fährt'], a:0, why:'planen + zu + مصدر.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Meine Eltern lassen mich nicht ___ .', o:['ausgehen','auszugehen','ausgeht'], a:0, why:'lassen + مصدر من غير zu.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: , / ich / versuche / früher / aufzustehen', o:['Ich versuche, früher aufzustehen.','Ich versuche, früher zu aufstehen.','Ich versuche früher aufzustehen.'], a:0, why:'الفعل المنفصل: auf + zu + stehen = aufzustehen، والفاصلة قبل جملة المصدر.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: / ich / lasse / reparieren / mein Auto / .', o:['Ich lasse mein Auto reparieren.','Ich lasse reparieren mein Auto.','Ich lasse mein Auto zu reparieren.'], a:0, why:'lassen + المفعول + مصدر في الآخر.'}
]};

window.NETZ_G = window.NETZ_G || {};
window.NETZ_G[46] = {
de: 'Passiv: Präsens, Präteritum, Perfekt · Passiv mit Modalverben',
t: 'المبني للمجهول — لما الفعل يهم أكتر من الفاعل',
ref: 'Netzwerk neu B1 — Kapitel 10 (Passiv, Passiv mit Modalverben)',
why:[
'في الأخبار والتقارير والشغل، الفاعل مش مهم؛ اللي مهم اللي حصل. هنا بييجي المبني للمجهول: فعل «بيتبني» + اسم المفعول.',
'في الماضي التام فيه شكل خاص: اسم المفعول + كلمة «بقى» في صورة مختصرة، مش الصورة العادية. الصورة العادية بتيجي لما الفعل «بقى» يكون فعل عادي، لكن في المجهول بتبقى مختصرة. دي أشهر نقطة بيغلطوا فيها.',
'لو عايز تقول مين اللي عمل الحاجة، بتستخدم حرف للشخص، وحرف تاني للسبب أو الوسيلة. ولو الفاعل مش مهم أو مش معروف، بتسيبه خالص، وده طبيعي في الألماني مش نقص في الجملة.',
'مع الفعل المساعد: المساعد بيتصرّف، والمجهول بيبقى مصدر في الآخر. ده التعبير اللي بتشوفه في كل إيميل رسمي وإعلان وظيفة.'
],
tables:[
 {t:'أمثلة — المبني للمجهول', note:'الفاعل مش مهم، الفعل هو المهم', head:['الألماني','المعنى'],
  rows:[
['Das Haus wird gebaut.','البيت بيتبني'],
['Das Haus wurde 1990 gebaut.','البيت اتبنى سنة ١٩٩٠'],
['Das Haus ist gebaut worden.','البيت اتبنى (ماضي تام)'],
['Das muss gemacht werden.','ده لازم يتعمل'],
['Das Buch wurde von Goethe geschrieben.','الكتاب اتكتب بواسطة جوته'],
['Hier wird nicht geraucht.','هنا ممنوع التدخين']
]},
  {t:'الـPassiv في التلات أزمنة', note:'werden بيتصرّف، Partizip II في الآخر', head:['الزمن','مثال','ملاحظة'],
  rows:[['Präsens','Das Haus wird gebaut.','wird + Partizip'],['Präteritum','Das Haus wurde gebaut.','wurde + Partizip'],['Perfekt','Das Haus ist gebaut worden.','ist + Partizip + worden'],['مع Modalverb','Das Haus muss gebaut werden.','Modal + Partizip + werden']]},
 {t:'werden في الـPassiv', note:'تصريف werden في المضارع والماضي', head:['الضمير','Präsens','Präteritum'],
  rows:[['ich','werde','wurde'],['du','wirst','wurdest'],['er/sie/es','wird','wurde'],['wir','werden','wurden'],['ihr','werdet','wurdet'],['sie/Sie','werden','wurden']]},
 {t:'von ولا durch؟', note:'شخص ولا سبب/وسيلة', head:['الحرف','الاستخدام','مثال'],
  rows:[['von + Dativ','شخص/جهة','Das Buch wurde von Goethe geschrieben.'],['durch + Akk','سبب أو وسيلة','Das Haus wurde durch das Feuer zerstört.'],['بدون حرف','مش مهم/مش معروف','Die Straße wird repariert.']]}
],
verbs: [
 {t:'١٢ فعل في الـPassiv', note:'نفس البناء: werden + Partizip II', head:['الفعل','Passiv (Präsens)','المعنى'],
  rows:[['bauen','wird gebaut','يتبني'],['reparieren','wird repariert','يتصلح'],['machen','wird gemacht','يتعمل'],['bezahlen','wird bezahlt','يتدفع'],['schreiben','wird geschrieben','يتكتب'],['lesen','wird gelesen','يتقرأ'],['kochen','wird gekocht','يتطبخ'],['verkaufen','wird verkauft','يتباع'],['prüfen','wird geprüft','يتفحص'],['einladen','wird eingeladen','يتدعى'],['ändern','wird geändert','يتغير'],['erklären','wird erklärt','يتشرح']]}
],
mistakes: [
 {wrong:'Das Haus ist gebaut geworden.', right:'Das Haus ist gebaut worden.', why:'في الـPassiv بتبقى worden، مش geworden.'},
 {wrong:'Das Haus wird gebaut werden? (مستقبل) / للـPräsens: Das Haus wird gebaut.', right:'Das Haus wird gebaut.', why:'werden + Partizip = مضارع مبني للمجهول. «wird gebaut werden» = Futur Passiv، استخدام تاني.'},
 {wrong:'Das Buch wurde von Goethe geschreibt.', right:'Das Buch wurde von Goethe geschrieben.', why:'بعد werden بييجي Partizip II، مش تصريف تاني.'},
 {wrong:'Das muss gemacht geworden.', right:'Das muss gemacht werden.', why:'مع الـModalverb: Partizip + werden (مصدر) في الآخر.'},
 {wrong:'Die Rechnung muss bezahlt worden.', right:'Die Rechnung muss bezahlt werden.', why:'worden بتيجي في الـPerfekt بس، مش مع الـModal.'},
 {wrong:'Das Haus wurde durch Goethe gebaut.', right:'Das Haus wurde von Goethe gebaut.', why:'الشخص بياخد von، والسبب/الوسيلة durch.'}
],
ex: [
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Das Haus ___ 1990 gebaut.', o:['wurde','wird','ist'], a:0, why:'سنة في الماضي → Präteritum Passiv: wurde + Partizip.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Die Straße ___ gerade repariert.', o:['wird','wurde','werden'], a:0, why:'gerade = دلوقتي → Präsens Passiv: wird.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Das Haus ist 1990 gebaut ___ .', o:['worden','geworden','werden'], a:0, why:'Perfekt Passiv: ist + Partizip + worden.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Die Rechnung muss bis Freitag ___ .', o:['bezahlt werden','bezahlt worden','bezahlen'], a:0, why:'Modal + Partizip + werden.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Das Buch wurde ___ Goethe geschrieben.', o:['von','durch','bei'], a:0, why:'الشخص → von + Dativ.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Das Haus wurde ___ das Feuer zerstört.', o:['durch','von','mit'], a:0, why:'السبب/الوسيلة → durch + Akkusativ.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Hier ___ nicht geraucht.', o:['wird','wurde','werden'], a:0, why:'Präsens Passiv للممنوعات: wird nicht geraucht.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Die Prüfung ___ morgen korrigiert.', o:['wird','wurde','worden'], a:0, why:'morgen → مضارع/مستقبل: wird + Partizip.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Die Formulare müssen alle ___ .', o:['ausgefüllt werden','ausgefüllt worden','ausfüllen'], a:0, why:'Modal + Partizip + werden.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Er ___ Arzt geworden? (مش Passiv)', o:['ist','wird','wurde'], a:0, why:'werden كفعل عادي (بقى) في الـPerfekt: ist … geworden.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: / das Haus / wird / gebaut / .', o:['Das Haus wird gebaut.','Das Haus wird baut.','Das Haus gebaut wird.'], a:0, why:'werden + Partizip II في الآخر.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: / die Rechnung / muss / bezahlt / werden / .', o:['Die Rechnung muss bezahlt werden.','Die Rechnung muss werden bezahlt.','Die Rechnung bezahlt muss werden.'], a:0, why:'Modal في المكان التاني، والـPassiv مصدر في الآخر: bezahlt werden.'}
]};

window.NETZ_G = window.NETZ_G || {};
window.NETZ_G[47] = {
de: 'Präteritum als Erzählzeit · vor/nach/während · Folgen: deshalb, sodass',
t: 'الحكي بالماضي — و«عشان كده» و«لدرجة إن»',
ref: 'Netzwerk neu B1 — Kapitel 3 (Präteritum, temporale Präpositionen vor/nach/während, Folgen mit deshalb/sodass)',
why:[
'في الكلام اليومي بنحكي بالماضي التام. لكن لما تحكي قصة أو تقرير أو خبر، الألماني بيستخدم الماضي البسيط. الصحافة والكتب كلها بيه، عشان كده لازم تعرف تصرّف أشهر الأفعال فيه من غير تفكير.',
'الأفعال المنتظمة بتاخد نهاية ثابتة، والشاذة بتغيّر حرفها. والأفعال المساعدة والمساعدة المودالية ليها صور خاصة لازم تتحفظ.',
'الروابط الزمنية: «قبل» و«بعد» بياخدوا الحالة غير المباشرة، و«أثناء» بتاخد حالة الملكية. دي نقطة امتحان.',
'التعبير عن النتيجة درجتين: «عشان كده» للنتيجة العادية بجملة رئيسية، و«لدرجة إن» للنتيجة الشديدة بجملة وصلية.'
],
tables:[
 {t:'أمثلة — الحكي بالماضي البسيط', note:'نفس الحكاية بالزمن المكتوب', head:['الألماني','المعنى'],
  rows:[
['Gestern sah ich einen Film.','امبارح شفت فيلم'],
['Er ging nach Berlin und studierte dort.','راح برلين ودرس هناك'],
['Es regnete stark, deshalb blieben wir zu Hause.','كانت بتمطر جامد، عشان كده قعدنا في البيت'],
['Es regnete stark, sodass das Fest ausfiel.','كانت بتمطر جامد لدرجة إن الحفلة اتلغت'],
['Vor dem Studium wohnte ich in Kairo.','قبل الدراسة كنت ساكن في القاهرة'],
['Während des Kurses lernte ich viel.','أثناء الكورس اتعلمت كتير']
]},
  {t:'الـPräteritum: أشهر ١٢ فعل', note:'المنتظم -te، والشاذ بيغيّر الحرف', head:['المصدر','ich','er/sie/es','نوع'],
  rows:[['machen','machte','machte','منتظم'],['arbeiten','arbeitete','arbeitete','منتظم'],['kaufen','kaufte','kaufte','منتظم'],['gehen','ging','ging','شاذ'],['kommen','kam','kam','شاذ'],['sehen','sah','sah','شاذ'],['schreiben','schrieb','schrieb','شاذ'],['finden','fand','fand','شاذ'],['sein','war','war','شاذ'],['haben','hatte','hatte','شاذ'],['werden','wurde','wurde','شاذ'],['können','konnte','konnte','Modal']]},
 {t:'vor / nach / während', note:'الحالة بتتحدد بالحرف', head:['الحرف','الحالة','مثال'],
  rows:[['vor','Dativ','Vor dem Studium wohnte ich in Kairo.'],['nach','Dativ','Nach dem Studium zog ich nach Berlin.'],['während','Genitiv','Während des Kurses lernte ich viel.'],['seit','Dativ','Seit dem Umzug habe ich mehr Ruhe.'],['bis','Akkusativ','Bis zum Ende des Monats muss ich warten.']]},
 {t:'deshalb ولا sodass؟', note:'نتيجة عادية مقابل نتيجة شديدة', head:['الرابط','الترتيب','مثال'],
  rows:[['deshalb','فعل + فاعل','Es regnete stark. Deshalb blieben wir zu Hause.'],['sodass','فاعل + فعل (الآخر)','Es regnete stark, sodass das Fest ausfiel.'],['darum/deswegen','فعل + فاعل','Ich war krank, darum kam ich nicht.'],['so … dass','صفة + dass','Es war so kalt, dass wir nicht rausgingen.']]}
],
verbs: [
 {t:'عشرون فعل في الـPräteritum', note:'دي اللي بتظهر في الحكي والقراءة', head:['المصدر','ich','du'],
  rows:[['sein','war','warst'],['haben','hatte','hattest'],['werden','wurde','wurdest'],['gehen','ging','gingst'],['kommen','kam','kamst'],['sehen','sah','sahst'],['schreiben','schrieb','schriebst'],['lesen','las','last'],['finden','fand','fandst'],['geben','gab','gabst'],['nehmen','nahm','nahmst'],['sprechen','sprach','sprachst'],['fahren','fuhr','fuhrst'],['fliegen','flog','flogst'],['bleiben','blieb','bliebst'],['arbeiten','arbeitete','arbeitetest'],['machen','machte','machtest'],['kaufen','kaufte','kauftest'],['können','konnte','konntest'],['müssen','musste','musstest']]}
],
mistakes: [
 {wrong:'Es regnete stark, deshalb das Fest ausfiel.', right:'Es regnete stark, deshalb fiel das Fest aus.', why:'deshalb + فعل + فاعل. الترتيب الوصلي محتاج sodass.'},
 {wrong:'Es regnete stark, sodass wir blieben zu Hause.', right:'Es regnete stark, sodass wir zu Hause blieben.', why:'sodass جملة وصلية: الفعل في الآخر.'},
 {wrong:'Während dem Kurs lernte ich viel.', right:'Während des Kurses lernte ich viel.', why:'während + Genitiv في الكتابة.'},
 {wrong:'Nach dem Studium ich zog nach Berlin.', right:'Nach dem Studium zog ich nach Berlin.', why:'بعد التعبير الزمني في الأول، الفعل تاني: zog ich.'},
 {wrong:'Vor dem Krieg er war Kind.', right:'Vor dem Krieg war er Kind.', why:'نفس القاعدة: الفعل بعد التعبير الأول.'},
 {wrong:'Ich habe gestern einen Film gesehen, deshalb ich war müde.', right:'Ich habe gestern einen Film gesehen, deshalb war ich müde.', why:'deshalb بيقلب الترتيب: war ich.'}
],
ex: [
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Gestern ___ ich einen Film.', o:['sah','sehe','gesehen'], a:0, why:'حكي في الماضي بـPräteritum: sah.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Er ___ nach Berlin, als er 20 war.', o:['ging','geht','gegangen'], a:0, why:'gehen في الـPräteritum = ging.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Wir ___ keine Zeit, deshalb sind wir nicht gekommen.', o:['hatten','haben','hatte'], a:0, why:'wir + haben في الـPräteritum = hatten.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Es regnete stark, ___ das Fest ausfiel.', o:['sodass','deshalb','damit'], a:0, why:'جملة وصلية (ausfiel في الآخر) + نتيجة شديدة → sodass.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Es regnete stark, ___ blieben wir zu Hause.', o:['deshalb','sodass','weil'], a:0, why:'بعدها الفعل blieben مباشرة → deshalb.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ des Studiums arbeitete er in einem Café.', o:['Während','Vor','Nach'], a:0, why:'أثناء الدراسة → während + Genitiv.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ dem Krieg lebte die Familie in Kairo.', o:['Vor','Während','Nach'], a:0, why:'قبل الحرب → vor + Dativ.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ dem Umzug habe ich mehr Ruhe.', o:['Seit','Vor','Bis'], a:0, why:'من ساعة الانتقال → seit + Dativ.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Es war so kalt, ___ wir nicht rausgingen.', o:['dass','sodass','deshalb'], a:0, why:'so + صفة + dass = لدرجة إن.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich ___ das Buch sehr interessant.', o:['fand','finde','gefunden'], a:0, why:'finden في الـPräteritum = fand.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: / nach dem Studium / zog / ich / nach Berlin / .', o:['Nach dem Studium zog ich nach Berlin.','Nach dem Studium ich zog nach Berlin.','Nach dem Studium zog nach Berlin ich.'], a:0, why:'بعد التعبير الزمني، الفعل zog تاني ثم الفاعل.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: , / es / stark / regnete / sodass / ausfiel / das Fest', o:['Es regnete stark, sodass das Fest ausfiel.','Es regnete stark, sodass das Fest fiel aus.','Es regnete stark, sodass ausfiel das Fest.'], a:0, why:'sodass + فاعل + فعل في الآخر (ausfiel).'}
]};

window.NETZ_G = window.NETZ_G || {};
window.NETZ_G[48] = {
de: 'Adjektivdeklination ohne Artikel · je … desto',
t: 'الصفة من غير Artikel — و«كل ما… كل ما…»',
ref: 'Netzwerk neu B1 — Kapitel 9 (Adjektivdeklination ohne Artikel) · Kapitel 12 (je … desto)',
why:[
'لما الاسم ييجي من غير أداة خالص (جمع، أو كمية غير محددة، أو مواد)، الصفة هي اللي بتشيل كل العلامات. دي أقوى نهاية للصفة، لأن مفيش أداة توضّح الجنس أو الحالة.',
'الجدول: حالة الفاعل للمذكر نهاية، وللمؤنث نهاية تانية، وللمحايد نهاية تالتة، وللجمع نهاية. وفي حالة المفعول بيتغير المذكر بس، وفي الحالة غير المباشرة كله بياخد نهاية واحدة.',
'«كل ما… كل ما» شكلها ثابت: أداة أولى + صفة مقارنة + الفعل، وبعدها أداة تانية + صفة مقارنة + الفعل + الفاعل. لاحظ إن الفعل بعد الصفة على طول، مش بعد الفاعل.',
'أمثلة عملية للامتحان: كل ما تبدأ بدري، يبقى أحسن، وكل ما خبرتك تزيد، فرصك تكبر. ولو الصفة طويلة، مفيش مشكلة.'
],
tables:[
 {t:'أمثلة — من غير أداة، وكل ما', note:'النهاية على الصفة', head:['الألماني','المعنى'],
  rows:[
['Ich trinke gern guten Wein.','بحب أشرب نبيت كويس'],
['Ich möchte frisches Brot kaufen.','عايز أشتري عيش طازة'],
['Trotz schlechten Wetters sind wir gewandert.','برغم الجو الوحش مشينا'],
['Je mehr ich lerne, desto besser verstehe ich.','كل ما أذاكر أكتر، أفهم أحسن'],
['Je früher du anfängst, desto besser ist es.','كل ما تبدأ بدري، يبقى أحسن'],
['mit gutem Wein','بنبيت كويس']
]},
  {t:'الصفة بدون Artikel', note:'الصفة بتشيل العلامة كلها', head:['','مذكر','مؤنث','محايد','جمع'],
  rows:[['Nominativ','guter Wein','gute Milch','frisches Brot','gute Ideen'],['Akkusativ','guten Wein','gute Milch','frisches Brot','gute Ideen'],['Dativ','gutem Wein','guter Milch','gutem Brot','guten Ideen'],['Genitiv','guten Weines','guter Milch','guten Brotes','guter Ideen']]},
 {t:'تلات جداول جانب بعض', note:'نفس الصفة، والفرق في اللي قبلها', head:['بدون Artikel','بعد ein','بعد der'],
  rows:[['guter Wein','ein guter Wein','der gute Wein'],['gute Milch','eine gute Milch','die gute Milch'],['frisches Brot','ein frisches Brot','das frische Brot'],['mit gutem Wein','mit einem guten Wein','mit dem guten Wein']]},
 {t:'je … desto', note:'الاتنين بياخدوا صفة مقارنة والفعل بعدها', head:['الجملة','المعنى'],
  rows:[['Je mehr ich lerne, desto besser verstehe ich.','كل ما أذاكر أكتر، أفهم أحسن'],['Je früher du anfängst, desto besser ist es.','كل ما تبدأ بدري، يبقى أحسن'],['Je länger ich warte, desto teurer wird es.','كل ما أستنى، بيغلى'],['Je mehr Erfahrung du hast, desto größer sind deine Chancen.','كل ما خبرتك تزيد، فرصك تكبر']]}
],
verbs: [
 {t:'١٢ تعبير بدون Artikel', note:'شائعة في الكلام اليومي', head:['التعبير','المعنى'],
  rows:[['guter Wein','نبيت كويس'],['frisches Brot','عيش طازة'],['kaltes Wasser','مياه ساقعة'],['heiße Milch','لبن سخن'],['gute Ideen','أفكار حلوة'],['mit öffentlichen Verkehrsmitteln','بالمواصلات العامة'],['aus finanziellen Gründen','لأسباب مالية'],['trotz schlechten Wetters','برغم الجو الوحش'],['ohne großen Aufwand','من غير مجهود كبير'],['bei schönem Wetter','في جو حلو'],['nach langem Warten','بعد انتظار طويل'],['aus gesundheitlichen Gründen','لأسباب صحية']]}
],
mistakes: [
 {wrong:'Ich trinke guter Wein? (في الـAkkusativ: guten Wein)', right:'Ich trinke guten Wein.', why:'Wein مفعول مذكر → guten، مش guter.'},
 {wrong:'mit guter Wein', right:'mit gutem Wein', why:'mit + Dativ، ومذكر → gutem.'},
 {wrong:'frisch Brot', right:'frisches Brot', why:'الصفة قبل الاسم لازم تاخد نهاية: frisches (محايد).'},
 {wrong:'Je mehr ich lerne, desto ich verstehe besser.', right:'Je mehr ich lerne, desto besser verstehe ich.', why:'بعد desto + الصفة، الفعل بييجي على طول.'},
 {wrong:'Je mehr ich lerne, desto besser.', right:'Je mehr ich lerne, desto besser verstehe ich.', why:'desto محتاجة جملة كاملة: صفة + فعل + فاعل.'},
 {wrong:'aus finanzieller Gründen', right:'aus finanziellen Gründen', why:'Gründe جمع، وaus + Dativ → finanziellen.'}
],
ex: [
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich trinke gern ___ Wein.', o:['guten','guter','gutem'], a:0, why:'Wein مذكر مفعول → Akkusativ بدون Artikel: guten.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich möchte ___ Brot kaufen.', o:['frisches','frischer','frischen'], a:0, why:'Brot محايد مفعول → frisches.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich fahre mit ___ Bus zur Arbeit.', o:['öffentlichem','öffentlicher','öffentlichen'], a:0, why:'mit + Dativ، وBus مذكر → öffentlichem.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Trotz ___ Wetters sind wir gewandert.', o:['schlechten','schlechter','schlechtem'], a:0, why:'trotz + Genitiv، ومحايد → schlechten.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich habe ___ Ideen.', o:['gute','guter','guten'], a:0, why:'جمع مفعول بدون Artikel → gute.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Je mehr ich übe, ___ besser werde ich.', o:['desto','je','weil'], a:0, why:'الشكل الثابت: je + مقارنة، desto + مقارنة. (umso مقبولة كمان في الكلام.)'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ früher du anfängst, desto besser ist es.', o:['Je','Desto','Umso'], a:0, why:'الجزء الأول بيبدأ بـJe.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Je länger ich warte, desto teurer ___ es.', o:['wird','werden','wurde'], a:0, why:'es → wird، والفعل بعد الصفة على طول.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Bei ___ Wetter gehen wir spazieren.', o:['schönem','schöner','schönen'], a:0, why:'bei + Dativ، ومحايد (Wetter) → schönem.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Aus ___ Gründen kann ich nicht kommen.', o:['finanziellen','finanzieller','finanziellem'], a:0, why:'Gründe جمع + Dativ → finanziellen.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: / je / ich / mehr / lerne / , / desto / verstehe / besser / ich', o:['Je mehr ich lerne, desto besser verstehe ich.','Je mehr ich lerne, desto ich verstehe besser.','Je ich mehr lerne, desto besser verstehe ich.'], a:0, why:'je + صفة مقارنة + الفعل، ثم desto + صفة + فعل + فاعل.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: / ich / trinke / gern / guten / Wein / .', o:['Ich trinke gern guten Wein.','Ich trinke gern guter Wein.','Ich trinke gern gutem Wein.'], a:0, why:'Akkusativ مذكر بدون Artikel → guten.'}
]};
  var SRC = window.NETZ_G || {};
  for (var sk in SRC){ if(Object.prototype.hasOwnProperty.call(SRC,sk)) NEW[sk] = SRC[sk]; }
  function apply(){
    var added=0, kept=0;
    for (var k in NEW){
      if(!Object.prototype.hasOwnProperty.call(NEW,k)) continue;
      var L = +k;
      if(!G[L]){ G[L] = keepOldDrills(L, NEW[L]); added++; }
      else { kept++; }
    }
    for (var lk in NETZ.lessons){
      if(!Object.prototype.hasOwnProperty.call(NETZ.lessons,lk)) continue;
      var n = +lk;
      if(G[n]) addRef(G[n], n);
      var l3 = (window.L3||{})[n];
      if(l3 && l3.g) addRef(l3.g, n);
    }
    window.NETZ_APPLIED = {added: added, keptExisting: kept};
  }
  apply();
  /* لو ملفات الدروس أو التمارين اتحمّلت بعد الملف ده، بنعيد التطبيق مرة على load.
     التطبيق idempotent: الدرس اللي اتعمل له GDEEP مابيتكررش، وسطر المرجع مابيتكررش. */
  if(typeof document !== 'undefined' && document.readyState !== 'complete' && window.addEventListener){
    window.addEventListener('load', apply);
  }
})();
