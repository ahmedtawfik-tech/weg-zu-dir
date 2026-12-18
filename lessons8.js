/* lessons 25-26: Spektrum A2+ Kapitel 1-2 */
Object.assign(window.L3,{
25:{
 g:{de:'Satzbau: TeKaMoLo · Verben im Perfekt',t:'ترتيب الجملة TeKaMoLo + الماضي',
  rule:'ترتيب الإضافات في الجملة: الزمن (Temporal) ثم السبب (Kausal) ثم الطريقة (Modal) ثم المكان (Lokal). والماضي التام: haben/sein + Partizip II في الآخر.',
  head:['النوع','مثال',''],
  rows:[['Temporal','heute','النهاردة'],['Kausal','wegen der Arbeit','بسبب الشغل'],['Modal','mit dem Bus','بالأتوبيس'],['Lokal','nach Berlin','لبرلين']],
  ex:[['Ich fahre heute mit dem Bus nach Berlin.','بروح النهاردة بالأتوبيس لبرلين.'],['Ich habe gestern lange gearbeitet.','اشتغلت امبارح كتير.'],['Wir haben die Aufgabe besprochen.','إحنا ناقشنا المهمة.']],
  warn:'TeKaMoLo ليست قاعدة صارمة، بل الترتيب الطبيعي. ولو بدأت بالزمن، يأتي الفعل بعده مباشرة: Heute fahre ich …',
  chk:{q:'Ich fahre heute ___ nach Berlin.',o:['mit dem Bus','Bus mit dem','dem Bus mit'],a:0},
  ref:'Spektrum A2+ — Kapitel 1 (Was man so macht)'},
 sit:{t:'في الشغل',d:'صديقك يسألك ماذا تفعل في شركتك وماذا فعلت أمس.',
  keys:[{f:'lsit-25-arbeit-01-f',de:'Was machst du in deiner Firma?',ar:'ماذا تفعل في شركتك؟'},{f:'lsit-25-arbeit-02-m',de:'Ich berate Kunden und ich plane Projekte.',ar:'بستشير العملاء وبخطط مشاريع.'},{f:'lsit-25-arbeit-04-m',de:'Ich hatte eine Besprechung mit dem Chef.',ar:'كان لدي اجتماع مع المدير.'}]},
 w:'اكتب 3 جمل عن شغلك: Ich berate ... Ich habe gestern ... gemacht.',
 s:'احكي عن شغلك: Was machst du in deiner Firma?'},
26:{
 g:{de:'Lokale Präpositionen: Wohin? (Akkusativ) · Genitiv der Nomen',t:'Wohin? بالأكوزاتيف + الإضافة',
  rule:'سؤال Wohin؟ يأخذ Akkusativ: in den Park، an den See، auf die Insel. وسؤال Wo؟ يأخذ Dativ. والملكية بالـGenitiv: der Eingang des Museums.',
  head:['الصيغة','مثال',''],
  rows:[['Wohin? + Akkusativ','in den Park','للمنتزه'],['Wo? + Dativ','in dem Park','في المنتزه'],['Wohin? + Akkusativ','auf die Insel','للجزيرة'],['Wo? + Dativ','auf der Insel','في الجزيرة']],
  ex:[['Wir fahren in den Park.','بنروح المنتزه.'],['Wir sind im Park.','إحنا في المنتزه.'],['Das ist der Eingang des Museums.','ده مدخل المتحف.']],
  warn:'في Genitiv: der/das → des + s، وdie → der. الـGenitiv أكتر في الكتابة، وفي الكلام بنقول von + Dativ.',
  chk:{q:'Wir fahren ___ Park.',o:['in den','in dem','in der'],a:0},
  ref:'Spektrum A2+ — Kapitel 2 (Ausflugsziele)'},
 sit:{t:'رحلة ونزهة',d:'تخططون لرحلة نهاية الأسبوع: أين تذهبون وماذا ترون.',
  keys:[{f:'lsit-26-ausflug-01-f',de:'Was machen wir am Wochenende?',ar:'ماذا نفعل في نهاية الأسبوع؟'},{f:'lsit-26-ausflug-02-m',de:'Wir fahren in den Wald.',ar:'بنروح الغابة.'},{f:'lsit-26-ausflug-05-f',de:'Können wir auf den Berg gehen?',ar:'نقدر نطلع الجبل؟'}]},
 w:'اكتب 3 جمل عن رحلة: Wir fahren in den ... Dort gibt es ...',
 s:'اتفق على رحلة: Was machen wir am Wochenende? Wir fahren in den Wald.'}});

Object.assign(window.READ,{
25:{t:['Ich arbeite in einer Firma.','Ich berate Kunden und plane Projekte.','Gestern hatte ich eine Besprechung.','Ich habe das Protokoll geschrieben.'],ar:['بشتغل في شركة.','بستشير عملاء وبخطط مشاريع.','أمس كان لدي اجتماع.','كتبت المحضر.'],q:[{q:'Was macht er in der Firma?',o:['Kunden beraten','Autos verkaufen'],a:0},{q:'Was hat er gestern gemacht?',o:['Eine Besprechung','Einen Ausflug'],a:0}]},
26:{t:['Am Wochenende fahren wir in den Wald.','Der See ist groß und schön.','Die Wanderung auf den Berg ist lang.','Im Wald gibt es viele Vögel.'],ar:['في عطلة نهاية الأسبوع نذهب إلى الغابة.','البحيرة كبيرة وحلوة.','المشي للجبل طويل.','في الغابة طيور كتير.'],q:[{q:'Wohin fahren sie?',o:['In den Wald','In die Stadt'],a:0},{q:'Wie ist die Wanderung?',o:['Lang','Kurz'],a:0}]}});

window.HAND["25"]=[7187,2532,7165,7195,3101,2311,2616,7121,953,954,469,534,7233,9100,9101,9102,9103];
window.HAND["26"]=[6935,453,402,443,248,409,426,6722,449,208,411,427,165,6038,9104,9105,9106,9107];
