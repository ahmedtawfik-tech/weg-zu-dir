/* lessons 13-16: grammar (book order + reference), life situation, reading, writing, speaking */
Object.assign(window.L3,{
13:{
 g:{de:'Lokale Präpositionen mit Dativ · Wegbeschreibung',t:'حروف المكان + وصف الطريق',
  rule:'حين نسأل «أين؟» (Wo?) نستخدم in / an / auf / neben / vor / hinter / über / unter + Dativ: der → dem، das → dem، die → der.',
  head:['الاسم','Wo?',''],
  rows:[['der Bahnhof','am Bahnhof','عند المحطة'],['die Apotheke','neben der Apotheke','جنب الصيدلية'],['das Kino','vor dem Kino','أمام السينما'],['die Bank','hinter der Bank','خلف البنك']],
  ex:[['Die Apotheke ist neben der Bank.','الصيدلية جنب البنك.'],['Gehen Sie geradeaus, dann links.','امشي على طول، وبعدين شمال.'],['Wo ist der Bahnhof?','المحطة أين؟']],
  warn:'في Dativ: der → dem، das → dem، die → der. والسؤال بـWo، والحركة بـWohin + Akkusativ.',
  chk:{q:'Die Apotheke ist ___ der Bank. (neben)',o:['neben','neben dem','neben die'],a:0},
  ref:'Menschen A1 — Lektion 13 · Spektrum A1+ — Kapitel 3'},
 sit:{t:'تسأل عن الطريق',d:'أنت في الشارع وتبحث عن صيدلية. تسأل أحدًا فيصف لك الطريق.',
  keys:[{f:'lsit-13-weg-01-f',de:'Entschuldigung, wo ist die Apotheke?',ar:'من فضلك، الصيدلية أين؟'},{f:'lsit-13-weg-02-m',de:'Die Apotheke ist in der Hauptstraße.',ar:'الصيدلية في الشارع الرئيسي.'},{f:'lsit-13-weg-06-m',de:'Ja, geradeaus bis zur Ampel, dann links.',ar:'أيوه، على طول لحد الإشارة وبعدين شمال.'}]},
 w:'اكتب 3 جمل توصف الطريق: Gehen Sie geradeaus. Dann links.',
 s:'اسأل عن الطريق: Entschuldigung, wo ist die Apotheke?'},
14:{
 g:{de:'Possessivartikel sein/ihr · Genitiv bei Eigennamen',t:'sein/ihr + الملكية بالأسماء',
  rule:'sein = ملكه، ihr = ملكها. ومع المؤنث والجمع نضيف e: seine / ihre. والملكية بالأسماء: Ottos Haus = das Haus von Otto.',
  head:['','sein (بتاعه)','ihr (بتاعها)'],
  rows:[['der Garten','sein Garten','ihr Garten'],['die Küche','seine Küche','ihre Küche'],['die Kinder','seine Kinder','ihre Kinder']],
  ex:[['Das ist Otto. Sein Haus ist groß.','هذا أوتو. بيته كبير.'],['Das ist Anna. Ihre Küche ist neu.','هذه آنا. مطبخها جديد.'],['Ottos Nachbarin ist nett.','جارة أوتو لطيفة.']],
  warn:'sein/ihr يتبعان صاحب الشيء لا الشيء نفسه: Anna und ihr Mann (زوجها)، Otto und seine Frau (زوجته).',
  chk:{q:'Das ist Anna. ___ Küche ist neu.',o:['Sein','Ihre','Ihr'],a:1},
  ref:'Menschen A1 — Lektion 14 · Spektrum A1+ — Kapitel 11'},
 sit:{t:'بتدور على شقة',d:'تتكلم مع صاحب شقة ويسألك عن الإيجار والغرف والبلكونة.',
  keys:[{f:'lsit-14-wohnung-01-f',de:'Guten Tag. Ich suche eine Wohnung.',ar:'تحية النهار. بدور على شقة.'},{f:'lsit-14-wohnung-03-f',de:'Wie viele Zimmer hat die Wohnung?',ar:'الشقة فيها كم غرفة؟'},{f:'lsit-14-wohnung-06-m',de:'Die Miete kostet sechshundert Euro.',ar:'الإيجار ٦٠٠ يورو.'}]},
 w:'اكتب 3 جمل عن شقة: Die Wohnung hat ... Die Miete ist ...',
 s:'اسأل عن شقة: Wie viele Zimmer hat die Wohnung? Wie hoch ist die Miete?'},
15:{
 g:{de:'Verben mit Dativ · Personalpronomen im Dativ',t:'أفعال الداتيف + ضمائر الداتيف',
  rule:'أفعال مثل helfen وgefallen وgehören وdanken تأخذ Dativ. وضمائر الـDativ: mir، dir، ihm، ihr، uns، euch، ihnen.',
  head:['الفاعل','Dativ',''],
  rows:[['ich','mir','لي'],['du','dir','لك'],['er','ihm','له'],['sie','ihr','لها'],['wir','uns','لينا'],['ihr','euch','لكم']],
  ex:[['Kannst du mir helfen?','تقدر تساعدني؟'],['Das Buch gehört mir.','الكتاب لي.'],['Wie gefällt dir die Wohnung?','ما رأيك في الشقة؟']],
  warn:'الـDativ ليس كالـAkkusativ: mich/mir، dich/dir. والفعل الذي يأخذ Dativ يبقى Dativ.',
  chk:{q:'Kannst du ___ helfen?',o:['mich','mir','ich'],a:1},
  ref:'Menschen A1 — Lektion 15 · Spektrum A1+ — Kapitel 3'},
 sit:{t:'في المكتب الحكومي',d:'ذاهب إلى المكتب الحكومي لتعمل ورقة، وتسأل عن الشباك والاستمارة وأين تنتظر.',
  keys:[{f:'lsit-15-amt-01-f',de:'Guten Tag. Ich brauche eine Auskunft.',ar:'تحية النهار. أحتاج استفسارًا.'},{f:'lsit-15-amt-03-f',de:'Ich suche das Formular für die Anmeldung.',ar:'بدور على استمارة التسجيل.'},{f:'lsit-15-amt-05-f',de:'Wo warte ich?',ar:'أنتظر أين؟'}]},
 w:'اكتب 3 جمل: Ich brauche ein Formular. Ich warte hier.',
 s:'اسأل في المكتب: Wo ist das Formular? Wo warte ich?'},
16:{
 g:{de:'Temporale Präpositionen vor/nach/in + Dativ · für + Akkusativ',t:'vor/nach/in + Dativ و für + Akkusativ',
  rule:'vor وnach وin مع الوقت تأخذ Dativ: vor dem Termin، nach der Arbeit، in einer Woche. لكن für تأخذ Akkusativ: für den Termin.',
  head:['الأداة','المثال',''],
  rows:[['vor','vor dem Termin','قبل الميعاد'],['nach','nach der Arbeit','بعد الشغل'],['in','in einer Woche','في أسبوع'],['für','für den Termin','للميعاد']],
  ex:[['Vor dem Termin brauche ich einen Pass.','قبل الموعد أحتاج جوازًا.'],['Nach der Arbeit gehe ich zum Amt.','بعد العمل أذهب إلى المكتب.'],['Das Formular ist für den Antrag.','الاستمارة للطلب.']],
  warn:'vor/nach/in + Dativ (dem/der)، وfür + Akkusativ (den/die/das).',
  chk:{q:'Ich gehe ___ der Arbeit zum Amt.',o:['nach','für','in'],a:0},
  ref:'Menschen A1 — Lektion 16 · Spektrum A1+ — Kapitel 9'},
 sit:{t:'موعد رسمي',d:'عندك موعد في مكتب رسمي، وتحضر الجواز والاستمارة والإفادة.',
  keys:[{f:'lsit-16-termin-01-f',de:'Guten Tag. Ich habe einen Termin.',ar:'تحية النهار. عندي موعد.'},{f:'lsit-16-termin-06-m',de:'Gut. Haben Sie einen Pass und ein Formular?',ar:'جيد. ومعك جواز واستمارة؟'},{f:'lsit-16-termin-08-m',de:'Ich brauche noch eine Bescheinigung von Ihrer Arbeit.',ar:'أحتاج كذلك إفادة من عملك.'}]},
 w:'اكتب 3 جمل عن موعد رسمي: Ich habe einen Termin am ... Ich bringe ... mit.',
 s:'قول للموظف: Ich habe einen Termin. Hier ist mein Pass.'}});

