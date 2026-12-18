/* horen-data-3.js — ١٢ حوار إضافي (٩ A2 + ٣ B1) من مواضيع الملف التالت، بعمق التسعتاشر اللي قبلهم.
   A2: تذكرة، فندق، صيدلية، بنك، حلاق، دكتور أسنان، نقل، تأخير، مفقودات.
   B1: شكوى في محل، قواعد سكن مشترك، استشارة دراسية. */
window.HOREN = (window.HOREN || []).concat([
/* ===== A2 ===== */
{id:'horen-a2-4', lvl:'A2', t:'شراء تذكرة قطر', de:'Fahrkarte kaufen',
 lines:[
  {who:'Ahmed', de:'Guten Tag. Ich möchte eine Fahrkarte nach München.', ar:'نهارك سعيد. أريد تذكرة لميونخ.'},
  {who:'Schalter', de:'Einfach oder hin und zurück?', ar:'ذهاب بس ولا رايح جاي؟'},
  {who:'Ahmed', de:'Hin und zurück, bitte. Wann fährt der nächste Zug?', ar:'ذهاب وعودة من فضلك. متى يغادر القطار التالي؟'},
  {who:'Schalter', de:'Um 14 Uhr 20, Gleis 5.', ar:'الساعة ٢:٢٠، رصيف ٥.'},
  {who:'Ahmed', de:'Was kostet das?', ar:'بكام؟'},
  {who:'Schalter', de:'Neunundvierzig Euro mit der Bahncard.', ar:'٤٩ يورو مع البان كارد.'}],
 quiz:[
  {q:'Wohin fährt Ahmed?', qar:'أحمد رايح فين؟', say:'Ich möchte eine Fahrkarte nach München.', opts:['Nach Berlin','Nach München','Nach Hamburg'], a:1},
  {q:'Von welchem Gleis fährt der Zug?', qar:'القطار من أنهي رصيف؟', say:'Um 14 Uhr 20, Gleis 5.', opts:['Gleis 3','Gleis 5','Gleis 9'], a:1}]},

{id:'horen-a2-5', lvl:'A2', t:'في الفندق', de:'Im Hotel',
 lines:[
  {who:'Rezeption', de:'Guten Abend. Haben Sie reserviert?', ar:'مساء الخير. عندك حجز؟'},
  {who:'Gast', de:'Ja, auf den Namen Tawfik. Ein Einzelzimmer für zwei Nächte.', ar:'أيوه، باسم توفيق. أوضة فردية لليلتين.'},
  {who:'Rezeption', de:'Ihr Zimmer ist im dritten Stock. Frühstück ist von sieben bis zehn.', ar:'أوضتك في الطابق الثالث. الفطار من ٧ لـ١٠.'},
  {who:'Gast', de:'Ist WLAN im Preis enthalten?', ar:'الواي فاي شامل في السعر؟'},
  {who:'Rezeption', de:'Ja, das Passwort steht auf Ihrer Karte.', ar:'أيوه، الباسورد مكتوب على الكارت.'}],
 quiz:[
  {q:'Wie lange bleibt der Gast?', qar:'الضيف هيقعد قد إيه؟', say:'Ein Einzelzimmer für zwei Nächte.', opts:['Eine Nacht','Zwei Nächte','Eine Woche'], a:1},
  {q:'Wann gibt es Frühstück?', qar:'الفطار امتى؟', say:'Frühstück ist von sieben bis zehn.', opts:['Von sechs bis neun','Von sieben bis zehn','Von acht bis elf'], a:1}]},

{id:'horen-a2-6', lvl:'A2', t:'في الصيدلية', de:'In der Apotheke',
 lines:[
  {who:'Apothekerin', de:'Guten Tag, was kann ich für Sie tun?', ar:'نهارك سعيد، أقدر أساعدك في إيه؟'},
  {who:'Ahmed', de:'Ich habe seit gestern Halsschmerzen und Husten.', ar:'عندي من أمس وجع في الحلق وكحة.'},
  {who:'Apothekerin', de:'Haben Sie auch Fieber?', ar:'عندك حرارة كمان؟'},
  {who:'Ahmed', de:'Nein, kein Fieber.', ar:'لأ، لا يوجد حرارة.'},
  {who:'Apothekerin', de:'Dann nehmen Sie diese Tabletten dreimal täglich nach dem Essen.', ar:'يبقى خذ الأقراص هذه تلات مرات في اليوم بعد الأكل.'}],
 quiz:[
  {q:'Was hat Ahmed?', qar:'أحمد عنده إيه؟', say:'Ich habe seit gestern Halsschmerzen und Husten.', opts:['Bauchschmerzen','Halsschmerzen und Husten','Zahnschmerzen'], a:1},
  {q:'Wie oft soll er die Tabletten nehmen?', qar:'ياخد الأقراص قد إيه؟', say:'Dreimal täglich nach dem Essen.', opts:['Einmal täglich','Zweimal täglich','Dreimal täglich'], a:2}]},

{id:'horen-a2-7', lvl:'A2', t:'في البنك', de:'Auf der Bank',
 lines:[
  {who:'Berater', de:'Guten Tag. Wie kann ich Ihnen helfen?', ar:'نهارك سعيد. أقدر أساعدك إزاي؟'},
  {who:'Ahmed', de:'Ich möchte ein Konto eröffnen.', ar:'أريد أفتح حساب.'},
  {who:'Berater', de:'Haben Sie einen Pass und eine Anmeldung?', ar:'معك باسبور وشهادة سكن؟'},
  {who:'Ahmed', de:'Ja, hier bitte. Wie lange dauert das?', ar:'أيوه، اتفضل. يأخذ وقت قد إيه؟'},
  {who:'Berater', de:'Etwa zwanzig Minuten. Danach bekommen Sie eine Karte.', ar:'حوالي عشرين دقيقة. وبعدها هتاخد كارت.'}],
 quiz:[
  {q:'Was möchte Ahmed bei der Bank machen?', qar:'أحمد يريد أن يعمل ماذا في البنك؟', say:'Ich möchte ein Konto eröffnen.', opts:['Geld abheben','Ein Konto eröffnen','Einen Kredit beantragen'], a:1},
  {q:'Was braucht er dafür?', qar:'ماذا يحتاج لذلك؟', say:'Haben Sie einen Pass und eine Anmeldung?', opts:['Pass und Anmeldung','Nur Bargeld','Ein Auto'], a:0}]},

{id:'horen-a2-8', lvl:'A2', t:'عند الحلاق', de:'Beim Friseur',
 lines:[
  {who:'Friseur', de:'Guten Tag. Was darf es sein?', ar:'نهارك سعيد. تحب نعمل إيه؟'},
  {who:'Kunde', de:'Nur schneiden, bitte. Nicht zu kurz.', ar:'قص بس لو سمحت. ليس قصيرًا جدًا.'},
  {who:'Friseur', de:'Sollen die Haare vorne auch kürzer?', ar:'الشعر من قدام يبقى أقصر كمان؟'},
  {who:'Kunde', de:'Ja, ein bisschen. Wie viel kostet es?', ar:'أيوه، شوية. بكام؟'},
  {who:'Friseur', de:'Achtzehn Euro.', ar:'١٨ يورو.'}],
 quiz:[
  {q:'Was möchte der Kunde?', qar:'الزبون أريد إيه؟', say:'Nur schneiden, bitte. Nicht zu kurz.', opts:['Färben','Nur schneiden','Waschen'], a:1},
  {q:'Wie viel kostet der Haarschnitt?', qar:'القص بكام؟', say:'Achtzehn Euro.', opts:['8 Euro','18 Euro','28 Euro'], a:1}]},

{id:'horen-a2-9', lvl:'A2', t:'حجز عند دكتور أسنان', de:'Beim Zahnarzt',
 lines:[
  {who:'Praxis', de:'Zahnarztpraxis Dr. Lang. Guten Tag.', ar:'عيادة دكتور لانج. نهارك سعيد.'},
  {who:'Ahmed', de:'Guten Tag. Ich habe Zahnschmerzen. Kann ich einen Termin bekommen?', ar:'نهارك سعيد. عندي وجع في الضرس. أقدر آخد ميعاد؟'},
  {who:'Praxis', de:'Haben Sie akute Schmerzen?', ar:'الوجع شديد دلوقتي؟'},
  {who:'Ahmed', de:'Ja, seit zwei Tagen.', ar:'أيوه، من يومين.'},
  {who:'Praxis', de:'Dann kommen Sie morgen um acht Uhr.', ar:'يبقى تعالى غدًا الساعة ٨.'}],
 quiz:[
  {q:'Was hat Ahmed?', qar:'أحمد عنده إيه؟', say:'Ich habe Zahnschmerzen.', opts:['Zahnschmerzen','Kopfschmerzen','Halsschmerzen'], a:0},
  {q:'Wann ist der Termin?', qar:'الميعاد امتى؟', say:'Dann kommen Sie morgen um acht Uhr.', opts:['Heute um acht','Morgen um acht','Morgen um zehn'], a:1}]},

{id:'horen-a2-10', lvl:'A2', t:'مساعدة في النقل', de:'Beim Umzug helfen',
 lines:[
  {who:'Sara', de:'Ziehst du am Samstag wirklich um?', ar:'أنت فعلاً هتنقل السبت؟'},
  {who:'Ahmed', de:'Ja, um neun Uhr. Ich habe schon einen Transporter.', ar:'أيوه، الساعة ٩. جبت عربية نقل خلاص.'},
  {who:'Sara', de:'Brauchst du noch Hilfe?', ar:'محتاج مساعدة كمان؟'},
  {who:'Ahmed', de:'Ja, zwei Leute wären super.', ar:'أيوه، اتنين هيكونوا تمام.'},
  {who:'Sara', de:'Ich komme mit meinem Bruder. Gibt es danach Essen?', ar:'سأجيء أنا وأخي. فيه أكل بعدها؟'},
  {who:'Ahmed', de:'Klar, Pizza für alle.', ar:'طبعاً، بيتزا للكل.'}],
 quiz:[
  {q:'Wann zieht Ahmed um?', qar:'أحمد هينقل امتى؟', say:'Ja, um neun Uhr. Ich habe schon einen Transporter.', opts:['Am Freitag um neun','Am Samstag um neun','Am Sonntag um zehn'], a:1},
  {q:'Was gibt es nach dem Umzug?', qar:'بعد النقل فيه إيه؟', say:'Klar, Pizza für alle.', opts:['Kaffee','Pizza','Nichts'], a:1}]},

{id:'horen-a2-11', lvl:'A2', t:'التأخر عن الشغل', de:'Verspätung am Morgen',
 lines:[
  {who:'Ahmed', de:'Guten Morgen, Frau Berger. Ich komme heute später.', ar:'صباح الخير مدام بيرجر. ستتأخر اليوم.'},
  {who:'Frau Berger', de:'Was ist passiert?', ar:'حصل إيه؟'},
  {who:'Ahmed', de:'Die U-Bahn fährt nicht. Ich nehme den Bus.', ar:'المترو لا يعمل. سآخذ الحافلة.'},
  {who:'Frau Berger', de:'Wie lange brauchst du?', ar:'هتاخد وقت قد إيه؟'},
  {who:'Ahmed', de:'Ungefähr vierzig Minuten. Es tut mir leid.', ar:'حوالي ٤٠ دقيقة. أنا آسف.'},
  {who:'Frau Berger', de:'Okay, danke für die Information.', ar:'تمام، شكراً على الإبلاغ.'}],
 quiz:[
  {q:'Warum kommt Ahmed später?', qar:'أحمد هيتأخر ليه؟', say:'Die U-Bahn fährt nicht. Ich nehme den Bus.', opts:['Er ist krank','Die U-Bahn fährt nicht','Er hat verschlafen'], a:1},
  {q:'Wie lange braucht er?', qar:'هياخد وقت قد إيه؟', say:'Ungefähr vierzig Minuten.', opts:['Zwanzig Minuten','Vierzig Minuten','Eine Stunde'], a:1}]},

{id:'horen-a2-12', lvl:'A2', t:'في مكتب المفقودات', de:'Im Fundbüro',
 lines:[
  {who:'Ahmed', de:'Guten Tag. Ich habe gestern meinen Rucksack verloren.', ar:'نهارك سعيد. أنا ضيّعت شنطة ظهري أمس.'},
  {who:'Beamter', de:'Wo war das?', ar:'كانت فين؟'},
  {who:'Ahmed', de:'In der U-Bahn, Linie 3. Er ist schwarz und hat einen Laptop.', ar:'في المترو خط ٣. لونها أسود وفيها لابتوب.'},
  {who:'Beamter', de:'Moment, ich schaue nach. Ja, wir haben sie.', ar:'لحظة، سأنظر. أيوه، هي عندنا.'},
  {who:'Ahmed', de:'Super! Was muss ich machen?', ar:'جميل! أعمل إيه؟'},
  {who:'Beamter', de:'Zeigen Sie bitte Ihren Ausweis und zahlen Sie fünf Euro.', ar:'ورّيني إثباتك وادفع ٥ يورو.'}],
 quiz:[
  {q:'Was hat Ahmed verloren?', qar:'أحمد ضيّع إيه؟', say:'Ich habe gestern meinen Rucksack verloren.', opts:['Sein Handy','Seinen Rucksack','Seine Jacke'], a:1},
  {q:'Was muss er bezahlen?', qar:'لازم يدفع كام؟', say:'Zeigen Sie bitte Ihren Ausweis und zahlen Sie fünf Euro.', opts:['Nichts','Fünf Euro','Zehn Euro'], a:1}]},

/* ===== B1 ===== */
{id:'horen-b1-4', lvl:'B1', t:'شكوى في محل', de:'Eine Reklamation im Geschäft',
 lines:[
  {who:'Kundin', de:'Guten Tag. Ich möchte diese Jacke reklamieren.', ar:'نهارك سعيد. أريد أقدم شكوى في الجاكيت هذه.'},
  {who:'Verkäufer', de:'Was ist denn das Problem?', ar:'ما المشكلة؟'},
  {who:'Kundin', de:'Der Reißverschluss ist nach zwei Tagen kaputtgegangen.', ar:'السوستة باظت بعد يومين.'},
  {who:'Verkäufer', de:'Haben Sie den Kassenbon?', ar:'معك الفاتورة؟'},
  {who:'Kundin', de:'Ja, hier. Ich möchte das Geld zurück, nicht einen Gutschein.', ar:'أيوه، ها هي. أريد استرداد نقودي، لا كوبون.'},
  {who:'Verkäufer', de:'In Ordnung. Das dauert etwa eine Woche.', ar:'تمام. هذا هياخد حوالي أسبوع.'}],
 quiz:[
  {q:'Was ist kaputt?', qar:'ما الذي باظ؟', say:'Der Reißverschluss ist nach zwei Tagen kaputtgegangen.', opts:['Die Jacke ist zu klein','Der Reißverschluss','Die Farbe'], a:1},
  {q:'Was möchte die Kundin?', qar:'العميلة أريد إيه؟', say:'Ich möchte das Geld zurück, nicht einen Gutschein.', opts:['Einen Gutschein','Das Geld zurück','Eine neue Jacke'], a:1}]},

{id:'horen-b1-5', lvl:'B1', t:'قواعد السكن المشترك', de:'Regeln in der WG',
 lines:[
  {who:'Jonas', de:'Wir sollten über die Regeln in der WG sprechen.', ar:'لازم نتكلم عن قواعد الشقة المشتركة.'},
  {who:'Mira', de:'Gute Idee. Das Bad ist oft schmutzig, und niemand putzt.', ar:'فكرة كويسة. الحمام يكون وسخ كتير ومحدش بينضف.'},
  {who:'Jonas', de:'Wie wäre es mit einem Putzplan? Jeder einmal pro Woche.', ar:'ما رأيك في جدول تنضيف؟ كل واحد مرة في الأسبوع.'},
  {who:'Mira', de:'Einverstanden. Und abends bitte keine Musik nach zehn.', ar:'موافقة. وبالليل لا يوجد موسيقى بعد ١٠ لو سمحت.'},
  {who:'Jonas', de:'Kein Problem. Sollen wir die Regeln aufschreiben?', ar:'لا يوجد مشكلة. نكتب القواعد؟'},
  {who:'Mira', de:'Ja, dann vergisst sie niemand.', ar:'أيوه، كي لا أحد ينساها.'}],
 quiz:[
  {q:'Was schlägt Jonas vor?', qar:'يوناس بيقترح إيه؟', say:'Wie wäre es mit einem Putzplan?', opts:['Einen Putzplan','Neue Möbel','Mehr Miete'], a:0},
  {q:'Was möchte Mira abends nicht?', qar:'ميرا لا تريد موسيقى بالليل؟', say:'Und abends bitte keine Musik nach zehn.', opts:['Kein Licht','Keine Musik nach zehn','Keine Gäste'], a:1}]},

{id:'horen-b1-6', lvl:'B1', t:'استشارة دراسية', de:'In der Studienberatung',
 lines:[
  {who:'Beraterin', de:'Was kann ich für Sie tun?', ar:'أقدر أساعدك في إيه؟'},
  {who:'Ahmed', de:'Ich möchte eine Ausbildung machen, aber ich weiß nicht, welche.', ar:'أريد أن أبدأ تدريبًا مهنيًا، لكن لا أعرف أيهما.'},
  {who:'Beraterin', de:'Was interessiert Sie denn? Sie haben als Techniker gearbeitet, oder?', ar:'ما الذي يهمك؟ أنت اشتغلت فني، صح؟'},
  {who:'Ahmed', de:'Ja, drei Jahre. Technik interessiert mich sehr.', ar:'أيوه، تلات سنين. التقنية تهمني جداً.'},
  {who:'Beraterin', de:'Dann wäre Mechatroniker eine gute Wahl. Ihr Deutsch reicht dafür, aber Sie sollten B1 machen.', ar:'يبقى الميكاترونيكر اختيار كويس. ألمانيتك كفاية، بس لازم توصل B1.'},
  {who:'Ahmed', de:'Gut. Wo finde ich Firmen, die ausbilden?', ar:'تمام. ألاقي شركات بتدرب فين؟'}],
 quiz:[
  {q:'Was möchte Ahmed machen?', qar:'أحمد أريد يعمل إيه؟', say:'Ich möchte eine Ausbildung machen, aber ich weiß nicht, welche.', opts:['Studieren','Eine Ausbildung','Ein Praktikum'], a:1},
  {q:'Was empfiehlt die Beraterin?', qar:'المستشارة بتنصح بإيه؟', say:'Dann wäre Mechatroniker eine gute Wahl.', opts:['Bäcker','Mechatroniker','Koch'], a:1}]}
]);
