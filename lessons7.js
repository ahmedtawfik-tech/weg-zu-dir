/* lessons 23-24: grammar (book order + reference), life situation, reading, writing, speaking */
Object.assign(window.L3,{
23:{
 g:{de:'Adjektive mit -los · Konjunktion denn',t:'الصفات بـ-los + الربط بـdenn',
  rule:'الصفة + los معناها «بلا»: arbeitslos (بلا عمل)، hoffnungslos (بلا أمل). وdenn تربط جملتين، والفعل بعدها في المركز التاني كالجملة العادية.',
  head:['الاسم','+ los',''],
  rows:[['die Arbeit','arbeitslos','بلا عمل'],['die Hoffnung','hoffnungslos','بلا أمل'],['der Sinn','sinnlos','بلا معنى'],['die Wolke','wolkenlos','من غير سحاب']],
  ex:[['Ich bleibe zu Hause, denn es regnet.','هستنى في البيت لأنها بتمطر.'],['Heute ist es sonnig und warm.','النهاردة مشمس ودافي.'],['Im Winter ist es kalt.','في الشتا الجو بارد.']],
  warn:'بعد denn لا يذهب الفعل إلى الآخر (مثل weil): Ich bleibe zu Hause, denn es regnet. — لا … denn es regnet heute stark nicht.',
  chk:{q:'Ich bleibe zu Hause, ___ es regnet.',o:['denn','weil','dass'],a:0},
  ref:'Menschen A1 — Lektion 23 · Spektrum A1+ — Kapitel 10'},
 sit:{t:'بتحكي عن الجو',d:'صديقك يسألك كيف الجو اليوم وغدًا، وكم الدرجة.',
  keys:[{f:'lsit-23-wetter-01-f',de:'Wie ist das Wetter heute?',ar:'كيف الجو اليوم؟'},{f:'lsit-23-wetter-02-m',de:'Es ist kalt und es regnet.',ar:'الجو بارد وبتمطر.'},{f:'lsit-23-wetter-06-m',de:'Nein, morgen ist es sonnig und wärmer.',ar:'لأ، بكرة الجو مشمس وأدفأ.'}]},
 w:'اكتب 3 جمل عن الجو: Heute ist es ... Es regnet / Es ist sonnig.',
 s:'اسأل عن الجو: Wie ist das Wetter heute? Wie viele Grad sind es?'},
24:{
 g:{de:'Wünsche: Konjunktiv II · Ordinalzahlen: Datum',t:'الأمنيات بـwürde + التواريخ',
  rule:'للأمنيات والأدب: würde + المصدر في الآخر، أو könnte / möchte. والتاريخ بـ«am» + العدد الترتيبي: am ersten Mai، am dritten Oktober.',
  head:['الفاعل','würde …',''],
  rows:[['ich','würde gern kommen','نفسي أجي'],['du','würdest gern kommen','نفسك تيجي'],['er/sie/es','würde gern kommen','نفسه يجي'],['wir','würden gern kommen','نفسنا نيجي'],['ihr','würdet gern kommen','نفسكم تيجوا'],['sie/Sie','würden gern kommen','نفسهم ييجوا']],
  ex:[['Ich würde gern kommen.','نفسي أجي.'],['Am ersten Mai ist ein Fest.','في أول مايو حفلة.'],['Könnten Sie mir helfen?','ممكن تساعدني؟']],
  warn:'التاريخ دايماً «am» + العدد الترتيبي: am ersten، am zweiten، am dritten. وwürde أكتر في الكلام من الصيغة القديمة (ich käme).',
  chk:{q:'Ich ___ gern kommen.',o:['würde','werde','wurde'],a:0},
  ref:'Menschen A1 — Lektion 24 · Spektrum A1+ — Kapitel 12'},
 sit:{t:'مناسبة وتهنئة',d:'صديقك عيد ميلاده، تهنئه وتسأله عن الحفلة وماذا يتمنى.',
  keys:[{f:'lsit-24-feste-01-f',de:'Herzlichen Glückwunsch zum Geburtstag!',ar:'كل سنة وانت طيب!'},{f:'lsit-24-feste-03-f',de:'Wann ist die Feier?',ar:'الاحتفال إمتى؟'},{f:'lsit-24-feste-05-f',de:'Ich würde gern kommen. Was wünschst du dir?',ar:'أتمنى أن آتي. ماذا تتمنى أنت؟'}]},
 w:'اكتب 3 جمل عن مناسبة: Ich würde gern ... Am ... ist die Feier.',
 s:'هنّئ صديقك: Herzlichen Glückwunsch! وأجب: Ich würde gern kommen.'}});

Object.assign(window.READ,{
23:{t:['Heute ist es kalt und es regnet.','Es sind nur acht Grad.','Morgen ist es sonnig und wärmer.','Dann gehen wir spazieren, denn das Wetter ist gut.'],ar:['النهاردة الجو بارد وبتمطر.','الحرارة ٨ درجات بس.','بكرة الجو مشمس وأدفأ.','بعدها هنتمشى لأن الجو حلو.'],q:[{q:'Wie ist das Wetter heute?',o:['Kalt und Regen','Sonnig'],a:0},{q:'Wie viele Grad sind es?',o:['Acht','Zwanzig'],a:0}]},
24:{t:['Ich habe am Samstag Geburtstag.','Ich würde gern mit dir feiern.','Die Feier ist am ersten Mai.','Ich bringe eine Torte mit.'],ar:['عيد ميلادي السبت.','نفسي أحتفل معاك.','الاحتفال أول مايو.','سأحضر معي كعكة.'],q:[{q:'Wann ist die Feier?',o:['Am ersten Mai','Am Samstag'],a:0},{q:'Was bringt er mit?',o:['Eine Torte','Einen Ballon'],a:0}]}});

window.HAND["23"]=[351,310,283,354,3024,3025,3026,3027,9083,9084,9085,9086,9087,9088,9089,9090,37,36];
window.HAND["24"]=[9091,9092,9093,9094,9095,9096,9097,9098,9099,699,6423,503,98,477,6,47,134];