Object.assign(window.READ,{
13:{t:['Die Apotheke ist in der Hauptstraße.','Sie ist nicht weit von hier.','Gehen Sie geradeaus.','Dann links an der Ampel.'],ar:['الصيدلية في الشارع الرئيسي.','هي ليست بعيدة من هنا.','امشي على طول.','وبعدين شمال عند الإشارة.'],q:[{q:'Wo ist die Apotheke?',o:['In der Hauptstraße','Neben der Bank'],a:0},{q:'Gehen Sie geradeaus?',o:['Ja','Nein'],a:0}]},
14:{t:['Die Wohnung hat zwei Zimmer.','Sie hat auch eine Küche und ein Bad.','Die Miete ist sechshundert Euro.','Der Balkon ist klein.'],ar:['الشقة فيها أوضتين.','وفيها كذلك مطبخ وحمام.','الإيجار ٦٠٠ يورو.','البلكونة صغيرة.'],q:[{q:'Wie viele Zimmer hat die Wohnung?',o:['Zwei','Drei'],a:0},{q:'Wie hoch ist die Miete?',o:['600 Euro','400 Euro'],a:0}]},
15:{t:['Ich brauche ein Formular.','Das Formular ist am Schalter drei.','Ich warte neben der Toilette.','Die Kasse ist links.'],ar:['أحتاج استمارة.','الاستمارة عند الشباك تلاتة.','بستنى جنب الحمام.','الكاشير على الشمال.'],q:[{q:'Wo ist das Formular?',o:['Am Schalter drei','An der Kasse'],a:0},{q:'Wo wartet er?',o:['Neben der Toilette','Neben der Tür'],a:0}]},
16:{t:['Ich habe einen Termin am Dienstag.','Ich bringe meinen Pass mit.','Das Formular ist fertig.','Die Bescheinigung ist von meiner Firma.'],ar:['عندي موعد الثلاثاء.','بجيب معايا الجواز.','الاستمارة خلصت.','الإفادة من شركتي.'],q:[{q:'Wann ist der Termin?',o:['Am Dienstag','Am Montag'],a:0},{q:'Woher ist die Bescheinigung?',o:['Von seiner Firma','Von der Schule'],a:0}]}});

window.HAND["13"]=[485,317,124,271,194,452,294,217,252,263,440,2020,9030,9031,9032,9033,9034,9035,9036,9037];
window.HAND["14"]=[197,360,82,168,123,202,233,250,343,512,316,335,56,281,240,3008,355,517];
window.HAND["15"]=[84,445,273,390,482,635,158,295,219,68,333,173,228,418,272,396,314,176];
window.HAND["16"]=[268,72,338,481,144,634,636,637,638,639,655,2008,22,24,26,28,30,32,23,25];
