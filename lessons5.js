/* lessons 17-20: grammar (book order + reference), life situation, reading, writing, speaking */
Object.assign(window.L3,{
17:{
 g:{de:'Modalverb wollen · Satzklammer',t:'wollen والجملة المقوسة',
  rule:'wollen يأخذ مكان الفعل الأول ويتصرف، والفعل الثاني يذهب آخر الجملة في المصدر: Ich will in Deutschland studieren.',
  head:['الفاعل','wollen',''],
  rows:[['ich','will','أريد'],['du','willst','أريد'],['er/sie/es','will','أريد'],['wir','wollen','نريد'],['ihr','wollt','نريد'],['sie/Sie','wollen','نريد']],
  ex:[['Ich will eine Ausbildung machen.','أريد أن أعمل تدريبًا مهنيًا.'],['Willst du am Wochenende kommen?','تريد أن تجيء في نهاية الأسبوع؟'],['Wir wollen in Deutschland arbeiten.','نحن نريد أن نعمل في ألمانيا.']],
  warn:'wollen مباشر، وmöchten أأدب. ومع er/sie/es لا -t: er will (لا willt).',
  chk:{q:'Ich ___ eine Ausbildung machen.',o:['will','willst','wollen'],a:0},
  ref:'Menschen A1 — Lektion 17 · Spektrum A1+ — Kapitel 11'},
 sit:{t:'بتتكلم عن خططك',d:'صديقك يسألك ماذا تريد أن تفعل في المستقبل، وتحكي عن حلمك وخططك.',
  keys:[{f:'lsit-17-plan-01-f',de:'Was willst du in der Zukunft machen?',ar:'ماذا تريد أن تفعل في المستقبل؟'},{f:'lsit-17-plan-02-m',de:'Ich will eine Ausbildung machen.',ar:'أريد أن أعمل تدريبًا مهنيًا.'},{f:'lsit-17-plan-04-m',de:'Als Informatiker. Das ist mein Traum.',ar:'كمبرمج كومبيوتر. هذا حلمي.'}]},
 w:'اكتب 3 جمل عن خططك: Ich will ... Mein Traum ist ...',
 s:'احكي عن خطتك: Ich will eine Ausbildung machen.'},
18:{
 g:{de:'Modalverb sollen · Imperativ (Sie)',t:'sollen + الأمر مع Sie',
  rule:'sollen = المفروض / لازم (نصيحة أو تعليم). والأمر مع حضرتك: الفعل + Sie: Gehen Sie! / Nehmen Sie!',
  head:['الفاعل','sollen',''],
  rows:[['ich','soll','المفروض أعمل'],['du','sollst','المفروض تعمل'],['er/sie/es','soll','المفروض يعمل'],['wir','sollen','المفروض نعمل'],['ihr','sollt','المفروض تعملوا'],['sie/Sie','sollen','المفروض يعملوا']],
  ex:[['Sie sollen diese Tablette nehmen.','حضرتك المفروض أن تأخذ هذه الحباية.'],['Gehen Sie zum Arzt!','روح للدكتور!'],['Rufen Sie mich morgen an!','اتصل بي غدًا!']],
  warn:'مع du يكون الفعل بلا -st: Geh! Nimm! وإن كان الفعل منفصلًا ذهب المقطع إلى آخر الجملة: Rufen Sie mich an!',
  chk:{q:'___ Sie zum Arzt! (gehen)',o:['Gehen','Geht','Gehe'],a:0},
  ref:'Menschen A1 — Lektion 18 · Spektrum A1+ — Kapitel 10'},
 sit:{t:'عند الدكتور',d:'أنت مريض وذاهب إلى الطبيب، ويقول لك ماذا تأخذ وتنتظر في البيت كم من الوقت.',
  keys:[{f:'lsit-18-arzt-01-f',de:'Guten Tag. Was ist das Problem?',ar:'تحية النهار. ما المشكلة؟'},{f:'lsit-18-arzt-02-m',de:'Ich bin krank. Ich habe Fieber und Husten.',ar:'أنا مريض. عندي حرارة وكحة.'},{f:'lsit-18-arzt-05-f',de:'Sie sollen diese Tabletten nehmen.',ar:'المفروض أن تأخذ هذه الحبوب.'}]},
 w:'اكتب 3 جمل عن مرض: Ich bin krank. Ich habe ...',
 s:'قول للدكتور: Ich habe Fieber und Husten.'},
19:{
 g:{de:'Präteritum: sein und haben',t:'ماضي sein وhaben',
  rule:'sein وhaben في الماضي البسيط: war وhatte. نستخدمهما كثيرًا في الكلام عن الماضي، وباقي الأفعال تستخدم Perfekt.',
  head:['','sein (war)','haben (hatte)'],
  rows:[['ich','war','hatte'],['du','warst','hattest'],['er/sie/es','war','hatte'],['wir','waren','hatten'],['ihr','wart','hattet'],['sie/Sie','waren','hatten']],
  ex:[['Gestern war ich krank.','أمس كنت مريضًا.'],['Ich hatte Fieber.','كانت عندي حرارة.'],['Wir waren beim Arzt.','كنا عند الدكتور.']],
  warn:'war/hatte ماضيهم بسيط وشائع جداً في الكلام. متقولش «Ich habe krank gewesen».',
  chk:{q:'Gestern ___ ich krank.',o:['war','hatte','bin'],a:0},
  ref:'Menschen A1 — Lektion 19 · Spektrum A1+ — Kapitel 8'},
 sit:{t:'تحكي عن أمس',d:'صديقك يسألك أين كنت أمس، وتحكي أنك كنت مريضًا وكانت عندك حرارة.',
  keys:[{f:'lsit-19-gestern-01-f',de:'Wo warst du gestern?',ar:'أين كنت أمس؟'},{f:'lsit-19-gestern-02-m',de:'Ich war zu Hause. Ich war krank.',ar:'كنت في البيت. كنت مريضًا.'},{f:'lsit-19-gestern-04-m',de:'Ja, ich hatte Fieber und Kopfschmerzen.',ar:'نعم، كانت عندي حرارة وصداع.'}]},
 w:'اكتب 3 جمل عن أمس: Gestern war ich ... Ich hatte ...',
 s:'احكي: Gestern war ich krank. Ich hatte Fieber.'},
20:{
 g:{de:'Personalpronomen im Akkusativ',t:'ضمائر الأكوزاتيف',
  rule:'ضمائر الـAkkusativ: mich، dich، ihn، sie، es، uns، euch، sie. تأتي بعد الأفعال التي تأخذ Akkusativ: sehen، brauchen، haben، besuchen.',
  head:['Nominativ','Akkusativ',''],
  rows:[['ich','mich','ني'],['du','dich','ك'],['er','ihn','ه'],['sie','sie','ها'],['wir','uns','نا'],['ihr','euch','كو']],
  ex:[['Ich sehe ihn jeden Tag.','بشوفه كل يوم.'],['Brauchst du mich?','محتاجني؟'],['Ich besuche sie morgen.','سأزورها غدًا.']],
  warn:'الـAkkusativ ليس كالـDativ: mich/mir، dich/dir، ihn/ihm.',
  chk:{q:'Ich sehe ___ jeden Tag. (er)',o:['ihn','ihm','er'],a:0},
  ref:'Menschen A1 — Lektion 20 · Spektrum A1+ — Kapitel 11'},
 sit:{t:'شغل البيت',d:'تقسم شغل البيت مع أحد: من ينظف ومن يغسل الأطباق ومن يخرج القمامة.',
  keys:[{f:'lsit-20-haushalt-01-f',de:'Heute machen wir Hausarbeit. Ich putze die Küche.',ar:'اليوم نقوم بشغل البيت. أنا أنظف المطبخ.'},{f:'lsit-20-haushalt-03-f',de:'Du spülst das Geschirr.',ar:'أنت تغسل الأطباق.'},{f:'lsit-20-haushalt-07-f',de:'Du! Der Müll ist im Keller.',ar:'أنت! القمامة في القبو.'}]},
 w:'اكتب 3 جمل عن شغل البيت: Ich putze ... Ich spüle ...',
 s:'اتفق: Ich putze die Küche. Du spülst das Geschirr.'}});

