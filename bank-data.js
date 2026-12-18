/* bank-data.js — بنك الأسئلة: ٦٠ سؤال جديد (١٨ A1، ٢١ A2، ٢١ B1) مش موجودين في كروت الأجزاء الرسمية.
   كل سؤال بترجمته، والإجابة بنموذج وترجمتها. الصوت للإجابات بس: sprech/<id>-a<N>.mp3.
   audioMode:'answers' — يعني زرار سمع السؤال مش هيظهر. */
window.SPRECH = window.SPRECH || {};
['A1','A2','B1'].forEach(function(k){ window.SPRECH[k]=window.SPRECH[k]||[]; });

window.SPRECH.A1.push(
{id:'bank-a1', t:'بنك أسئلة A1', de:'Fragenbank A1', lvl:'A1', bank:1, audioMode:'answers',
 use:'أسئلة كثيرة تُسأل في A1 وليست في الأجزاء الرسمية. كل سؤال مع ترجمته، والإجابة بنموذج. اسمع النموذج، ثم سجّل إجابتك.',
 items:[
  {theme:'العيلة', q:'Was machen Ihre Eltern?', qar:'أبوك وأمك ماذا يعملان؟', a:'Mein Vater arbeitet in einer Firma und meine Mutter ist Hausfrau.', aar:'أبي يعمل في شركة وأمي ربة منزل.'},
  {theme:'العيلة', q:'Besuchen Sie oft Ihre Familie?', qar:'تزور عائلتك كثيرًا؟', a:'Ja, ich besuche meine Familie jedes Wochenende.', aar:'أيوه، بزور عيلتي كل ويك إند.'},
  {theme:'السكن', q:'Haben Sie ein eigenes Zimmer?', qar:'عندك غرفة وحدك؟', a:'Ja, mein Zimmer ist klein, aber gemütlich.', aar:'أيوه، أوضتي صغيرة بس مريحة.'},
  {theme:'السكن', q:'Wo ist die Küche?', qar:'المطبخ أين؟', a:'Die Küche ist neben dem Wohnzimmer.', aar:'المطبخ جنب أوضة المعيشة.'},
  {theme:'الأكل', q:'Was trinken Sie zum Frühstück?', qar:'تشرب ماذا في الفطور؟', a:'Ich trinke Tee oder Kaffee.', aar:'أشرب شايًا أو قهوة.'},
  {theme:'اللبس', q:'Welche Größe haben Sie?', qar:'مقاسك ماذا؟', a:'Ich trage Größe M.', aar:'بلبس مقاس M.'},
  {theme:'اللبس', q:'Welche Farbe mögen Sie?', qar:'تحب أي لون؟', a:'Ich mag Blau und Schwarz.', aar:'أحب الأزرق والأسود.'},
  {theme:'التعلم', q:'Was lernen Sie?', qar:'تتعلم ماذا؟', a:'Ich lerne Deutsch.', aar:'بتعلم ألماني.'},
  {theme:'التعلم', q:'Wie lernen Sie neue Wörter?', qar:'تتعلم الكلمات الجديدة كيف؟', a:'Ich schreibe die Wörter auf und wiederhole sie.', aar:'أكتب الكلمات وأراجعها.'},
  {theme:'السفر', q:'Reisen Sie gern?', qar:'تحب أن تسافر؟', a:'Ja, ich reise gern.', aar:'نعم، أحب أن أسافر.'},
  {theme:'السفر', q:'Haben Sie einen Führerschein?', qar:'عندك رخصة قيادة؟', a:'Nein, noch nicht.', aar:'لا، ليس بعد.'},
  {theme:'الصحة', q:'Was fehlt Ihnen?', qar:'ما الذي يؤلمك؟', a:'Ich habe Kopfschmerzen.', aar:'عندي صداع.'},
  {theme:'المواعيد', q:'Können wir einen Termin machen?', qar:'نستطيع أن نحدد موعدًا؟', a:'Ja, gern. Um zehn Uhr?', aar:'أيوه، بكل سرور. الساعة ١٠؟'},
  {theme:'المواعيد', q:'Wann haben Sie Zeit?', qar:'عندك وقت متى؟', a:'Am Samstag habe ich Zeit.', aar:'السبت عندي وقت.'},
  {theme:'وقت الفراغ', q:'Sehen Sie gern Filme?', qar:'تحب أن تتفرج على أفلام؟', a:'Ja, besonders historische Filme.', aar:'أيوه، خصوصاً الأفلام التاريخية.'},
  {theme:'وقت الفراغ', q:'Treiben Sie Sport?', qar:'تمارس رياضة؟', a:'Ja, ich gehe manchmal spazieren.', aar:'أيوه، بتمشى أحياناً.'},
  {theme:'التسوق', q:'Wo kaufen Sie Lebensmittel?', qar:'بتشتري الأكل منين؟', a:'Ich kaufe Lebensmittel im Supermarkt.', aar:'بشتري الأكل من السوبر ماركت.'}]}
);

