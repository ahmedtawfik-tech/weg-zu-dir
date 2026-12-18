/* horen-data-4.js — أربع حوارات B1 مكتوبة عندنا، بتختبر مهارات مش مفردات:
   مكالمة لمكتب، شكوى عند الدكتور باختلاف مؤدب، حد بيتكلم بسرعة، ومتابعة تقديم.
   كل واحد ٦ سطور وسؤالين. */
window.HOREN = (window.HOREN || []).concat([
{id:'horen-b1-7', lvl:'B1', t:'مكالمة لمكتب', de:'Ein Anruf beim Bürgeramt',
 lines:[
  {who:'Mitarbeiterin', de:'Bürgeramt, guten Morgen. Was kann ich für Sie tun?', ar:'مكتب الشؤون المدنية، صباح الخير. أقدر أن أساعدك في ماذا؟'},
  {who:'Ahmed', de:'Guten Morgen. Ich möchte mit Frau Neumann sprechen, bitte.', ar:'صباح الخير. أريد أن أتكلم مع مدام نويمان من فضلك.'},
  {who:'Mitarbeiterin', de:'Frau Neumann ist heute nicht da. Worum geht es denn?', ar:'مدام نويمان غير موجودة اليوم. الموضوع بخصوص ماذا؟'},
  {who:'Ahmed', de:'Ich habe mich vor drei Wochen angemeldet und noch keine Bestätigung bekommen.', ar:'أنا سجلت عنواني من تلات أسابيع ولسه مجاني تأكيد.'},
  {who:'Mitarbeiterin', de:'Dann verbinde ich Sie mit meinem Kollegen. Können Sie kurz warten?', ar:'يبقى أحولك لزميلي. تقدر تستنى لحظة؟'},
  {who:'Ahmed', de:'Ja, natürlich. Danke schön.', ar:'أيوه طبعاً. شكراً جزيلاً.'}],
 quiz:[
  {q:'Wen möchte Ahmed sprechen?', qar:'أحمد يريد أن يتكلم مع من؟', say:'Ich möchte mit Frau Neumann sprechen, bitte.', opts:['Frau Neumann','Herrn Neumann','Den Kollegen'], a:0},
  {q:'Warum ruft Ahmed an?', qar:'أحمد يتصل لماذا؟', say:'Ich habe mich vor drei Wochen angemeldet und noch keine Bestätigung bekommen.', opts:['Er möchte einen Termin','Er hat keine Bestätigung bekommen','Er zieht um'], a:1}]},

{id:'horen-b1-8', lvl:'B1', t:'عند الدكتور: اعتراض مؤدب', de:'Beim Arzt: höflich widersprechen',
 lines:[
  {who:'Ärztin', de:'Sie haben Rückenschmerzen? Seit wann?', ar:'هل لديك وجع في ظهرك؟ منذ متى؟'},
  {who:'Ahmed', de:'Seit etwa zwei Wochen. Ich sitze den ganzen Tag am Computer.', ar:'من حوالي أسبوعين. أقعد اليوم كله على الكمبيوتر.'},
  {who:'Ärztin', de:'Dann verschreibe ich Ihnen Tabletten. Nehmen Sie sie jeden Tag.', ar:'يبقى هكتب لك حبوب. خدها كل يوم.'},
  {who:'Ahmed', de:'Entschuldigung, ich bin nicht sicher, ob Tabletten die beste Lösung sind. Ich möchte lieber etwas für den Rücken tun.', ar:'آسف، لست متأكدًا أن الحبوب أفضل حل. أنا أفضّل أن أعمل شيئًا لظهري.'},
  {who:'Ärztin', de:'Das verstehe ich. Ich kann Ihnen Krankengymnastik verschreiben.', ar:'أنا فاهم. أقدر أكتب لك علاج طبيعي.'},
  {who:'Ahmed', de:'Das wäre gut. Vielen Dank, dass Sie mir zuhören.', ar:'هذا سيكون جيدًا. شكرًا لأنك تسمعني.'}],
 quiz:[
  {q:'Was schlägt der Arzt zuerst vor?', qar:'الطبيب يقترح ماذا أولًا؟', say:'Dann verschreibe ich Ihnen Tabletten.', opts:['Tabletten','Krankengymnastik','Eine Operation'], a:0},
  {q:'Was möchte Ahmed lieber?', qar:'أحمد يفضّل ماذا؟', say:'Ich möchte lieber etwas für den Rücken tun.', opts:['Mehr Tabletten','Etwas für den Rücken tun','Zu Hause bleiben'], a:1}]},

{id:'horen-b1-9', lvl:'B1', t:'حين يتكلم أحد بسرعة', de:'Wenn jemand zu schnell spricht',
 lines:[
  {who:'Beamter', de:'Ihr Antrag ist eingegangen, aber die Unterlagen sind unvollständig, und zwar fehlt die Bescheinigung über die Krankenversicherung sowie eine Kopie des Mietvertrags.', ar:'طلبك وصل، بس الأوراق ناقصة: شهادة التأمين الصحي وصورة من عقد الإيجار.'},
  {who:'Ahmed', de:'Entschuldigung, könnten Sie das bitte etwas langsamer wiederholen?', ar:'عذرًا، هل يمكنك الإعادة بتمهل قليلًا من فضلك؟'},
  {who:'Beamter', de:'Ja, gern. Es fehlen zwei Dinge: die Krankenversicherung und der Mietvertrag.', ar:'أيوه، بكل سرور. ناقص حاجتين: التأمين الصحي وعقد الإيجار.'},
  {who:'Ahmed', de:'Jetzt habe ich es verstanden. Ich brauche also die Krankenversicherung und eine Kopie vom Mietvertrag, richtig?', ar:'الآن فهمت. أي أني أحتاج التأمين الصحي وصورة عقد الإيجار، صحيح؟'},
  {who:'Beamter', de:'Genau. Bringen Sie die Papiere bis Freitag mit.', ar:'بالضبط. هات الأوراق قبل الجمعة.'},
  {who:'Ahmed', de:'Gut, bis Freitag. Vielen Dank für Ihre Geduld.', ar:'تمام، قبل الجمعة. شكراً على صبرك.'}],
 quiz:[
  {q:'Was fehlt in Ahmeds Antrag?', qar:'ما الناقص في طلب أحمد؟', say:'Es fehlen zwei Dinge: die Krankenversicherung und der Mietvertrag.', opts:['Pass und Foto','Krankenversicherung und Mietvertrag','Ein Formular'], a:1},
  {q:'Wie wiederholt Ahmed, was er verstanden hat?', qar:'أحمد يعيد ماذا مما فهمه؟', say:'Ich brauche also die Krankenversicherung und eine Kopie vom Mietvertrag, richtig?', opts:['Er fragt nach einem Termin','Er wiederholt die zwei Papiere und fragt, ob es stimmt','Er sagt nichts'], a:1}]},

{id:'horen-b1-10', lvl:'B1', t:'متابعة تقديم', de:'Nachfrage zur Bewerbung',
 lines:[
  {who:'Ahmed', de:'Guten Tag. Ich rufe wegen meiner Bewerbung als Mechatroniker an.', ar:'نهارك سعيد. بتصل بخصوص تقديمي لوظيفة ميكاترونيكر.'},
  {who:'Firma', de:'Wie ist Ihr Name, bitte?', ar:'اسمك ماذا من فضلك؟'},
  {who:'Ahmed', de:'Ahmed Tawfik. Ich habe die Unterlagen vor zwei Wochen geschickt.', ar:'أحمد توفيق. بعتت الأوراق من أسبوعين.'},
  {who:'Firma', de:'Moment, ich schaue nach. Ja, Ihre Bewerbung ist da. Wir laden Sie nächste Woche zum Gespräch ein.', ar:'لحظة، هبص. أيوه، طلبك وصل. هنعزمك على مقابلة الأسبوع الجاي.'},
  {who:'Ahmed', de:'Das freut mich. Ist es möglich, vorher einen Tag in der Werkstatt mitzumachen?', ar:'هذا يفرحني. هل يمكن قبلها أن أعمل يومًا في الورشة؟'},
  {who:'Firma', de:'Das können wir gern besprechen. Ich schicke Ihnen eine E-Mail mit den Terminen.', ar:'نستطيع أن نتكلم في هذا. سأرسل لك إيميلًا بالمواعيد.'}],
 quiz:[
  {q:'Was erfährt Ahmed am Telefon?', qar:'أحمد عرف ماذا في التليفون؟', say:'Wir laden Sie nächste Woche zum Gespräch ein.', opts:['Er ist abgelehnt','Er ist zum Gespräch eingeladen','Er muss noch warten'], a:1},
  {q:'Was bittet Ahmed zusätzlich?', qar:'أحمد طلب ماذا كذلك؟', say:'Ist es möglich, vorher einen Tag in der Werkstatt mitzumachen?', opts:['Mehr Gehalt','Einen Tag in der Werkstatt','Eine Wohnung'], a:1}]}
]);
