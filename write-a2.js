/* write-a2.js — عناصر قسم الكتابة للمستوى A2، بنفس شكل window.WRITE.
   بيتضاف بعد بلوك A1 (لو موجود) وقبل عناصر A2/B1 القديمة، وidempotent بالـid.
   الصوت: wrt-<id>-p<N>.mp3 و wrt-<id>-model.mp3 زي باقي القسم. */
window.WRITE_A2 = [
{id:'a2-beschwerde', t:'شكوى', de:'Die Beschwerde', lvl:'A2',
 use:'اشتريت شيء وطلع فيها عيب، وعايز تستبدلها أو تسترجع فلوسك.',
 struct:['التحية','ما الذي اشتريته وامتى','العيب','طلب واضح','ميعاد للرد','الخاتمة'],
 phrases:[
  {de:'Ich habe am Montag in Ihrem Geschäft eine Tasche gekauft.', ar:'اشتريت شنطة من محل حضرتكم يوم الاثنين.'},
  {de:'Leider ist der Reißverschluss kaputt.', ar:'للأسف السوستة مكسورة.'},
  {de:'Ich möchte die Tasche umtauschen.', ar:'أريد أستبدل الشنطة.'},
  {de:'Bitte antworten Sie mir bis Freitag.', ar:'أرجو الرد قبل يوم الجمعة.'}],
 model:{lines:['Sehr geehrte Damen und Herren,','ich habe am Montag in Ihrem Geschäft eine Tasche gekauft.','Leider ist der Reißverschluss kaputt.','Ich habe das erst zu Hause gesehen.','Ich möchte die Tasche umtauschen oder mein Geld zurückbekommen.','Bitte antworten Sie mir bis Freitag.','Mit freundlichen Grüßen','Ahmed Tawfik'],
  ar:['حضرات السادة،','اشتريت شنطة من محل حضرتكم يوم الاثنين.','للأسف السوستة مكسورة.','ولاحظت هذا في البيت بعد هكذا.','أريد أستبدل الشنطة أو أسترد فلوسي.','أرجو الرد قبل يوم الجمعة.','مع تحياتي،','أحمد توفيق']},
 task:'اكتب شكوى: اشتريت شيء الأسبوع اللي فات، وطلع فيها عيب، واطلب الاستبدال.',
 tips:['في الشكوى بنقول المشكلة في جملة واضحة، وبعدها الطلب — من غير كلام كتير.','«umtauschen» يعني يستبدل، و«zurückbekommen» يعني يسترجع.']},

{id:'a2-termin', t:'تأجيل ميعاد', de:'Den Termin verschieben', lvl:'A2',
 use:'عندك ميعاد ومحتاج تغيّره، والسبب واضح ومقنع.',
 struct:['التحية','الميعاد الحالي','إنك محتاج تأجله','السبب','اقتراح بديل','شكر وخاتمة'],
 phrases:[
  {de:'Ich habe am Dienstag um 9 Uhr einen Termin bei Ihnen.', ar:'عندي ميعاد عندكم يوم الثلاثاء الساعة ٩.'},
  {de:'Leider muss ich den Termin verschieben.', ar:'للأسف لازم أجّل الميعاد.'},
  {de:'Ich habe an diesem Tag eine Prüfung.', ar:'عندي امتحان في هذا اليوم.'},
  {de:'Passt Ihnen Montag um 10 Uhr?', ar:'يناسب حضرتك الاثنين الساعة ١٠؟'}],
 model:{lines:['Hallo,','ich habe am Dienstag um 9 Uhr einen Termin bei Ihnen.','Leider muss ich den Termin verschieben, weil ich an diesem Tag eine Prüfung habe.','Können wir einen neuen Termin machen?','Passt Ihnen Montag um 10 Uhr?','Vielen Dank und freundliche Grüße','Ahmed'],
  ar:['أهلاً،','عندي ميعاد عندكم يوم الثلاثاء الساعة ٩.','للأسف لازم أجّل الميعاد، لأن عندي امتحان في هذا اليوم.','نقدر نحدد ميعاد جديد؟','يناسب حضرتك الاثنين الساعة ١٠؟','شكراً جزيلاً ومع تحياتي،','أحمد']},
 task:'اكتب للمكتب: عندك ميعاد الثلاثاء، لازم تأجله لأن عندك امتحان، واقترح الاثنين.',
 tips:['بعد «weil» الفعل يذهب إلى الآخر.','«Passt Ihnen …?» أسلوب مؤدب تقترح بيه ميعاد.']},

{id:'a2-nachbar', t:'رسالة للجار', de:'Eine Nachricht an den Nachbarn', lvl:'A2',
 use:'استلمت طرد لجارك، أو أريد تقول له شيء بسيطة في العمارة.',
 struct:['التحية','ما الذي حصل','أين الحاجة','متى يقدر يجي','طلب صغير','الخاتمة'],
 phrases:[
  {de:'Ich habe heute ein Paket für Sie angenommen.', ar:'استلمت اليوم طرد باسم حضرتك.'},
  {de:'Es steht bei mir im Flur.', ar:'هو عندي في الممر.'},
  {de:'Sie können es heute bis 20 Uhr abholen.', ar:'تقدر تستلمه اليوم لحد الساعة ٨ بالليل.'},
  {de:'Bitte klingeln Sie bei mir.', ar:'من فضلك اقرع جرسي.'}],
 model:{lines:['Hallo Herr Weber,','ich habe heute ein Paket für Sie angenommen.','Es steht bei mir im Flur, im dritten Stock.','Sie können es heute bis 20 Uhr abholen.','Bitte klingeln Sie bei mir.','Viele Grüße','Ahmed Tawfik'],
  ar:['أهلاً مستر فيبر،','استلمت اليوم طرد باسم حضرتك.','هو عندي في الطرقة، في الطابق الثالث.','تقدر تستلمه اليوم لحد الساعة ٨.','من فضلك اقرع جرسي.','تحياتي،','أحمد توفيق']},
 task:'اكتب لجارك: استلمت طرد باسمه، وهو عندك، وقول له متى يقدر يجي.',
 tips:['«annehmen» يعني يستلم، و«abholen» يعني يأتي ليأخذ.','لو علاقتك بالجار قريبة، «du» بتخلي الرسالة أدفأ — بس اختار واحد وامشي عليه.']},

{id:'a2-umzug', t:'تغيير العنوان', de:'Die neue Adresse', lvl:'A2',
 use:'انتقلت، ومحتاج تخبر البنك أو أي جهة رسمية بالعنوان الجديد.',
 struct:['التحية','إنك انتقلت','العنوان الجديد','طلب تحديث البيانات','رقم العميل','شكر وخاتمة'],
 phrases:[
  {de:'Ich bin letzte Woche umgezogen.', ar:'انتقلت الأسبوع الماضي.'},
  {de:'Meine neue Adresse ist Schillerstraße 14, 10115 Berlin.', ar:'عنواني الجديد شارع شيللر ١٤، ١٠١١٥ برلين.'},
  {de:'Bitte ändern Sie meine Daten.', ar:'من فضلك عدّلوا بياناتي.'},
  {de:'Meine Kundennummer ist 45821.', ar:'رقم عميلي ٤٥٨٢١.'}],
 model:{lines:['Sehr geehrte Damen und Herren,','ich bin letzte Woche umgezogen.','Meine neue Adresse ist: Schillerstraße 14, 10115 Berlin.','Bitte ändern Sie meine Daten in Ihrem System.','Meine Kundennummer ist 45821.','Vielen Dank','Ahmed Tawfik'],
  ar:['حضرات السادة،','انتقلت الأسبوع الماضي.','عنواني الجديد: شارع شيللر ١٤، ١٠١١٥ برلين.','من فضلكم عدّلوا بياناتي في النظام.','رقم عميلي ٤٥٨٢١.','شكراً جزيلاً،','أحمد توفيق']},
 task:'اكتب للبنك: انتقلت الأسبوع اللي فات، والعنوان الجديد، واطلب تحديث البيانات.',
 tips:['«umgezogen» من «umziehen»، وبتاخد «sein» في الماضي التام.','العنوان في سطر لوحده كي الموظف يلاقيه بسرعة.']},

{id:'a2-reise', t:'حكاية رحلة', de:'Der Reisebericht', lvl:'A2',
 use:'تحكي رحلة حصلت: ذهبت فين، قعدت قد إيه، عملت إيه، وما الذي أعجبك.',
 struct:['التحية','أين ذهبت وامتى','وكم مدة بقائك','أشياء عملتها','رأيك','الخاتمة'],
 phrases:[
  {de:'Letzte Woche bin ich nach Berlin gefahren.', ar:'الأسبوع الماضي سافرت إلى برلين.'},
  {de:'Ich habe dort viel gesehen.', ar:'شفت هناك أشياء كتير.'},
  {de:'Das Wetter war leider schlecht.', ar:'للأسف الجو كان وحش.'},
  {de:'Am besten hat mir das Essen gefallen.', ar:'أكتر شيء عجبتني كانت الأكل.'}],
 model:{lines:['Hallo Sara,','letzte Woche bin ich nach Berlin gefahren.','Ich habe dort drei Tage verbracht und viel gesehen.','Am Samstag habe ich ein Museum besucht.','Das Wetter war leider schlecht, aber die Stadt war toll.','Am besten hat mir das Essen gefallen.','Viele Grüße','Ahmed'],
  ar:['أهلاً سارة،','الأسبوع الماضي سافرت إلى برلين.','قعدت هناك تلات أيام وشفت أشياء كتير.','يوم السبت زرت متحف.','للأسف الجو كان وحش، بس المدينة كانت حلوة.','أكتر شيء عجبتني كانت الأكل.','تحياتي،','أحمد']},
 task:'اكتب عن رحلة: ذهبت فين، قعدت قد إيه، عملت إيه، وما الذي أعجبك أكتر.',
 tips:['أفعال الحركة تأخذ «sein» في الماضي التام: bin gefahren, bin gegangen.','«gefallen» بمعنى يعجب: الحاجة هي اللي بتعجبك، وأنت في حالة المفعول غير المباشر.']},

{id:'a2-kurswechsel', t:'تغيير كورس', de:'Die Bitte um einen anderen Kurs', lvl:'A2',
 use:'الكورس صعب أو غير مناسب، وتريد تغيير مستوى أو موعد — بطلب مؤدب.',
 struct:['التحية','الكورس الحالي','المشكلة','الطلب','الأيام التي تناسبك','شكر وخاتمة'],
 phrases:[
  {de:'Ich besuche seit Oktober den Deutschkurs A2.', ar:'بحضر كورس الألماني A2 من أكتوبر.'},
  {de:'Der Kurs ist im Moment zu schnell für mich.', ar:'الكورس الآن سريع أسرع من طاقتي.'},
  {de:'Könnte ich in einen anderen Kurs wechseln?', ar:'أقدر أغيّر لكورس تاني؟'},
  {de:'Ich habe am Montag und am Mittwoch Zeit.', ar:'عندي وقت يوم الاثنين والأربع.'}],
 model:{lines:['Hallo Frau Klein,','ich besuche seit Oktober den Deutschkurs A2 am Abend.','Der Kurs ist im Moment zu schnell für mich.','Könnte ich in einen anderen Kurs wechseln?','Ich habe am Montag und am Mittwoch Zeit.','Ich wäre Ihnen sehr dankbar.','Viele Grüße','Ahmed Tawfik'],
  ar:['أهلاً مدام كلاين،','بحضر كورس الألماني A2 بالليل من أكتوبر.','الكورس الآن سريع أسرع من طاقتي.','أقدر أغيّر لكورس تاني؟','عندي وقت يوم الاثنين والأربع.','هكون شاكر جداً.','تحياتي،','أحمد توفيق']},
 task:'اكتب للمدرسة: الكورس صعب عليك، أريد تغيّر مستوى أو موعد، وقول الأيام التي تناسبك.',
 tips:['«Könnte ich …?» ألطف من «Kann ich …?» في الطلبات.','«wechseln» يعني يغيّر، و«in einen anderen Kurs» الحالة التي بعدها.']}
];

(function(){
  'use strict';
  function apply(){
    var W=window.WRITE;
    if(!Array.isArray(W) || !window.WRITE_A2) return;
    var have={}; W.forEach(function(x){ if(x&&x.id) have[x.id]=1; });
    var add=window.WRITE_A2.filter(function(x){ return x&&x.id&&!have[x.id]; });
    if(!add.length) return;
    /* بعد بلوك A1، وقبل القديم */
    var at=0;
    while(at<W.length && W[at] && W[at].lvl==='A1') at++;
    window.WRITE = W.slice(0,at).concat(add, W.slice(at));
    window.WRITE_A2_APPLIED = add.length;
  }
  apply();
  if(typeof document!=='undefined' && document.readyState!=='complete' && window.addEventListener){
    window.addEventListener('load', apply);
  }
})();
