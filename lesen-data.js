/* lesen-data.js — القراءة والكتابة: ٩ نصوص قراءة (٣ لكل مستوى) و٩ مهام كتابة.
   النصوص من عندنا. مهمة الكتابة: {task, taskAr, points:[[label,regex]], chips:[], model, min, formal?}
   الصوت: كتابة/<id>-c<N>.mp3 لسطور الـRedemittel، وكتابة/<id>-m.mp3 للنموذج. */
window.LESEN = {
lesen: [
/* ===== A1 ===== */
{id:'l-a1-1', lvl:'A1', t:'بطاقة من هامبورج', de:'Postkarte aus Hamburg',
 text:'Hallo Tom,\nich bin im Urlaub in Hamburg. Das Wetter ist schön und die Stadt ist groß. Ich wohne in einem kleinen Hotel. Morgen fahre ich mit dem Zug nach Berlin.\nLiebe Grüße\nNora',
 gloss:{urlaub:'إجازة',wetter:'الجو',schön:'جميل',stadt:'مدينة',groß:'كبيرة',wohne:'أسكن',kleinen:'صغير',hotel:'فندق',morgen:'غدًا',fahre:'أسافر',zug:'قطر'},
 qs:[{q:'Nora ist im Urlaub in Hamburg.', qar:'نورا في أجازة في هامبورج.', opts:['Richtig','Falsch'], a:0},
     {q:'Das Wetter ist schlecht.', qar:'الجو سيئ.', opts:['Richtig','Falsch'], a:1},
     {q:'Nora fährt morgen mit dem Bus nach Berlin.', qar:'نورا ستذهب غدًا إلى برلين بالباص.', opts:['Richtig','Falsch'], a:1}]},

{id:'l-a1-2', lvl:'A1', t:'إعلان سوبر ماركت', de:'Anzeige: Supermarkt',
 text:'Supermarkt Frisch\nÖffnungszeiten: Montag bis Freitag 8 bis 20 Uhr, Samstag 8 bis 18 Uhr. Sonntag geschlossen.\nHeute im Angebot: Äpfel 1 Kilo nur 2 Euro, Milch 1 Liter 1 Euro.',
 gloss:{öffnungszeiten:'مواعيد العمل',geschlossen:'مقفول',angebot:'عرض',äpfel:'تفاح',milch:'لبن',nur:'بس',heute:'اليوم',samstag:'السبت',sonntag:'الحد'},
 qs:[{q:'Am Sonntag ist der Supermarkt offen.', qar:'الحد السوبر ماركت مفتوح.', opts:['Richtig','Falsch'], a:1},
     {q:'Am Samstag schließt der Supermarkt um 18 Uhr.', qar:'السبت السوبر ماركت يقفل الساعة ٦.', opts:['Richtig','Falsch'], a:0},
     {q:'Was kostet 1 Kilo Äpfel?', qar:'كيلو التفاح بكم؟', opts:['1 Euro','2 Euro','8 Euro'], a:1}]},

{id:'l-a1-3', lvl:'A1', t:'شقتي', de:'Meine Wohnung',
 text:'Meine Wohnung\nIch wohne in Kairo in einer Wohnung im dritten Stock. Die Wohnung hat drei Zimmer, eine Küche und ein Bad. Mein Zimmer ist klein, aber hell. Neben dem Haus ist ein Supermarkt, und die Metro ist auch nicht weit.',
 gloss:{wohnung:'شقة',stock:'طابق',zimmer:'أوضة',küche:'مطبخ',bad:'حمام',klein:'صغيرة',hell:'منورة',neben:'جنب',supermarkt:'سوبر ماركت',metro:'مترو',weit:'بعيد'},
 qs:[{q:'Die Wohnung ist im dritten Stock.', qar:'الشقة في الدور التالت.', opts:['Richtig','Falsch'], a:0},
     {q:'Die Wohnung hat vier Zimmer.', qar:'الشقة فيها أربع أوض.', opts:['Richtig','Falsch'], a:1},
     {q:'Was ist neben dem Haus?', qar:'ما الذي جنب العمارة؟', opts:['Eine Schule','Ein Supermarkt','Ein Park'], a:1}]},

/* ===== A2 ===== */
{id:'l-a2-1', lvl:'A2', t:'إعلان شقة', de:'Wohnungsanzeige',
 text:'2-Zimmer-Wohnung in Köln, 55 Quadratmeter, dritter Stock, mit Balkon. Miete 620 Euro warm. Küche vorhanden. Haustiere nicht erlaubt. Frei ab 1. März. Besichtigung nur nach Termin.',
 gloss:{miete:'الإيجار',warm:'شامل التدفئة',balkon:'بلكونة',küche:'مطبخ',vorhanden:'موجود',haustiere:'حيوانات بيتية',erlaubt:'مسموح',frei:'فاضية',besichtigung:'معاينة',termin:'موعد',stock:'طابق'},
 qs:[{q:'Wie hoch ist die Miete?', qar:'الإيجار كم؟', opts:['620 Euro warm','620 Euro kalt','550 Euro warm'], a:0},
     {q:'Haustiere sind erlaubt.', qar:'الحيوانات مسموحة.', opts:['Richtig','Falsch'], a:1},
     {q:'Man kann die Wohnung ohne Termin ansehen.', qar:'تستطيع أن ترى الشقة بلا موعد.', opts:['Richtig','Falsch'], a:1}]},

{id:'l-a2-2', lvl:'A2', t:'إيميل من يوناس', de:'E-Mail von Jonas',
 text:'Hallo Lisa,\nam Samstag mache ich eine Grillparty im Garten. Sie fängt um 17 Uhr an. Kannst du einen Salat mitbringen? Mein Bruder bringt das Fleisch mit. Wenn es regnet, feiern wir drinnen. Sag mir bitte bis Donnerstag Bescheid.\nBis bald, Jonas',
 gloss:{grillparty:'حفلة شوي',garten:'جنينة',mitbringen:'يجلب معه',fleisch:'لحمة',regnet:'بتمطر',drinnen:'داخل',bescheid:'رد',salat:'سلطة',fängt:'تبدأ'},
 qs:[{q:'Was soll Lisa mitbringen?', qar:'ليزا تجلب ماذا؟', opts:['Fleisch','Salat','Getränke'], a:1},
     {q:'Bis wann soll Lisa antworten?', qar:'ليزا ترد امتى؟', opts:['Bis Samstag','Bis Donnerstag','Bis Montag'], a:1},
     {q:'Bei Regen fällt die Party aus.', qar:'لو مطرت الحفلة تتلغي.', opts:['Richtig','Falsch'], a:1}]},

{id:'l-a2-3', lvl:'A2', t:'يوم في برلين', de:'Ein Tag in Berlin',
 text:'Letzte Woche bin ich mit dem Zug nach Berlin gefahren. Am Morgen habe ich ein Museum besucht, danach habe ich in einem kleinen Café gegessen. Am Nachmittag bin ich durch die Stadt gelaufen und habe viele Fotos gemacht. Am Abend war ich sehr müde, aber es war ein schöner Tag.',
 gloss:{letzte:'الماضي',zug:'قطر',museum:'متحف',besucht:'زرت',café:'كافيه',nachmittag:'بعد الضهر',gelaufen:'مشيت',fotos:'صور',müde:'تعبان',schöner:'جميل'},
 qs:[{q:'Wie ist er nach Berlin gefahren?', qar:'ذهب إلى برلين كيف؟', opts:['Mit dem Bus','Mit dem Zug','Mit dem Auto'], a:1},
     {q:'Was hat er am Morgen gemacht?', qar:'فعل ماذا في الصباح؟', opts:['Ein Museum besucht','Einen Film gesehen','Eingekauft'], a:0},
     {q:'Er war am Abend sehr müde.', qar:'بالليل كان تعبان جداً.', opts:['Richtig','Falsch'], a:0}]},

/* ===== B1 ===== */
{id:'l-b1-1', lvl:'B1', t:'الدراجة في المدينة', de:'Fahrrad in der Stadt',
 text:'Immer mehr Menschen in Großstädten fahren mit dem Fahrrad zur Arbeit. Der Grund: Radfahren ist billig, gesund und umweltfreundlich. Außerdem steht man nicht im Stau. Allerdings fehlen in vielen Städten sichere Radwege. Viele Radfahrer haben deshalb Angst vor Unfällen. Die Stadt plant, bis 2030 hundert Kilometer neue Radwege zu bauen.',
 gloss:{immer:'دايماً',radfahren:'ركوب الدراجة',billig:'رخيص',gesund:'صحي',umweltfreundlich:'صديق للبيئة',stau:'زحمة',allerdings:'لكن',radwege:'مسارات دراجات',unfällen:'حوادث',plant:'بتخطط',bauen:'تبني'},
 qs:[{q:'Warum fahren viele Menschen mit dem Rad?', qar:'لماذا يركب أناس كثيرون الدراجة؟', opts:['Es ist billig, gesund und umweltfreundlich','Es ist schneller als das Auto','Die Firma bezahlt das Rad'], a:0},
     {q:'Was ist das Problem für Radfahrer?', qar:'ما مشكلة راكبي الدراجات؟', opts:['Zu viele Autos','Es fehlen sichere Radwege','Fahrräder sind teuer'], a:1},
     {q:'Die Stadt will keine neuen Radwege bauen.', qar:'المدينة لا تريد أن تبني مسارات جديدة.', opts:['Richtig','Falsch'], a:1}]},

{id:'l-b1-2', lvl:'B1', t:'رسالة قارئ عن الموبايل', de:'Leserbrief: Handy',
 text:'Ich bin der Meinung, dass Kinder unter zwölf Jahren kein Smartphone brauchen. Sie sollten lieber draußen spielen und Freunde treffen. Natürlich kann ein Handy nützlich sein, zum Beispiel wenn das Kind allein nach Hause geht. Trotzdem überwiegen meiner Meinung nach die Nachteile, denn viele Kinder sitzen stundenlang vor dem Bildschirm.',
 gloss:{meinung:'رأي',draußen:'خارج',nützlich:'مفيد',überwiegen:'تغلب',nachteile:'عيوب',stundenlang:'لساعات',bildschirm:'شاشة',trotzdem:'ومع ذلك',allein:'لوحده'},
 qs:[{q:'Was ist die Meinung des Autors?', qar:'ما رأي الكاتب؟', opts:['Kinder brauchen früh ein Smartphone','Kleine Kinder brauchen kein Smartphone','Smartphones sind verboten'], a:1},
     {q:'Wann kann ein Handy nützlich sein?', qar:'الموبايل ينفع امتى؟', opts:['Beim Spielen','Wenn das Kind allein nach Hause geht','In der Schule'], a:1},
     {q:'Der Autor sieht keine Vorteile.', qar:'الكاتب لا يرى أي ميزة.', opts:['Richtig','Falsch'], a:1}]},

{id:'l-b1-3', lvl:'B1', t:'الشغل من البيت: تجارب', de:'Homeoffice: Erfahrungen',
 text:'Seit zwei Jahren arbeiten viele Menschen in Deutschland teilweise von zu Hause. Die Vorteile sind klar: Man spart den Weg zur Arbeit und kann die Zeit flexibler einteilen. Ein Nachteil ist jedoch, dass der Kontakt zu den Kollegen abnimmt und man sich manchmal einsam fühlt. Deshalb empfehlen Fachleute eine Mischung: zwei oder drei Tage im Büro und die übrigen Tage zu Hause.',
 gloss:{teilweise:'جزئياً',vorteile:'مزايا',spart:'يوفر',flexibler:'أكثر مرونة',einteilen:'ينظم',nachteil:'عيب',jedoch:'لكن',abnimmt:'يقل',einsam:'وحيد',fachleute:'خبراء',mischung:'خلط',übrigen:'الباقية'},
 qs:[{q:'Was ist ein Vorteil von Homeoffice?', qar:'ما ميزة العمل من البيت؟', opts:['Man spart den Weg zur Arbeit','Man verdient mehr Geld','Man hat mehr Urlaub'], a:0},
     {q:'Was empfehlen Fachleute?', qar:'الخبراء بينصحوا بإيه؟', opts:['Nur zu Hause arbeiten','Eine Mischung aus Büro und zu Hause','Mehr Überstunden'], a:1},
     {q:'Der Kontakt zu den Kollegen wird mehr.', qar:'التواصل مع الزمايل بيزيد.', opts:['Richtig','Falsch'], a:1}]}
],

schreiben: [
/* ===== A1 ===== */
{id:'s-a1-1', lvl:'A1', formal:true, t:'إيميل تسجيل في نادي', de:'Anmeldung im Verein',
 task:'Du möchtest in einem Sportverein Deutsch lernen und Sport machen. Schreib eine kurze E-Mail an den Verein: Wer bist du? Was möchtest du machen? Frag nach dem Preis und dem Anfang.',
 taskAr:'تريد أن تسجل في نادٍ رياضي. اكتب إيميلًا قصيرًا: من أنت، تريد أن تفعل ماذا، واسأل عن السعر والبداية.',
 min:30,
 points:[['الاسم والبلد',/heiße|komme aus|bin \d+/i],['تريد أن تفعل ماذا',/möchte|will|interessiere/i],['سؤال عن السعر',/kostet|preis|gebühr/i],['سؤال عن البداية',/wann|beginnt|anfang/i]],
 chips:['Sehr geehrte Damen und Herren,','ich heiße Ahmed Tawfik und komme aus Ägypten.','Ich möchte gern einen Kurs machen.','Was kostet der Kurs?','Wann beginnt der Kurs?','Vielen Dank im Voraus.'],
 model:'Sehr geehrte Damen und Herren,\n\nich heiße Ahmed Tawfik und komme aus Ägypten. Ich wohne in Kairo und möchte gern einen Kurs machen. Was kostet der Kurs und wann beginnt er?\n\nVielen Dank im Voraus.\n\nMit freundlichen Grüßen\nAhmed Tawfik'},

{id:'s-a1-2', lvl:'A1', formal:false, t:'الشوفاج لا يعمل', de:'Die Heizung ist kaputt',
 task:'Die Heizung in deiner Wohnung funktioniert nicht. Schreib eine Nachricht an deinen Vermieter, Herrn Berger: Was ist das Problem? Seit wann? Was möchtest du?',
 taskAr:'الشوفاج لا يعمل. اكتب رسالة لصاحب البيت: ما المشكلة، منذ متى، وتريد ماذا.',
 min:30,
 points:[['المشكلة',/heizung|kaputt|funktioniert nicht/i],['من امتى',/seit (gestern|zwei|drei|einer|montag|dienstag)/i],['الطلب',/bitte|reparieren|kommen sie|handwerker/i]],
 chips:['Hallo Herr Berger,','die Heizung in meiner Wohnung funktioniert nicht.','Das ist seit zwei Tagen so.','Es ist sehr kalt.','Können Sie bitte einen Handwerker schicken?','Viele Grüße, Ahmed'],
 model:'Hallo Herr Berger,\n\ndie Heizung in meiner Wohnung funktioniert nicht. Das ist seit zwei Tagen so und es ist sehr kalt in der Wohnung. Können Sie bitte einen Handwerker schicken?\n\nVielen Dank und viele Grüße\nAhmed Tawfik'},

{id:'s-a1-3', lvl:'A1', formal:false, t:'شكر بعد زيارة', de:'Danke sagen',
 task:'Du warst zwei Wochen bei einer deutschen Familie. Schreib eine kurze Nachricht: Bedanke dich, sag was dir gefallen hat, und lade die Familie ein.',
 taskAr:'قعدت أسبوعين عند عائلة ألمانية. اشكرهم، قل ما الذي أعجبك، واعزمهم.',
 min:30,
 points:[['الشكر',/danke|vielen dank|bedanke/i],['ما الذي أعجبك',/gefallen|schön|gut|lecker/i],['الدعوة',/einladen|lade|besuchen|kommen/i]],
 chips:['Liebe Familie Weber,','vielen Dank für die schöne Zeit.','Mir hat besonders das Essen gefallen.','Ihr wart sehr nett zu mir.','Ich möchte euch zu mir nach Ägypten einladen.','Viele Grüße, Ahmed'],
 model:'Liebe Familie Weber,\n\nvielen Dank für die schöne Zeit bei euch. Mir hat besonders das Essen und der Ausflug am Sonntag gefallen. Ihr wart sehr nett zu mir. Ich möchte euch gern zu mir nach Ägypten einladen.\n\nViele Grüße\nAhmed'},

/* ===== A2 ===== */
{id:'s-a2-1', lvl:'A2', formal:false, t:'اعتذار عن دوشة', de:'Party und Lärm',
 task:'Du feierst am Samstag eine Party. Schreib eine Nachricht an deine Nachbarin, Frau Klein: Sag, dass es laut wird, entschuldige dich, und lade sie ein.',
 taskAr:'عندك حفلة السبت. اكتب لجارتك: الضجيج سيكون عاليًا، اعتذر، واعزمها.',
 min:40,
 points:[['الحفلة السبت',/party|feier|samstag/i],['الاعتذار',/entschuldig|tut mir leid|verzeihung/i],['الدعوة',/einladen|lade|kommen sie|besuchen/i]],
 chips:['Liebe Frau Klein,','am Samstag feiere ich eine Party.','Es wird vielleicht laut. Das tut mir leid.','Ich entschuldige mich schon jetzt.','Möchten Sie auch kommen?','Viele Grüße, Ahmed'],
 model:'Liebe Frau Klein,\n\nam Samstag feiere ich meinen Geburtstag in meiner Wohnung. Es wird bestimmt etwas laut, und das tut mir jetzt schon leid. Ich möchte Sie aber gern einladen: Kommen Sie doch ab 19 Uhr vorbei!\n\nViele Grüße\nAhmed Tawfik'},

{id:'s-a2-2', lvl:'A2', formal:true, t:'طلب إصلاح من صاحب البيت', de:'Bitte um eine Reparatur',
 task:'Das Fenster im Schlafzimmer ist seit einer Woche kaputt. Schreib eine formelle E-Mail an die Hausverwaltung: Beschreibe das Problem, sag seit wann, und nenne eine Frist.',
 taskAr:'الشباك في أوضة النوم باظ من أسبوع. اكتب إيميل رسمي لإدارة العمارة: المشكلة، من امتى، ومهلة للرد.',
 min:40,
 points:[['وصف المشكلة',/fenster|kaputt|schließt nicht|defekt/i],['من امتى',/seit (einer|zwei|drei) woche|seit montag/i],['مهلة',/bis (zum|spätestens)|frist|innerhalb/i]],
 chips:['Sehr geehrte Damen und Herren,','das Fenster im Schlafzimmer ist seit einer Woche kaputt.','Es schließt nicht mehr richtig.','Bitte schicken Sie einen Handwerker.','Ich bitte um eine Antwort bis spätestens Freitag.','Mit freundlichen Grüßen'],
 model:'Sehr geehrte Damen und Herren,\n\ndas Fenster im Schlafzimmer meiner Wohnung ist seit einer Woche kaputt. Es schließt nicht mehr richtig, und nachts kommt kalte Luft herein. Bitte schicken Sie einen Handwerker. Ich bitte um eine Antwort bis spätestens Freitag.\n\nMit freundlichen Grüßen\nAhmed Tawfik'},

{id:'s-a2-3', lvl:'A2', formal:false, t:'طلب مساعدة في النقل', de:'Hilfe beim Umzug',
 task:'Du ziehst am Samstag um. Schreib deinen Freunden eine Nachricht: Wann ziehst du um? Was brauchst du? Was gibt es danach?',
 taskAr:'ستنتقل السبت. اكتب لأصدقائك: ستنتقل متى، تحتاج ماذا، وبعدها فيه ماذا.',
 min:40,
 points:[['النقل السبت',/umzieh|umzug|samstag/i],['المساعدة المطلوبة',/helfen|hilfe|tragen|auto|transporter/i],['بعد النقل',/essen|pizza|trinken|danach/i]],
 chips:['Hallo zusammen,','am Samstag ziehe ich in eine neue Wohnung.','Ich brauche Hilfe beim Tragen.','Wir fangen um neun Uhr an.','Danach gibt es Pizza und Getränke.','Wer kann kommen?'],
 model:'Hallo zusammen,\n\nam Samstag ziehe ich in eine neue Wohnung. Ich brauche Hilfe beim Tragen und vielleicht ein Auto für die Möbel. Wir fangen um neun Uhr an. Danach gibt es Pizza und Getränke für alle.\n\nWer kann kommen?\nViele Grüße\nAhmed'},

/* ===== B1 ===== */
{id:'s-b1-1', lvl:'B1', formal:false, noGreeting:true, t:'مشاركة في منتدى', de:'Forumsbeitrag',
 task:'In einem Forum diskutieren Leute: „Sollen Kinder ein Smartphone haben?“ Schreib deine Meinung, nenne einen Vorteil und einen Nachteil und gib ein Beispiel aus deinem Land.',
 taskAr:'منتدى بيناقش: هل الأطفال لازم يكون عندهم موبايل؟ اكتب رأيك، ميزة وعيب، ومثال من بلدك.',
 min:60,
 points:[['رأيك',/meiner meinung|ich finde|ich denke|ich glaube|ich bin der meinung/i],['ميزة وعيب',/vorteil[\s\S]*nachteil|nachteil[\s\S]*vorteil/i],['مثال من بلدك',/zum beispiel|bei uns|in meinem land|in meinem heimatland|in ägypten/i]],
 chips:['Meiner Meinung nach ...','Ein Vorteil ist, dass ...','Ein Nachteil ist, dass ...','Zum Beispiel ...','In meinem Heimatland ...','Deshalb finde ich, dass ...'],
 model:'Meiner Meinung nach sollten Kinder erst ab zwölf Jahren ein Smartphone haben. Ein Vorteil ist, dass Eltern ihre Kinder jederzeit erreichen können. Ein Nachteil ist aber, dass viele Kinder zu viel Zeit am Handy verbringen und weniger draußen spielen. In meinem Heimatland Ägypten haben schon viele Achtjährige ein Handy, zum Beispiel um Videos zu sehen. Deshalb finde ich, dass Eltern klare Regeln machen sollten.'},

{id:'s-b1-2', lvl:'B1', formal:true, t:'إيميل تقديم على تدريب مهني', de:'Bewerbung um einen Ausbildungsplatz',
 task:'Du bewirbst dich um einen Ausbildungsplatz als Mechatroniker. Schreib eine formelle E-Mail: Wer bist du? Warum diese Firma? Was kannst du? Wann kannst du anfangen?',
 taskAr:'تتقدم لتدريب مهني (Ausbildung) كميكاترونيكر. اكتب إيميلًا رسميًا: من أنت، لماذا هذه الشركة، تعرف أن تفعل ماذا، ومتى تبدأ.',
 min:60,
 points:[['الاسم والسن والبلد',/heiße|jahre alt|komme aus/i],['لماذا هذه الشركة',/interessiere|weil|bewerbe/i],['الخبرة أو المهارات',/erfahrung|gelernt|arbeite|kenntnisse|sprachen/i],['البداية',/anfangen|beginnen|ab dem|sofort/i]],
 chips:['Sehr geehrte Damen und Herren,','ich bewerbe mich um einen Ausbildungsplatz als Mechatroniker.','Ich bin 24 Jahre alt und komme aus Ägypten.','Ich habe drei Jahre als Techniker gearbeitet.','Ich spreche Arabisch, Englisch und Deutsch (A1).','Ich könnte ab dem ersten März anfangen.'],
 model:'Sehr geehrte Damen und Herren,\n\nich bewerbe mich um einen Ausbildungsplatz als Mechatroniker. Ich bin 24 Jahre alt und komme aus Ägypten. Ich habe drei Jahre als Techniker in einer Werkstatt gearbeitet und dort viel über Maschinen gelernt. Ich spreche Arabisch, Englisch und Deutsch auf dem Niveau A1 und lerne weiter.\n\nIch interessiere mich für Ihre Firma, weil Sie moderne Maschinen haben und gut ausbilden. Ich könnte ab dem ersten März anfangen.\n\nMit freundlichen Grüßen\nAhmed Tawfik'},

{id:'s-b1-3', lvl:'B1', formal:true, t:'رد على أسئلة بعد التقديم', de:'Antwort nach der Bewerbung',
 task:'Eine Firma hat dir geschrieben und drei Fragen gestellt: Warum möchten Sie in Deutschland arbeiten? Wo möchten Sie wohnen? Wann können Sie kommen? Antworte formell und höflich.',
 taskAr:'شركة بعثت لك ثلاثة أسئلة: لماذا تريد أن تعمل في ألمانيا، ستسكن أين، ومتى تستطيع أن تجيء. رد رسمي ومؤدب.',
 min:60,
 points:[['سبب العمل في ألمانيا',/weil|möchte|chance|zukunft|erfahrung/i],['السكن',/wohnen|wohnung|zimmer|bei|in .*stadt/i],['الموعد',/kann|ab dem|sofort|monat|woche/i]],
 chips:['Sehr geehrte Frau Klein,','vielen Dank für Ihre Nachricht.','Ich möchte in Deutschland arbeiten, weil ...','Ich kann am ersten April kommen.','Ich suche ein kleines Zimmer in der Nähe der Firma.','Mit freundlichen Grüßen'],
 model:'Sehr geehrte Frau Klein,\n\nvielen Dank für Ihre Nachricht und Ihr Interesse an meiner Bewerbung. Ich möchte in Deutschland arbeiten, weil ich dort eine gute Ausbildung machen und meine Deutschkenntnisse verbessern kann. Ich suche ein kleines Zimmer in der Nähe der Firma. Ich kann am ersten April kommen und habe alle Papiere dabei.\n\nFür weitere Fragen stehe ich Ihnen gern zur Verfügung.\n\nMit freundlichen Grüßen\nAhmed Tawfik'}
]
};