window.SPRECH.A2.push(
{id:'bank-a2', t:'بنك أسئلة A2', de:'Fragenbank A2', lvl:'A2', bank:1, audioMode:'answers',
 use:'أسئلة A2 التي تطلب رأيًا وتجربة، لا معلومة. والإجابة هنا أطول، وفيها سبب أو مثال.',
 items:[
  {theme:'تجارب', q:'Wie hat sich Ihr Alltag in den letzten Jahren verändert?', qar:'كيف تغير يومك في السنين الأخيرة؟', a:'Früher hatte ich mehr Freizeit. Jetzt lerne ich viel und plane meine Zukunft.', aar:'في الماضي كان عندي وقت فراغ أكثر. والآن أتعلم كثيرًا وأخطط لمستقبلي.'},
  {theme:'تجارب', q:'Welche wichtige Entscheidung haben Sie getroffen?', qar:'ما أهم قرار اتخذته؟', a:'Ich habe entschieden, Deutsch zu lernen, weil ich neue Chancen haben möchte.', aar:'قررت أن أتعلم الألمانية، لأني أريد فرصًا جديدة.'},
  {theme:'الشغل', q:'Was ist Ihnen bei der Arbeit wichtig?', qar:'ما المهم لك في العمل؟', a:'Ein gutes Team, Respekt und klare Aufgaben sind mir wichtig.', aar:'فريق جيد واحترام ومهام واضحة — هذه المهمة عندي.'},
  {theme:'الشغل', q:'Möchten Sie später im Ausland arbeiten? Warum?', qar:'تريد أن تعمل في الخارج بعد ذلك؟ لماذا؟', a:'Ja, ich möchte internationale Erfahrungen sammeln und meine Sprachkenntnisse verbessern.', aar:'نعم، أريد أن أجمع خبرة دولية وأحسّن لغتي.'},
  {theme:'الشغل', q:'Wie sieht Ihr idealer Arbeitsplatz aus?', qar:'مكان عملك المثالي شكله كيف؟', a:'Mein idealer Arbeitsplatz ist freundlich, sauber und gut organisiert.', aar:'مكان شغلي المثالي ودود ونضيف ومنظم.'},
  {theme:'السكن', q:'Was gefällt Ihnen an Ihrer Wohnung?', qar:'ما الذي يعجبك في شقتك؟', a:'Mir gefällt, dass sie ruhig liegt und die Geschäfte in der Nähe sind.', aar:'عاجبني إنها هادية والمحلات قريبة.'},
  {theme:'السكن', q:'Was würden Sie in Ihrer Wohnung ändern?', qar:'ستغيّر ماذا في شقتك؟', a:'Ich würde ein größeres Arbeitszimmer einrichten.', aar:'سأجهز غرفة عمل أكبر.'},
  {theme:'السكن', q:'Wie ist Ihre Nachbarschaft?', qar:'منطقتك شكلها كيف؟', a:'Die Nachbarn sind freundlich, und es gibt viele Geschäfte.', aar:'الجيران طيبون وفيه محلات كثيرة.'},
  {theme:'السفر', q:'Erzählen Sie von Ihrem letzten Urlaub.', qar:'احكيلي عن آخر أجازة ليك.', a:'Ich war mit meiner Familie am Meer. Wir haben uns erholt und viele Fotos gemacht.', aar:'كنت مع عائلتي على البحر. ارتحنا وصورنا صورًا كثيرة.'},
  {theme:'السفر', q:'Was nehmen Sie auf eine Reise mit?', qar:'تأخذ ماذا معك في السفر؟', a:'Ich nehme Kleidung, meinen Pass, Geld und mein Handy mit.', aar:'آخذ ثيابًا وجواز سفري ونقودًا وموبايلي.'},
  {theme:'السفر', q:'Reisen Sie lieber allein oder mit anderen?', qar:'تفضل تسافر لوحدك ولا مع حد؟', a:'Ich reise lieber mit meiner Familie oder mit Freunden, weil es mehr Spaß macht.', aar:'أفضل أن أسافر مع عائلتي أو أصحابي، لأن هذا أكثر متعة.'},
  {theme:'الصحة', q:'Was tun Sie für Ihre Gesundheit?', qar:'ماذا تفعل لصحتك؟', a:'Ich trinke genug Wasser, schlafe regelmäßig und gehe spazieren.', aar:'أشرب مياهًا كافية وأنام بانتظام وأتمشى.'},
  {theme:'الصحة', q:'Warum ist Sport wichtig?', qar:'لماذا الرياضة مهمة؟', a:'Sport hält den Körper fit und hilft gegen Stress.', aar:'الرياضة بتخلي الجسم لائق وبتساعد على التوتر.'},
  {theme:'الموبايل', q:'Wie oft benutzen Sie Ihr Handy?', qar:'تستخدم موبايلك كم من الوقت؟', a:'Ich benutze es täglich, aber ich versuche, nicht zu viel Zeit damit zu verbringen.', aar:'أستخدمه كل يوم، لكني أحاول ألا أقضي وقتًا كثيرًا عليه.'},
  {theme:'الإنترنت', q:'Welche Vorteile hat das Internet?', qar:'ما مزايا الإنترنت؟', a:'Man kann schnell Informationen finden und mit Menschen kommunizieren.', aar:'الواحد يلاقي معلومات بسرعة ويتواصل مع الناس.'},
  {theme:'الإنترنت', q:'Welche Nachteile haben soziale Medien?', qar:'ما عيوب السوشيال ميديا؟', a:'Man verliert manchmal viel Zeit und vergleicht sich mit anderen.', aar:'أحيانًا يضيع المرء وقتًا كثيرًا ويقارن نفسه بالناس.'},
  {theme:'الدعوات', q:'Möchten Sie am Samstag zu meiner Party kommen?', qar:'تحب تيجي حفلتي السبت؟', a:'Sehr gern. Um wie viel Uhr beginnt die Party?', aar:'بكل سرور. الحفلة تبدأ الساعة كم؟'},
  {theme:'المواعيد', q:'Können wir den Termin verschieben?', qar:'نقدر نأجل الميعاد؟', a:'Ja, natürlich. Passt Ihnen Sonntagvormittag?', aar:'أيوه طبعاً. يناسبك صباح الحد؟'},
  {theme:'المقارنة', q:'Leben Sie lieber in der Stadt oder auf dem Land?', qar:'تفضل تعيش في المدينة ولا الريف؟', a:'Ich lebe lieber in der Stadt, weil es dort mehr Arbeitsplätze und Verkehrsmittel gibt.', aar:'أفضل المدينة، لأن فيها فرص عمل ومواصلات أكثر.'},
  {theme:'المقارنة', q:'Kaufen Sie lieber online oder im Geschäft?', qar:'تفضل تشتري أونلاين ولا من المحل؟', a:'Ich kaufe lieber im Geschäft, weil ich die Produkte vorher sehen kann.', aar:'أفضل المحل، لأني أقدر أشوف الحاجة قبل ما أشتري.'},
  {theme:'المقارنة', q:'Was ist besser: Bus oder Auto?', qar:'ما الأفضل: الباص أم السيارة؟', a:'Der Bus ist günstiger, aber mit dem Auto ist man flexibler.', aar:'الباص أرخص، بس بالعربية الواحد أسهل في الحركة.'}]}
);

