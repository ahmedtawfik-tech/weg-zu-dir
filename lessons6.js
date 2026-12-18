/* lessons 21-22: grammar (book order + reference), life situation, reading, writing, speaking */
Object.assign(window.L3,{
21:{
 g:{de:'Modalverben dürfen und müssen',t:'dürfen وmüssen',
  rule:'dürfen = مسموح، müssen = لازم. الفعل المساعد يُصرَّف في المركز التاني، والفعل التاني يذهب آخر الجملة في المصدر: Hier darf man nicht rauchen.',
  head:['الفاعل','dürfen','müssen'],
  rows:[['ich','darf','muss'],['du','darfst','musst'],['er/sie/es','darf','muss'],['wir','dürfen','müssen'],['ihr','dürft','müsst'],['sie/Sie','dürfen','müssen']],
  ex:[['Hier darf man nicht rauchen.','ممنوع التدخين هنا.'],['Ich muss zum Arzt gehen.','لازم أروح للدكتور.'],['Darf ich hier parken?','مسموح أركن هنا؟']],
  warn:'مع er/sie/es لا يوجد -t: er darf، er muss. و«man» معناها المرء/الناس: Hier darf man nicht parken.',
  chk:{q:'Hier ___ man nicht rauchen.',o:['darf','darfst','dürfen'],a:0},
  ref:'Menschen A1 — Lektion 21 · Spektrum A1+ — Kapitel 10'},
 sit:{t:'قواعد وممنوعات في الشارع',d:'أنت في الشارع، ترى لوحات الممنوعات وتسأل أحدًا ما المسموح وما الممنوع.',
  keys:[{f:'lsit-21-regeln-01-f',de:'Entschuldigung, darf ich hier parken?',ar:'لو سمحت، مسموح أركن هنا؟'},{f:'lsit-21-regeln-02-m',de:'Nein, hier darf man nicht parken.',ar:'لأ، ممنوع الركن هنا.'},{f:'lsit-21-regeln-06-m',de:'Nein. Rauchen ist hier verboten.',ar:'لأ. التدخين ممنوع هنا.'}]},
 w:'اكتب 3 جمل عن الممنوعات: Hier darf man nicht ... Ich muss ...',
 s:'اسأل: Darf ich hier parken? وجاوب: Nein, hier darf man nicht parken.'},
22:{
 g:{de:'Komparation: gut, gern, viel · Vergleiche mit als/wie',t:'المقارنة: -er وam -sten',
  rule:'المقارنة: الصفة + er + als، وأعلى درجة: am + الصفة + sten. الشاذة: gut → besser → am besten، gern → lieber → am liebsten، viel → mehr → am meisten.',
  head:['الصفة','المقارنة','أعلى درجة'],
  rows:[['billig','billiger','am billigsten'],['teuer','teurer','am teuersten'],['gut','besser','am besten'],['gern','lieber','am liebsten']],
  ex:[['Diese Jacke ist billiger als die andere.','الجاكيت هذه أرخص من التانية.'],['Der Mantel ist am teuersten.','البالطو هو الأغلى.'],['Ich trage lieber Schuhe.','أحب أن ألبس حذاءً أكثر.']],
  warn:'als في المقارنة، وwie في التساوي: Er ist so groß wie ich.',
  chk:{q:'Diese Jacke ist ___ als die andere.',o:['billiger','billig','am billigsten'],a:0},
  ref:'Menschen A1 — Lektion 22 · Spektrum A1+ — Kapitel 8'},
 sit:{t:'في متجر ملابس',d:'تشتري ملابس، وبتسأل عن المقاس واللون وبتقارن السعر.',
  keys:[{f:'lsit-22-kleidung-01-f',de:'Guten Tag. Ich suche eine Jacke.',ar:'تحية النهار. بدور على جاكيت.'},{f:'lsit-22-kleidung-03-f',de:'Größe fünfzig. Und welche Farben haben Sie?',ar:'مقاس خمسين. وما الألوان عندكم؟'},{f:'lsit-22-kleidung-05-f',de:'Darf ich die Jacke anprobieren?',ar:'ممكن أقيس الجاكيت؟'}]},
 w:'اكتب 3 جمل تقارن ملابس: Die Jacke ist teurer als ... Ich trage lieber ...',
 s:'اسأل في المحل: Darf ich das anprobieren? وجاوب: Es passt gut.'}});

Object.assign(window.READ,{
21:{t:['Hier darf man nicht parken.','Rauchen ist hier verboten.','Sie dürfen fünf Minuten halten.','Sie müssen rechts fahren.'],ar:['ممنوع الركن هنا.','التدخين ممنوع هنا.','مسموح توقف خمس دقايق.','لازم تمشي على اليمين.'],q:[{q:'Darf man hier parken?',o:['Nein','Ja'],a:0},{q:'Wie lange darf man halten?',o:['Fünf Minuten','Zehn Minuten'],a:0}]},
22:{t:['Ich suche eine Jacke.','Die Jacke kostet achtzig Euro.','Sie ist teurer als die andere.','Aber sie ist besser.'],ar:['بدور على جاكيت.','الجاكيت بـ٨٠ يورو.','هي أغلى من التانية.','بس هي أحسن.'],q:[{q:'Was sucht er?',o:['Eine Jacke','Eine Hose'],a:0},{q:'Wie viel kostet die Jacke?',o:['80 Euro','50 Euro'],a:0}]}});

window.HAND["21"]=[9068,9069,657,6048,3103,3102,296,272,9033,9081,9082,7146,317,271,485,2020,3001,9030,9031,185];
window.HAND["22"]=[225,6017,9070,9071,212,417,414,6871,430,9072,9073,2107,7105,2029,2237,145,3004,3005,176];