Object.assign(window.READ,{
17:{t:['Ich will eine Ausbildung machen.','Ich will in Deutschland arbeiten.','Mein Traum ist ein Haus.','Vielleicht studiere ich später.'],ar:['أريد أن أعمل تدريبًا مهنيًا.','أريد أن أعمل في ألمانيا.','حلمي بيت.','ربما أدرس بعد ذلك.'],q:[{q:'Was will er machen?',o:['Eine Ausbildung','Studieren'],a:0},{q:'Wo will er arbeiten?',o:['In Deutschland','In Ägypten'],a:0}]},
18:{t:['Ich bin krank.','Ich habe Fieber und Husten.','Ich nehme drei Tabletten am Tag.','Ich bleibe zwei Tage zu Hause.'],ar:['أنا مريض.','عندي حرارة وكحة.','آخذ ثلاث حبوب في اليوم.','هستنى في البيت يومين.'],q:[{q:'Was hat er?',o:['Fieber und Husten','Schnupfen'],a:0},{q:'Wie viele Tabletten am Tag?',o:['Drei','Zwei'],a:0}]},
19:{t:['Gestern war ich krank.','Ich hatte Fieber.','Ich war nicht beim Arzt.','Heute bin ich besser.'],ar:['أمس كنت مريضًا.','كانت عندي حرارة.','مكنتش عند الدكتور.','اليوم أفضل.'],q:[{q:'Wie war es gestern?',o:['Krank','Gut'],a:0},{q:'War er beim Arzt?',o:['Nein','Ja'],a:0}]},
20:{t:['Ich putze die Küche.','Du spülst das Geschirr.','Die Wäsche wasche ich.','Der Müll ist im Keller.'],ar:['بنضف المطبخ.','أنت تغسل الأطباق.','الغسيل أنا بغسله.','الزبالة في القبو.'],q:[{q:'Wer spült das Geschirr?',o:['Du','Ich'],a:0},{q:'Wo ist der Müll?',o:['Im Keller','In der Küche'],a:0}]}});

window.HAND["17"]=[9061,9053,9062,9054,9055,9056,408,5009,270,319,90,220,197,285,339,8,3001];
window.HAND["18"]=[3015,3016,439,149,9048,9049,9050,62,117,390,415,276,61,65,85,88,166,195,229,254];
window.HAND["19"]=[9038,9039,9040,9041,9042,9043,9044,9045,9046,9047,9051,9052,6535,3010,3008,2106,457,249,113,203];
window.HAND["20"]=[9064,9020,9065,9066,9063,2109,9057,9058,9059,9060,9067,262,233,202,517,331,6917,401,91,507];