/* ---- إضافة نصوص القراءة الجديدة (من ملف المستند الثاني) ---- */
window.LESEN.lesen=window.LESEN.lesen.concat([
{
"id": "l-a1-4",
"lvl": "A1",
"t": "دعوة على الرسايل",
"de": "Einladung per SMS",
"text": "Einladung per SMS\nHallo Lena, ich mache am Freitag eine Party. Sie beginnt um 19 Uhr. Bring bitte Getränke mit. Bis dann! Emre",
"gloss": {
"party": "حفلة",
"getränke": "مشروبات",
"beginnt": "تبدأ",
"mit": "مع",
"bring": "أحضر"
},
"qs": [
{
"q": "Wann ist die Party?",
"qar": "الحفلة إمتى؟",
"opts": [
"Am Freitag",
"Am Samstag",
"Am Sonntag"
],
"a": 0
},
{
"q": "Die Party beginnt um 20 Uhr.",
"qar": "الحفلة تبدأ الساعة ٨.",
"opts": [
"Richtig",
"Falsch"
],
"a": 1
},
{
"q": "Was soll Lena mitbringen?",
"qar": "لينا المفروض تجلب ماذا؟",
"opts": [
"Essen",
"Getränke",
"Musik"
],
"a": 1
}
]
},
{
"id": "l-a1-5",
"lvl": "A1",
"t": "قايمة مقهى",
"de": "Café Sonne",
"text": "Café Sonne\nCafé Sonne: Kaffee 2,50 €, Tee 2,00 €, Kuchen 3,50 €, Frühstück 6,90 €. Wir haben täglich von 7 bis 18 Uhr geöffnet.",
"gloss": {
"kuchen": "كعكة",
"täglich": "يومياً",
"geöffnet": "مفتوح",
"frühstück": "فطور",
"tee": "شاي"
},
"qs": [
{
"q": "Was kostet der Tee?",
"qar": "الشاي بكم؟",
"opts": [
"2,00 €",
"2,50 €",
"3,50 €"
],
"a": 0
},
{
"q": "Das Café ist täglich geöffnet.",
"qar": "المقهى فاتح كل يوم.",
"opts": [
"Richtig",
"Falsch"
],
"a": 0
},
{
"q": "Wann schließt das Café?",
"qar": "المقهى يغلق متى؟",
"opts": [
"Um 7 Uhr",
"Um 18 Uhr",
"Um 20 Uhr"
],
"a": 1
}
]
},
{
"id": "l-a1-6",
"lvl": "A1",
"t": "عيلة سارة",
"de": "Saras Familie",
"text": "Saras Familie\nIch heiße Sara und bin 19 Jahre alt. Ich habe eine Schwester und einen Bruder. Meine Schwester ist Lehrerin. Mein Bruder ist 12 Jahre alt und geht noch zur Schule. Wir wohnen in Kairo.",
"gloss": {
"schwester": "أخت",
"bruder": "أخ",
"lehrerin": "مُدرّسة",
"schule": "مدرسة",
"wohnen": "نسكن",
"jahre": "سنوات"
},
"qs": [
{
"q": "Sara hat einen Bruder und eine Schwester.",
"qar": "سارة عندها كم سنة؟",
"opts": [
"Richtig",
"Falsch"
],
"a": 0
},
{
"q": "Was ist Saras Schwester von Beruf?",
"qar": "سارة عندها أخ.",
"opts": [
"Ärztin",
"Lehrerin",
"Studentin"
],
"a": 1
},
{
"q": "Wie alt ist der Bruder?",
"qar": "سارة تعمل ماذا؟",
"opts": [
"12",
"19",
"21"
],
"a": 0
}
]
},
{
"id": "l-a1-7",
"lvl": "A1",
"t": "لافتة محطة",
"de": "Am Bahnhof",
"text": "Am Bahnhof\nAchtung! Gleis 3: Der Zug nach Köln fährt heute um 10.45 Uhr. Die Fahrkarten gibt es am Automaten. Rauchen verboten!",
"gloss": {
"gleis": "رصيف",
"zug": "قطار",
"fahrkarten": "تذاكر",
"automaten": "ماكينة",
"rauchen": "التدخين",
"verboten": "ممنوع"
},
"qs": [
{
"q": "Wo kann man Fahrkarten kaufen?",
"qar": "القطار يذهب إلى أين؟",
"opts": [
"Im Zug",
"Am Automaten",
"Im Bus"
],
"a": 1
},
{
"q": "Man darf hier rauchen.",
"qar": "القطار يقف في كل محطة.",
"opts": [
"Richtig",
"Falsch"
],
"a": 1
},
{
"q": "Wann fährt der Zug nach Köln?",
"qar": "متى يغادر القطار؟",
"opts": [
"10.15 Uhr",
"10.45 Uhr",
"11.45 Uhr"
],
"a": 1
}
]
},
{
"id": "l-a1-8",
"lvl": "A1",
"t": "أوضتي",
"de": "Mein Zimmer",
"text": "Mein Zimmer\nMein Zimmer ist klein, aber gemütlich. Es gibt ein Bett, einen Schreibtisch und einen Schrank. Neben dem Fenster steht ein Sessel. Ich lese dort abends gern ein Buch.",
"gloss": {
"gemütlich": "مريح",
"bett": "سرير",
"schreibtisch": "مكتب",
"schrank": "خزانة",
"fenster": "نافذة",
"sessel": "كرسي",
"abends": "مساءً"
},
"qs": [
{
"q": "Das Zimmer ist groß.",
"qar": "الأوضة كبيرة.",
"opts": [
"Richtig",
"Falsch"
],
"a": 1
},
{
"q": "Wo steht der Sessel?",
"qar": "الأوضة فيها شباك.",
"opts": [
"Neben dem Fenster",
"Neben dem Bett",
"Vor der Tür"
],
"a": 0
},
{
"q": "Was macht die Person abends gern?",
"qar": "الشقة في الدور الكام؟",
"opts": [
"Fernsehen",
"Lesen",
"Musik hören"
],
"a": 1
}
]
},
{
"id": "l-a2-4",
"lvl": "A2",
"t": "إعلان وظيفة",
"de": "Stellenanzeige",
"text": "Stellenanzeige\nCafé Rosa sucht eine Küchenhilfe (Teilzeit). Arbeitszeit: Montag bis Freitag, 9 bis 14 Uhr. Wir bieten 12 Euro pro Stunde. Sie sollten freundlich sein und etwas Deutsch sprechen. Bewerbung per E-Mail.",
"gloss": {
"küchenhilfe": "مساعد مطبخ",
"teilzeit": "دوام جزئي",
"bieten": "نقدّم",
"bewerbung": "تقديم طلب",
"freundlich": "ودود",
"stunde": "ساعة"
},
"qs": [
{
"q": "Wie viel verdient man pro Stunde?",
"qar": "يأخذون كم في الساعة؟",
"opts": [
"10 Euro",
"12 Euro",
"14 Euro"
],
"a": 1
},
{
"q": "Man arbeitet auch am Wochenende.",
"qar": "الشغل فيه يوم السبت.",
"opts": [
"Richtig",
"Falsch"
],
"a": 1
},
{
"q": "Was muss man können?",
"qar": "لا بد أن تعرف ماذا؟",
"opts": [
"Gut kochen",
"Etwas Deutsch sprechen",
"Autofahren"
],
"a": 1
}
]
},
{
"id": "l-a2-5",
"lvl": "A2",
"t": "رسالة من المدرسة",
"de": "Brief der Schule",
"text": "Brief der Schule\nLiebe Eltern, am Mittwoch, den 12. Juni, machen wir einen Ausflug in den Zoo. Wir treffen uns um 8.30 Uhr vor der Schule. Bitte geben Sie Ihrem Kind ein Frühstück und Wasser mit. Die Kosten betragen 5 Euro.",
"gloss": {
"ausflug": "رحلة",
"zoo": "حديقة حيوان",
"kosten": "التكلفة",
"betragen": "تبلغ",
"treffen": "نلتقي",
"eltern": "الوالدان"
},
"qs": [
{
"q": "Wohin fährt die Klasse?",
"qar": "المدرسة تقول ماذا عن الغياب؟",
"opts": [
"In den Zoo",
"In den Park",
"Ins Museum"
],
"a": 0
},
{
"q": "Der Ausflug kostet 15 Euro.",
"qar": "الامتحان يوم الاتنين.",
"opts": [
"Richtig",
"Falsch"
],
"a": 1
},
{
"q": "Wann treffen sie sich?",
"qar": "من الذي كتب الرسالة؟",
"opts": [
"Um 8.30 Uhr",
"Um 9.30 Uhr",
"Um 12 Uhr"
],
"a": 0
}
]
},
{
"id": "l-a2-6",
"lvl": "A2",
"t": "بطاقة من الإجازة",
"de": "Urlaubskarte",
"text": "Urlaubskarte\nLiebe Oma, viele Grüße aus Italien! Das Hotel ist direkt am Strand und das Essen schmeckt wunderbar. Gestern haben wir eine Stadtführung gemacht. Heute ist leider schlechtes Wetter, deshalb bleiben wir im Hotel. Bis bald, Johanna",
"gloss": {
"strand": "شاطئ",
"stadtführung": "جولة في المدينة",
"schmeckt": "مذاقه",
"wunderbar": "رائع",
"deshalb": "لذلك",
"leider": "للأسف"
},
"qs": [
{
"q": "Wo ist das Hotel?",
"qar": "من الذي كتب البطاقة؟",
"opts": [
"Im Zentrum",
"Am Strand",
"Auf dem Berg"
],
"a": 1
},
{
"q": "Heute scheint die Sonne.",
"qar": "الجو كان جميلًا.",
"opts": [
"Richtig",
"Falsch"
],
"a": 1
},
{
"q": "Was haben sie gestern gemacht?",
"qar": "رجعوا إمتى؟",
"opts": [
"Eine Stadtführung",
"Sport",
"Einkaufen"
],
"a": 0
}
]
},
{
"id": "l-a2-7",
"lvl": "A2",
"t": "نظام المبنى",
"de": "Hausordnung",
"text": "Hausordnung\nHausordnung: Von 22 bis 6 Uhr ist Ruhe. Das Treppenhaus muss sauber bleiben. Fahrräder gehören in den Keller. Müll bitte trennen. Im Hof darf nicht geparkt werden.",
"gloss": {
"hausordnung": "نظام المبنى",
"ruhe": "هدوء",
"treppenhaus": "الدرج",
"keller": "القبو",
"müll": "قمامة",
"hof": "الفناء",
"geparkt": "يُركن"
},
"qs": [
{
"q": "Wo sollen die Fahrräder stehen?",
"qar": "الدوشة مسموحة بعد ١٠ بالليل.",
"opts": [
"Im Hof",
"Im Keller",
"Im Treppenhaus"
],
"a": 1
},
{
"q": "Nachts ab 22 Uhr muss es ruhig sein.",
"qar": "الزبالة بتتنزل إمتى؟",
"opts": [
"Richtig",
"Falsch"
],
"a": 0
},
{
"q": "Im Hof darf man parken.",
"qar": "ممنوع ماذا في السطوح؟",
"opts": [
"Richtig",
"Falsch"
],
"a": 1
}
]
},
{
"id": "l-a2-8",
"lvl": "A2",
"t": "مقابلة عن الرياضة",
"de": "Interview: Sport",
"text": "Interview: Sport\nWie oft treibst du Sport? Dreimal pro Woche. Ich gehe montags und mittwochs ins Fitnessstudio und am Sonntag spiele ich Fußball mit Freunden. Seit ich Sport mache, schlafe ich besser und habe mehr Energie.",
"gloss": {
"treibst": "تمارس",
"fitnessstudio": "نادي رياضي",
"schlafe": "أنام",
"energie": "طاقة",
"montags": "أيام الاثنين",
"besser": "أفضل"
},
"qs": [
{
"q": "Wie oft macht er Sport?",
"qar": "من الذي يتكلم؟",
"opts": [
"Einmal",
"Dreimal",
"Fünfmal"
],
"a": 1
},
{
"q": "Er spielt sonntags Fußball.",
"qar": "يلعب رياضة متى؟",
"opts": [
"Richtig",
"Falsch"
],
"a": 0
},
{
"q": "Was ist besser geworden?",
"qar": "لماذا يلعب رياضة؟",
"opts": [
"Sein Gehalt",
"Sein Schlaf",
"Sein Deutsch"
],
"a": 1
}
]
},
{
"id": "l-b1-4",
"lvl": "B1",
"t": "المتنقلون للعمل",
"de": "Pendler",
"text": "Pendler\nRund 60 Prozent der Berufstätigen pendeln zur Arbeit, viele davon mehr als eine Stunde pro Tag. Experten warnen: Langes Pendeln führt zu Stress und weniger Freizeit. Manche Firmen bieten deshalb Homeoffice oder flexible Arbeitszeiten an, damit ihre Mitarbeiter zufriedener sind.",
"gloss": {
"pendeln": "يتنقل يومياً",
"experten": "خبراء",
"warnen": "يحذّرون",
"stress": "ضغط",
"freizeit": "وقت فراغ",
"flexible": "مرنة",
"zufriedener": "أكثر رضا",
"mitarbeiter": "موظفون"
},
"qs": [
{
"q": "Was kann langes Pendeln verursachen?",
"qar": "المتنقلون يذهبون إلى العمل كيف؟",
"opts": [
"Mehr Geld",
"Stress und weniger Freizeit",
"Bessere Gesundheit"
],
"a": 1
},
{
"q": "Firmen bieten manchmal Homeoffice an.",
"qar": "القطر أسرع من العربية.",
"opts": [
"Richtig",
"Falsch"
],
"a": 0
},
{
"q": "Wie viele Berufstätige pendeln laut Text?",
"qar": "المشكلة الأساسية ماذا؟",
"opts": [
"Etwa 6 Prozent",
"Etwa 16 Prozent",
"Etwa 60 Prozent"
],
"a": 2
}
]
},
{
"id": "l-b1-5",
"lvl": "B1",
"t": "رسالة من صاحب الشقة",
"de": "Brief des Vermieters",
"text": "Brief des Vermieters\nSehr geehrte Mieter, wegen Reparaturen an der Heizung wird das Wasser am Dienstag zwischen 9 und 15 Uhr abgestellt. Bitte füllen Sie rechtzeitig Wasser in Behälter. Wir bitten um Ihr Verständnis für die Unannehmlichkeiten.",
"gloss": {
"mieter": "مستأجرون",
"heizung": "تدفئة",
"abgestellt": "مقطوع",
"rechtzeitig": "في الوقت المناسب",
"behälter": "أوعية",
"verständnis": "تفهّم",
"unannehmlichkeiten": "إزعاج",
"reparaturen": "إصلاحات"
},
"qs": [
{
"q": "Warum wird das Wasser abgestellt?",
"qar": "صاحب الشقة يريد ماذا؟",
"opts": [
"Wegen Reparaturen an der Heizung",
"Wegen eines Rohrbruchs",
"Wegen eines Streiks"
],
"a": 0
},
{
"q": "Das Wasser fehlt den ganzen Tag.",
"qar": "الإيجار هيزيد إمتى؟",
"opts": [
"Richtig",
"Falsch"
],
"a": 1
},
{
"q": "Was sollen die Mieter tun?",
"qar": "لازم يرد إمتى؟",
"opts": [
"Wasser in Behälter füllen",
"Den Vermieter anrufen",
"Ausziehen"
],
"a": 0
}
]
},
{
"id": "l-b1-6",
"lvl": "B1",
"t": "رسالة قارئ عن التدخين",
"de": "Leserbrief: Rauchen",
"text": "Leserbrief: Rauchen\nIch finde, dass das Rauchen in Restaurants verboten bleiben sollte. Nichtraucher haben ein Recht auf saubere Luft. Außerdem ist Passivrauchen besonders für Kinder gefährlich. Wer rauchen möchte, kann das draußen tun.",
"gloss": {
"rauchen": "التدخين",
"nichtraucher": "غير المدخنين",
"recht": "حق",
"luft": "هواء",
"passivrauchen": "التدخين السلبي",
"gefährlich": "خطير",
"draußen": "في الخارج"
},
"qs": [
{
"q": "Was fordert der Autor?",
"qar": "الكاتب يريد ماذا؟",
"opts": [
"Rauchverbot in Restaurants beibehalten",
"Mehr Raucherzonen",
"Höhere Preise für Zigaretten"
],
"a": 0
},
{
"q": "Passivrauchen ist laut Autor für Kinder gefährlich.",
"qar": "التدخين ممنوع في كل مكان.",
"opts": [
"Richtig",
"Falsch"
],
"a": 0
},
{
"q": "Wo können Raucher rauchen?",
"qar": "الكاتب يشتكي من ماذا؟",
"opts": [
"Im Restaurant",
"Draußen",
"Im Auto"
],
"a": 1
}
]
},
{
"id": "l-b1-7",
"lvl": "B1",
"t": "تقرير رحلة",
"de": "Reisebericht",
"text": "Reisebericht\nLetzten Sommer bin ich allein durch Spanien gereist. Anfangs hatte ich Angst, aber ich habe schnell nette Leute kennengelernt. Weil ich kein Spanisch konnte, musste ich oft mit Händen und Füßen reden. Das war anstrengend, aber auch lustig. Nächstes Jahr möchte ich Portugal besuchen.",
"gloss": {
"allein": "وحدي",
"anfangs": "في البداية",
"kennengelernt": "تعرّفت على",
"anstrengend": "متعب",
"lustig": "مضحك",
"besuchen": "أزور",
"angst": "خوف"
},
"qs": [
{
"q": "Wie ist der Autor gereist?",
"qar": "الرحلة كانت أين؟",
"opts": [
"Mit der Familie",
"Allein",
"Mit einer Gruppe"
],
"a": 1
},
{
"q": "Warum musste er mit Händen und Füßen reden?",
"qar": "الجو كان سيئًا طوال الوقت.",
"opts": [
"Er konnte kein Spanisch.",
"Er war heiser.",
"Es war laut."
],
"a": 0
},
{
"q": "Nächstes Jahr möchte er nach Spanien.",
"qar": "الكاتب بيوصي بإيه؟",
"opts": [
"Richtig",
"Falsch"
],
"a": 1
}
]
},
{
"id": "l-b1-8",
"lvl": "B1",
"t": "جديد المكتبة",
"de": "Neues in der Bibliothek",
"text": "Neues in der Bibliothek\nDie Stadtbibliothek verlängert ab Januar ihre Öffnungszeiten. Sie ist dann auch samstags von 10 bis 16 Uhr geöffnet. Neu ist außerdem, dass Mitglieder E-Books kostenlos online ausleihen können. Die Jahresgebühr bleibt mit 15 Euro unverändert.",
"gloss": {
"verlängert": "تمدّد",
"öffnungszeiten": "ساعات العمل",
"mitglieder": "أعضاء",
"ausleihen": "يستعير",
"jahresgebühr": "رسوم سنوية",
"unverändert": "بدون تغيير",
"kostenlos": "مجاناً"
},
"qs": [
{
"q": "Was ist ab Januar neu?",
"qar": "المكتبة فتحت ماذا جديدًا؟",
"opts": [
"Die Bibliothek ist samstags geöffnet.",
"Die Bibliothek schließt früher.",
"Die Gebühr steigt."
],
"a": 0
},
{
"q": "Die Jahresgebühr wird teurer.",
"qar": "الحاجة الجديدة للطلبة بس.",
"opts": [
"Richtig",
"Falsch"
],
"a": 1
},
{
"q": "Was können Mitglieder online tun?",
"qar": "المكتبة فاتحة إمتى؟",
"opts": [
"E-Books ausleihen",
"Kurse buchen",
"Bücher kaufen"
],
"a": 0
}
]
}
]);
