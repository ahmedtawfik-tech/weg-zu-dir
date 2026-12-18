/* vocabulary audit: on-topic replacements for lessons 1-32 (ids 9501+ are new) */
(function(){
var A=['der','die','das'];
var N=[
[9501,'Auf Wiedersehen',null,null,'إلى اللقاء (رسمي)','Auf Wiedersehen, bis morgen!','إلى اللقاء، لبكرة!'],
[9502,'Wie geht es dir?',null,null,'كيف حالك؟ / ما أخبارك؟','Hallo Sara, wie geht es dir?','أهلا سارة، إزيك؟'],
[9503,'Strauß',0,'Sträuße','بوكيه ورد','Ich bringe einen Strauß Blumen mit.','هجيب بوكيه ورد.'],
[9504,'Gastgeber',0,'Gastgeber','صاحب العزومة','Der Gastgeber hat alle eingeladen.','صاحب العزومة عزم الكل.'],
[9505,'Kreuzung',1,'Kreuzungen','تقاطع','An der Kreuzung fahren Sie rechts.','عند التقاطع خذ يمينًا.'],
[9506,'abbiegen','v',null,'يلف / ياخد اتجاه','Biegen Sie hier links ab.','خذ شمالًا من هنا.'],
[9507,'Brücke',1,'Brücken','كوبري','Die Brücke ist gesperrt.','الكوبري مقفول.'],
[9508,'Unterlagen',1,'-','المستندات','Bringen Sie alle Unterlagen mit.','هات كل المستندات معاك.'],
[9509,'vorhaben','v',null,'ينوي أن يفعل شيئًا','Was hast du am Wochenende vor?','ماذا لديك في نهاية الأسبوع؟'],
[9510,'möchten','v',null,'يريد / يحب','Ich möchte einen Kaffee.','أريد قهوة.'],
[9511,'schlank','adj',null,'ضعيف / رشيق','Er ist groß und schlank.','هو طويل وضعيف.'],
[9512,'Haare',1,'-','شعر','Sie hat lange Haare.','عندها شعر طويل.'],
[9513,'blond','adj',null,'أشقر','Sie hat blonde Haare.','شعرها أشقر.'],
[9514,'Augen',1,'-','عيون','Er hat blaue Augen.','عينيه زرقا.'],
[9515,'staubsaugen','v',null,'يكنس بالكهربا','Ich staubsauge das Wohnzimmer.','بكنس أوضة المعيشة.'],
[9516,'abwaschen','v',null,'يغسل المواعين','Ich wasche das Geschirr ab.','بغسل المواعين.'],
[9517,'Staubsauger',0,'Staubsauger','مكنسة كهربائية','Der Staubsauger ist kaputt.','المكنسة الكهربائية بايظة.'],
[9518,'Spülmaschine',1,'Spülmaschinen','غسالة مواعين','Die Spülmaschine läuft noch.','غسالة الأطباق لا تزال تعمل.'],
[9519,'Waschmaschine',1,'Waschmaschinen','غسالة هدوم','Die Waschmaschine ist im Bad.','غسالة الهدوم في الحمام.'],
[9520,'Bügeleisen',2,'Bügeleisen','مكواة','Das Bügeleisen ist heiß.','المكواة سخنة.'],
[9521,'Eimer',0,'Eimer','جردل','Der Eimer steht in der Küche.','الجردل في المطبخ.'],
[9522,'Besen',0,'Besen','مقشة','Wo ist der Besen?','أين المكنسة؟'],
[9523,'Erlaubnis',1,'Erlaubnisse','تصريح / إذن','Sie brauchen eine Erlaubnis.','محتاج تصريح.'],
[9524,'Strafe',1,'Strafen','غرامة / عقاب','Die Strafe ist hoch.','الغرامة عالية.'],
[9525,'Tempolimit',2,'Tempolimits','السرعة القصوى','Das Tempolimit ist 50.','السرعة القصوى 50.'],
[9526,'Vorschrift',1,'Vorschriften','لائحة / تعليمات','Das ist eine Vorschrift der Firma.','دي لائحة الشركة.'],
[9527,'Kontrolle',1,'Kontrollen','تفتيش / مراجعة','Die Kontrolle war heute Morgen.','التفتيش كان الصبح النهاردة.'],
[9528,'Schal',0,'Schals','كوفية','Der Schal ist warm.','الكوفية دافية.'],
[9529,'Gürtel',0,'Gürtel','حزام','Der Gürtel passt nicht.','الحزام ليس على مقاسي.'],
[9530,'alles Gute',null,null,'كل التوفيق','Alles Gute zum Geburtstag!','كل سنة وانت طيب!'],
[9531,'viel Glück',null,null,'حظ سعيد','Viel Glück bei der Prüfung!','حظ سعيد في الامتحان!'],
[9532,'herzlich','adj',null,'من القلب / مخلص','Herzlichen Glückwunsch!','ألف مبروك!'],
[9533,'Brauch',0,'Bräuche','تقليد','Das ist ein alter Brauch.','ده تقليد قديم.'],
[9534,'Glückwunschkarte',1,'Glückwunschkarten','كارت تهنئة','Ich schreibe eine Glückwunschkarte.','بكتب كارت تهنئة.'],
[9535,'zelten','v',null,'يخيّم','Im Sommer zelten wir am See.','في الصيف بنخيم على البحيرة.'],
[9536,'Erkältung',1,'Erkältungen','برد / زكام','Ich habe eine Erkältung.','لدي زكام.'],
[9537,'Kommode',1,'Kommoden','كومودينو','Die Kommode steht im Schlafzimmer.','الكومودينو في أوضة النوم.'],
[9538,'Wecker',0,'Wecker','منبه','Der Wecker klingelt um sechs.','المنبه بيرن الساعة ستة.']
];
var W=window.WORDS||[];
N.forEach(function(r){
  var o={i:r[0],w:r[1],ar:r[4],ex:r[5],exar:r[6],f:'x'+r[0]};
  if(typeof r[2]==='number'){o.a=r[2];o.pl=r[3];}
  else if(r[2]){o.p=r[2];}
  else {o.p='phr';}
  W.push(o);
});
/* replace off-topic words in place, so every lesson keeps its size */
var R={
 1:{353:9501,8001:9502},
 12:{160:9503,54:9504,305:2129,243:7180},
 13:{217:9505,263:9506,440:9507},
 16:{22:9508,24:541,26:1117,28:2334,30:2521,32:2036,23:2309,25:49},
 17:{90:2023,220:9509,197:9510,285:5008,3001:484},
 18:{117:9536},
 19:{457:9511,249:9512,113:9513,203:9514},
 20:{233:9515,202:9516,517:9517,331:9518,6917:9519,401:9520,91:9521,507:9522},
 21:{9033:9523,317:9524,271:9525,485:9526,2020:9527,9030:658,9031:583,185:1051},
 22:{3004:9528,3005:9529,176:7243},
 24:{503:9530,477:9531,6:9532,47:9533,134:9534},
 26:{208:9535,411:6221,427:436},
 29:{2015:337,2116:280,2117:5322,2121:198,479:329},
 2:{62:342},
 4:{355:9537},
 7:{8:341},
 10:{339:48},
 11:{2109:9538},
 18:{390:558},
 21:{272:656}
};
window.HAND=window.HAND||{};
Object.keys(R).forEach(function(n){
  var m=R[n];
  window.HAND[n]=(window.HAND[n]||[]).map(function(i){return m[i]!==undefined?m[i]:i});
});
window.HAND["33"]=[6224,408,9128,9129,598,597,596,5214,277,46,282,595,234,676,682,9130,588,7122];
/* top up the two short lessons to 16 */
[[28,1227],[29,616]].forEach(function(p){
  var a=window.HAND[p[0]]||[];
  if(a.indexOf(p[1])<0)a.push(p[1]);
});
})();
