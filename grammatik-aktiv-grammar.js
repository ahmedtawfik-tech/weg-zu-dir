/* grammatik-aktiv-grammar.js — طبقة Grammatik aktiv A1–B1 (2. aktualisierte Ausgabe) على «Weg zu dir»
   بيقرا window.GAK (grammatik-aktiv-data.js) وبيعمل تلات حاجات:
   1) سطر المرجع: كل درس مكتوب عليه رقم الفصل/الفصول من Grammatik aktiv، بنفس شكل باقي المصادر.
   2) الدروس اللي القاعدة بتاعتها مش موجودة خالص: بيدّيها شرح عميق كامل (window.GDEEP[n]).
   3) الدروس اللي ليها شرح عميق بالفعل: بيزود عليها قسم القاعدة الجديدة (جداول + أخطاء + تمارين)
      من غير ما يمسح اللي موجود.
   مفيش نسخ من الكتاب: الأرقام والعناوين بصياغتنا، والألماني والعربي مكتوبين هنا.
   الملف idempotent: تحميله مرتين مابيضاعفش حاجة. */
(function(){
  'use strict';
  var G = window.GDEEP = window.GDEEP || {};
  var GAK = window.GAK || {chapters:[], lessons:{}};
  var BY = GAK.lessons || {};
  function built(k){ return !!(window.GA_G && Object.prototype.hasOwnProperty.call(window.GA_G, k)); }
  function label(L){
    var ks = BY[L]; if(!ks || !ks.length) return '';
    var out = [];
    for (var i=0;i<ks.length;i++){
      var k = ks[i], ch = null;
      for (var j=0;j<GAK.chapters.length;j++){ if(GAK.chapters[j].k===k){ ch = GAK.chapters[j]; break; } }
      if(!ch) continue;
      /* الفصل اللي التطبيق بيشرحه أو بيشرح جزء منه بيتكتب؛ والجديد بيتكتب بس لما محتواه يتبني فعلاً */
      if(ch.status !== 'new' || built(k)) out.push(k);
    }
    return out.length ? ('Grammatik aktiv A1–B1 — Kapitel ' + out.join(', ')) : '';
  }
  function setGA(obj, L){
    if(!obj || typeof obj.ref !== 'string') return;
    var lab = label(L); if(!lab) return;
    if(obj.ref.indexOf(lab) >= 0) return;
    if(obj.ref.indexOf('Grammatik aktiv') >= 0){
      obj.ref = obj.ref.replace(/Grammatik aktiv[^·]*/, lab + ' ').replace(/\s*·\s*$/, '').replace(/\s{2,}/g,' ').replace(/\s+·/g,' ·');
      obj.ref = obj.ref.trim();
      return;
    }
    obj.ref = obj.ref ? (obj.ref + ' · ' + lab) : lab;
  }
  function keepOldDrills(L, e){
    var old = (window.DRILL||{})[L];
    if(!Array.isArray(old) || !old.length) return e;
    var seen = {}; e.ex.forEach(function(x){ seen[x.q] = 1; });
    var extra = [];
    old.forEach(function(x){
      if(!x || !x.q || seen[x.q]) return;
      if(!Array.isArray(x.o) || !x.o.length || typeof x.a !== 'number') return;
      extra.push({pt:'تمارين الدرس', type:x.type||'اختيار', q:x.q, o:x.o, a:x.a, why:x.why||''});
    });
    if(extra.length) e.ex = extra.concat(e.ex);
    return e;
  }
window.GA_G = window.GA_G || {};
window.GA_G[9] = {mode:'screen', lesson:18,
de:'Imperativ: du, ihr und Sie',
t:'الأمر — du و ihr و Sie، والفرق بينهم',
ref:'Grammatik aktiv A1–B1 — Kapitel 9',
why:[
'الأمر في الألماني ليه تلات أشكال، واختيار الشكل بيعتمد على مين بتكلمه: واحد قريب، أو جماعة قريبة، أو حد رسمي. الدرس هنا بيركّز على الأول والتاني، لأن اللي في التطبيق كان بس الشكل الرسمي.',
'شكل المخاطب المفرد: بنشيل نهاية المصدر، وبنشيل النهاية اللي بتخص الضمير كمان. ولو جذر الفعل بيخلص بحرف ساكن ثقيل، بنضيف حرف متحرك للوضوح. والأفعال اللي بتغيّر حرفها بترجع لأصلها في الأمر.',
'شكل الجماعة القريبة: نفس المصدر من غير نهايته، وده أسهل شكل فيهم. والشكل الرسمي: المصدر + الضمير، ومكان الضمير بعد الفعل على طول.',
'الأفعال اللي بتتفصل: الجزء الأول بيروح الآخر. وفعل «يكون» شاذ في الأمر وليه شكل خاص لكل مخاطب. ولما تضيف «من فضلك» أو «شوية»، الجملة بتبقى ألطف من غير ما تتغير القاعدة.'
],
tables:[
 {t:'أمثلة — الأمر بالتلات أشكال', note:'واحد قريب، جماعة قريبة، رسمي', head:['الألماني','المعنى'],
  rows:[
['Komm bitte langsamer!','تعالى بالراحة لو سمحت (لواحد)'],
['Helft mir bitte!','ساعدوني لو سمحت (لجماعة)'],
['Nehmen Sie bitte Platz!','اتفضل اقعد (رسمي)'],
['Sei ruhig!','اهدى (لواحد)'],
['Mach die Tür auf!','افتح الباب (لواحد)'],
['Warte einen Moment!','استنى لحظة (لواحد)']
]},
  {t:'أمثلة — الأمر بالتلات أشكال', note:'واحد قريب، جماعة قريبة، رسمي', head:['الألماني','المعنى'],
  rows:[
['Komm bitte langsamer!','تعالى بالراحة لو سمحت (لواحد)'],
['Helft mir bitte!','ساعدوني لو سمحت (لجماعة)'],
['Nehmen Sie bitte Platz!','اتفضل اقعد (رسمي)'],
['Sei ruhig!','اهدى (لواحد)'],
['Mach die Tür auf!','افتح الباب (لواحد)'],
['Warte einen Moment!','استنى لحظة (لواحد)']
]},
  {t:'التلات أشكال', note:'نفس الفعل، مخاطب مختلف', head:['du','ihr','Sie'],
  rows:[['Komm!','Kommt!','Kommen Sie!'],['Warte!','Wartet!','Warten Sie!'],['Arbeite!','Arbeitet!','Arbeiten Sie!'],['Sprich!','Sprecht!','Sprechen Sie!'],['Fahr!','Fahrt!','Fahren Sie!'],['Sei ruhig!','Seid ruhig!','Seien Sie ruhig!']]},
 {t:'إزاي تعمل شكل du', note:'تلات خطوات', head:['الخطوة','مثال'],
  rows:[['شيل -en من المصدر','kommen → komm'],['شيل -st لو كانت موجودة','du kommst → komm'],['لو الجذر بيخلص بـ-t/-d ضيف -e','warten → warte، arbeiten → arbeite']]},
 {t:'أفعال منفصلة وأمرها', note:'الـPräfix في الآخر', head:['المصدر','du','ihr'],
  rows:[['aufstehen','Steh auf!','Steht auf!'],['anrufen','Ruf an!','Ruft an!'],['mitkommen','Komm mit!','Kommt mit!'],['aufmachen','Mach auf!','Macht auf!'],['einsteigen','Steig ein!','Steigt ein!']]}
],
verbs:[
 {t:'١٢ فعل أمر', note:'du ثم ihr ثم Sie', head:['du','ihr','Sie'],
  rows:[['Komm!','Kommt!','Kommen Sie!'],['Geh!','Geht!','Gehen Sie!'],['Warte!','Wartet!','Warten Sie!'],['Hör zu!','Hört zu!','Hören Sie zu!'],['Mach!','Macht!','Machen Sie!'],['Nimm!','Nehmt!','Nehmen Sie!'],['Gib!','Gebt!','Geben Sie!'],['Iss!','Esst!','Essen Sie!'],['Trink!','Trinkt!','Trinken Sie!'],['Lies!','Lest!','Lesen Sie!'],['Steh auf!','Steht auf!','Stehen Sie auf!'],['Ruf an!','Ruft an!','Rufen Sie an!']]}
],
mistakes:[
 {wrong:'Kommst!', right:'Komm!', why:'شكل du في الأمر من غير -st.'},
 {wrong:'Du komm!', right:'Komm!', why:'ضمير du مابيتكتبش في الأمر.'},
 {wrong:'Ihr kommt! (كأمر)', right:'Kommt!', why:'شكل ihr في الأمر = المصدر من غير -en، ومفيش ضمير.'},
 {wrong:'Arbeit!', right:'Arbeite!', why:'الجذر بيخلص بـ-t، فبنضيف -e للوضوح.'},
 {wrong:'Fähr!', right:'Fahr!', why:'الأمر بيرجع حرف الفعل لأصله (a مش ä).'},
 {wrong:'Aufsteh!', right:'Steh auf!', why:'الفعل المنفصل: الـPräfix بيروح الآخر.'}
],
ex:[
 {pt:'الأمر — حل و شرح', type:'اختيار', q:'___ bitte langsamer! (مع du)', o:['Sprich','Sprichst','Sprechen'], a:0, why:'شكل du في الأمر: Sprich، من غير -st.'},
 {pt:'الأمر — حل و شرح', type:'اختيار', q:'___ mir bitte! (مع ihr)', o:['Helft','Hilf','Helfen'], a:0, why:'مع ihr: Helft (المصدر من غير -en).'},
 {pt:'الأمر — حل و شرح', type:'اختيار', q:'___ Sie bitte Platz!', o:['Nehmen','Nimm','Nehmt'], a:0, why:'مع Sie: Nehmen Sie، والفعل في الأول.'},
 {pt:'الأمر — حل و شرح', type:'اختيار', q:'___ ruhig, ich bin gleich fertig! (مع du)', o:['Sei','Bist','Sein'], a:0, why:'sein في الأمر مع du = Sei.'},
 {pt:'الأمر — حل و شرح', type:'اختيار', q:'___ die Tür ___, bitte! (مع du)', o:['Mach … auf','Mach … aufmachen','Aufmach'], a:0, why:'الفعل المنفصل: Mach … auf.'},
 {pt:'الأمر — حل و شرح', type:'اختيار', q:'___ bitte einen Moment! (مع du)', o:['Warte','Wartest','Warten'], a:0, why:'الجذر بيخلص بـ-t، فبنضيف -e: Warte.'},
 {pt:'الأمر — حل و شرح', type:'اختيار', q:'___ euch, Kinder! (مع ihr)', o:['Beeilt','Beeile','Beeilen'], a:0, why:'مع ihr: Beeilt (المصدر من غير -en).'},
 {pt:'الأمر — حل و شرح', type:'اختيار', q:'___ bitte pünktlich! (مع Sie)', o:['Kommen Sie','Komm','Kommt'], a:0, why:'مع Sie: Kommen Sie، والضمير بعد الفعل.'},
 {pt:'الأمر — حل و شرح', type:'اختيار', q:'___ mich heute Abend an! (مع du)', o:['Ruf','Rufst','Anruf'], a:0, why:'منفصل: Ruf … an.'},
 {pt:'الأمر — حل و شرح', type:'اختيار', q:'___ langsam, das Kind schläft. (مع ihr)', o:['Sprecht','Sprich','Sprechen Sie'], a:0, why:'مع ihr: Sprecht.'}
]};

window.GA_G = window.GA_G || {};
window.GA_G[13] = {mode:'append', lesson:25,
de:'Zwei feste Positionen im Satz (Verb + Infinitiv)',
t:'مكانين ثابتين — لما يبقى في الجملة فعلين',
ref:'Grammatik aktiv A1–B1 — Kapitel 13',
why:[],
tables:[
 {t:'القاعدة في سطرين', note:'الفكرة قبل الجداول', head:['السؤال','الجواب'],
  rows:[['إمتى يبقى في فعلين؟','مع المساعد (Modal)، أو مع Perfekt، أو مع الفعل المنفصل، أو مع Infinitiv مع zu'],['مكانهم فين؟','الأول بياخد المكان التاني، والتاني بيروح آخر الجملة — واللي في النص هو المفعولات والزمن والمكان'],['وإيه فايدة القاعدة؟','لو حفظت القوس ده، مش هتغلط في ترتيب أي جملة فيها فعلين']]},
 {t:'القوس: الفعل الأول والتاني', note:'اللي بينهم هو باقي الجملة', head:['الجملة','القوس'],
  rows:[['Ich will heute Deutsch lernen.','will … lernen'],['Ich habe gestern einen Film gesehen.','habe … gesehen'],['Ich stehe jeden Tag um sechs auf.','stehe … auf'],['Ich versuche, mehr zu lesen.','versuche … zu lesen'],['Er kann morgen nicht kommen.','kann … kommen']]},
 {t:'نفس الجملة، ترتيبين', note:'المفعول في النص', head:['صح','غلط'],
  rows:[['Ich will heute meinem Bruder helfen.','Ich will heute helfen meinem Bruder.'],['Ich habe gestern das Buch gelesen.','Ich habe gestern gelesen das Buch.'],['Er ruft dich heute Abend an.','Er ruft an dich heute Abend.']]}
],
verbs:[],
mistakes:[
 {wrong:'Ich will lernen Deutsch.', right:'Ich will Deutsch lernen.', why:'الفعل التاني بيروح آخر الجملة، مش بعد المساعد.'},
 {wrong:'Ich habe gesehen den Film.', right:'Ich habe den Film gesehen.', why:'الـPartizip في الآخر.'},
 {wrong:'Ich stehe um sechs jeden Tag auf.', right:'Ich stehe jeden Tag um sechs auf.', why:'الزمن قبل المكان، والـPräfix في الآخر.'},
 {wrong:'Er kann nicht kommen morgen.', right:'Er kann morgen nicht kommen.', why:'الفعل التاني هو آخر حاجة في الجملة.'},
 {wrong:'Ich versuche mehr zu lernen Deutsch.', right:'Ich versuche, mehr Deutsch zu lernen.', why:'zu + مصدر في الآخر.'},
 {wrong:'Heute ich will lernen.', right:'Heute will ich lernen.', why:'الوقت في الأول → الفعل التاني بعده على طول.'}
],
ex:[
 {pt:'مكانين ثابتين — حل و شرح', type:'اختيار', q:'Ich will heute Deutsch ___ .', o:['lernen','lerne','gelernt'], a:0, why:'بعد المساعد: مصدر في الآخر.'},
 {pt:'مكانين ثابتين — حل و شرح', type:'اختيار', q:'Ich habe den Film ___ .', o:['gesehen','sehe','sehen'], a:0, why:'Perfekt: Partizip في الآخر.'},
 {pt:'مكانين ثابتين — حل و شرح', q:'Er steht jeden Tag um sechs ___ .', o:['auf','aufstehen','aufgestanden'], a:0, why:'الفعل المنفصل: الـPräfix في الآخر.'},
 {pt:'مكانين ثابتين — حل و شرح', q:'___ willst du heute machen?', o:['Was','Wann was','Wie'], a:0, why:'السؤال: الأداة في الأول والفعل المساعد بعدها.'},
 {pt:'مكانين ثابتين — حل و شرح', q:'Wir müssen jetzt nach Hause ___ .', o:['gehen','gehe','gegangen'], a:0, why:'بعد müssen: مصدر في الآخر.'},
 {pt:'مكانين ثابتين — حل و شرح', q:'Sie hat gestern ihrer Mutter ___ .', o:['geholfen','hilft','helfen'], a:0, why:'Perfekt + Dativ في النص، والـPartizip في الآخر.'},
 {pt:'مكانين ثابتين — حل و شرح', q:'Ich rufe dich später ___ .', o:['an','rufe','angerufen'], a:0, why:'anrufen منفصل: an في الآخر.'},
 {pt:'مكانين ثابتين — حل و شرح', q:'Er versucht, mehr ___ .', o:['zu lesen','lesen zu','liest'], a:0, why:'zu + مصدر في الآخر.'}
]};
window.GA_G[31] = {mode:'append', lesson:30,
de:'Reziproke Verben: einander und sich',
t:'الأفعال المتبادلة — لما الاتنين بيعملوا نفس الحاجة',
ref:'Grammatik aktiv A1–B1 — Kapitel 31',
why:[],
tables:[
 {t:'القاعدة في سطرين', note:'sich ولا einander', head:['السؤال','الجواب'],
  rows:[['إمتى sich بتبقى متبادلة؟','لما الفاعل جمع أو اتنين، والفعل واقع على بعضهم: Wir treffen uns. / Sie lieben sich.'],['وإمتى einander؟','لما تحب توضح التبادل بشكل صريح، أو مع حرف جر: Sie sprechen miteinander. / Wir helfen einander.'],['في الفرق العملي؟','sich مقبولة في الكلام دايمًا؛ einander أوضح في الكتابة ومابتتلخبطش']]},
 {t:'أمثلة', note:'الاتنين بيعملوا الفعل على بعض', head:['الجملة','المعنى'],
  rows:[['Wir treffen uns um acht.','هنتقابل التمانية'],['Sie kennen sich seit der Schule.','يعرفوا بعض من المدرسة'],['Wir sprechen miteinander.','بنتكلم مع بعض'],['Sie helfen einander.','بيساعدوا بعض'],['Wir sehen uns morgen.','هنتقابل بكرة'],['Sie lieben sich.','بيحبوا بعض']]},
 {t:'sich ولا einander مع حرف الجر', note:'الحرف بيحدد الشكل', head:['مع حرف','مثال'],
  rows:[['mit + einander','Wir sprechen miteinander.'],['für + einander','Sie sind füreinander da.'],['über + einander','Wir lachen übereinander? (نادر)'],['von + einander','Sie lernen voneinander.']]}
],
verbs:[],
mistakes:[
 {wrong:'Wir treffen einander um acht.', right:'Wir treffen uns um acht. / Wir treffen einander um acht. (نادرة)', why:'في الكلام اليومي sich هي الطبيعية مع treffen.'},
 {wrong:'Sie sprechen sich miteinander.', right:'Sie sprechen miteinander.', why:'مع mit بنستخدم einander (miteinander)، مش sich + miteinander.'},
 {wrong:'Wir helfen uns einander.', right:'Wir helfen einander. / Wir helfen uns.', why:'اختار واحد: sich أو einander، مش الاتنين.'},
 {wrong:'Ich treffe mich mit mir.', right:'Ich treffe mich mit Ali.', why:'التبادل محتاج طرفين مختلفين.'},
 {wrong:'Sie lieben einander sich.', right:'Sie lieben sich. / Sie lieben einander.', why:'مش بنجمع الضميرين.'}
],
ex:[
 {pt:'المتبادل — حل و شرح', type:'اختيار', q:'Wir treffen ___ morgen um acht.', o:['uns','einander uns','sich'], a:0, why:'wir + فعل متبادل → uns.'},
 {pt:'المتبادل — حل و شرح', type:'اختيار', q:'Sie sprechen ___ .', o:['miteinander','sich miteinander','mit sich'], a:0, why:'mit + einander = miteinander.'},
 {pt:'المتبادل — حل و شرح', type:'اختيار', q:'Die Kinder helfen ___ .', o:['einander','sich einander','ihm'], a:0, why:'جمع + تبادل → einander (أو sich).'},
 {pt:'المتبادل — حل و شرح', type:'اختيار', q:'Wir kennen ___ seit der Schule.', o:['uns','einander uns','sich'], a:0, why:'wir → uns.'},
 {pt:'المتبادل — حل و شرح', type:'اختيار', q:'Sie lieben ___ .', o:['sich','einander sich','ihnen'], a:0, why:'جمع/اتنين + lieben → sich.'},
 {pt:'المتبادل — حل و شرح', type:'اختيار', q:'Wir lernen ___ .', o:['voneinander','von sich','von einander'], a:0, why:'von + einander = voneinander (كلمة واحدة).'},
 {pt:'المتبادل — حل و شرح', type:'اختيار', q:'Sie sind immer füreinander ___ .', o:['da','dort','hier'], a:0, why:'füreinander da sein = موجود لبعض.'},
 {pt:'المتبادل — حل و شرح', type:'اختيار', q:'Nach dem Streit haben sie ___ wieder verstanden.', o:['sich','einander sich','ihm'], a:0, why:'sich verstehen (متبادل) → sich.'}
]};

window.GA_G = window.GA_G || {};
window.GA_G[20] = {mode:'append', lesson:4,
de:'Artikel: welcher? und dieser',
t:'welcher و dieser — السؤال عن حاجة معينة والإشارة ليها',
ref:'Grammatik aktiv A1–B1 — Kapitel 20',
why:[],
tables:[
 {t:'القاعدة في سطرين', note:'نفس نهايات الـArtikel المعرّف', head:['السؤال','الجواب'],
  rows:[['welcher معناها إيه؟','«أنهي؟» — بتسأل عن حاجة من مجموعة (Welcher Bus fährt zum Bahnhof?)'],['dieser معناها إيه؟','«ده / ده اللي» — بتشير لحاجة معينة قريبة (Dieser Bus hier fährt zum Bahnhof.)'],['بياخدوا أنهي نهايات؟','نفس نهايات der/die/das بالظبط، في كل الحالات']]},
 {t:'التصريف: welcher و dieser', note:'زي الـArtikel المعرّف تمامًا', head:['','مذكر','مؤنث','محايد','جمع'],
  rows:[['Nominativ','welcher / dieser','welche / diese','welches / dieses','welche / diese'],['Akkusativ','welchen / diesen','welche / diese','welches / dieses','welche / diese'],['Dativ','welchem / diesem','welcher / dieser','welchem / diesem','welchen / diesen']]},
 {t:'في الكلام اليومي', note:'welche و diese لوحدهم', head:['الجملة','المعنى'],
  rows:[['Welchen meinst du?','أنهي واحد تقصد؟'],['Ich nehme diesen.','هاخد ده'],['Welche Jacke gefällt dir?','أنهي جاكيت عاجبك؟'],['Diese hier ist schöner.','ده اللي هنا أحلى'],['Mit welchem Bus fährst du?','بأنهي أتوبيس بتروح؟']]}
],
verbs:[],
mistakes:[
 {wrong:'Welche Bus fährt zum Bahnhof?', right:'Welcher Bus fährt zum Bahnhof?', why:'Bus مذكر وفاعل → welcher، مش welche.'},
 {wrong:'Ich nehme diesen Jacke.', right:'Ich nehme diese Jacke.', why:'Jacke مؤنث، والـAkkusativ المؤنث = diese.'},
 {wrong:'Mit welcher Bus?', right:'Mit welchem Bus?', why:'mit + Dativ، وBus مذكر → welchem.'},
 {wrong:'Dieser Haus', right:'Dieses Haus ist teuer.', why:'Haus محايد → dieses.'},
 {wrong:'Welche meinst du؟ للمؤنث', right:'Welchen meinst du?', why:'لو اللي بتسأل عنه مذكر في الـAkkusativ → welchen. للمؤنث welche.'},
 {wrong:'Ich kaufe diesen Schuhe.', right:'Ich kaufe diese Schuhe.', why:'Schuhe جمع، والـAkkusativ الجمع = diese.'}
],
ex:[
 {pt:'welcher و dieser — حل و شرح', type:'اختيار', q:'___ Bus fährt zum Bahnhof?', o:['Welcher','Welche','Welches'], a:0, why:'Bus مذكر فاعل → welcher.'},
 {pt:'welcher و dieser — حل و شرح', type:'اختيار', q:'Ich nehme ___ Jacke.', o:['diese','diesen','dieses'], a:0, why:'Jacke مؤنث مفعول → diese.'},
 {pt:'welcher و dieser — حل و شرح', type:'اختيار', q:'Mit ___ Zug fährst du?', o:['welchem','welchen','welcher'], a:0, why:'mit + Dativ، وZug مذكر → welchem.'},
 {pt:'welcher و dieser — حل و شرح', type:'اختيار', q:'___ Haus ist sehr alt.', o:['Dieses','Dieser','Diese'], a:0, why:'Haus محايد → dieses.'},
 {pt:'welcher و dieser — حل و شرح', type:'اختيار', q:'Ich kaufe ___ Schuhe.', o:['diese','diesen','dieser'], a:0, why:'Schuhe جمع مفعول → diese.'},
 {pt:'welcher و dieser — حل و شرح', type:'اختيار', q:'___ meinst du, den roten oder den blauen?', o:['Welchen','Welcher','Welches'], a:0, why:'مذكر مفعول → welchen.'},
 {pt:'welcher و dieser — حل و شرح', type:'اختيار', q:'In ___ Stadt wohnst du?', o:['welcher','welchen','welchem'], a:0, why:'in + Dativ، ومؤنث → welcher.'},
 {pt:'welcher و dieser — حل و شرح', type:'اختيار', q:'___ Film war sehr gut.', o:['Dieser','Dieses','Diese'], a:0, why:'Film مذكر فاعل → dieser.'},
 {pt:'welcher و dieser — حل و شرح', type:'اختيار', q:'Ich helfe ___ Frau.', o:['dieser','diese','diesem'], a:0, why:'helfen + Dativ، ومؤنث → dieser.'},
 {pt:'welcher و dieser — حل و شرح', type:'اختيار', q:'___ Hemd gefällt dir besser?', o:['Welches','Welcher','Welchen'], a:0, why:'Hemd محايد فاعل → welches.'}
]};

window.GA_G = window.GA_G || {};
window.GA_G[24] = {mode:'screen', lesson:15,
de:'Fragen nach Personen und Sachen (Wen? Wem? Was?)',
t:'السؤال عن الأشخاص والأشياء — Wen؟ Wem؟ وإمتى Was',
ref:'Grammatik aktiv A1–B1 — Kapitel 24',
why:[
'لما تسأل «مين» في الألماني، السؤال بيتغير حسب وظيفة الشخص في الجملة: فاعل، أو مفعول مباشر، أو مفعول غير مباشر. العربي بيستخدم «مين» في التلاتة، فده اللي بيخلي الموضوع صعب.',
'الفكرة العملية: شوف الفعل محتاج إيه. أفعال زي «يساعد» و«يشكر» و«يعجب» و«يخص» بتاخد المفعول غير المباشر. وأفعال زي «يشوف» و«يعرف» و«يسأل» و«يزور» و«يكلم» بتاخد المباشر.',
'ولو الفعل بياخد مفعولين، بتسأل عن الشخص بالمفعول غير المباشر، وعن الحاجة بأداة الحاجة. ولو الحرف جاي مع الشخص، السؤال بيبقى حرف + ضمير حسب حالة الحرف.',
'الفرق بين أداة الحاجة وأداة الشخص مهم: الحاجة ليها أداة واحدة، والشخص في المفعول المباشر ليه أداة تانية. تلات أسئلة شكلهم قريب ومعناهم مختلف خالص.'
],
tables:[
 {t:'أمثلة — السؤال عن الأشخاص والأشياء', note:'شوف الفعل بيطلب إيه', head:['الألماني','المعنى'],
  rows:[
['Wem hilfst du? — Meinem Bruder.','بتساعد مين؟ — أخويا'],
['Wen siehst du dort? — Den Lehrer.','بتشوف مين هناك؟ — المدرس'],
['Wer kommt heute? — Meine Schwester.','مين جاي النهاردة؟ — أختي'],
['Mit wem sprichst du?','بتتكلم مع مين؟'],
['Wem gehört das Handy?','التليفون بتاع مين؟'],
['Für wen ist das Geschenk?','الهدية لمين؟']
]},
  {t:'أمثلة — السؤال عن الأشخاص والأشياء', note:'شوف الفعل بيطلب إيه', head:['الألماني','المعنى'],
  rows:[
['Wem hilfst du? — Meinem Bruder.','بتساعد مين؟ — أخويا'],
['Wen siehst du dort? — Den Lehrer.','بتشوف مين هناك؟ — المدرس'],
['Wer kommt heute? — Meine Schwester.','مين جاي النهاردة؟ — أختي'],
['Mit wem sprichst du?','بتتكلم مع مين؟'],
['Wem gehört das Handy?','التليفون بتاع مين؟'],
['Für wen ist das Geschenk?','الهدية لمين؟']
]},
  {t:'الأداة على حسب الوظيفة', note:'شوف الفعل بيطلب إيه', head:['الوظيفة','الأداة','مثال'],
  rows:[['الفاعل','Wer?','Wer kommt heute?'],['مفعول مباشر (Akk)','Wen?','Wen siehst du?'],['مفعول غير مباشر (Dativ)','Wem?','Wem hilfst du?'],['حاجة','Was?','Was kaufst du?'],['شخص + حرف Akk','Für wen? / Auf wen?','Für wen ist das Geschenk?'],['شخص + حرف Dativ','Mit wem? / Von wem?','Mit wem sprichst du?']]},
 {t:'أفعال وبتحتاج أنهي سؤال', note:'الغالب في الكلام اليومي', head:['الفعل','الحالة','السؤال'],
  rows:[['helfen','Dativ','Wem hilfst du?'],['danken','Dativ','Wem dankst du?'],['gefallen','Dativ','Wem gefällt das Hotel?'],['gehören','Dativ','Wem gehört das Handy?'],['sehen','Akkusativ','Wen siehst du?'],['kennen','Akkusativ','Wen kennst du?'],['fragen','Akkusativ','Wen fragst du?'],['anrufen','Akkusativ','Wen rufst du an?'],['besuchen','Akkusativ','Wen besuchst du?'],['geben + Sache','Akk + Dat','Wem gibst du das Buch?']]},
 {t:'حرف + سؤال', note:'الحرف بيحدد الحالة', head:['الحرف','السؤال','مثال'],
  rows:[['für + Akk','Für wen?','Für wen kaufst du das?'],['auf + Akk','Auf wen?','Auf wen wartest du?'],['an + Akk','An wen?','An wen denkst du?'],['mit + Dativ','Mit wem?','Mit wem wohnst du?'],['von + Dativ','Von wem?','Von wem ist der Brief?'],['bei + Dativ','Bei wem?','Bei wem wohnst du?']]}
],
verbs:[
 {t:'١٢ فعل وسؤاله', note:'احفظ السؤال مع الفعل', head:['الفعل','السؤال','مثال'],
  rows:[['sehen','Wen?','Wen siehst du dort?'],['kennen','Wen?','Wen kennst du gut?'],['fragen','Wen?','Wen fragst du?'],['anrufen','Wen?','Wen rufst du an?'],['besuchen','Wen?','Wen besuchst du?'],['helfen','Wem?','Wem hilfst du?'],['danken','Wem?','Wem dankst du?'],['gefallen','Wem?','Wem gefällt die Wohnung?'],['gehören','Wem?','Wem gehört das Auto?'],['geben','Wem + was?','Wem gibst du das Geld?'],['schenken','Wem + was?','Wem schenkst du Blumen?'],['zeigen','Wem + was?','Wem zeigst du das Foto?']]}
],
mistakes:[
 {wrong:'Wen hilfst du?', right:'Wem hilfst du?', why:'helfen + Dativ، فالسؤال Wem مش Wen.'},
 {wrong:'Wem siehst du?', right:'Wen siehst du?', why:'sehen + Akkusativ، فالسؤال Wen.'},
 {wrong:'Wer siehst du?', right:'Wen siehst du?', why:'Wer للفاعل بس. هنا الشخص مفعول، فيبقى Wen.'},
 {wrong:'Mit wen sprichst du?', right:'Mit wem sprichst du?', why:'mit + Dativ، فالسؤال mit wem مش mit wen.'},
 {wrong:'Für wem ist das?', right:'Für wen ist das?', why:'für + Akkusativ، فالسؤال für wen.'},
 {wrong:'Was hilfst du?', right:'Wem hilfst du?', why:'Was للحاجات. الشخص في الـDativ بياخد Wem.'}
],
ex:[
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ hilfst du? — Meinem Bruder.', o:['Wem','Wen','Wer'], a:0, why:'helfen + Dativ، والرد في الـDativ (meinem Bruder) → Wem.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ siehst du dort? — Den Lehrer.', o:['Wen','Wem','Wer'], a:0, why:'sehen + Akkusativ، والرد في الـAkkusativ → Wen.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ kommt heute? — Meine Schwester.', o:['Wer','Wen','Wem'], a:0, why:'السؤال عن الفاعل → Wer.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ wartest du? — Auf den Bus.', o:['Worauf','Auf wen','Wem'], a:0, why:'الرد على حاجة (den Bus) → Worauf. الشخص بياخد Auf wen.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ sprichst du? — Mit meinem Chef.', o:['Mit wem','Mit wen','Wem'], a:0, why:'mit + Dativ، والرد في الـDativ → Mit wem.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ gehört das Handy? — Meiner Schwester.', o:['Wem','Wen','Was'], a:0, why:'gehören + Dativ، والرد Dativ → Wem.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ kaufst du? — Ein Buch.', o:['Was','Wen','Wem'], a:0, why:'حاجة مش شخص → Was.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ fragst du? — Den Arzt.', o:['Wen','Wem','Wer'], a:0, why:'fragen + Akkusativ → Wen.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ ist das Geschenk? — Für meine Mutter.', o:['Für wen','Für wem','Wem'], a:0, why:'für + Akkusativ → Für wen.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ dankst du? — Meinem Lehrer.', o:['Wem','Wen','Wer'], a:0, why:'danken + Dativ → Wem.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: / du / wem / hilfst / ?', o:['Wem hilfst du?','Wen hilfst du?','Wem du hilfst?'], a:0, why:'helfen + Dativ، والسؤال بيبدأ بالأداة ثم الفعل ثم الفاعل.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: / wen / du / anrufst / ?', o:['Wen rufst du an?','Wen du anrufst?','Wem rufst du an?'], a:0, why:'anrufen + Akkusativ → Wen، والفعل المنفصل: rufst … an.'}
]};

window.GA_G = window.GA_G || {};
window.GA_G[29] = {mode:'screen', lesson:27,
de:'Präteritum der Modalverben (konnte, musste, wollte, sollte, durfte)',
t:'الأفعال المساعدة في الماضي — «كنت أقدر»، «كان لازم»، «كنت عايز»',
ref:'Grammatik aktiv A1–B1 — Kapitel 29',
why:[
'في المضارع الأفعال المساعدة بتبان سهلة. في الماضي بتبقى كلمة واحدة بس، ومفيش اسم مفعول ومفيش فعل مساعد تاني. يعني «كنت أقدر أروح» بتبقى كلمة واحدة + المصدر.',
'الشكل بيتغير من نهاية المصدر لنهاية الماضي، وعلامة الحرف المتحرك بتختفي في أغلبهم. لكن فعلين بيفضلوا زي ما هم. يعني العلامة بتختفي في الماضي، مش بتظهر.',
'الفعل التاني بيروح آخر الجملة زي المضارع بالظبط، وأداة النفي بتتحط قبل الفعل التاني. ومكان الفعل في الجملة زي ما هو: في الجملة الخبرية المساعد في المكان التاني.',
'الفايدة الكبيرة في الحكي: لو بتحكي موقف حصل، صيغة الماضي بتخليك تقول «كان لازم» و«ماقدرتش» و«كنت عايز» من غير ما تلف حولها.'
],
tables:[
 {t:'أمثلة — الأفعال المساعدة في الماضي', note:'كلمة واحدة + المصدر', head:['الألماني','المعنى'],
  rows:[
['Ich musste gestern lange arbeiten.','كان لازم أشتغل كتير امبارح'],
['Ich konnte nicht kommen.','ماقدرتش أجي'],
['Wir durften nicht raus.','ماكانش مسموح لنا نخرج'],
['Er wollte dich anrufen.','كان عايز يكلمك'],
['Du solltest früher zum Arzt gehen.','كان المفروض تروح للدكتور بدري'],
['Ich mochte das Essen.','عجبني الأكل']
]},
  {t:'التصريف الكامل في الماضي', note:'لاحظ الـ-te والـUmlaut اللي بيختفي', head:['الضمير','können','müssen','wollen','sollen','dürfen'],
  rows:[['ich','konnte','musste','wollte','sollte','durfte'],['du','konntest','musstest','wolltest','solltest','durftest'],['er/sie/es','konnte','musste','wollte','sollte','durfte'],['wir','konnten','mussten','wollten','sollten','durften'],['ihr','konntet','musstet','wolltet','solltet','durftet'],['sie/Sie','konnten','mussten','wollten','sollten','durften']]},
 {t:'المضارع والماضي جانب بعض', note:'نفس المعنى، زمن مختلف', head:['المضارع','الماضي','المعنى'],
  rows:[['Ich kann nicht kommen.','Ich konnte nicht kommen.','ماقدرتش أجي'],['Ich muss arbeiten.','Ich musste arbeiten.','كان لازم أشتغل'],['Ich will mitkommen.','Ich wollte mitkommen.','كنت عايز أجي معاك'],['Du sollst lernen.','Du solltest lernen.','كان المفروض تذاكر'],['Darf ich rauchen?','Durfte ich rauchen?','كان مسموح لي أدخن؟']]},
 {t:'مكان الفعل التاني', note:'المساعد مصرّف، والفعل التاني مصدر في الآخر', head:['الجملة','الفعل التاني'],
  rows:[['Ich musste gestern lange arbeiten.','arbeiten في الآخر'],['Wir konnten nicht schlafen.','schlafen في الآخر'],['Er wollte dich anrufen.','anrufen في الآخر (فعل منفصل بيفضل زي ما هو)'],['Sie sollte früher kommen.','kommen في الآخر']]}
],
verbs:[
 {t:'١٢ فعل مع المساعد في الماضي', note:'نفس النمط: المساعد بيتصرّف، والفعل مصدر في الآخر', head:['الجملة','المعنى'],
  rows:[['Ich konnte gut schlafen.','قدرت أنام كويس'],['Ich konnte nicht kommen.','ماقدرتش أجي'],['Ich musste früh aufstehen.','كان لازم أصحى بدري'],['Ich musste viel lernen.','كان لازم أذاكر كتير'],['Ich wollte dich fragen.','كنت عايز أسألك'],['Ich wollte nicht stören.','ماكنتش عايز أزعج'],['Ich sollte mehr üben.','كان المفروض أتمرن أكتر'],['Du solltest zum Arzt gehen.','كان المفروض تروح للدكتور'],['Ich durfte nicht raus.','ماكانش مسموح لي أخرج'],['Durftest du allein fahren?','كان مسموح لك تسوق لوحدك؟'],['Wir mochten das Essen.','عجبنا الأكل'],['Er mochte nicht warten.','مكانش عايز يستنى']]}
],
mistakes:[
 {wrong:'Ich habe nicht gekonnt kommen.', right:'Ich konnte nicht kommen.', why:'المساعد في الماضي بييجي كلمة واحدة (konnte)، مش haben + Partizip.'},
 {wrong:'Ich könnte gestern nicht kommen.', right:'Ich konnte gestern nicht kommen.', why:'könnte هي Konjunktiv II (احتمال/تأدب)، مش الماضي. الماضي = konnte.'},
 {wrong:'Ich musste gestern lange gearbeitet.', right:'Ich musste gestern lange arbeiten.', why:'بعد المساعد الفعل مصدر في الآخر، مش Partizip.'},
 {wrong:'Ich wollte nicht zu kommen.', right:'Ich wollte nicht kommen.', why:'مع المساعد مفيش zu.'},
 {wrong:'Gestern ich musste arbeiten.', right:'Gestern musste ich arbeiten.', why:'لو الوقت في الأول، الفعل (musste) بييجي بعده على طول.'},
 {wrong:'Du solltest nicht rauchen?', right:'Du solltest nicht rauchen.', why:'sollen في الماضي = sollte. (sollst هي المضارع.)'}
],
ex:[
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Gestern ___ ich lange arbeiten.', o:['musste','muss','gemusst'], a:0, why:'حكي في الماضي + المساعد: musste، والفعل arbeiten في الآخر.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich ___ nicht kommen, weil ich krank war.', o:['konnte','kann','gekonnt'], a:0, why:'الماضي من können = konnte.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Wir ___ am Wochenende nicht raus.', o:['durften','dürfen','gedurft'], a:0, why:'dürfen في الماضي = durfte/durften، وwir → durften.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Er ___ dich gestern anrufen.', o:['wollte','will','gewollt'], a:0, why:'wollen في الماضي = wollte.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Du ___ früher zum Arzt gehen.', o:['solltest','sollst','gesollt'], a:0, why:'النصيحة في الماضي: solltest.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Als Kind ___ ich nicht allein raus.', o:['durfte','darf','gedurft'], a:0, why:'als Kind = ماضي، والمساعد durfte.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Sie ___ nicht warten und ist gegangen.', o:['wollte','will','gewollt'], a:0, why:'حكي في الماضي: wollte.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Wir ___ die Wohnung nicht bezahlen.', o:['konnten','können','gekonnt'], a:0, why:'الماضي: konnten (wir).'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich ___ heute früh aufstehen.', o:['musste','muss','gemusst'], a:0, why:'اليوم اللي فات في السياق: musste.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ du gestern nicht kommen?', o:['Konntest','Kannst','Gekonnt'], a:0, why:'سؤال في الماضي: Konntest du …?'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: / ich / musste / gestern / arbeiten / lange', o:['Ich musste gestern lange arbeiten.','Ich musste gestern lange gearbeitet.','Gestern ich musste lange arbeiten.'], a:0, why:'musste في المكان التاني، وarbeiten مصدر في الآخر.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: / nicht / ich / konnte / schlafen', o:['Ich konnte nicht schlafen.','Ich konnte nicht geschlafen.','Ich nicht konnte schlafen.'], a:0, why:'nicht قبل الفعل التاني، والفعل مصدر في الآخر.'}
]};

window.GA_G = window.GA_G || {};
window.GA_G[30] = {mode:'screen', lesson:25,
de:'Zeitengebrauch: wann Präteritum, wann Perfekt',
t:'أنهي ماضي أستخدم؟ — الفرق بين Präteritum و Perfekt',
ref:'Grammatik aktiv A1–B1 — Kapitel 30',
why:[
'الألماني عنده زمنين للماضي، والفرق بينهم مش في المعنى، هو في الاستخدام. الزمن الأول هو اللي بتقوله في الكلام، والتاني هو زمن الحكي المكتوب والأخبار. لو استخدمت التاني في الكلام اليومي هيبان زي كتاب، ولو استخدمت الأول في تقرير هيبان ساذج.',
'فيه أفعال بتفضل بصيغة الماضي حتى في الكلام: «كان»، و«عنده»، وكل الأفعال المساعدة. مفيش حد بيقول صيغة الماضي التام ليهم. دي القاعدة اللي لازم تتحفظ من غير تفكير.',
'في الشمال والوسط الناس بتمزج: بتحكي بالزمن الأول، وبتحط «كان» و«عنده» براحتها. وفي الجنوب الزمن التاني شبه مش موجود في الكلام أصلًا.',
'عمليًا: للامتحان، الحكاية والقصة والتقرير بالماضي البسيط، والكلام عن يومك ومواعيدك بالماضي التام. وأهم حاجة: متخلطش الشكلين في نفس الجملة.'
],
tables:[
 {t:'أمثلة — الزمن المناسب للسياق', note:'كلام مقابل كتابة', head:['الألماني','المعنى'],
  rows:[
['Ich habe gestern einen Film gesehen.','شفت فيلم امبارح (كلام)'],
['Die Firma baute 1990 eine neue Halle.','الشركة بنت صالة جديدة سنة ١٩٩٠ (تقرير)'],
['Ich war gestern zu Hause.','كنت في البيت امبارح'],
['Ich hatte keine Zeit.','مكانش عندي وقت'],
['Es gab kein Wasser.','مكانش فيه مياه'],
['Wir sind nach Berlin gezogen.','انتقلنا برلين']
]},
  {t:'إمتى أنهي زمن', note:'نفس المعنى، مكان مختلف', head:['الموقف','الزمن','مثال'],
  rows:[['كلام يومي','Perfekt','Ich habe gestern einen Film gesehen.'],['قصة أو تقرير','Präteritum','Er sah einen Film und ging nach Hause.'],['أخبار','Präteritum','Die Regierung beschloss ein neues Gesetz.'],['إيميل شغل رسمي','مزيج (Perfekt + war/hatte)','Ich habe die Datei geprüft, aber sie war leer.'],['was gab es','es gab (Präteritum دايمًا)','Es gab kein Wasser.']]},
 {t:'الأفعال اللي بتفضل Präteritum في الكلام', note:'مفيش Perfekt ليها في الاستخدام العادي', head:['المضارع','الماضي','مثال'],
  rows:[['sein','war','Ich war gestern zu Hause.'],['haben','hatte','Ich hatte keine Zeit.'],['können','konnte','Ich konnte nicht kommen.'],['müssen','musste','Ich musste arbeiten.'],['wollen','wollte','Ich wollte dich fragen.'],['sollen','sollte','Ich sollte mehr lernen.'],['dürfen','durfte','Ich durfte nicht raus.']]},
 {t:'نفس الحكاية بالزمنين', note:'الفرق في النبرة مش في المعنى', head:['Perfekt (كلام)','Präteritum (كتابة)'],
  rows:[['Ich habe in Berlin gewohnt.','Ich wohnte in Berlin.'],['Wir haben ein Haus gekauft.','Wir kauften ein Haus.'],['Sie hat lange gearbeitet.','Sie arbeitete lange.'],['Er ist nach Kairo gefahren.','Er fuhr nach Kairo.']]}
],
verbs:[
 {t:'١٢ جملة في الزمن المناسب', note:'شوف السياق: كلام ولا كتابة', head:['الجملة','الزمن'],
  rows:[['Gestern ___ ich im Kino. (sein)','war'],['Ich ___ den Film sehr gut. (finden)','fand'],['Wir ___ gestern Pizza gegessen.','haben (Perfekt)'],['Es ___ damals kein Internet.','gab'],['Ich ___ nicht kommen, ich war krank.','konnte'],['Sie ___ letztes Jahr nach Deutschland gekommen.','ist (Perfekt)'],['Die Firma ___ 1990 eine neue Halle.','baute'],['Er ___ keine Zeit und ging.','hatte'],['Ich ___ heute viel gearbeitet.','habe (Perfekt)'],['Wir ___ damals in Kairo.','wohnten'],['Ich ___ dich gestern angerufen.','habe (Perfekt)'],['Sie ___ das Buch in zwei Tagen.','las']]}
],
mistakes:[
 {wrong:'Ich habe gestern ins Kino ging.', right:'Ich bin gestern ins Kino gegangen. / Ich ging gestern ins Kino.', why:'مفيش خلط بين haben + الماضي البسيط. اختار زمن واحد: Perfekt (gegangen) أو Präteritum (ging).'},
 {wrong:'Ich habe keine Zeit gehabt.', right:'Ich hatte keine Zeit.', why:'haben في الكلام بتيجي hatte، مش Perfekt — ده الاستخدام الطبيعي.'},
 {wrong:'Ich habe nicht kommen gekonnt.', right:'Ich konnte nicht kommen.', why:'المساعد في الماضي = konnte، ومفيش Perfekt ليها في الكلام.'},
 {wrong:'Es hat kein Wasser gegeben.', right:'Es gab kein Wasser.', why:'es gibt في الماضي = es gab دايمًا.'},
 {wrong:'Gestern ich war zu Hause.', right:'Gestern war ich zu Hause.', why:'لو الوقت في الأول، الفعل بعده على طول.'},
 {wrong:'Er hat ein Haus gekauft und zog ein.', right:'Er kaufte ein Haus und zog ein. / Er hat ein Haus gekauft und ist eingezogen.', why:'في نفس الحكاية اختار زمن واحد؛ الخلط بيكسر النبرة.'}
],
ex:[
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Gestern ___ ich zu Hause, ich war krank.', o:['war','bin gewesen','habe sein'], a:0, why:'sein في الماضي في الكلام = war.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich ___ gestern einen Film gesehen.', o:['habe','hatte','bin'], a:0, why:'كلام يومي + sehen → Perfekt: habe … gesehen.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Die Firma ___ 1990 eine neue Halle.', o:['baute','hat gebaut','ist gebaut'], a:0, why:'تقرير/تاريخ → Präteritum: baute.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Es ___ damals kein Internet.', o:['gab','hat gegeben','war gegeben'], a:0, why:'es gibt في الماضي = es gab.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich ___ nicht kommen, weil ich arbeiten musste.', o:['konnte','habe gekonnt','kann'], a:0, why:'المساعد في الماضي = konnte.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Wir ___ letztes Jahr nach Berlin gezogen.', o:['sind','haben','waren'], a:0, why:'ziehen (الانتقال) حركة → Perfekt بـsein: sind … gezogen.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Er ___ keine Zeit und ging nach Hause.', o:['hatte','hat gehabt','war'], a:0, why:'haben في الماضي = hatte.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich ___ heute viel gearbeitet.', o:['habe','hatte','bin'], a:0, why:'كلام عن يومك → Perfekt: habe … gearbeitet.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Sie ___ das Buch in zwei Tagen.', o:['las','liest','lesen'], a:0, why:'حكاية مكتوبة → Präteritum: las. (في الكلام: hat gelesen.)'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich ___ dich gestern angerufen.', o:['habe','hatte','bin'], a:0, why:'anrufen → Perfekt بـhaben: habe … angerufen.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: / gestern / ich / im Kino / war', o:['Gestern war ich im Kino.','Gestern ich war im Kino.','Gestern war im Kino ich.'], a:0, why:'الوقت في الأول، والفعل war بعده على طول.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: / einen Film / ich / gesehen / habe / gestern', o:['Ich habe gestern einen Film gesehen.','Ich habe gestern gesehen einen Film.','Ich gesehen habe gestern einen Film.'], a:0, why:'Perfekt: المساعد في المكان التاني، والـPartizip في الآخر.'}
]};

window.GA_G = window.GA_G || {};
window.GA_G[44] = {mode:'screen', lesson:23,
de:'Hauptsätze verbinden: und, aber, oder',
t:'ربط الجمل بـund و aber و oder — والمكان صفر',
ref:'Grammatik aktiv A1–B1 — Kapitel 44',
why:[
'فيه كلمات ربط في الألماني مابتحتلش مكان في الجملة أصلًا. بتقف قبل الجملة، والجملة بعدها بتفضل بترتيبها الطبيعي: الفاعل الأول والفعل التاني. المكان ده اسمه المكان صفر، وده اللي بيفرقهم عن الكلمات اللي بتقلب الترتيب.',
'المعاني: واحدة بتجمع، وواحدة بتستدرك، وواحدة بتخيّر، وواحدة بتشرح السبب. وكلهم بيفصلوا بفاصلة قبلهم. ولو الجملة الأولى والثانية فاعلهم واحد، ممكن تختصر التانية من غير ما تعيد الفاعل.',
'فيه فرق مهم بين أداة الاستدراك العادية وأداة التصحيح: العادية بتستدرك على كلام عادي، والتانية بتيجي بعد نفي وتصحّح المعلومة. لو استخدمت العادية بعد نفي، الألماني بيفهمها غلط أو بيصححك.',
'وأداة التخيير بتشتغل في السؤال كمان، وفي الاقتراح. وأداة الجمع ممكن تربط أكتر من حاجتين.'
],
tables:[
 {t:'أمثلة — الجمع والاستدراك والتخيير', note:'الترتيب بعد الرابط زي ما هو', head:['الألماني','المعنى'],
  rows:[
['Ich bin müde, aber ich komme mit.','أنا تعبان، بس هجي معاك'],
['Ich komme nicht heute, sondern morgen.','مش جاي النهاردة، بكرة'],
['Möchtest du Tee oder Kaffee?','تحب شاي ولا قهوة؟'],
['Ich lerne Deutsch, und ich arbeite in einem Café.','بتعلم ألماني، وبشتغل في كافيه'],
['Ich koche und höre Musik.','بطبخ وبسمع موسيقى'],
['Er hat kein Auto, sondern ein Fahrrad.','معندوش عربية، عنده عجلة']
]},
  {t:'المكان صفر: الترتيب ما بيتغيرش', note:'شوف الفعل بعد الرابط', head:['الرابط','مثال','الترتيب'],
  rows:[['und','Ich lerne Deutsch, und ich arbeite.','الفاعل ich بعد الرابط'],['aber','Ich bin müde, aber ich komme.','الفاعل ich بعد الرابط'],['oder','Kommst du mit, oder bleibst du hier?','الفعل bleibst بعد الرابط'],['denn','Ich bleibe zu Hause, denn ich bin krank.','الفاعل ich بعد الرابط']]},
 {t:'aber ولا sondern؟', note:'sondern بعد نفي بس', head:['الجملة','الرابط','ليه'],
  rows:[['Ich bin müde, aber ich komme.','aber','استدراك عادي، مفيش نفي'],['Ich komme nicht heute, sondern morgen.','sondern','بعد نفي + تصحيح'],['Das ist nicht mein Buch, sondern deins.','sondern','بعد nicht'],['Er hat kein Auto, sondern ein Fahrrad.','sondern','بعد kein']]},
 {t:'ربط فعلين مش جملتين', note:'لما الفاعل واحد', head:['جملتين','مختصرة'],
  rows:[['Ich lerne Deutsch. Ich arbeite in einem Café.','Ich lerne Deutsch und arbeite in einem Café.'],['Ich koche. Ich höre Musik.','Ich koche und höre Musik.'],['Er liest. Er schreibt.','Er liest und schreibt.']]}
],
verbs:[
 {t:'١٢ جملة مربوطة', note:'كل واحدة بالرابط المناسب', head:['الجملة','الرابط'],
  rows:[['Ich trinke Kaffee, ___ ich esse nichts.','aber'],['Wir gehen ins Kino, ___ wir bleiben zu Hause.','oder'],['Sie lernt Deutsch, ___ sie arbeitet in Berlin.','und'],['Ich habe keine Zeit, ___ ich helfe dir trotzdem.','aber'],['Das ist nicht mein Handy, ___ das von Ali.','sondern'],['Ich bin krank, ___ ich komme zur Arbeit.','aber'],['Möchtest du Tee ___ Kaffee?','oder'],['Er spricht Deutsch ___ Englisch.','und'],['Ich habe kein Geld, ___ ich habe Zeit.','aber'],['Sie kommt heute nicht, ___ sie kommt morgen.','sondern'],['Wir können laufen ___ den Bus nehmen.','oder'],['Ich rufe dich an, ___ ich komme vorbei.','und']]}
],
mistakes:[
 {wrong:'Ich bin müde, aber komme ich mit.', right:'Ich bin müde, aber ich komme mit.', why:'aber بياخد المكان صفر، فالجملة بعدها بترتيبها الطبيعي: ich komme.'},
 {wrong:'Ich bin müde, sondern ich komme mit.', right:'Ich bin müde, aber ich komme mit.', why:'sondern بعد نفي بس. هنا مفيش نفي، فالمطلوب aber.'},
 {wrong:'Ich komme nicht heute, aber morgen.', right:'Ich komme nicht heute, sondern morgen.', why:'بعد النفي بنصحح بـsondern مش aber.'},
 {wrong:'Ich lerne Deutsch, und arbeite ich.', right:'Ich lerne Deutsch, und ich arbeite.', why:'لو ربطت جملتين، كل جملة بترتيبها: und ich arbeite.'},
 {wrong:'Oder du kommst mit?', right:'Kommst du mit oder nicht?', why:'oder بتربط بين بديلين، ومابتبدأش سؤال لوحدها بالشكل ده.'},
 {wrong:'Ich habe kein Auto, aber ein Fahrrad.', right:'Ich habe kein Auto, sondern ein Fahrrad.', why:'بعد kein بنصحح بـsondern.'}
],
ex:[
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich bin müde, ___ ich komme mit.', o:['aber','sondern','deshalb'], a:0, why:'استدراك عادي من غير نفي → aber، والجملة بعدها بترتيبها.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich komme nicht heute, ___ morgen.', o:['sondern','aber','oder'], a:0, why:'بعد nicht بنصحح → sondern.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Möchtest du Tee ___ Kaffee?', o:['oder','aber','und'], a:0, why:'اختيار بين حاجتين → oder.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich lerne Deutsch, ___ ich arbeite in einem Café.', o:['und','aber','sondern'], a:0, why:'جمع معلومتين → und، وبعدها الفاعل.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Er hat kein Auto, ___ ein Fahrrad.', o:['sondern','aber','und'], a:0, why:'بعد kein → sondern.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich bleibe zu Hause, ___ ich bin krank.', o:['denn','deshalb','aber'], a:0, why:'سبب + ترتيب عادي بعد الرابط (ich bin) → denn.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Wir können laufen ___ den Bus nehmen.', o:['oder','aber','sondern'], a:0, why:'بديلين → oder.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Sie ist nett, ___ sie ist manchmal ungeduldig.', o:['aber','sondern','oder'], a:0, why:'استدراك من غير نفي → aber.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Das ist nicht mein Handy, ___ das von Ali.', o:['sondern','aber','und'], a:0, why:'تصحيح بعد نفي → sondern.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich koche ___ höre Musik.', o:['und','aber','oder'], a:0, why:'فاعل واحد، فعلين → und + الفعل التاني من غير فاعل.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: , / aber / müde / ich / bin / ich / komme / mit', o:['Ich bin müde, aber ich komme mit.','Ich bin müde, aber komme ich mit.','Ich bin müde, aber ich mit komme.'], a:0, why:'aber + ترتيب طبيعي: ich komme mit.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: , / sondern / nicht / das ist / mein Handy / das von Ali', o:['Das ist nicht mein Handy, sondern das von Ali.','Das ist nicht mein Handy, aber das von Ali.','Das ist nicht mein Handy, sondern ist das von Ali.'], a:0, why:'بعد nicht → sondern، وبدون قلب للترتيب.'}
]};

window.GA_G = window.GA_G || {};
window.GA_G[45] = {mode:'append', lesson:34,
de:'Hauptsätze verbinden: sonst, dann, danach',
t:'sonst و dann و danach — النتيجة والترتيب الزمني',
ref:'Grammatik aktiv A1–B1 — Kapitel 45',
why:[],
tables:[
 {t:'القاعدة في سطرين', note:'كلهم بياخدوا المكان الأول والفعل بعدهم', head:['السؤال','الجواب'],
  rows:[['sonst معناها إيه؟','«وإلا» — نتيجة وحشة لو الحاجة ما حصلتش (Beeil dich, sonst kommen wir zu spät.)'],['dann وdanach؟','dann = بعد كده (في نفس السياق)، danach = بعدها في الترتيب الزمني'],['ترتيبهم؟','في أول الجملة، والفعل بعدهم على طول: Sonst kommen wir zu spät.']]},
 {t:'الفرق بينهم', note:'نتيجة / خطوة جاية / خطوة بعدها', head:['الكلمة','المعنى','مثال'],
  rows:[['sonst','وإلا','Beeil dich, sonst verpassen wir den Zug.'],['dann','بعد كده','Zuerst esse ich, dann lerne ich.'],['danach','بعدها','Ich arbeite, danach gehe ich ins Fitnessstudio.'],['deshalb','عشان كده','Ich war krank, deshalb blieb ich zu Hause.'],['zuerst','الأول','Zuerst dusche ich, dann frühstücke ich.']]},
 {t:'ترتيب الجملة', note:'الفعل بعد الكلمة على طول', head:['الجملة','غلط'],
  rows:[['Sonst kommen wir zu spät.','Sonst wir kommen zu spät.'],['Dann lerne ich Deutsch.','Dann ich lerne Deutsch.'],['Danach gehe ich nach Hause.','Danach ich gehe nach Hause.']]}
],
verbs:[],
mistakes:[
 {wrong:'Beeil dich, sonst wir verpassen den Zug.', right:'Beeil dich, sonst verpassen wir den Zug.', why:'sonst في المكان الأول، فالفعل بعده على طول.'},
 {wrong:'Dann ich gehe schlafen.', right:'Dann gehe ich schlafen.', why:'dann زي deshalb: الفعل بعدها.'},
 {wrong:'Ich esse, danach ich lerne.', right:'Ich esse, danach lerne ich.', why:'danach بتبدأ جملة جديدة والفعل بعدها.'},
 {wrong:'Sonst ich muss arbeiten.', right:'Sonst muss ich arbeiten.', why:'المساعد هو اللي بياخد المكان التاني.'},
 {wrong:'Zuerst ich dusche, dann ich frühstücke.', right:'Zuerst dusche ich, dann frühstücke ich.', why:'zuerst وdann الاتنين بيقلبوا الترتيب.'},
 {wrong:'Ich lerne, dann danach gehe ich schlafen.', right:'Ich lerne, danach gehe ich schlafen.', why:'dann وdanach مش بيجوا مع بعض في نفس الموضع.'}
],
ex:[
 {pt:'sonst و dann — حل و شرح', type:'اختيار', q:'Beeil dich, ___ verpassen wir den Zug.', o:['sonst','dann','danach'], a:0, why:'«وإلا» → sonst، والفعل بعده.'},
 {pt:'sonst و dann — حل و شرح', type:'اختيار', q:'Zuerst esse ich, ___ lerne ich.', o:['dann','sonst','deshalb'], a:0, why:'خطوة جاية بعد الأكل → dann.'},
 {pt:'sonst و dann — حل و شرح', type:'اختيار', q:'Ich arbeite bis 17 Uhr, ___ gehe ich ins Fitnessstudio.', o:['danach','sonst','weil'], a:0, why:'بعد الشغل → danach.'},
 {pt:'sonst و dann — حل و شرح', type:'اختيار', q:'Iss etwas, ___ hast du später Hunger.', o:['sonst','dann','danach'], a:0, why:'نتيجة وحشة لو ما أكلتش → sonst.'},
 {pt:'sonst و dann — حل و شرح', type:'اختيار', q:'Ich arbeite bis 18 Uhr. ___ gehe ich nach Hause.', o:['Danach','Sonst','Weil'], a:0, why:'بعد الشغل → Danach، والفعل بعده على طول.'},
 {pt:'sonst و dann — حل و شرح', type:'اختيار', q:'Lern jeden Tag, ___ vergisst du alles.', o:['sonst','dann','danach'], a:0, why:'«وإلا» → sonst.'},
 {pt:'sonst و dann — حل و شرح', type:'اختيار', q:'Ich dusche, ___ frühstücke ich.', o:['danach','sonst','aber'], a:0, why:'بعد الدش → danach.'},
 {pt:'sonst و dann — حل و شرح', type:'اختيار', q:'Wir müssen jetzt gehen, ___ kommen wir zu spät.', o:['sonst','dann','danach'], a:0, why:'نتيجة وحشة → sonst.'},
 {pt:'sonst و dann — حل و شرح', type:'اختيار', q:'___ rufe ich meine Mutter an, dann koche ich.', o:['Zuerst','Sonst','Danach'], a:0, why:'الخطوة الأولى → Zuerst.'}
]};

window.GA_G = window.GA_G || {};
window.GA_G[48] = {mode:'append', lesson:10,
de:'Zusammengesetzte Verben',
t:'الأفعال المركبة — لما فعلين يبقوا فعل واحد',
ref:'Grammatik aktiv A1–B1 — Kapitel 48',
why:[],
tables:[
 {t:'القاعدة في سطرين', note:'الفكرة قبل الجداول', head:['السؤال','الجواب'],
  rows:[['إيه الأفعال المركبة؟','فعل + حاجة قبله (auf-, an-, mit-, zurück-) أو فعلين مع بعض (kennenlernen, spazieren gehen)'],['إزاي أعرف إنهم منفصلين؟','لو النبرة على الجزء الأول، بينفصلوا: AUFstehen → Ich stehe auf. لو النبرة على التاني، مابينفصلوش: verSTEHen']]},
 {t:'منفصل ولا مش منفصل', note:'النبرة هي المفتاح', head:['منفصل','مش منفصل'],
  rows:[['aufstehen → Ich stehe um sechs auf.','verstehen → Ich verstehe dich.'],['anrufen → Ich rufe dich an.','bekommen → Ich bekomme ein Paket.'],['mitkommen → Kommst du mit?','erzählen → Er erzählt eine Geschichte.'],['einkaufen → Ich kaufe ein.','verkaufen → Ich verkaufe das Auto.']]},
 {t:'فعلين مع بعض', note:'الفعل التاني بياخد التصريف', head:['التعبير','مثال'],
  rows:[['kennenlernen','Ich lerne ihn morgen kennen.'],['spazieren gehen','Wir gehen heute spazieren.'],['schlafen gehen','Ich gehe früh schlafen.'],['laufen lernen','Das Kind lernt laufen.'],['sitzen bleiben','Bleib sitzen!']]}
],
verbs:[],
mistakes:[
 {wrong:'Ich aufstehe um sechs.', right:'Ich stehe um sechs auf.', why:'الفعل المنفصل: الفعل في المكان التاني والـPräfix في الآخر.'},
 {wrong:'Ich rufe an dich.', right:'Ich rufe dich an.', why:'المفعول بين الفعل والـPräfix.'},
 {wrong:'Ich lerne kennen ihn.', right:'Ich lerne ihn kennen.', why:'الفعل التاني (kennen) في الآخر.'},
 {wrong:'Wir gehen spazieren heute.', right:'Wir gehen heute spazieren.', why:'الفعل التاني آخر حاجة.'},
],
ex:[
 {pt:'الأفعال المركبة — حل و شرح', type:'اختيار', q:'Ich ___ um sechs ___ .', o:['stehe … auf','aufstehe … —','stehe … an'], a:0, why:'aufstehen منفصل: stehe … auf.'},
 {pt:'الأفعال المركبة — حل و شرح', type:'اختيار', q:'Ich ___ dich heute Abend ___ .', o:['rufe … an','anrufe … —','rufe … auf'], a:0, why:'anrufen منفصل: rufe … an.'},
 {pt:'الأفعال المركبة — حل و شرح', type:'اختيار', q:'___ du morgen ___ ?', o:['Kommst … mit','Mitkommst … —','Kommst … an'], a:0, why:'mitkommen: Kommst … mit?'},
 {pt:'الأفعال المركبة — حل و شرح', type:'اختيار', q:'Ich ___ ihn gestern ___ .', o:['lernte … kennen','kennelernte … —','lernte … an'], a:0, why:'kennenlernen: الفعل التاني في الآخر.'},
 {pt:'الأفعال المركبة — حل و شرح', type:'اختيار', q:'Wir ___ heute ___ .', o:['gehen … spazieren','spazierengehen … —','gehen … an'], a:0, why:'spazieren gehen: الفعل التاني في الآخر.'},
 {pt:'الأفعال المركبة — حل و شرح', type:'اختيار', q:'Er ___ das Auto ___ .', o:['verkauft … —','kauft … ver','kauft … ein'], a:0, why:'verkaufen مش منفصل: verkauft.'},
 {pt:'الأفعال المركبة — حل و شرح', type:'اختيار', q:'Ich ___ heute im Supermarkt ___ .', o:['kaufe … ein','einkaufe … —','kaufe … auf'], a:0, why:'einkaufen منفصل: kaufe … ein.'}
]};
window.GA_G[59] = {mode:'append', lesson:31,
de:'Präpositionaladverbien: dafür, damit, worauf',
t:'الظروف اللي بترجع على حاجة — dafür و damit و worauf',
ref:'Grammatik aktiv A1–B1 — Kapitel 59',
why:[],
tables:[
 {t:'القاعدة في سطرين', note:'دا- للسؤال وwo- للسؤال', head:['السؤال','الجواب'],
  rows:[['إمتى نستخدم da + حرف؟','لما نرجع على حاجة اتقالت قبل كده، أو على جملة كاملة: Ich habe kein Geld. Deshalb brauche ich dafür Zeit.'],['وإمتى wo + حرف؟','في السؤال عن الحاجة: Worauf wartest du? Womit fährst du?'],['والشخص؟','الشخص بياخد حرف + ضمير: Auf wen? Mit wem? — مش worauf']]},
 {t:'الثنائيات', note:'حاجة مقابل شخص', head:['حاجة','شخص'],
  rows:[['worauf','auf wen'],['woran','an wen'],['womit','mit wem'],['wovon','von wem'],['wofür','für wen'],['darauf / daraufhin','auf ihn'],['damit','mit ihm'],['dafür','für ihn']]},
 {t:'da- في الكلام اليومي', note:'بترجع على اللي فات', head:['الجملة','المعنى'],
  rows:[['Ich habe kein Geld. Ich brauche dafür Zeit.','محتاج وقت لكده'],['Er kommt nicht. Ich habe damit gerechnet.','كنت متوقع كده'],['Ich fahre morgen. Freust du dich darauf?','مستني بكرة؟'],['Ich denke oft daran.','بفكر فيه كتير']]}
],
verbs:[],
mistakes:[
 {wrong:'Worauf wartest du auf Ali?', right:'Auf wen wartest du?', why:'الشخص بياخد auf wen، مش worauf.'},
 {wrong:'Ich freue mich darauf auf den Urlaub.', right:'Ich freue mich auf den Urlaub. / Ich freue mich darauf.', why:'اختار واحد: الحرف + الاسم، أو الضمير لوحده.'},
 {wrong:'Ich habe kein Geld. Ich brauche dafür Geld.', right:'Ich habe kein Geld. Deshalb brauche ich Zeit dafür.', why:'da- بترجع على الحاجة، ومش بتتكرر معاها في نفس الجملة.'},
 {wrong:'Ich denke daran an meine Familie.', right:'Ich denke an meine Familie.', why:'مش بنجمع daran مع الحرف + الاسم.'}
],
ex:[
 {pt:'الظروف — حل و شرح', type:'اختيار', q:'___ wartet er? — Auf den Bus.', o:['Worauf','Auf wen','Wofür'], a:0, why:'الرد على حاجة → worauf.'},
 {pt:'الظروف — حل و شرح', type:'اختيار', q:'___ wartest du? — Auf meine Schwester.', o:['Auf wen','Worauf','Womit'], a:0, why:'الرد شخص → auf wen.'},
 {pt:'الظروف — حل و شرح', type:'اختيار', q:'Ich habe kein Geld. Ich brauche ___ Zeit.', o:['dafür','darauf','damit'], a:0, why:'بسبب الحاجة اللي فاتت → dafür.'},
 {pt:'الظروف — حل و شرح', type:'اختيار', q:'Ich fahre morgen nach Berlin. Freust du dich ___ ?', o:['darauf','dafür','damit'], a:0, why:'sich freuen auf → darauf.'},
 {pt:'الظروف — حل و شرح', type:'اختيار', q:'___ fährst du zur Arbeit? — Mit dem Bus.', o:['Womit','Mit wem','Wofür'], a:0, why:'وسيلة → womit.'},
 {pt:'الظروف — حل و شرح', type:'اختيار', q:'___ sprichst du? — Über meinen Job.', o:['Worüber','Über wen','Wovon'], a:0, why:'حاجة → worüber.'},
 {pt:'الظروف — حل و شرح', type:'اختيار', q:'Ich denke oft ___ .', o:['daran','darauf','damit'], a:0, why:'denken an → daran.'},
 {pt:'الظروف — حل و شرح', type:'اختيار', q:'Er hat mir geholfen. Ich habe mich ___ bedankt.', o:['dafür','damit','darauf'], a:0, why:'sich bedanken für → dafür.'}
]};
window.GA_G[65] = {mode:'append', lesson:28,
de:'Funktionen von werden',
t:'كل وظايف werden — يبقى، هيبقى، وبيتبني',
ref:'Grammatik aktiv A1–B1 — Kapitel 65',
why:[],
tables:[
 {t:'القاعدة في سطرين', note:'فعل واحد، أربع وظايف', head:['الوظيفة','مثال'],
  rows:[['يبقى / يتغيّر + صفة','Das Wetter wird besser.'],['يبقى + مهنة أو اسم','Ich werde Fachinformatiker.'],['مستقبل + مصدر','Ich werde nach Berlin fahren.'],['مبني للمجهول + Partizip','Das Haus wird gebaut.']]},
 {t:'إزاي تفرق بينهم', note:'شوف اللي بعد werden', head:['بعد werden','المعنى'],
  rows:[['صفة (besser, alt, müde)','بيبقى / بيتغيّر'],['اسم مهنة (Lehrer, Arzt)','بيبقى'],['مصدر (fahren, lernen)','هيعمل (مستقبل)'],['Partizip II (gebaut, gemacht)','بيتبني (مجهول)']]},
 {t:'werden في التصريف', note:'المضارع والماضي', head:['الضمير','Präsens','Präteritum'],
  rows:[['ich','werde','wurde'],['du','wirst','wurdest'],['er/sie/es','wird','wurde'],['wir','werden','wurden'],['ihr','werdet','wurdet'],['sie/Sie','werden','wurden']]}
],
verbs:[],
mistakes:[
 {wrong:'Ich werde ein Lehrer.', right:'Ich werde Lehrer.', why:'مع المهنة بعد werden مفيش Artikel.'},
 {wrong:'Das Haus wird bauen.', right:'Das Haus wird gebaut.', why:'المجهول محتاج Partizip II: gebaut.'},
 {wrong:'Du wird müde.', right:'Du wirst müde.', why:'du → wirst.'}
],
ex:[
 {pt:'وظايف werden — حل و شرح', type:'اختيار', q:'Morgen ___ das Wetter besser.', o:['wird','wirst','werde'], a:0, why:'das Wetter → wird، و«بيتحسن» = werden + صفة.'},
 {pt:'وظايف werden — حل و شرح', type:'اختيار', q:'Ich ___ nächstes Jahr Fachinformatiker.', o:['werde','wird','bin'], a:0, why:'مهنة بعد werden، من غير Artikel.'},
 {pt:'وظايف werden — حل و شرح', type:'اختيار', q:'Das Haus ___ 1990 ___ .', o:['wurde … gebaut','wurde … bauen','wird … bauen'], a:0, why:'مجهول في الماضي: wurde + Partizip.'},
 {pt:'وظايف werden — حل و شرح', type:'اختيار', q:'Ich ___ morgen nach Berlin ___ .', o:['werde … fahren','werde … gefahren','bin … fahren'], a:0, why:'مستقبل: werden + مصدر.'},
 {pt:'وظايف werden — حل و شرح', type:'اختيار', q:'Er ___ Lehrer ___ .', o:['ist … geworden','hat … geworden','ist … gewerden'], a:0, why:'werden في الـPerfekt بياخد sein: ist … geworden.'},
 {pt:'وظايف werden — حل و شرح', type:'اختيار', q:'Die Preise ___ jedes Jahr höher.', o:['werden','wird','sind'], a:0, why:'جمع + تغيّر → werden.'},
 {pt:'وظايف werden — حل و شرح', type:'اختيار', q:'Dein Deutsch ___ immer besser.', o:['wirst','wird','werde'], a:0, why:'du → wirst.'},
 {pt:'وظايف werden — حل و شرح', type:'اختيار', q:'Das Formular ___ ausgefüllt.', o:['wird','wurde','werden'], a:0, why:'مجهول مضارع: wird + Partizip.'}
]};
window.GA_G[74] = {mode:'append', lesson:45,
de:'Infinitiv ohne zu',
t:'المصدر من غير zu — مع المساعدين وlassen',
ref:'Grammatik aktiv A1–B1 — Kapitel 74',
why:[],
tables:[
 {t:'القاعدة في سطرين', note:'إمتى zu وإمتى من غيره', head:['السؤال','الجواب'],
  rows:[['إمتى مفيش zu؟','مع المساعدين (können, müssen, wollen, sollen, dürfen, mögen)، ومع lassen، ومع أفعال الحواس (sehen, hören)، ومع gehen/bleiben + نشاط'],['وإمتى فيه zu؟','مع versuchen, hoffen, planen, vergessen, anfangen, vorhaben، وتعبيرات زي wichtig sein']]},
 {t:'أمثلة', note:'نفس الفعل في السياقين', head:['من غير zu','مع zu'],
  rows:[['Ich muss heute lernen.','Ich versuche, heute zu lernen.'],['Ich will nach Berlin fahren.','Ich plane, nach Berlin zu fahren.'],['Ich lasse das reparieren.','Ich hoffe, das zu reparieren.'],['Ich gehe heute schwimmen.','Ich habe vor, heute zu schwimmen.'],['Ich sehe ihn kommen.','Ich freue mich, ihn zu sehen.']]},
 {t:'أفعال الحواس وlassen', note:'كلهم من غير zu', head:['الفعل','مثال'],
  rows:[['sehen','Ich sehe ihn kommen.'],['hören','Ich höre sie singen.'],['lassen','Ich lasse das Auto reparieren.'],['gehen','Wir gehen heute schwimmen.'],['bleiben','Bleib bitte sitzen.']]}
],
verbs:[],
mistakes:[
 {wrong:'Ich muss zu lernen.', right:'Ich muss lernen.', why:'بعد المساعد مفيش zu.'},
 {wrong:'Ich lasse das Auto zu reparieren.', right:'Ich lasse das Auto reparieren.', why:'lassen + مصدر من غير zu.'},
 {wrong:'Ich versuche das zu machen.', right:'Ich versuche, das zu machen.', why:'versuchen محتاج zu + فاصلة.'},
 {wrong:'Ich sehe ihn zu kommen.', right:'Ich sehe ihn kommen.', why:'أفعال الحواس من غير zu.'},
 {wrong:'Ich gehe zu schwimmen.', right:'Ich gehe schwimmen.', why:'gehen + نشاط من غير zu.'},
 {wrong:'Ich habe vor zu lernen Deutsch.', right:'Ich habe vor, Deutsch zu lernen.', why:'vorhaben + zu + مصدر في الآخر.'}
],
ex:[
 {pt:'المصدر — حل و شرح', type:'اختيار', q:'Ich muss heute ___ .', o:['lernen','zu lernen','lerne'], a:0, why:'بعد müssen مفيش zu.'},
 {pt:'المصدر — حل و شرح', type:'اختيار', q:'Ich lasse das Auto ___ .', o:['reparieren','zu reparieren','repariert'], a:0, why:'lassen + مصدر.'},
 {pt:'المصدر — حل و شرح', type:'اختيار', q:'Ich versuche, mehr ___ .', o:['zu lesen','lesen','gelesen'], a:0, why:'versuchen + zu.'},
 {pt:'المصدر — حل و شرح', type:'اختيار', q:'Ich sehe ihn ___ .', o:['kommen','zu kommen','kommt'], a:0, why:'أفعال الحواس من غير zu.'},
 {pt:'المصدر — حل و شرح', type:'اختيار', q:'Wir gehen heute ___ .', o:['schwimmen','zu schwimmen','geschwommen'], a:0, why:'gehen + نشاط من غير zu.'},
 {pt:'المصدر — حل و شرح', type:'اختيار', q:'Er hofft, die Prüfung ___ .', o:['zu bestehen','bestehen','bestanden'], a:0, why:'hoffen + zu.'},
 {pt:'المصدر — حل و شرح', type:'اختيار', q:'Du willst nach Berlin ___ .', o:['fahren','zu fahren','gefahren'], a:0, why:'wollen + مصدر من غير zu.'},
 {pt:'المصدر — حل و شرح', type:'اختيار', q:'Ich habe vor, mehr ___ .', o:['zu üben','üben','geübt'], a:0, why:'vorhaben + zu.'}
]};

window.GA_G = window.GA_G || {};
window.GA_G[49] = {mode:'append', lesson:9,
de:'Genusregeln: wann der, wann die, wann das',
t:'قواعد الجنس — إزاي تعرف der ولا die ولا das من غير قاموس',
ref:'Grammatik aktiv A1–B1 — Kapitel 49',
why:[
'مفيش قانون بيغطي كل الأسماء، لكن فيه مجموعات كبيرة من النهايات والمعاني بتديك الجنس باحتمال عالي. لو حفظت المجموعات دي، الغلط في الـArtikel هيقل بشكل واضح، وهتخمن صح في كلمة جديدة. ده أهم درس قواعد عملي لمتعلم عربي، لأن العربي أصلًا مالوش Artikel.',
'المؤنث die: كل اللي بيخلص بـ-ung (die Wohnung)، -heit (die Freiheit)، -keit (die Möglichkeit)، -schaft (die Freundschaft)، -tion (die Information)، -tät (die Universität)، -ie (die Familie)، -ik (die Musik)، -ei (die Bäckerei). وأغلب اللي بيخلص بـ-e مؤنث (die Lampe، die Straße)، ما عدا شوية زي der Name وdas Ende.',
'المذكر der: النهايات -er لما تكون لشخص أو أداة (der Lehrer، der Computer)، -en (der Wagen)، -ling (der Frühling)، -ismus (der Tourismus)، وأيام الأسبوع والشهور والفصول (der Montag، der Juli، der Winter)، والجو (der Regen، der Schnee)، والعربيات (der BMW)، وأغلب المشروبات الكحولية (der Wein).',
'المحايد das: التصغير -chen و-lein (das Mädchen، وده أشهر استثناء لأن المعنى مؤنث)، والنهايات -ment (das Dokument)، -um (das Museum)، -ma (das Thema)، وكل المصادر لما تبقى أسماء (das Essen، das Lernen)، والمعادن (das Gold)، وحروف الأبجدية (das A). وفي المركبات الجنس بيتبع آخر جزء: die Haustür مؤنث لأن Tür مؤنث.'
],
tables:[
 {t:'القاعدة في سطرين', note:'الفكرة قبل الجداول', head:['السؤال','الجواب'],
  rows:[['الجنس بيتحدد إزاي؟','إما من نهاية الكلمة، أو من معناها (شهر، معدن، مصدر)، أو من آخر جزء لو كانت مركبة'],['ولو مفيش ولا واحد منهم؟','بيتحفظ مع الكلمة نفسها، وده الطبيعي: الجنس جزء من الكلمة مش قاعدة تُستنتج'],['ليه الدرس ده مهم؟','لأن العربي مالوش Artikel؛ الحفظ بالمجموعات بيقلل الغلط أكتر من حفظ كل كلمة لوحدها']]},
 {t:'نهايات بتقول الجنس', note:'احفظها كقاعدة، والاستثناءات هتتعلمها بالاستخدام', head:['النهاية','الجنس','أمثلة'],
  rows:[['-ung','die','die Wohnung, die Zeitung, die Rechnung'],['-heit / -keit','die','die Freiheit, die Möglichkeit'],['-schaft','die','die Freundschaft, die Mannschaft'],['-tion / -tät','die','die Information, die Universität'],['-ie / -ik','die','die Familie, die Musik'],['-ei','die','die Bäckerei, die Polizei'],['-er (شخص أو أداة)','der','der Lehrer, der Drucker'],['-ling','der','der Frühling, der Lehrling'],['-ismus','der','der Tourismus'],['-chen / -lein','das','das Mädchen, das Fräulein'],['-ment / -um / -ma','das','das Dokument, das Museum, das Thema'],['المصدر كاسم','das','das Essen, das Lernen, das Lesen']]},
 {t:'مجموعات بالمعنى', note:'مش نهايات، لكن مجموعات كاملة', head:['المجموعة','الجنس','أمثلة'],
  rows:[['أيام وشهور وفصول','der','der Montag, der Juli, der Winter'],['الجو والطقس','der','der Regen, der Schnee, der Wind'],['عربيات وقطارات','der','der BMW, der Zug'],['مشروبات كحولية','der','der Wein, der Schnaps'],['معادن','das','das Gold, das Eisen, das Silber'],['حروف الأبجدية','das','das A, das B']]},
 {t:'الكلمات المركبة', note:'الجنس بيتبع آخر جزء', head:['الكلمة','آخر جزء','الجنس'],
  rows:[['die Haustür','Tür (die)','die'],['der Kindergarten','Garten (der)','der'],['das Wohnzimmer','Zimmer (das)','das'],['die Hausaufgabe','Aufgabe (die)','die'],['der Kühlschrank','Schrank (der)','der']]}
],
verbs:[
 {t:'٢٤ اسم مع جنسهم', note:'نفس الكلمات اللي هتقابلك في الدروس', head:['die','der','das'],
  rows:[['die Wohnung','der Lehrer','das Mädchen'],['die Zeitung','der Computer','das Dokument'],['die Freiheit','der Frühling','das Museum'],['die Möglichkeit','der Tourismus','das Thema'],['die Freundschaft','der Montag','das Essen'],['die Information','der Winter','das Lernen'],['die Universität','der Regen','das Gold'],['die Familie','der Wein','das A']]}
],
mistakes:[
 {wrong:'der Wohnung', right:'die Wohnung', why:'-ung مؤنث دايمًا.'},
 {wrong:'die Mädchen', right:'das Mädchen', why:'-chen محايد حتى لو المعنى مؤنث. ده أشهر استثناء.'},
 {wrong:'das Lehrer', right:'der Lehrer', why:'-er لشخص مذكر → der.'},
 {wrong:'die Dokument', right:'das Dokument', why:'-ment محايد.'},
 {wrong:'der Familie', right:'die Familie', why:'-ie مؤنث.'},
 {wrong:'die Kindergarten', right:'der Kindergarten', why:'مركبة، وآخر جزء Garten (der) → der.'}
],
ex:[
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ neue Wohnung in Berlin ist klein.', o:['Die','Der','Das'], a:0, why:'-ung مؤنث → die.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ Mädchen wohnt hier.', o:['Das','Die','Der'], a:0, why:'-chen محايد → das، حتى لو المعنى بنت.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ Lehrer kommt gleich.', o:['Der','Die','Das'], a:0, why:'-er لشخص مذكر → der.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich lese ___ Zeitung.', o:['die','der','das'], a:0, why:'-ung مؤنث، ومفعول → die.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ Museum ist heute zu.', o:['Das','Der','Die'], a:0, why:'-um محايد → das.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ Freundschaft ist wichtig.', o:['Die','Der','Das'], a:0, why:'-schaft مؤنث → die.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ Frühling ist meine Lieblingszeit.', o:['Der','Die','Das'], a:0, why:'الفصول مذكر → der.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ Regen hört nicht auf.', o:['Der','Die','Das'], a:0, why:'الجو والطقس مذكر → der.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ Essen war lecker.', o:['Das','Der','Die'], a:0, why:'المصدر كاسم محايد → das.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ Haustür ist offen.', o:['Die','Der','Das'], a:0, why:'مركبة، وآخر جزء Tür (die) → die.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ Information war falsch.', o:['Die','Der','Das'], a:0, why:'-tion مؤنث → die.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ Gold ist teuer.', o:['Das','Der','Die'], a:0, why:'المعادن محايدة → das.'}
]};

window.GA_G = window.GA_G || {};
window.GA_G[50] = {mode:'screen', lesson:38,
de:'Partikeln: doch, mal, ja, eigentlich, denn',
t:'كلمات صغيرة بتغيّر النبرة — doch و mal و ja',
ref:'Grammatik aktiv A1–B1 — Kapitel 50',
why:[
'فيه كلمات في الألماني مالهاش معنى مستقل، لكنها بتغيّر نبرة الجملة كلها. العربي بيعمل نفس الحاجة بكلمات مش في القاموس، لكن من غيرها الكلام يبان جاف.',
'أشهرهم ليها وظيفتين: رد على سؤال منفي، وتخفيف الأمر أو الطلب. وكلمة تانية بتخفف الطلب وبتخليه ودّي؛ من غيرها الطلب بيبان أمر عسكري.',
'وفيه كلمة بتأكد حاجة الطرف التاني عارفها أصلًا، وكلمة بمعنى «في الحقيقة» بتستخدم للتنقل في الكلام، وكلمة بتخفف السؤال.',
'القاعدة الذهبية: الكلمات دي مابتنفعش تترجم كلمة بكلمة. لو حاولت تترجمها هتبوّظ المعنى. المطلوب تسمعها في السياق وتستخدمها زي ما الألمان بيستخدموها.'
],
tables:[
 {t:'أمثلة — الكلمات الصغيرة', note:'النبرة بتتغير، القاعدة ما بتتغيرش', head:['الألماني','المعنى'],
  rows:[
['Komm doch rein!','اتفضل ادخل'],
['Guck mal, da ist Ali.','بص، علي هناك'],
['Du weißt ja, ich arbeite viel.','إنت عارف إني بشتغل كتير'],
['Wie heißt du eigentlich?','على فكرة اسمك إيه؟'],
['Wo bist du denn?','إنت فين بقى؟'],
['Hast du kein Geld? — Doch.','معندكش فلوس؟ — لأ، عندي']
]},
  {t:'الكلمة ومعناها في السياق', note:'المعنى بيتحدد من الموقف', head:['الكلمة','وظيفتها','مثال'],
  rows:[['doch','رد على نفي','Kommst du nicht? — Doch, ich komme.'],['doch','تخفيف الأمر','Komm doch rein!'],['mal','تخفيف الطلب','Guck mal, da ist Ali.'],['ja','تأكيد معلومة معروفة','Du weißt ja, ich arbeite viel.'],['eigentlich','في الحقيقة / على فكرة','Wie heißt du eigentlich?'],['denn','تخفيف السؤال','Wo bist du denn?'],['halt / eben','خلاص، كده وبس','Das ist halt so.'],['überhaupt','أصلًا / إطلاقًا','Hast du überhaupt Zeit?']]},
 {t:'نفس الجملة، نبرتين', note:'الفرق في الأدب مش في المعنى', head:['بدون كلمة','بكلمة'],
  rows:[['Komm rein!','Komm doch rein! (ألطف)'],['Warte!','Warte mal! (أهدى)'],['Wo bist du?','Wo bist du denn? (ودّي)'],['Ich habe keine Zeit.','Ich habe ja keine Zeit. (إنت عارف)']]},
 {t:'doch في الرد', note:'السؤال المنفي بيتجاوب بـdoch', head:['السؤال','الرد'],
  rows:[['Kommst du nicht mit?','Doch, ich komme mit. (أنا جاي)'],['Hast du kein Geld?','Doch, ich habe Geld.'],['Ist das nicht dein Buch?','Doch, das ist meins.'],['Sprichst du kein Deutsch?','Doch, ein bisschen.']]}
],
verbs:[
 {t:'١٢ جملة بالكلمات الصغيرة', note:'لاحظ الفرق في النبرة', head:['الجملة','المعنى'],
  rows:[['Komm doch rein!','اتفضل ادخل'],['Guck mal!','بص هنا'],['Warte mal kurz.','استنى لحظة'],['Du weißt ja, ich lerne Deutsch.','إنت عارف إني بتعلم ألماني'],['Wie heißt du eigentlich?','على فكرة اسمك إيه؟'],['Wo bist du denn?','إنت فين بقى؟'],['Das ist halt so.','خلاص، كده وبس'],['Hast du überhaupt Zeit?','إنت أصلًا عندك وقت؟'],['Doch, das stimmt.','لأ، ده صح فعلًا'],['Sag mal, wo wohnst du?','قول لي، إنت ساكن فين؟'],['Ich habe ja gesagt.','أنا قلت أصلًا'],['Kommst du denn mit?','إنت جاي معانا؟']]}
],
mistakes:[
 {wrong:'Kommst du nicht? — Ja, ich komme nicht.', right:'Kommst du nicht? — Nein, ich komme nicht. / Doch, ich komme.', why:'الرد على سؤال منفي: doch = أنا مخالف للنفي، nein = أنا موافق على النفي. ja هنا بتلخبط.'},
 {wrong:'Komm rein mal!', right:'Komm mal rein!', why:'mal بتيجي بعد الفعل وقبل الحاجة، جوه الجملة.'},
 {wrong:'Ich habe doch keine Zeit. (لو مش رد على حد)', right:'Ich habe leider keine Zeit.', why:'doch للرد على نفي أو للتأكيد في حوار؛ لو مش في حوار بتبان غريبة.'},
 {wrong:'Wo denn du bist?', right:'Wo bist du denn?', why:'denn بتيجي بعد الفعل، مش قبله.'},
 {wrong:'Eigentlich ich wohne in Kairo.', right:'Eigentlich wohne ich in Kairo.', why:'لو eigentlich في الأول، الفعل بييجي بعده على طول.'},
 {wrong:'Das ist ja so. (لو المعلومة جديدة على السامع)', right:'Das ist so.', why:'ja بتأكد معلومة السامع عارفها. لو جديدة، ja بتبان غلط.'}
],
ex:[
 {pt:'الكلمات الصغيرة — حل و شرح', type:'اختيار', q:'Kommst du nicht mit? — ___ , ich komme mit!', o:['Doch','Ja','Nein'], a:0, why:'رد على سؤال منفي بمعنى «لأ، أنا جاي» → doch.'},
 {pt:'الكلمات الصغيرة — حل و شرح', type:'اختيار', q:'___ mal, hier ist dein Schlüssel.', o:['Guck','Guckst','Gucken'], a:0, why:'أمر + mal: Guck mal (فعل أمر من gucken).'},
 {pt:'الكلمات الصغيرة — حل و شرح', type:'اختيار', q:'Du weißt ___, dass ich wenig Zeit habe.', o:['ja','doch','mal'], a:0, why:'تأكيد معلومة السامع عارفها → ja.'},
 {pt:'الكلمات الصغيرة — حل و شرح', type:'اختيار', q:'Wie heißt du ___ ?', o:['eigentlich','doch','halt'], a:0, why:'سؤال «على فكرة» → eigentlich.'},
 {pt:'الكلمات الصغيرة — حل و شرح', type:'اختيار', q:'Wo bist du ___ so lange gewesen?', o:['denn','ja','mal'], a:0, why:'تخفيف السؤال → denn.'},
 {pt:'الكلمات الصغيرة — حل و شرح', type:'اختيار', q:'Hast du kein Geld? — ___ , ich habe Geld.', o:['Doch','Nein','Ja'], a:0, why:'رد على نفي بـdoch.'},
 {pt:'الكلمات الصغيرة — حل و شرح', type:'اختيار', q:'Komm ___ rein, die Tür ist offen.', o:['doch','denn','eigentlich'], a:0, why:'تخفيف الأمر/الدعوة → doch.'},
 {pt:'الكلمات الصغيرة — حل و شرح', type:'اختيار', q:'Das ist ___ so, ich kann nichts ändern.', o:['halt','doch','ja'], a:0, why:'«خلاص كده» → halt (أو eben).'},
 {pt:'الكلمات الصغيرة — حل و شرح', type:'اختيار', q:'Hast du ___ Zeit für mich?', o:['überhaupt','doch','mal'], a:0, why:'«أصلًا» في سؤال → überhaupt.'},
 {pt:'الكلمات الصغيرة — حل و شرح', type:'اختيار', q:'___ Sie mal, wo ist der Bahnhof?', o:['Entschuldigen','Entschuldige','Entschuldigung'], a:0, why:'مع Sie: Entschuldigen Sie mal …'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: / doch / du / kommst / mit / ?', o:['Kommst du doch mit?','Kommst doch du mit?','Doch kommst du mit?'], a:0, why:'doch بتقف بعد الفعل في السؤال.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: / mal / guck / hier', o:['Guck mal hier.','Mal guck hier.','Hier guck mal du.'], a:0, why:'الترتيب الطبيعي: فعل الأمر + mal + المكان.'}
]};

window.GA_G = window.GA_G || {};
window.GA_G[51] = {mode:'append', lesson:9,
de:'Wortbildung: -chen, -lein, -er, -in, -ung',
t:'تكوين كلمات جديدة باللواحق — -chen و -ung و -in',
ref:'Grammatik aktiv A1–B1 — Kapitel 51',
why:[],
tables:[
 {t:'القاعدة في سطرين', note:'اللاحقة بتغيّر المعنى والجنس', head:['السؤال','الجواب'],
  rows:[['اللاحقة بتغيّر إيه؟','المعنى (تصغير، مهنة، مؤنث، عملية) والجنس كمان في أغلب الحالات'],['إزاي أفهم كلمة جديدة؟','افصل الجذر عن اللاحقة: Lehrer = lehren + -er (اللي بيعمل الفعل)، Wohnung = wohnen + -ung (المكان أو العملية)'],['وأهم فايدة عملية؟','لو عرفت اللواحق، تقدر تخمّن معنى كلمات ماقابلتهاش قبل كده']]},
 {t:'اللواحق ومعناها', note:'كل واحدة بتبني نوع مختلف من الكلمات', head:['اللاحقة','المعنى','أمثلة'],
  rows:[['-chen / -lein','تصغير (والجنس das)','das Brötchen, das Büchlein, das Mädchen'],['-er','اللي بيعمل الفعل / أداة','der Lehrer, der Fahrer, der Drucker'],['-in','المؤنث من مهنة (die)','die Lehrerin, die Ärztin, die Kollegin'],['-ung','عملية أو نتيجة أو مكان (die)','die Wohnung, die Rechnung, die Übung'],['-heit / -keit','صفة بقت اسم (die)','die Freiheit, die Möglichkeit'],['-schaft','مجموعة أو حالة (die)','die Freundschaft, die Mannschaft'],['-los','بدون (صفة)','arbeitslos, hoffnungslos, sorglos'],['-bar','قابل لـ (صفة)','machbar, essbar, bezahlbar']]},
 {t:'من الفعل للاسم', note:'نفس الجذر، شكل جديد', head:['الفعل','الاسم','المعنى'],
  rows:[['lehren','der Lehrer / die Lehrerin','المدرس / المدرسة'],['wohnen','die Wohnung','الشقة'],['rechnen','die Rechnung','الفاتورة'],['arbeiten','der Arbeiter / die Arbeit','العامل / الشغل'],['backen','die Bäckerei','الفرن'],['frei sein','die Freiheit','الحرية']]}
],
verbs:[],
mistakes:[
 {wrong:'die Lehrer', right:'die Lehrerin', why:'المؤنث من مهنة بياخد -in، وإلا تبقى «المدرسين» (جمع).'},
 {wrong:'der Wohnung', right:'die Wohnung', why:'-ung مؤنث دايمًا.'},
 {wrong:'das Lehrerin', right:'die Lehrerin', why:'-in مؤنث.'},
 {wrong:'die Brötchen (مفرد)', right:'das Brötchen', why:'-chen محايد، حتى لو الجذر مذكر (das Brot).'},
 {wrong:'der Freundschaft', right:'die Freundschaft', why:'-schaft مؤنث.'},
 {wrong:'hoffnungslos = بدون أمل', right:'hoffnungslos', why:'-los = بدون. لو عايز «مليان أمل» تبقى hoffnungsvoll.'}
],
ex:[
 {pt:'تكوين الكلمات — حل و شرح', type:'اختيار', q:'Sie arbeitet als ___ in einer Schule.', o:['Lehrerin','Lehrer','Lehren'], a:0, why:'مهنة لمؤنث + -in → Lehrerin.'},
 {pt:'تكوين الكلمات — حل و شرح', type:'اختيار', q:'Ich suche eine ___ in Berlin.', o:['Wohnung','Wohnen','Wohner'], a:0, why:'wohnen + -ung = die Wohnung.'},
 {pt:'تكوين الكلمات — حل و شرح', type:'اختيار', q:'Das ___ kostet zwei Euro.', o:['Brötchen','Brötlein','Bröt'], a:0, why:'-chen تصغير محايد → das Brötchen.'},
 {pt:'تكوين الكلمات — حل و شرح', type:'اختيار', q:'Er ist seit einem Jahr ___ .', o:['arbeitslos','arbeitsbar','arbeitlos'], a:0, why:'-los = بدون عمل → arbeitslos.'},
 {pt:'تكوين الكلمات — حل و شرح', type:'اختيار', q:'Das ist eine gute ___ für dich.', o:['Möglichkeit','Möglich','Möglicher'], a:0, why:'-keit = صفة بقت اسم → die Möglichkeit.'},
 {pt:'تكوين الكلمات — حل و شرح', type:'اختيار', q:'Der ___ bringt die Pakete.', o:['Fahrer','Fahrerin','Fahren'], a:0, why:'-er = اللي بيعمل الفعل (مذكر) → der Fahrer.'},
 {pt:'تكوين الكلمات — حل و شرح', type:'اختيار', q:'Ich brauche die ___ von letztem Monat.', o:['Rechnung','Rechnen','Rechner'], a:0, why:'rechnen + -ung = die Rechnung.'},
 {pt:'تكوين الكلمات — حل و شرح', type:'اختيار', q:'Diese Aufgabe ist schwer, aber ___ .', o:['machbar','machlos','machung'], a:0, why:'-bar = قابل للعمل → machbar.'},
 {pt:'تكوين الكلمات — حل و شرح', type:'اختيار', q:'Unsere ___ ist sehr alt.', o:['Mannschaft','Mannschafts','Mann'], a:0, why:'-schaft = مجموعة → die Mannschaft.'},
 {pt:'تكوين الكلمات — حل و شرح', type:'اختيار', q:'Er hat keine Angst, er ist völlig ___ .', o:['sorglos','sorgbar','sorgung'], a:0, why:'-los = بدون هم → sorglos.'}
]};

window.GA_G = window.GA_G || {};
window.GA_G[52] = {mode:'append', lesson:5,
de:'Negationswörter: nichts, nie, noch nicht, nicht mehr',
t:'كلمات النفي — لسه، مش بعد كده، ولا حاجة، ولا مرة',
why:[],
tables:[
 {t:'القاعدة في سطرين', note:'الفكرة قبل الجداول', head:['السؤال','الجواب'],
  rows:[['إمتى kein وإمتى nicht؟','kein مع الاسم اللي جواه Artikel (عندي وقت / عندي عربية)، وnicht مع كل حاجة تانية (فعل، صفة، اسم علَم)'],['إمتى nichts وإمتى nicht؟','nichts = ولا حاجة (مفعول لوحده)، nicht = نفي الفعل أو الصفة'],['الفرق بين noch nicht وnicht mehr؟','noch nicht = لسه ما حصلش، وناقص يحصل. nicht mehr = حصل وبطّل']]},
 {t:'كلمات النفي ومعناها', note:'كل واحدة بتقول حاجة مختلفة عن التانية', head:['الكلمة','المعنى','مثال'],
  rows:[['nicht','مش (نفي عادي)','Ich komme nicht.'],['nichts','ولا حاجة','Ich habe nichts gekauft.'],['nie / niemals','ولا مرة','Ich war nie in Berlin.'],['niemand','محد','Niemand war zu Hause.'],['noch nicht','لسه ما…ش','Ich bin noch nicht fertig.'],['nicht mehr','مش بعد كده / مابقاش','Ich arbeite nicht mehr dort.'],['kein','ولا (مع الاسم)','Ich habe keine Zeit.']]},
 {t:'noch nicht ولا nicht mehr؟', note:'الفرق في اتجاه الزمن', head:['الجملة','المعنى'],
  rows:[['Ich bin noch nicht fertig.','لسه ما خلصتش (وممكن أخلص)'],['Ich bin nicht mehr fertig.','مابقيتش خلصت / انتهيت خلاص (سياق مختلف)'],['Er wohnt noch nicht hier.','لسه ما سكنش هنا'],['Er wohnt nicht mehr hier.','مابقاش ساكن هنا'],['Sie hat noch nicht gegessen.','لسه ما أكلتش'],['Sie isst nicht mehr.','مابقيتش بتاكل']]},
 {t:'مكان nicht في الجملة', note:'قبل الحاجة اللي بتنفيها', head:['الجملة','اللي متنفي'],
  rows:[['Ich komme nicht heute.','اليوم (مش النهاردة)'],['Ich komme heute nicht.','المجيء نفسه'],['Ich fahre nicht nach Berlin.','برلين'],['Das ist nicht mein Buch.','ملكيتي'],['Ich arbeite nicht mehr dort.','استمرار الشغل']]}
],
verbs:[],
mistakes:[
 {wrong:'Ich habe nicht Zeit.', right:'Ich habe keine Zeit.', why:'الأسماء بتتنفى بـkein مش nicht.'},
 {wrong:'Ich war nie nicht in Berlin.', right:'Ich war nie in Berlin.', why:'nie نفي كامل، مفيش داعي لـnicht كمان.'},
 {wrong:'Ich bin nicht noch fertig.', right:'Ich bin noch nicht fertig.', why:'الترتيب الثابت: noch nicht، مش nicht noch.'},
 {wrong:'Ich arbeite noch nicht dort mehr.', right:'Ich arbeite nicht mehr dort.', why:'nicht mehr = مابقاش. noch nicht = لسه ما.'},
 {wrong:'Niemand hat nichts gesagt.', right:'Niemand hat etwas gesagt.', why:'نفيين في جملة واحدة بيلغوا بعض؛ استخدم etwas مع niemand.'},
 {wrong:'Ich habe nichts Geld.', right:'Ich habe kein Geld.', why:'مع الاسم بنستخدم kein، مش nichts.'}
],
ex:[
 {pt:'كلمات النفي — حل و شرح', type:'اختيار', q:'Ich habe ___ Zeit, ich muss arbeiten.', o:['keine','nicht','nichts'], a:0, why:'Zeit اسم → النفي بـkein/keine.'},
 {pt:'كلمات النفي — حل و شرح', type:'اختيار', q:'Ich war ___ in Deutschland.', o:['nie','nicht mehr','noch nicht'], a:0, why:'ولا مرة في حياتي → nie.'},
 {pt:'كلمات النفي — حل و شرح', type:'اختيار', q:'Ich bin ___ fertig, ich brauche noch zehn Minuten.', o:['noch nicht','nicht mehr','nichts'], a:0, why:'لسه ما خلصتش → noch nicht.'},
 {pt:'كلمات النفي — حل و شرح', type:'اختيار', q:'Er arbeitet ___ bei Siemens.', o:['nicht mehr','noch nicht','nie'], a:0, why:'مابقاش يشتغل هناك (كان بيشتغل) → nicht mehr.'},
 {pt:'كلمات النفي — حل و شرح', type:'اختيار', q:'___ war zu Hause, alle waren im Garten.', o:['Niemand','Nichts','Nie'], a:0, why:'محد (شخص) → niemand.'},
 {pt:'كلمات النفي — حل و شرح', type:'اختيار', q:'Ich habe heute ___ gegessen.', o:['nichts','nicht','kein'], a:0, why:'ولا حاجة (مفعول من غير اسم) → nichts.'},
 {pt:'كلمات النفي — حل و شرح', type:'اختيار', q:'Das ist ___ mein Handy, das ist deins.', o:['nicht','kein','nichts'], a:0, why:'نفي الملكية بحاجة معيّنة (mein Handy) → nicht.'},
 {pt:'كلمات النفي — حل و شرح', type:'اختيار', q:'Sie hat ___ Zeit für mich.', o:['keine','nicht','nichts'], a:0, why:'اسم → keine.'},
 {pt:'كلمات النفي — حل و شرح', type:'اختيار', q:'Ich verstehe das Problem ___.', o:['nicht','kein','nichts'], a:0, why:'نفي الفعل → nicht.'},
 {pt:'كلمات النفي — حل و شرح', type:'اختيار', q:'Hast du ___ gefragt?', o:['niemanden','niemand','nichts'], a:0, why:'مفعول شخص في الـAkkusativ → niemanden.'},
 {pt:'كلمات النفي — حل و شرح', type:'اختيار', q:'Er ist ___ gekommen, sondern er ist zu Hause geblieben.', o:['nicht','kein','nichts'], a:0, why:'نفي الفعل مع sondern بعدها → nicht.'},
 {pt:'كلمات النفي — حل و شرح', type:'اختيار', q:'Wir haben ___ mehr Milch.', o:['keine','nicht','nichts'], a:0, why:'اسم + nicht mehr → keine Milch mehr (النفي على الاسم بـkein).'}
]};

window.GA_G = window.GA_G || {};
window.GA_G[53] = {mode:'screen', lesson:13,
de:'Lokale Adverbien: oben, unten, hin und her',
t:'ظروف المكان — فوق وتحت، ورايح وجاي',
ref:'Grammatik aktiv A1–B1 — Kapitel 53',
why:[
'الأسماء بتاخد حروف جر، لكن الظروف بتشتغل لوحدها من غير حرف: فوق، وتحت، وقدام، وورا، وشمال، ويمين، وجوه، وبره، وهنا، وهناك. الفايدة إنك تقدر تحدد المكان من غير ما تعيد الاسم.',
'الفرق اللي بيلخبط بين كلمتين: واحدة للحركة بعيد عنك، وواحدة للحركة ناحيتك. مع الأفعال بيلزقوا في الفعل، ولما تحدد الاتجاه بتسأل سؤالين مختلفين: رايح فين، وجاي منين.',
'حالة خاصة لازم تحفظها: «رايح البيت» بحرف، و«في البيت» بحرف تاني. الغلط الشائع إن حد يستخدم التانية للحركة.',
'مكان الظرف في الجملة: الترتيب الألماني بيحط الزمن قبل المكان، والظرف المكاني غالبًا آخر حاجة.'
],
tables:[
 {t:'أمثلة — الظروف وحالة البيت', note:'حركة مقابل مكان', head:['الألماني','المعنى'],
  rows:[
['Das Buch liegt oben.','الكتاب فوق'],
['Der Schlüssel ist unten.','المفتاح تحت'],
['Komm her!','تعالى هنا'],
['Geh hin!','روح هناك'],
['Ich gehe nach Hause.','أنا رايح البيت'],
['Ich bin zu Hause.','أنا في البيت']
]},
  {t:'الظروف الأساسية', note:'الاتجاهات الأربعة + الجوه والبره', head:['الظرف','المعنى','مثال'],
  rows:[['oben','فوق','Das Buch liegt oben.'],['unten','تحت','Der Schlüssel ist unten.'],['vorne','قدام','Ich sitze vorne.'],['hinten','ورا','Der Koffer ist hinten.'],['links','شمال','Die Bank ist links.'],['rechts','يمين','Das Café ist rechts.'],['drinnen','جوه','Wir warten drinnen.'],['draußen','بره','Die Kinder spielen draußen.']]},
 {t:'hin ولا her؟', note:'بعيد عنك ولا ناحيتك', head:['الكلمة','الاتجاه','مثال'],
  rows:[['hin','بعيد عني','Geh hin! / Ich gehe hin.'],['her','ناحيتي','Komm her! / Gib es her!'],['hin und her','رايح جاي','Er läuft hin und her.'],['Wohin?','رايح فين','Wohin gehst du?'],['Woher?','جاي منين','Woher kommst du?'],['Wo?','فين','Wo bist du?']]},
 {t:'nach Hause ولا zu Hause؟', note:'حركة مقابل حالة', head:['الشكل','المعنى','مثال'],
  rows:[['nach Hause','رايح البيت','Ich gehe nach Hause.'],['zu Hause','في البيت','Ich bin zu Hause.'],['nach Berlin','رايح برلين','Wir fahren nach Berlin.'],['in Berlin','في برلين','Wir wohnen in Berlin.']]}
],
verbs:[
 {t:'١٢ ظرف في جملة', note:'كل جملة فيها ظرف مكان', head:['الجملة','المعنى'],
  rows:[['Das Buch liegt oben.','الكتاب فوق'],['Der Schlüssel ist unten.','المفتاح تحت'],['Ich sitze vorne.','أنا قاعد قدام'],['Der Koffer steht hinten.','الشنطة ورا'],['Die Apotheke ist links.','الصيدلية شمال'],['Das Café ist rechts.','الكافيه يمين'],['Wir warten drinnen.','بنستنى جوه'],['Die Kinder spielen draußen.','الأطفال بيلعبوا بره'],['Komm her!','تعالى هنا'],['Geh hin!','روح هناك'],['Ich gehe nach Hause.','أنا رايح البيت'],['Ich bin zu Hause.','أنا في البيت']]}
],
mistakes:[
 {wrong:'Ich gehe zu Hause.', right:'Ich gehe nach Hause.', why:'حركة للبيت = nach Hause. «zu Hause» حالة (موجود في البيت).'},
 {wrong:'Ich bin nach Hause.', right:'Ich bin zu Hause.', why:'الحالة بتاخد zu Hause.'},
 {wrong:'Komm hin!', right:'Komm her!', why:'her = ناحيتي. لو قلت «hin» يبقى بتبعدها عنك.'},
 {wrong:'Wohin bist du?', right:'Wo bist du?', why:'السؤال عن المكان الثابت بـWo، والحركة بـWohin.'},
 {wrong:'Ich arbeite hier heute.', right:'Ich arbeite heute hier.', why:'الزمن قبل المكان في الترتيب الطبيعي.'},
 {wrong:'Ich gehe nach die Schule.', right:'Ich gehe zur Schule.', why:'الأماكن اللي ليها Artikel بتاخد zu + Dativ، مش nach. nach للمدن والبلاد من غير Artikel.'}
],
ex:[
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich gehe jetzt ___ .', o:['nach Hause','zu Hause','in Hause'], a:0, why:'حركة للبيت → nach Hause.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Meine Mutter ist ___ .', o:['zu Hause','nach Hause','in Hause'], a:0, why:'حالة (موجودة) → zu Hause.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ gehst du? — In die Schule.', o:['Wohin','Wo','Woher'], a:0, why:'الرد اتجاه → Wohin.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ kommst du? — Aus dem Büro.', o:['Woher','Wohin','Wo'], a:0, why:'الرد «من» → Woher.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ ist die Apotheke? — Neben der Bank.', o:['Wo','Wohin','Woher'], a:0, why:'مكان ثابت → Wo.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'___ ! Das Essen ist fertig.', o:['Komm her','Komm hin','Geh hin'], a:0, why:'النداء ناحيتي → her.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich gehe ___ und hole das Auto.', o:['hin','her','hier'], a:0, why:'رايح بعيد عني → hin.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Das Buch liegt ___ auf dem Regal.', o:['oben','hin','her'], a:0, why:'مكان ثابت → oben.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Die Kinder spielen ___ im Garten.', o:['draußen','hinaus','heraus'], a:0, why:'مكان (بره) → draußen.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Wir treffen uns ___ vor dem Kino.', o:['vorne','hin','her'], a:0, why:'مكان (قدام) → vorne.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: / heute / ich / hier / arbeite', o:['Ich arbeite heute hier.','Ich arbeite hier heute.','Heute hier ich arbeite.'], a:0, why:'الزمن (heute) قبل المكان (hier).'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: / nach Hause / wir / gehen / jetzt', o:['Wir gehen jetzt nach Hause.','Wir gehen nach Hause jetzt.','Jetzt wir gehen nach Hause.'], a:0, why:'الفعل في المكان التاني بعد jetzt، والاتجاه في الآخر.'}
]};

window.GA_G = window.GA_G || {};
window.GA_G[67] = {mode:'screen', lesson:14,
de:'Positions- und Direktionsverben (stehen/stellen, liegen/legen, sitzen/setzen, hängen)',
t:'أفعال الوضع وأفعال الحركة — فين الحاجة وإنت بتحطها فين',
ref:'Grammatik aktiv A1–B1 — Kapitel 67',
why:[
'في العربي بنقول «حطيت الكتاب على الترابيزة» و«الكتاب على الترابيزة» بنفس الفعل تقريبًا. الألماني بيفرّق بينهم بفعلين: واحد للحالة وواحد للحركة. والفرق مربوط بحالة الاسم كمان: الحالة بتاخد المفعول غير المباشر، والحركة بتاخد المباشر.',
'الأزواج: واقف/أوقف، ونايم/أنيّم، وقاعد/أقعد، ومعلّق/أعلّق، ومزنوق/يزنق.',
'إزاي تختار؟ اسأل سؤالين: هل الكلام عن حاجة ساكنة في مكانها؟ يبقى فعل الحالة + سؤال «فين» + الحالة غير المباشرة. هل فيه حد بيحطها أو بيحركها؟ يبقى فعل الحركة + سؤال «رايح فين» + المفعول المباشر.',
'فيه فعل واحد بيستخدم للاتنين، وفيه فعل معلّق ليه شكلين: واحد قوي للحالة وواحد ضعيف للحركة. الناس بتخلط بينهم كتير في الكلام اليومي.'
],
tables:[
 {t:'أمثلة — الحالة والحركة', note:'نفس الحاجة، فعلين مختلفين', head:['الألماني','المعنى'],
  rows:[
['Das Buch liegt auf dem Tisch.','الكتاب على الترابيزة (حالة)'],
['Ich lege das Buch auf den Tisch.','بحط الكتاب على الترابيزة (حركة)'],
['Die Flasche steht im Kühlschrank.','إزازة واقفة في التلاجة'],
['Ich stelle die Flasche in den Kühlschrank.','بحط الإزازة في التلاجة'],
['Wir sitzen im Garten.','قاعدين في الجنينة'],
['Wir setzen uns in den Garten.','هنقعد في الجنينة']
]},
  {t:'الأزواج كاملة', note:'فعل الحالة + Dativ / فعل الحركة + Akkusativ', head:['الحالة (Wo? + Dativ)','الحركة (Wohin? + Akk)','المعنى'],
  rows:[['stehen','stellen','واقف / يوقف'],['liegen','legen','نايم / ينيّم'],['sitzen','setzen','قاعد / يقعد'],['hängen (hing)','hängen (hängte)','معلّق / يعلّق'],['stecken','stecken','مزنوق / يزنق']]},
 {t:'نفس الحاجة، جملتين مختلفتين', note:'شوف الحالة والـKasus', head:['الحالة','الحركة'],
  rows:[['Das Buch liegt auf dem Tisch.','Ich lege das Buch auf den Tisch.'],['Die Flasche steht im Kühlschrank.','Ich stelle die Flasche in den Kühlschrank.'],['Das Bild hängt an der Wand.','Ich hänge das Bild an die Wand.'],['Er sitzt auf dem Sofa.','Er setzt sich auf das Sofa.'],['Der Schlüssel steckt in der Tür.','Ich stecke den Schlüssel in die Tür.']]},
 {t:'إشارات سريعة', note:'كلمات بتقول لك أنهي نوع', head:['لو شفت','يبقى','مثال'],
  rows:[['على/في + Dativ (dem, der, im, am)','حالة','Die Tasche liegt auf dem Bett.'],['على/في + Akkusativ (den, die, ins, ans)','حركة','Ich lege die Tasche auf das Bett.'],['الفاعل بيحط حاجة','حركة','Ich stelle das Glas auf den Tisch.'],['مفيش حد بيحرك حاجة','حالة','Das Glas steht auf dem Tisch.']]}
],
verbs:[
 {t:'١٢ جملة على النمطين', note:'الشمال حالة واليمين حركة', head:['حالة','حركة'],
  rows:[['Das Glas steht auf dem Tisch.','Ich stelle das Glas auf den Tisch.'],['Die Schuhe stehen im Flur.','Ich stelle die Schuhe in den Flur.'],['Das Handy liegt auf dem Bett.','Ich lege das Handy auf das Bett.'],['Die Katze liegt unter dem Sofa.','Ich lege die Decke unter das Sofa.'],['Wir sitzen im Garten.','Wir setzen uns in den Garten.'],['Sie sitzt am Fenster.','Sie setzt sich ans Fenster.'],['Das Poster hängt über dem Bett.','Ich hänge das Poster über das Bett.'],['Die Jacke hängt im Schrank.','Ich hänge die Jacke in den Schrank.'],['Der Schlüssel steckt in der Tür.','Ich stecke den Schlüssel in die Tür.'],['Das Geld steckt in der Tasche.','Ich stecke das Geld in die Tasche.'],['Der Stuhl steht in der Küche.','Ich stelle den Stuhl in die Küche.'],['Die Bücher liegen im Regal.','Ich lege die Bücher ins Regal.']]}
],
mistakes:[
 {wrong:'Ich stehe die Flasche in den Kühlschrank.', right:'Ich stelle die Flasche in den Kühlschrank.', why:'أنا بحطها (حركة) → stellen، مش stehen.'},
 {wrong:'Das Buch legt auf dem Tisch.', right:'Das Buch liegt auf dem Tisch.', why:'مفيش حد بيحرك الكتاب (حالة) → liegen.'},
 {wrong:'Ich lege das Buch auf dem Tisch.', right:'Ich lege das Buch auf den Tisch.', why:'الحركة بتاخد Akkusativ: auf den Tisch.'},
 {wrong:'Das Buch liegt auf den Tisch.', right:'Das Buch liegt auf dem Tisch.', why:'الحالة بتاخد Dativ: auf dem Tisch.'},
 {wrong:'Ich setze mich auf dem Sofa.', right:'Ich setze mich auf das Sofa.', why:'setzen حركة (أنا بقعد نفسي) → Akkusativ.'},
 {wrong:'Ich hänge das Bild an der Wand.', right:'Ich hänge das Bild an die Wand.', why:'الحركة (أنا بعلّق) → an die Wand.'}
],
ex:[
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Das Buch ___ auf dem Tisch.', o:['liegt','legt','legen'], a:0, why:'حالة + auf dem Tisch (Dativ) → liegen: liegt.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich ___ das Buch auf den Tisch.', o:['lege','liege','liegt'], a:0, why:'حركة + auf den Tisch (Akkusativ) → legen: lege.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Die Flasche ___ im Kühlschrank.', o:['steht','stellt','stellen'], a:0, why:'حالة + im (Dativ) → stehen: steht.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich ___ die Flasche in den Kühlschrank.', o:['stelle','stehe','steht'], a:0, why:'حركة + in den (Akkusativ) → stellen: stelle.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Wir ___ im Wohnzimmer.', o:['sitzen','setzen','sitzt'], a:0, why:'حالة + wir → sitzen.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Wir ___ uns ins Wohnzimmer.', o:['setzen','sitzen','setzt'], a:0, why:'حركة + ins (Akkusativ) → setzen، ومع wir → setzen.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Das Bild ___ an der Wand.', o:['hängt','hing','hängte'], a:0, why:'حالة + an der Wand (Dativ) → hängen القوي في المضارع: hängt.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich ___ das Bild an die Wand.', o:['hänge','hängt','hing'], a:0, why:'حركة + an die Wand (Akkusativ) → hängen الضعيف: hänge.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Der Schlüssel ___ in der Tasche.', o:['steckt','stecken','steckte'], a:0, why:'حالة + der Schlüssel مفرد → steckt.'},
 {pt:'اختيار الشكل الصح', type:'اختيار', q:'Ich ___ den Schlüssel in die Tasche.', o:['stecke','steckt','stecken'], a:0, why:'حركة + ich → stecke.'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: / das Glas / ich / auf den Tisch / stelle', o:['Ich stelle das Glas auf den Tisch.','Ich stehe das Glas auf den Tisch.','Ich stelle das Glas auf dem Tisch.'], a:0, why:'حركة: stellen + Akkusativ (auf den Tisch).'},
 {pt:'ترتيب الجملة', type:'تكوين', q:'رتّب: / die Katze / auf dem Sofa / liegt', o:['Die Katze liegt auf dem Sofa.','Die Katze legt auf dem Sofa.','Die Katze liegt auf das Sofa.'], a:0, why:'حالة: liegen + Dativ (auf dem Sofa).'}
]};

window.GA_G = window.GA_G || {};
window.GA_G[83] = {mode:'screen', lesson:16,
de:'Temporale Präpositionen 2: innerhalb, außerhalb, bei, seit',
t:'حروف جر الزمن ٢ — innerhalb و außerhalb و seit و bei',
ref:'Grammatik aktiv A1–B1 — Kapitel 83',
why:[
'في الدرس الأول من حروف جر الزمن اتعلمت الأساسيات. الطبقة التانية دي بتغطي التعبيرات اللي بتظهر في المواعيد الرسمية والإيميلات: خلال، وبره، ومن ساعة، وعند، وأثناء.',
'القاعدة اللي لازم تتحفظ: خمسة من الحروف دي بتاخد حالة الملكية، وأربعة بتاخد الحالة غير المباشرة. والحرف هو اللي بيحدد، مش الاسم.',
'الفرق العملي: «خلال» جوه المدة، و«بره» بره المدة أو بره المكان، و«عند» في حالة أو عند حد، و«من ساعة» من وقت ومستمر للآن.',
'خد بالك من الفرق بين «من ساعة» و«من كام وقت»: الأولى مستمرة للآن، والتانية حصلت وخلصت. الغلط بينهم بيغيّر المعنى تمامًا.'
],
tables:[
 {t:'أمثلة — المواعيد الرسمية', note:'نفس التعبيرات اللي في الإيميلات', head:['الألماني','المعنى'],
  rows:[
['Innerhalb einer Woche bekommen Sie eine Antwort.','خلال أسبوع هيوصلك رد'],
['Außerhalb der Arbeitszeit bin ich nicht erreichbar.','بره وقت الشغل مش متاح'],
['Seit dem Umzug wohne ich in Berlin.','من ساعة الانتقال ساكن في برلين'],
['Bei der Arbeit darf ich nicht telefonieren.','في الشغل ممنوع أتكلم في التليفون'],
['Während des Kurses sprechen wir nur Deutsch.','أثناء الكورس بنتكلم ألماني بس'],
['Vor einem Jahr habe ich angefangen.','بدأت من سنة']
]},
  {t:'الحرف وحالته', note:'Genitiv ولا Dativ', head:['الحرف','الحالة','المعنى'],
  rows:[['innerhalb','Genitiv','خلال'],['außerhalb','Genitiv','بره'],['während','Genitiv','أثناء'],['wegen','Genitiv','بسبب'],['trotz','Genitiv','برغم'],['seit','Dativ','من ساعة'],['bei','Dativ','عند / في حالة'],['nach','Dativ','بعد'],['vor','Dativ','قبل / من كام وقت'],['ab','Dativ','من (تاريخ)']]},
 {t:'أمثلة في سياق المواعيد', note:'نفس الجمل اللي هتكتبها في إيميل', head:['الجملة','المعنى'],
  rows:[['Innerhalb einer Woche bekommen Sie eine Antwort.','خلال أسبوع هيوصلك رد'],['Außerhalb der Arbeitszeit bin ich nicht erreichbar.','بره وقت الشغل مش متاح'],['Seit dem Umzug wohne ich in Berlin.','من ساعة الانتقال ساكن في برلين'],['Bei der Arbeit darf ich nicht telefonieren.','في الشغل ممنوع أتكلم في التليفون'],['Während des Kurses sprechen wir nur Deutsch.','أثناء الكورس بنتكلم ألماني بس']]},
 {t:'seit ولا vor؟', note:'الفرق في الاستمرار', head:['seit (مستمر)','vor (خلص)'],
  rows:[['Seit einem Jahr lerne ich Deutsch.','Vor einem Jahr habe ich angefangen.'],['Seit zwei Wochen bin ich krank.','Vor zwei Wochen war ich krank.'],['Seit dem Sommer arbeite ich hier.','Vor dem Sommer habe ich dort gearbeitet.']]}
],
verbs:[
 {t:'١٢ تعبير زمني جاهز', note:'بتتكرر في الإيميلات والمواعيد', head:['التعبير','المعنى'],
  rows:[['innerhalb einer Woche','خلال أسبوع'],['innerhalb von zwei Tagen','خلال يومين'],['außerhalb der Arbeitszeit','بره وقت الشغل'],['außerhalb der Stadt','بره المدينة'],['seit dem Umzug','من ساعة الانتقال'],['seit letztem Jahr','من السنة اللي فاتت'],['bei der Arbeit','في الشغل'],['beim Arzt','عند الدكتور'],['während des Unterrichts','أثناء الدرس'],['während der Ferien','أثناء الأجازة'],['ab nächster Woche','من الأسبوع الجاي'],['bis Ende des Monats','لحد آخر الشهر']]}
],
mistakes:[
 {wrong:'Innerhalb dem Monat', right:'Innerhalb des Monats', why:'innerhalb + Genitiv في الكتابة.'},
 {wrong:'Seit einem Jahr habe ich angefangen.', right:'Vor einem Jahr habe ich angefangen.', why:'البداية اللي خلصت = vor. seit للحاجة المستمرة.'},
 {wrong:'Bei dem Arbeit darf ich nicht telefonieren.', right:'Bei der Arbeit darf ich nicht telefonieren.', why:'bei + Dativ، وArbeit مؤنث → der.'},
 {wrong:'Während dem Kurs', right:'Während des Kurses', why:'während + Genitiv.'},
],
ex:[
 {pt:'حروف الزمن — حل و شرح', type:'اختيار', q:'___ einer Woche bekommen Sie eine Antwort.', o:['Innerhalb','Außerhalb','Seit'], a:0, why:'خلال مدة → innerhalb + Genitiv.'},
 {pt:'حروف الزمن — حل و شرح', type:'اختيار', q:'___ der Arbeitszeit bin ich nicht erreichbar.', o:['Außerhalb','Innerhalb','Bei'], a:0, why:'بره وقت الشغل → außerhalb + Genitiv.'},
 {pt:'حروف الزمن — حل و شرح', type:'اختيار', q:'___ dem Umzug wohne ich in Berlin.', o:['Seit','Vor','Ab'], a:0, why:'مستمر للآن → seit + Dativ.'},
 {pt:'حروف الزمن — حل و شرح', type:'اختيار', q:'___ des Kurses sprechen wir nur Deutsch.', o:['Während','Seit','Ab'], a:0, why:'أثناء → während + Genitiv.'},
 {pt:'حروف الزمن — حل و شرح', type:'اختيار', q:'___ der Arbeit darf ich nicht telefonieren.', o:['Bei','Seit','Innerhalb'], a:0, why:'في الشغل → bei + Dativ (der Arbeit).'},
 {pt:'حروف الزمن — حل و شرح', type:'اختيار', q:'___ einem Jahr habe ich mit Deutsch angefangen.', o:['Vor','Seit','Ab'], a:0, why:'البداية حصلت وخلصت → vor.'},
 {pt:'حروف الزمن — حل و شرح', type:'اختيار', q:'___ nächster Woche arbeite ich dort.', o:['Ab','Seit','Vor'], a:0, why:'من تاريخ جاي → ab + Dativ.'},
 {pt:'حروف الزمن — حل و شرح', type:'اختيار', q:'Ich muss ___ Ende des Monats fertig sein.', o:['bis','seit','ab'], a:0, why:'لحد آخر الشهر → bis (ومعها Ende في الـAkkusativ أو Genitiv).'},
 {pt:'حروف الزمن — حل و شرح', type:'اختيار', q:'___ des Regens sind wir gegangen.', o:['Trotz','Seit','Bei'], a:0, why:'برغم → trotz + Genitiv.'},
 {pt:'حروف الزمن — حل و شرح', type:'اختيار', q:'Er ist ___ zwei Tagen krank.', o:['seit','vor','ab'], a:0, why:'مستمر للآن → seit (seit zwei Tagen).'}
]};

window.GA_G = window.GA_G || {};
window.GA_G[85] = {mode:'append', lesson:48,
de:'Partizip I als Adjektiv',
t:'اسم الفاعل كصفة — schwimmende Vögel و laufende Kosten',
ref:'Grammatik aktiv A1–B1 — Kapitel 85',
why:[],
tables:[
 {t:'القاعدة في سطرين', note:'من الفعل لصفة متحركة', head:['السؤال','الجواب'],
  rows:[['إزاي أعمله؟','مصدر + d + نهاية الصفة: schwimmen → schwimmend → der schwimmende Vogel'],['معناه إيه؟','الحاجة بتعمل الفعل دلوقتي (مستمر): der laufende Film = الفيلم اللي شغال دلوقتي'],['والفرق عن Partizip II؟','Partizip II نتيجة مكتملة (das gebaute Haus = بيت اتبنى)، وPartizip I عملية جارية (das bauende Unternehmen = شركة بتتبني دلوقتي)']]},
 {t:'أمثلة بالنهايات', note:'النهاية بتتبع الـArtikel زي أي صفة', head:['التعبير','المعنى'],
  rows:[['der schwimmende Vogel','الطير اللي بيعوم'],['die laufende Sendung','البرنامج اللي بيتذاع دلوقتي'],['das steigende Interesse','الاهتمام المتزايد'],['die wartenden Fahrgäste','الركاب المستنيين'],['mit steigenden Preisen','بأسعار متزايدة'],['ein lachendes Kind','طفل بيضحك']]},
 {t:'تعبيرات جاهزة بتتقال كتير', note:'احفظها كوحدة', head:['التعبير','المعنى'],
  rows:[['laufende Kosten','تكاليف جارية'],['steigende Nachfrage','طلب متزايد'],['die betreffende Person','الشخص المعني'],['die folgenden Beispiele','الأمثلة التالية'],['eine führende Firma','شركة رائدة']]}
],
verbs:[],
mistakes:[
 {wrong:'der schwimmen Vogel', right:'der schwimmende Vogel', why:'لازم -end + نهاية الصفة: schwimmende.'},
 {wrong:'das gebauende Haus (لبيت خلص)', right:'das gebaute Haus', why:'النتيجة المكتملة بـPartizip II (gebaut)، والجاري بـPartizip I (bauend).'},
 {wrong:'die steigend Preise', right:'die steigenden Preise', why:'بعد die الجمع لازم -en: steigenden.'},
 {wrong:'ein lachend Kind', right:'ein lachendes Kind', why:'بعد ein والمحايد لازم -es: lachendes.'},
 {wrong:'mit steigend Preisen', right:'mit steigenden Preisen', why:'mit + Dativ جمع → -en.'},
 {wrong:'die interessierende Bücher', right:'die interessanten Bücher', why:'مش كل صفة تتعمل Partizip I؛ «مثير للاهتمام» = interessant.'}
],
ex:[
 {pt:'Partizip I — حل و شرح', type:'اختيار', q:'Der ___ Vogel ist ein Schwan.', o:['schwimmende','schwimmen','schwimmend'], a:0, why:'صفة قبل اسم مذكر بعد der → schwimmende.'},
 {pt:'Partizip I — حل و شرح', type:'اختيار', q:'Das ist eine ___ Sendung.', o:['laufende','laufend','laufen'], a:0, why:'مؤنث بعد eine → laufende.'},
 {pt:'Partizip I — حل و شرح', type:'اختيار', q:'Wir haben ein ___ Kind gesehen.', o:['lachendes','lachende','lachend'], a:0, why:'محايد بعد ein في الـAkkusativ → lachendes.'},
 {pt:'Partizip I — حل و شرح', type:'اختيار', q:'Die ___ Fahrgäste warten seit einer Stunde.', o:['wartenden','wartende','wartend'], a:0, why:'جمع بعد die → wartenden.'},
 {pt:'Partizip I — حل و شرح', type:'اختيار', q:'Wegen ___ Preise kaufen wir später.', o:['steigender','steigenden','steigende'], a:0, why:'wegen + Genitiv جمع → steigender.'},
 {pt:'Partizip I — حل و شرح', type:'اختيار', q:'Das ist das ___ Haus (البيت خلص).', o:['gebaute','bauende','gebaut'], a:0, why:'نتيجة مكتملة → Partizip II + نهاية: gebaute.'},
 {pt:'Partizip I — حل و شرح', type:'اختيار', q:'Die ___ Kosten machen mir Sorgen.', o:['laufenden','laufende','laufend'], a:0, why:'جمع بعد die → laufenden.'},
 {pt:'Partizip I — حل و شرح', type:'اختيار', q:'Er ist ein ___ Fachmann in diesem Bereich.', o:['führender','führende','führend'], a:0, why:'مذكر بعد ein → führender.'}
]};
  var SRC = window.GA_G || {};
  function apply(){
    var added = 0, appended = 0, skipped = 0;
    /* الأول الشاشات الجديدة، وبعدها الإضافات — عشان إضافة على درس لسه اتعمل له شاشة في نفس الملف متتخطّاش */
    for (var sk in SRC){
      if(!Object.prototype.hasOwnProperty.call(SRC,sk)) continue;
      var se = SRC[sk], SL = se.lesson;
      if(se.mode === 'append') continue;
      if(G[SL]) continue;
      G[SL] = keepOldDrills(SL, {de:se.de, t:se.t, ref:se.ref, why:se.why||[], tables:se.tables||[], verbs:se.verbs||[], mistakes:se.mistakes||[], ex:se.ex||[]});
      G[SL]._gak = {}; G[SL]._gak[sk] = 1;
      added++;
    }
    for (var k in SRC){
      if(!Object.prototype.hasOwnProperty.call(SRC,k)) continue;
      var e = SRC[k], L = e.lesson;
      if(e.mode === 'append'){
        if(!G[L]){ skipped++; continue; }
        if(!G[L]._gak) G[L]._gak = {};
        if(G[L]._gak[k]){ skipped++; continue; }
        if(e.tables && e.tables.length) G[L].tables = G[L].tables.concat(e.tables);
        if(e.mistakes && e.mistakes.length) G[L].mistakes = G[L].mistakes.concat(e.mistakes);
        if(e.ex && e.ex.length) G[L].ex = G[L].ex.concat(e.ex);
        G[L]._gak[k] = 1;
        appended++;
      }
    }
    for (var lk in BY){
      if(!Object.prototype.hasOwnProperty.call(BY,lk)) continue;
      var n = +lk;
      if(G[n]) setGA(G[n], n);
      var l3 = (window.L3||{})[n];
      if(l3 && l3.g) setGA(l3.g, n);
    }
    window.GAK_APPLIED = {added: added, appended: appended, skipped: skipped};
  }
  apply();
  if(typeof document !== 'undefined' && document.readyState !== 'complete' && window.addEventListener){
    window.addEventListener('load', apply);
  }
})();
