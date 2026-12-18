/* lessons 27-28: Spektrum A2+ Kapitel 3-4 */
Object.assign(window.L3,{
27:{
 g:{de:'Verben im Präteritum',t:'الماضي البسيط (Präteritum)',
  rule:'المنتظم: الجذر + te (machen → machte). والشاذ له شكله الخاص (gehen → ging، essen → aß، trinken → trank). والـModalverben: konnte، musste، wollte، durfte.',
  head:['المصدر','Präteritum','Perfekt'],
  rows:[['machen','machte','gemacht'],['gehen','ging','gegangen'],['essen','aß','gegessen'],['trinken','trank','getrunken']],
  ex:[['Ich aß eine Suppe und trank Wasser.','أكلت شوربة وشربت مياه.'],['Wir gingen ins Restaurant.','رُحنا المطعم.'],['Der Kellner brachte die Speisekarte.','الجرسون جاب المنيو.']],
  warn:'في الكلام بنستخدم Perfekt أكتر. الـPräteritum أكتر في الكتابة، ومع haben/sein/Modalverben.',
  chk:{q:'Ich ___ gestern im Restaurant.',o:['aß','esse','gegessen'],a:0},
  ref:'Spektrum A2+ — Kapitel 3 (Essen mit Genuss)'},
 sit:{t:'في المطعم',d:'أنت في مطعم، تطلب أكلًا وتسأل عن المقبلات، وفي الآخر تطلب الحساب.',
  keys:[{f:'lsit-27-restaurant-03-f',de:'Danke. Bringen Sie uns bitte die Speisekarte.',ar:'شكراً. هاتلنا المنيو من فضلك.'},{f:'lsit-27-restaurant-07-f',de:'Ich nehme die Suppe als Vorspeise und dann den Fisch.',ar:'سآخذ الشوربة مقبلات وبعدها السمك.'},{f:'lsit-27-restaurant-09-f',de:'Das Essen war sehr gut. Wir möchten bitte bezahlen.',ar:'الأكل كان لذيذًا جدًا. نريد أن نحاسب.'}]},
 w:'اكتب 3 جمل عن أكلة فاتت: Ich aß ... Ich trank ...',
 s:'اطلب في المطعم: Ich nehme die Suppe als Vorspeise.'},
28:{
 g:{de:'Indirekte Fragen · Verben mit Dativ und Akkusativ',t:'السؤال غير المباشر + أفعال الداتيف والأكوزاتيف',
  rule:'السؤال غير المباشر: نبدأ بـKönnten Sie mir sagen / Ich möchte wissen، والفعل يذهب آخر الجملة. وأفعال مثل geben تأتي مع Dativ + Akkusativ: Ich gebe Ihnen die Akte.',
  head:['البداية','الجملة',''],
  rows:[['Könnten Sie mir sagen, …','wann der Termin beginnt?','هل يمكن أن تقول لي متى يبدأ الموعد؟'],['Ich möchte wissen, …','wo das Büro ist.','أريد أن أعرف أين المكتب.'],['Ich gebe','Ihnen die Akte.','هسلمك الملف.']],
  ex:[['Könnten Sie mir sagen, wann die Besprechung beginnt?','هل يمكن أن تقول لي متى يبدأ الاجتماع؟'],['Ich möchte wissen, wo das Büro ist.','أريد أن أعرف أين المكتب.'],['Ich gebe Ihnen die Akte.','هسلمك الملف.']],
  warn:'في السؤال غير المباشر الفعل في الآخر ولا علامة استفهام داخل الجملة. وترتيب Dativ قبل Akkusativ.',
  chk:{q:'Könnten Sie mir sagen, wann die Besprechung ___?',o:['beginnt','beginne','beginnen Sie'],a:0},
  ref:'Spektrum A2+ — Kapitel 4 (Im Büro)'},
 sit:{t:'في المكتب',d:'أنت في مكتب وتسأل عن موعد الاجتماع ومكانه، وتسلّم ملفًا.',
  keys:[{f:'lsit-28-buero-01-f',de:'Guten Tag. Ich möchte wissen, wann die Besprechung beginnt.',ar:'تحية النهار. أريد أن أعرف متى يبدأ الاجتماع.'},{f:'lsit-28-buero-03-f',de:'Und könnten Sie mir sagen, wo das Büro zwei ist?',ar:'وممكن تقولي مكتب ٢ فين؟'},{f:'lsit-28-buero-07-f',de:'Gut. Dann gebe ich Ihnen die Akte.',ar:'كويس. يبقى هسلمك الملف.'}]},
 w:'اكتب 3 جمل مؤدبة: Könnten Sie mir sagen, wann ...? Ich möchte wissen, wo ...',
 s:'اسأل في المكتب: Könnten Sie mir sagen, wann die Besprechung beginnt?'}});

Object.assign(window.READ,{
27:{t:['Wir gingen gestern ins Restaurant.','Ich aß eine Suppe und dann Fisch.','Das Essen war sehr gut.','Wir bezahlten und gingen nach Hause.'],ar:['رُحنا المطعم امبارح.','أكلت شوربة وبعدها سمك.','الأكل كان حلو جداً.','حاسبنا ورُحنا البيت.'],q:[{q:'Wo waren sie gestern?',o:['Im Restaurant','Im Büro'],a:0},{q:'Was aß er zuerst?',o:['Eine Suppe','Fisch'],a:0}]},
28:{t:['Ich möchte wissen, wann die Besprechung beginnt.','Sie beginnt um zehn Uhr.','Das Büro ist im dritten Stock.','Ich gebe Ihnen die Akte.'],ar:['أريد أن أعرف متى يبدأ الاجتماع.','يبدأ الساعة ١٠.','المكتب في الدور التالت.','هسلمك الملف.'],q:[{q:'Wann beginnt die Besprechung?',o:['Um zehn Uhr','Um sechs Uhr'],a:0},{q:'Wo ist das Büro?',o:['Im dritten Stock','Im Erdgeschoss'],a:0}]}});

window.HAND["27"]=[311,6551,2011,2012,7174,179,6515,2031,2330,6028,181,447,153,209,122,9108,9109,9110,9111,9112];
window.HAND["28"]=[51,422,269,6558,652,6909,1231,489,234,532,3119,6320,2432,9113,9114];