window.SPRECH.B1.push(
{id:'bank-b1', t:'بنك أسئلة B1', de:'Fragenbank B1', lvl:'B1', bank:1, audioMode:'answers',
 use:'أسئلة رأي B1: لازم موقف واضح وسبب ومثال. الإجابات هنا نماذج — اسمعها وبعدها قول رأيك بكلماتك.',
 items:[
  {theme:'الرأي', q:'Was ist Ihrer Meinung nach wichtiger: Geld oder Freizeit?', qar:'ما الأهم في رأيك: النقود أم وقت الفراغ؟', a:'Meiner Meinung nach ist beides wichtig. Geld gibt Sicherheit, aber Freizeit ist notwendig, um gesund und zufrieden zu bleiben.', aar:'في رأيي الاثنان مهمان. النقود تعطي أمانًا، لكن وقت الفراغ ضروري للصحة والرضا.'},
  {theme:'الرأي', q:'Welche Vorteile hat das Leben in einer Großstadt?', qar:'ما مزايا العيش في مدينة كبيرة؟', a:'Ein großer Vorteil ist, dass es viele Arbeitsplätze, Schulen und kulturelle Angebote gibt. Allerdings ist das Leben oft teuer und laut.', aar:'ميزة كبيرة أن فيه فرص عمل ومدارس وأنشطة ثقافية كثيرة. لكن الحياة غالبًا غالية وصاخبة.'},
  {theme:'الرأي', q:'Sollten Kinder früh ein Handy bekommen?', qar:'الأطفال لازم ياخدوا موبايل بدري؟', a:'Ich finde, Kinder sollten erst dann ein eigenes Handy bekommen, wenn sie verantwortungsvoll damit umgehen können.', aar:'أنا شايف إن الأطفال ياخدوا موبايل لما يقدروا يستخدموه بمسؤولية.'},
  {theme:'الشغل', q:'Was ist wichtiger: ein gutes Gehalt oder ein gutes Arbeitsklima?', qar:'ما الأهم: راتب جيد أم بيئة عمل جيدة؟', a:'Für mich ist das Arbeitsklima sehr wichtig. Natürlich muss das Gehalt fair sein, aber Respekt und Zusammenarbeit machen den Alltag besser.', aar:'بالنسبة ليّ بيئة الشغل مهمة جداً. طبعاً الراتب لازم يكون عادل، بس الاحترام والتعاون بيحسنوا اليوم.'},
  {theme:'الشغل', q:'Welche Eigenschaften sollte ein guter Chef haben?', qar:'ما صفات المدير الجيد؟', a:'Ein guter Chef sollte fair, zuverlässig und kommunikativ sein. Außerdem sollte er seinem Team zuhören.', aar:'المدير الكويس لازم يكون عادل وموثوق وبيتواصل. وكمان يسمع فريقه.'},
  {theme:'الشغل', q:'Arbeiten Sie lieber im Team oder allein?', qar:'تفضل تشتغل في فريق ولا لوحدك؟', a:'Ich arbeite gern im Team, weil man Ideen austauschen und voneinander lernen kann. Bei konzentrierten Aufgaben arbeite ich aber lieber allein.', aar:'أحب العمل في فريق، لأننا نتبادل أفكارًا ونتعلم من بعضنا. لكن في المهام التي تحتاج تركيزًا أفضل أن أعمل وحدي.'},
  {theme:'البيئة', q:'Was können wir für die Umwelt tun?', qar:'ماذا نفعل للبيئة؟', a:'Wir können Müll trennen, weniger Plastik benutzen und öfter öffentliche Verkehrsmittel nehmen.', aar:'نستطيع أن نفرز القمامة ونقلل البلاستيك ونستخدم المواصلات العامة أكثر.'},
  {theme:'البيئة', q:'Sollte man mehr Fahrrad fahren?', qar:'لا بد أن نركب الدراجة أكثر؟', a:'Ja, denn Fahrradfahren ist gesund und verursacht keine Abgase. Allerdings braucht man sichere Radwege.', aar:'أيوه، لأن ركوب الدراجة صحي ومابيطلعش عوادم. بس محتاجين مسارات آمنة.'},
  {theme:'البيئة', q:'Wie kann man Energie sparen?', qar:'نوفر الطاقة كيف؟', a:'Man sollte das Licht ausschalten, wenn man einen Raum verlässt, und energiesparende Geräte benutzen.', aar:'لازم نطفي النور لما نسيب الأوضة ونستخدم أجهزة موفرة للطاقة.'},
  {theme:'التعليم', q:'Warum ist es sinnvoll, Fremdsprachen zu lernen?', qar:'لماذا مفيد أن نتعلم لغات؟', a:'Fremdsprachen helfen beim Reisen, im Beruf und beim Kennenlernen anderer Kulturen.', aar:'اللغات بتساعد في السفر والشغل والتعرف على ثقافات تانية.'},
  {theme:'التعليم', q:'Lernen Sie lieber online oder in einem Kurs?', qar:'تفضل تتعلم أونلاين ولا في كورس؟', a:'Online zu lernen ist flexibel. Ein Kurs bietet aber direkten Kontakt und die Möglichkeit, sofort Fragen zu stellen.', aar:'التعلم أونلاين مرن. بس الكورس بيدي تواصل مباشر وإمكانية تسأل على طول.'},
  {theme:'التعليم', q:'Was macht einen guten Lehrer aus?', qar:'ما الذي يجعل المدرس جيدًا؟', a:'Ein guter Lehrer erklärt verständlich, motiviert die Lernenden und gibt hilfreiches Feedback.', aar:'المدرس الجيد يشرح بوضوح ويحفز الطلبة ويعطي ملاحظات مفيدة.'},
  {theme:'الصحة', q:'Wie kann man Stress reduzieren?', qar:'نقلل التوتر كيف؟', a:'Man kann Pausen machen, Sport treiben und die Aufgaben gut organisieren. Außerdem hilft es, mit Freunden zu sprechen.', aar:'نستطيع أن نأخذ راحات ونعمل رياضة وننظم المهام. وكذلك الكلام مع الأصحاب يساعد.'},
  {theme:'الصحة', q:'Sollte man jeden Tag Sport treiben?', qar:'لازم نعمل رياضة كل يوم؟', a:'Regelmäßige Bewegung ist wichtig. Es muss aber nicht jeden Tag intensives Training sein; Spaziergänge sind auch hilfreich.', aar:'الحركة المنتظمة مهمة. لكن لا حاجة إلى تدريب شديد كل يوم؛ المشي كذلك مفيد.'},
  {theme:'الصحة', q:'Was bedeutet für Sie ein gesundes Leben?', qar:'ما معنى حياة صحية عندك؟', a:'Für mich bedeutet das ausgewogene Ernährung, ausreichend Schlaf, Bewegung und gute soziale Kontakte.', aar:'بالنسبة لي يعني أكلًا متوازنًا ونومًا كافيًا وحركة وعلاقات جيدة.'},
  {theme:'الإعلام', q:'Machen soziale Medien das Leben besser?', qar:'السوشيال ميديا بتحسن الحياة؟', a:'Sie erleichtern die Kommunikation und bieten Informationen. Gleichzeitig können sie süchtig machen und falsche Nachrichten verbreiten.', aar:'بتسهل التواصل وبتوفر معلومات. وفي نفس الوقت ممكن تسبب إدمان وتنشر أخبار كاذبة.'},
  {theme:'الإعلام', q:'Sollte man Nachrichten im Internet vertrauen?', qar:'لازم نثق بأخبار الإنترنت؟', a:'Nicht immer. Man sollte die Quelle prüfen und Informationen mit mehreren seriösen Medien vergleichen.', aar:'ليس دائمًا. لا بد أن نتأكد من المصدر ونقارن المعلومة بأكثر من وسيلة موثوقة.'},
  {theme:'الإعلام', q:'Welche Rolle spielt Technik in unserem Alltag?', qar:'التكنولوجيا دورها ماذا في يومنا؟', a:'Technik spart Zeit und erleichtert viele Aufgaben, aber wir sollten lernen, sie bewusst zu nutzen.', aar:'التكنولوجيا توفر وقتًا وتسهل مهام كثيرة، لكن لا بد أن نتعلم أن نستخدمها بوعي.'},
  {theme:'تجارب', q:'Erzählen Sie von einer Reise, die Ihnen besonders gefallen hat.', qar:'احكيلي عن سفرة عجبتك جداً.', a:'Vor einiger Zeit habe ich eine Reise mit meiner Familie gemacht. Wir haben neue Orte besucht und viel zusammen erlebt. Besonders schön war die gemeinsame Zeit.', aar:'منذ مدة قمت بسفرة مع عائلتي. زرنا أماكن جديدة وعشنا تجارب كثيرة معًا. وأحلى شيء كان الوقت الذي قعدناه معًا.'},
  {theme:'تجارب', q:'Erzählen Sie von einem Problem, das Sie gelöst haben.', qar:'احكيلي عن مشكلة حليتها.', a:'Einmal hatte ich wenig Zeit für eine wichtige Aufgabe. Ich habe einen Plan gemacht, die Aufgaben sortiert und Schritt für Schritt gearbeitet. Am Ende war ich rechtzeitig fertig.', aar:'مرة كان عندي وقت قليل لمهمة مهمة. عملت خطة ورتبت المهام وعملت خطوة خطوة. وفي الآخر انتهيت في الموعد.'},
  {theme:'تجارب', q:'Was war ein wichtiger Moment in Ihrem Leben?', qar:'ما أهم لحظة في حياتك؟', a:'Ein wichtiger Moment war, als ich ein neues Ziel gesetzt habe. Seitdem lerne ich regelmäßig und arbeite Schritt für Schritt daran.', aar:'لحظة مهمة كانت لما حددت هدف جديد. من ساعتها بتعلم بانتظام وبشتغل عليه خطوة خطوة.'}]}
);
