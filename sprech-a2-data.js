/* sprech-a2-data.js — الموندليش A2: ست مهام كلام، مستوى A2 (الماضي التام، الأفعال المساعدة، weil/dass).
   نفس شكل sprech-a1-data.js بالظبط، وبيتضاف لنفس القايمة. */
window.SPRECH = window.SPRECH || {};
window.SPRECH.A2 = [
{id:'a2-beruf', t:'اتكلم عن شغلك', de:'Über den Beruf sprechen', lvl:'A2',
 use:'أسئلة عن العمل: ماذا تفعل، ومنذ متى، وماذا تفعل كل يوم، وما الذي يعجبك فيه.',
 phrases:[
  {de:'Ich arbeite seit drei Jahren in einer Firma.', ar:'بشتغل في شركة من تلات سنين.'},
  {de:'Ich bin Techniker.', ar:'أنا فني.'},
  {de:'Ich arbeite von neun bis fünf Uhr.', ar:'بشتغل من ٩ لـ٥.'},
  {de:'Die Arbeit ist anstrengend, aber interessant.', ar:'الشغل متعب، بس مثير للاهتمام.'}],
 items:[
  {q:'Was machen Sie von Beruf?', qar:'تعمل إيه؟', a:'Ich bin Techniker.', aar:'أنا فني.'},
  {q:'Wo arbeiten Sie?', qar:'تعمل فين؟', a:'Ich arbeite in einer Firma in Kairo.', aar:'بشتغل في شركة في القاهرة.'},
  {q:'Seit wann arbeiten Sie dort?', qar:'تعمل هناك من امتى؟', a:'Ich arbeite seit drei Jahren dort.', aar:'بشتغل هناك من تلات سنين.'},
  {q:'Wie sind Ihre Arbeitszeiten?', qar:'مواعيد شغلك إيه؟', a:'Ich arbeite von neun bis fünf Uhr.', aar:'بشتغل من ٩ لـ٥.'},
  {q:'Was gefällt Ihnen an Ihrer Arbeit?', qar:'ما الذي عاجبك في شغلك؟', a:'Die Arbeit ist anstrengend, aber ich lerne jeden Tag etwas Neues.', aar:'الشغل متعب، بس أتعلم كل يوم شيء جديدة.'}]},

{id:'a2-termin', t:'حجز ميعاد في التليفون', de:'Einen Termin am Telefon', lvl:'A2',
 use:'مكالمة قصيرة مع عيادة أو مكتب: اسمك، السبب، وامتى يناسبك.',
 phrases:[
  {de:'Ich möchte einen Termin machen.', ar:'أريد أحجز ميعاد.'},
  {de:'Ich habe seit zwei Tagen Kopfschmerzen.', ar:'عندي صداع من يومين.'},
  {de:'Am Dienstag um 10 Uhr passt es mir gut.', ar:'الثلاثاء الساعة ١٠ يناسبني.'},
  {de:'Soll ich meine Versichertenkarte mitbringen?', ar:'أجيب كارت التأمين؟'}],
 items:[
  {q:'Praxis Dr. Schmidt, was kann ich für Sie tun?', qar:'عيادة د. شميدت، أقدر أساعدك في إيه؟', a:'Guten Tag, ich möchte einen Termin machen.', aar:'نهارك سعيد، أريد أحجز ميعاد.'},
  {q:'Was fehlt Ihnen?', qar:'ما الذي تعبان فيه؟', a:'Ich habe seit zwei Tagen Kopfschmerzen.', aar:'عندي صداع من يومين.'},
  {q:'Wann passt es Ihnen?', qar:'متى يناسبك؟', a:'Am Dienstag um 10 Uhr passt es mir gut.', aar:'الثلاثاء الساعة ١٠ يناسبني.'},
  {q:'Sind Sie bei uns schon Patient?', qar:'أنت مريض عندنا قبل كده؟', a:'Nein, ich bin zum ersten Mal hier.', aar:'لأ، أنا أول مرة هنا.'},
  {q:'Bringen Sie bitte Ihre Versichertenkarte mit.', qar:'من فضلك جيب كارت التأمين معك.', a:'Ja, natürlich. Soll ich sonst noch etwas mitbringen?', aar:'أيوه طبعاً. أجيب شيء تانية؟'}]},

{id:'a2-reklamation', t:'إرجاع شيء للمحل', de:'Etwas umtauschen', lvl:'A2',
 use:'اشتريت شيء وفيها عيب، وعايز تستبدلها. الجمل هذه بتتقال في المحل نفسه.',
 phrases:[
  {de:'Ich habe diese Jacke gestern gekauft.', ar:'اشتريت الجاكيت هذه أمس.'},
  {de:'Der Reißverschluss ist kaputt.', ar:'السوستة مكسورة.'},
  {de:'Kann ich sie umtauschen?', ar:'أقدر أستبدلها؟'},
  {de:'Haben Sie den Kassenbon?', ar:'معك الفاتورة؟'}],
 items:[
  {q:'Guten Tag, kann ich Ihnen helfen?', qar:'نهارك سعيد، أقدر أساعدك؟', a:'Ja, ich habe ein Problem mit dieser Jacke.', aar:'أيوه، عندي مشكلة في هذه الجاكيت.'},
  {q:'Was ist denn das Problem?', qar:'ما المشكلة؟', a:'Ich habe sie gestern gekauft, und der Reißverschluss ist kaputt.', aar:'اشتريتها امبارح، والسوستة مكسورة.'},
  {q:'Haben Sie den Kassenbon?', qar:'معك الفاتورة؟', a:'Ja, hier ist der Kassenbon.', aar:'أيوه، هذه الفاتورة.'},
  {q:'Möchten Sie umtauschen oder das Geld zurück?', qar:'أريد تستبدلها ولا ترجع فلوسك؟', a:'Ich möchte sie umtauschen, bitte.', aar:'أريد أستبدلها لو سمحت.'},
  {q:'Leider haben wir die Jacke nicht mehr in Ihrer Größe.', qar:'للأسف الجاكيت غير موجودة بمقاسك.', a:'Dann möchte ich bitte das Geld zurück.', aar:'يبقى أريد فلوسي ترجع لو سمحت.'}]},

{id:'a2-weg', t:'اوصف الطريق', de:'Den Weg beschreiben', lvl:'A2',
 use:'حد بيسألك على عنوان، أو أنت تسأل. الجمل هذه تعمل في الشارع وفي المحطة.',
 phrases:[
  {de:'Entschuldigung, wie komme ich zum Bahnhof?', ar:'لو سمحت، أروح المحطة إزاي؟'},
  {de:'Gehen Sie geradeaus und dann links.', ar:'امشي على طول وبعدها شمال.'},
  {de:'Nehmen Sie die Linie 5.', ar:'خذ خط ٥.'},
  {de:'Es sind etwa zehn Minuten zu Fuß.', ar:'حوالي ١٠ دقايق مشي.'}],
 items:[
  {q:'Entschuldigung, wie komme ich zum Bahnhof?', qar:'لو سمحت، أروح المحطة إزاي؟', a:'Gehen Sie hier geradeaus, dann die zweite Straße links.', aar:'امشي من هنا على طول، وبعدها آخر شارع شمال.'},
  {q:'Ist es weit?', qar:'بعيد؟', a:'Nein, es sind etwa zehn Minuten zu Fuß.', aar:'لأ، حوالي ١٠ دقايق مشي.'},
  {q:'Kann ich auch mit dem Bus fahren?', qar:'أقدر أروح بالباص كمان؟', a:'Ja, nehmen Sie die Linie 5 bis zur Haltestelle Marktplatz.', aar:'أيوه، خذ خط ٥ لحد محطة السوق.'},
  {q:'Wo ist die Haltestelle?', qar:'المحطة فين؟', a:'Die Haltestelle ist direkt vor der Apotheke.', aar:'المحطة قدام الصيدلية على طول.'},
  {q:'Vielen Dank für Ihre Hilfe!', qar:'شكراً جزيلاً على مساعدتك!', a:'Gern geschehen. Gute Reise!', aar:'العفو. رحلة سعيدة!'}]},

{id:'a2-wochenende', t:'حكاية الويك إند', de:'Das Wochenende erzählen', lvl:'A2',
 use:'يُطلب منك أن تحكي شيئًا حدث: أين ذهبت، وماذا فعلت، ومع مَن — بالماضي التام.',
 phrases:[
  {de:'Am Samstag bin ich zu Hause geblieben.', ar:'يوم السبت قعدت في البيت.'},
  {de:'Ich habe meine Familie besucht.', ar:'زرت عائلتي.'},
  {de:'Wir haben zusammen gegessen.', ar:'أكلنا مع بعض.'},
  {de:'Am Sonntag habe ich nichts gemacht.', ar:'يوم الحد لم أفعل شيء.'}],
 items:[
  {q:'Was haben Sie am Wochenende gemacht?', qar:'ماذا فعلت في الويك إند؟', a:'Am Samstag habe ich meine Familie besucht.', aar:'يوم السبت زرت عائلتي.'},
  {q:'Sind Sie zu Hause geblieben?', qar:'قعدت في البيت؟', a:'Nein, ich bin zu meinen Eltern gefahren.', aar:'لأ، ذهبت عند أهلي.'},
  {q:'Was haben Sie gegessen?', qar:'أكلت إيه؟', a:'Wir haben zusammen gekocht und viel gegessen.', aar:'طبخنا مع بعض وأكلنا كتير.'},
  {q:'Und am Sonntag?', qar:'ويوم الحد؟', a:'Am Sonntag habe ich nichts gemacht. Ich war müde.', aar:'يوم الحد لم أفعل شيء. كنت تعبان.'},
  {q:'Haben Sie Deutsch gelernt?', qar:'ذاكرت ألماني؟', a:'Ja, ich habe eine Stunde Deutsch gelernt.', aar:'أيوه، ذاكرت ألماني ساعة.'}]},

{id:'a2-reise-planen', t:'خطط لسفرة مع حد', de:'Eine Reise planen', lvl:'A2',
 use:'آخر جزء في الامتحان A2: تتفقوا على سفرة — فين، امتى، إزاي، وبكام.',
 phrases:[
  {de:'Wollen wir im Sommer nach Berlin fahren?', ar:'تحب نسافر برلين في الصيف؟'},
  {de:'Wie fahren wir — mit dem Zug oder mit dem Auto?', ar:'كيف نسافر — بالقطر ولا بالعربية؟'},
  {de:'Das ist mir zu teuer.', ar:'هذا غالي عليّا.'},
  {de:'Dann buchen wir lieber früher.', ar:'يبقى نحجز بدري أحسن.'}],
 items:[
  {q:'Wohin wollen wir fahren?', qar:'نسافر فين؟', a:'Wollen wir im Sommer nach Berlin fahren?', aar:'تحب نسافر برلين في الصيف؟'},
  {q:'Wann haben Sie Zeit?', qar:'عندك وقت امتى؟', a:'Ich habe im August zwei Wochen Zeit.', aar:'عندي أسبوعين في أغسطس.'},
  {q:'Wie fahren wir?', qar:'نسافر إزاي؟', a:'Mit dem Zug, das ist schneller.', aar:'بالقطر، هذا أسرع.'},
  {q:'Und wo schlafen wir?', qar:'وننام فين؟', a:'Wir können in einer Jugendherberge schlafen.', aar:'يمكننا أن ننام في بيت شباب.'},
  {q:'Ist das nicht zu teuer?', qar:'أليس هذا غاليًا؟', a:'Es geht. Wenn wir früh buchen, ist es billiger.', aar:'معقول. لو حجزنا بدري يبقى أرخص.'}]}
];
