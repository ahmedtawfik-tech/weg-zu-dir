/* sprech-a1-data.js — الموندليش A1: ست مهام كلام، كل واحدة بمطالب ومفاتيح جمل ونماذج إجابات.
   مستوى A1: مضارع، أفعال مساعدة، جمل قصيرة، كلمات من الدروس 1-20.
   الصوت: sprech/<id>-q<N>.mp3 للسؤال، وsprech/<id>-a<N>.mp3 لنموذج الإجابة. */
window.SPRECH = window.SPRECH || {};
window.SPRECH.A1 = [
{id:'vorstellen', t:'عرّف بنفسك', de:'Sich vorstellen', lvl:'A1',
 use:'أول جزء في الامتحان الشفهي: حد بيسألك أسئلة بسيطة عن نفسك، وإنت تجيب في جملة أو جملتين.',
 phrases:[
  {de:'Ich heiße Ahmed Tawfik.', ar:'اسمي أحمد توفيق.'},
  {de:'Ich komme aus Ägypten.', ar:'أنا من مصر.'},
  {de:'Ich wohne in Kairo.', ar:'ساكن في القاهرة.'},
  {de:'Ich bin 24 Jahre alt.', ar:'عندي ٢٤ سنة.'},
  {de:'Ich arbeite in einer Firma.', ar:'بشتغل في شركة.'},
  {de:'Ich spreche Arabisch und ein bisschen Deutsch.', ar:'بتكلم عربي وشوية ألماني.'}],
 items:[
  {q:'Wie heißen Sie?', qar:'اسمك إيه؟', a:'Ich heiße Ahmed Tawfik.', aar:'اسمي أحمد توفيق.'},
  {q:'Woher kommen Sie?', qar:'أنت من فين؟', a:'Ich komme aus Ägypten.', aar:'أنا من مصر.'},
  {q:'Wo wohnen Sie?', qar:'ساكن فين؟', a:'Ich wohne in Kairo.', aar:'ساكن في القاهرة.'},
  {q:'Wie alt sind Sie?', qar:'عندك كام سنة؟', a:'Ich bin 24 Jahre alt.', aar:'عندي ٢٤ سنة.'},
  {q:'Was machen Sie?', qar:'تعمل إيه؟', a:'Ich arbeite in einer Firma.', aar:'بشتغل في شركة.'},
  {q:'Welche Sprachen sprechen Sie?', qar:'ما اللغات التي تتكلمها؟', a:'Ich spreche Arabisch und ein bisschen Deutsch.', aar:'بتكلم عربي وشوية ألماني.'}]},

{id:'buchstabieren', t:'اتّهج اسمك وقول رقمك', de:'Buchstabieren und Zahlen', lvl:'A1',
 use:'يُطلب منك تتهجّى اسمك أو تقول رقم تليفونك. التدريب هنا على الحروف والأرقام بصوت واضح.',
 phrases:[
  {de:'Mein Familienname ist Tawfik.', ar:'اسم عائلتي توفيق.'},
  {de:'Ich buchstabiere: T-A-W-F-I-K.', ar:'سأهجّئ: ت-ا-و-ف-ي-ك.'},
  {de:'Meine Nummer ist 0151 23456789.', ar:'رقمي ٠١٥١ ٢٣٤٥٦٧٨٩.'},
  {de:'Meine E-Mail-Adresse ist ahmed at mail punkt de.', ar:'إيميلي أحمد آت ميل نقطة هذه إي.'}],
 items:[
  {q:'Wie schreiben Sie Ihren Familiennamen?', qar:'بتكتب اسم عيلتك إزاي؟', a:'Mein Familienname ist Tawfik. Ich buchstabiere: T-A-W-F-I-K.', aar:'اسم عائلتي توفيق. سأهجّئ: ت-ا-و-ف-ي-ك.'},
  {q:'Wie ist Ihre Telefonnummer?', qar:'رقم تليفونك كام؟', a:'Meine Nummer ist 0151 23456789.', aar:'رقمي ٠١٥١ ٢٣٤٥٦٧٨٩.'},
  {q:'Wie ist Ihre E-Mail-Adresse?', qar:'إيميلك إيه؟', a:'Meine E-Mail-Adresse ist ahmed at mail punkt de.', aar:'إيميلي أحمد آت ميل نقطة هذه إي.'},
  {q:'Buchstabieren Sie bitte Ihren Vornamen.', qar:'اتهجّى اسمك الأول لو سمحت.', a:'Mein Vorname ist Ahmed. Ich buchstabiere: A-H-M-E-D.', aar:'اسمي الأول أحمد. سأهجّئ: أ-ه-م-د.'}]},

{id:'fragen', t:'اسأل أنت', de:'Fragen stellen', lvl:'A1',
 use:'في الامتحان تأخذ كلمة واحدة وتعمل منها سؤال. هنا الكلمة على الشمال والسؤال الجاهز على اليمين.',
 phrases:[
  {de:'Wie heißen Sie?', ar:'اسمك إيه؟'},
  {de:'Woher kommen Sie?', ar:'أنت من فين؟'},
  {de:'Wo wohnen Sie?', ar:'ساكن فين؟'},
  {de:'Was kostet das?', ar:'هذا بكام؟'}],
 items:[
  {q:'Karte: Name', qar:'الكارت: اسم', a:'Wie heißen Sie?', aar:'اسمك إيه؟'},
  {q:'Karte: Land', qar:'الكارت: بلد', a:'Woher kommen Sie?', aar:'أنت من فين؟'},
  {q:'Karte: Wohnung', qar:'الكارت: سكن', a:'Wo wohnen Sie?', aar:'ساكن فين؟'},
  {q:'Karte: Alter', qar:'الكارت: سن', a:'Wie alt sind Sie?', aar:'عندك كام سنة؟'},
  {q:'Karte: Beruf', qar:'الكارت: شغل', a:'Was machen Sie?', aar:'تعمل إيه؟'},
  {q:'Karte: Sprachen', qar:'الكارت: لغات', a:'Welche Sprachen sprechen Sie?', aar:'ما اللغات التي تتكلمها؟'},
  {q:'Karte: Kurs', qar:'الكارت: كورس', a:'Wann beginnt der Kurs?', aar:'الكورس يبدأ امتى؟'},
  {q:'Karte: Preis', qar:'الكارت: سعر', a:'Was kostet der Kurs?', aar:'الكورس بكام؟'}]},

{id:'cafe', t:'اطلب شيء وردّ', de:'Im Café und im Geschäft', lvl:'A1',
 use:'تطلب حاجة، تسأل عن السعر، وترد على العرض. الجمل هذه بتتكرر كل يوم.',
 phrases:[
  {de:'Ich möchte einen Kaffee, bitte.', ar:'أريد قهوة لو سمحت.'},
  {de:'Haben Sie Tee?', ar:'عندكم شاي؟'},
  {de:'Was kostet das?', ar:'هذا بكام؟'},
  {de:'Das ist alles, danke.', ar:'هكذا كفاية، شكراً.'}],
 items:[
  {q:'Was möchten Sie?', qar:'تحب تطلب إيه؟', a:'Ich möchte einen Kaffee, bitte.', aar:'أريد قهوة لو سمحت.'},
  {q:'Möchten Sie auch etwas trinken?', qar:'تحب تشرب شيء كمان؟', a:'Ja, ein Wasser, bitte.', aar:'أيوه، مياه لو سمحت.'},
  {q:'Haben Sie Tee?', qar:'عندكم شاي؟', a:'Ja, wir haben Tee. Möchten Sie einen?', aar:'أيوه عندنا شاي. تحب واحد؟'},
  {q:'Das macht 3 Euro 50.', qar:'الحساب ٣ يورو و٥٠.', a:'Hier bitte. Stimmt so.', aar:'اتفضل. الباقي ليك.'},
  {q:'Sonst noch etwas?', qar:'شيء تانية؟', a:'Nein, danke. Das ist alles.', aar:'لا شكرًا. هذا كافٍ.'}]},

{id:'alltag', t:'احكي يومك', de:'Mein Tag', lvl:'A1',
 use:'يُطلب منك أن تحكي يومك في المضارع: متى تستيقظ، وماذا تفعل، ومتى تعود.',
 phrases:[
  {de:'Ich stehe um sieben Uhr auf.', ar:'بصحى الساعة ٧.'},
  {de:'Ich frühstücke und fahre zur Arbeit.', ar:'بفطر وبروح الشغل.'},
  {de:'Ich arbeite von neun bis fünf.', ar:'بشتغل من ٩ لـ٥.'},
  {de:'Am Abend lerne ich Deutsch.', ar:'بالليل أتعلم ألماني.'}],
 items:[
  {q:'Wann stehen Sie auf?', qar:'بتصحى امتى؟', a:'Ich stehe um sieben Uhr auf.', aar:'بصحى الساعة ٧.'},
  {q:'Was machen Sie am Morgen?', qar:'ماذا تفعل الصبح؟', a:'Ich frühstücke und fahre zur Arbeit.', aar:'بفطر وبروح الشغل.'},
  {q:'Wann arbeiten Sie?', qar:'تعمل امتى؟', a:'Ich arbeite von neun bis fünf.', aar:'بشتغل من ٩ لـ٥.'},
  {q:'Was machen Sie am Abend?', qar:'ماذا تفعل بالليل؟', a:'Am Abend koche ich und lerne Deutsch.', aar:'بالليل بطبخ وبتعلم ألماني.'},
  {q:'Wann gehen Sie schlafen?', qar:'بتنام امتى؟', a:'Ich gehe um elf Uhr schlafen.', aar:'بنام الساعة ١١.'}]},

{id:'planen', t:'اتفقوا على شيء', de:'Gemeinsam etwas planen', lvl:'A1',
 use:'آخر جزء في الامتحان: تتفقوا أنت والطرف التاني على ميعاد ومكان. الأسئلة قصيرة والأجوبة أقصر.',
 phrases:[
  {de:'Hast du am Samstag Zeit?', ar:'عندك وقت السبت؟'},
  {de:'Wann treffen wir uns?', ar:'هنتقابل امتى؟'},
  {de:'Wo treffen wir uns?', ar:'هنتقابل فين؟'},
  {de:'Gute Idee!', ar:'فكرة حلوة!'}],
 items:[
  {q:'Hast du am Samstag Zeit?', qar:'عندك وقت السبت؟', a:'Ja, am Samstag habe ich Zeit.', aar:'أيوه، السبت لدي وقت.'},
  {q:'Wann treffen wir uns?', qar:'هنتقابل امتى؟', a:'Um sechs Uhr am Abend.', aar:'الساعة ٦ بالليل.'},
  {q:'Wo treffen wir uns?', qar:'هنتقابل فين؟', a:'Vor dem Kino.', aar:'قدام السينما.'},
  {q:'Was machen wir?', qar:'هنعمل إيه؟', a:'Wir gehen ins Kino. Der Film beginnt um sieben.', aar:'هنروح السينما. الفيلم يبدأ الساعة ٧.'},
  {q:'Wer kommt noch?', qar:'مَن سيأتي أيضًا؟', a:'Ali kommt auch. Er hat am Samstag Zeit.', aar:'علي جاي أيضًا. عنده وقت السبت.'}]}
];
