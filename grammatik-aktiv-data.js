/* grammatik-aktiv-data.js — فهرس Grammatik aktiv A1–B1 (2. aktualisierte Ausgabe, Cornelsen 2023)
   الـ85 فصل برقمهم وترتيبهم، وعنوان بصياغتنا إحنا (مش عنوان الكتاب)، والدرس اللي الفصل بيروح له.
   status: covered = التطبيق بيشرحه · partial = بيشرح جزء منه · new = مش موجود خالص
   window.GAK = { book, chapters:[{k, sec, lvl, t, ar, lesson, status}], lessons:{...} } */
window.GAK = (function(){
  var S = ['Verben 1','Pronomen, Nomen und Artikel','Verben 2','Präpositionen 1','Adjektive 1','Sätze und Satzverbindungen 1','Wörter und Wortbildung','Verben 3','Nomen 2','Sätze und Satzverbindungen 2','Präpositionen 2','Adjektive 2'];
  var c = [
  /* Verben 1 */
  [1,'A1','الضمائر الشخصية','Personalpronomen',1,'covered'],
  [2,'A1','المضارع: الأفعال المنتظمة','Präsens: regelmäßige Verben',1,'covered'],
  [3,'A1','sein و haben وأفعال خاصة','sein, haben und Sonderformen',1,'covered'],
  [4,'A1','أفعال بيتغير حرفها مع الضمير','Verben mit Vokalwechsel',3,'covered'],
  [5,'A1','الأفعال المساعدة: الشكل ومكانها','Modalverben: Formen und Stellung',7,'covered'],
  [6,'A1','الأفعال المساعدة: الاستخدام ١','Modalverben: Gebrauch 1',7,'covered'],
  [7,'A1','الأفعال المساعدة: الاستخدام ٢','Modalverben: Gebrauch 2',21,'covered'],
  [8,'A1','الأفعال اللي بتتفصل','Trennbare Verben',10,'covered'],
  [9,'A1','الأمر','Imperativ',18,'partial'],
  [10,'A1','الأسئلة بأداة استفهام','Fragen mit Fragewort',1,'covered'],
  [11,'A1','أسئلة نعم/لا','Ja-/Nein-Fragen',2,'covered'],
  [12,'A1','الفعل في المكان التاني','Position 2 im Satz',8,'covered'],
  [13,'A2','مكانين ثابتين للفعل','Zwei feste Positionen im Satz',25,'partial'],
  /* Pronomen, Nomen und Artikel */
  [14,'A1','جمع الأسماء','Nomen: Plural',4,'covered'],
  [15,'A1','الـArtikel: معرّف ونكرة ومن غير','Artikel: bestimmt, unbestimmt, ohne',4,'covered'],
  [16,'A1','النفي بـnicht و kein','Negation',5,'covered'],
  [17,'A1','الـAkkusativ','Akkusativ',5,'covered'],
  [18,'A1','الـDativ','Dativ',15,'covered'],
  [19,'A1','ضمائر الملكية','Possessivartikel',3,'covered'],
  [20,'A1','welcher و dieser','Artikel: welcher und dieser',4,'new'],
  [21,'A1','الضمائر في الـAkkusativ والـDativ','Personalpronomen: Akkusativ und Dativ',20,'covered'],
  [22,'A2','أفعال بمفعولين','Verben mit Akkusativ und Dativ',34,'covered'],
  [23,'A1','أفعال بالـDativ','Verben mit Dativ',15,'covered'],
  [24,'A2','السؤال عن الأشخاص والأشياء','Fragen nach Personen und Sachen',15,'new'],
  /* Verben 2 */
  [25,'A1','الماضي: sein و haben','Präteritum: sein und haben',19,'covered'],
  [26,'A1','الماضي التام بـhaben','Perfekt mit haben',11,'covered'],
  [27,'A1','الماضي التام بـsein','Perfekt mit sein',12,'covered'],
  [28,'A1','اسم المفعول','Partizip II',11,'covered'],
  [29,'A2','الأفعال المساعدة في الماضي','Präteritum: Modalverben',27,'new'],
  [30,'A2','إمتى نستخدم أنهي زمن','Zeitengebrauch',25,'new'],
  [31,'A2','الأفعال الانعكاسية','Reflexive und reziproke Verben',30,'partial'],
  /* Präpositionen 1 */
  [32,'A1','حروف جر الزمن','Temporale Präpositionen',8,'covered'],
  [33,'A1','حروف جر بالـDativ','Präpositionen mit Dativ',13,'covered'],
  [34,'A1','حروف جر بالـAkkusativ','Präpositionen mit Akkusativ',16,'covered'],
  [35,'A1','حروف جر متغيرة مع الـDativ','Wechselpräpositionen mit Dativ',14,'covered'],
  [36,'A2','حروف جر متغيرة: Dativ وAkkusativ','Wechselpräpositionen mit Dativ und Akkusativ',26,'covered'],
  [37,'A2','مكان: رايح فين','Lokale Präpositionen: Wohin?',26,'covered'],
  [38,'A2','مكان: فين','Lokale Präpositionen: Wo?',13,'covered'],
  [39,'A2','مكان: جاي منين','Lokale Präpositionen: Woher?',13,'covered'],
  /* Adjektive 1 */
  [40,'A2','نهايات الصفة: Nominativ وAkkusativ','Adjektivdeklination: Nominativ und Akkusativ',28,'covered'],
  [41,'A2','نهايات الصفة: مع الـDativ','Adjektivdeklination: Nominativ, Akkusativ, Dativ',35,'covered'],
  [42,'A2','المقارنة والتفضيل','Komparativ und Vergleichssätze',22,'covered'],
  [43,'A2','التفضيل','Superlativ',22,'covered'],
  /* Sätze und Satzverbindungen 1 */
  [44,'A2','ربط الجمل بـund/aber/oder','Hauptsätze verbinden: und, aber, oder',23,'new'],
  [45,'A2','ربط الجمل بـdeshalb/sonst/dann/danach','Hauptsätze verbinden: deshalb, sonst, dann, danach',34,'new'],
  [46,'A2','الجمل الوصلية بـweil/wenn/dass','Nebensätze mit weil, wenn und dass',29,'covered'],
  /* Wörter und Wortbildung */
  [47,'A2','الكلمات المركبة','Komposita',9,'covered'],
  [48,'A2','الأفعال المركبة','Zusammengesetzte Verben',10,'partial'],
  [49,'A2','قواعد الجنس: der ولا die ولا das','Genusregeln',9,'new'],
  [50,'B1','كلمات التلوين (doch, mal, ja)','Partikeln',38,'new'],
  [51,'A2','تكوين كلمات جديدة باللواحق','Wortbildung: Suffixe',9,'new'],
  [52,'A2','كلمات النفي: nichts, noch nicht, nicht mehr','Negationswörter',5,'new'],
  [53,'A2','ظروف المكان','Lokale Adverbien',13,'new'],
  /* Verben 3 */
  [54,'A2','الحكي بالماضي','Präteritum',27,'covered'],
  [55,'B1','الماضي اللي قبل الماضي','Plusquamperfekt',37,'covered'],
  [56,'B1','الضمير الانعكاسي في الحالتين','Reflexivpronomen: Akkusativ und Dativ',30,'covered'],
  [57,'A2','أفعال بتتفصل وأفعال مابتفصلش','Trennbare und untrennbare Verben',10,'covered'],
  [58,'B1','أفعال بحرف جر ثابت','Verben mit Präpositionen',31,'covered'],
  [59,'B1','الظروف اللي بترجع على حاجة','Präpositionaladverbien und -pronomen',31,'partial'],
  [60,'B1','Konjunktiv II: الشكل','Konjunktiv II: Formen',24,'covered'],
  [61,'B1','Konjunktiv II: الاستخدام','Konjunktiv II: Gebrauch',39,'covered'],
  [62,'B1','المبني للمجهول في المضارع','Passiv',32,'covered'],
  [63,'B1','المبني للمجهول في الماضي','Passiv in der Vergangenheit',46,'covered'],
  [64,'B1','المستقبل والتوقع','Futur I',40,'covered'],
  [65,'B1','وظايف werden','Funktionen von werden',28,'partial'],
  [66,'B1','الفعل lassen','Das Verb lassen',45,'covered'],
  [67,'A2','أفعال الوضع والاتجاه','Positions- und Direktionsverben',14,'new'],
  /* Nomen 2 */
  [68,'B1','الـGenitiv','Genitiv',26,'covered'],
  [69,'B1','أسماء المذكر الضعيفة','n-Deklination',43,'covered'],
  [70,'B1','الصفة كاسم لشخص','Adjektive für Personen als Nomen',41,'covered'],
  [71,'B1','الصفة كاسم محايد','Adjektive als neutrale Nomen',41,'covered'],
  /* Sätze und Satzverbindungen 2 */
  [72,'B1','الأسئلة غير المباشرة','Indirekte Fragen',28,'covered'],
  [73,'B1','المصدر مع zu','Infinitiv mit zu',45,'covered'],
  [74,'B1','المصدر من غير zu','Infinitiv ohne zu',45,'partial'],
  [75,'B1','جملة الوصل ١','Relativsätze 1',33,'covered'],
  [76,'B1','جملة الوصل ٢','Relativsätze 2',40,'covered'],
  [77,'B1','الزمن بـwenn و als','Temporale Nebensätze: wenn und als',37,'covered'],
  [78,'B1','الزمن بـwährend/bevor/nachdem/seit','Temporale Nebensätze',37,'covered'],
  [79,'B1','جملة الهدف','Finalsätze: um … zu und damit',43,'covered'],
  [80,'B1','الروابط المزدوجة','Doppelkonnektoren',42,'covered'],
  [81,'B1','جملة المقارنة','Vergleichssätze: je … desto',48,'covered'],
  /* Präpositionen 2 */
  [82,'B1','حروف جر بالـGenitiv','Präpositionen mit Genitiv',44,'covered'],
  [83,'B1','حروف جر الزمن ٢','Temporale Präpositionen 2',16,'partial'],
  /* Adjektive 2 */
  [84,'B1','نهايات الصفة مع وبدون Artikel','Adjektivdeklination mit und ohne Artikel',48,'covered'],
  [85,'B1','اسم الفاعل كصفة','Partizip I als Adjektiv',48,'new']
  ];
  var secOf = function(k){
    if(k<=13) return S[0]; if(k<=24) return S[1]; if(k<=31) return S[2]; if(k<=39) return S[3];
    if(k<=43) return S[4]; if(k<=46) return S[5]; if(k<=53) return S[6]; if(k<=67) return S[7];
    if(k<=71) return S[8]; if(k<=81) return S[9]; if(k<=83) return S[10]; return S[11];
  };
  var chapters=[], i, byLesson={};
  for(i=0;i<c.length;i++){
    var x=c[i], ch={k:x[0], lvl:x[1], ar:x[2], t:x[3], lesson:x[4], status:x[5], sec:secOf(x[0])};
    chapters.push(ch);
    if(!byLesson[ch.lesson]) byLesson[ch.lesson]=[];
    byLesson[ch.lesson].push(ch.k);
  }
  return {book:'Grammatik aktiv A1–B1 (2. aktualisierte Ausgabe, Cornelsen 2023)', chapters:chapters, lessons:byLesson};
})();
