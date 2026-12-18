/* horen-data-2.js — عشرة حوارات إضافية (A1) من مواضيع الملف التاني، بنفس عمق التسعة الأولى.
   المواضيع: الساعة، العيلة، المهنة، الطريق، المطعم، التهجّي، الجو، الهوايات، شراء هدوم، يومي. */
window.HOREN = (window.HOREN || []).concat([
{id:'horen-a1-4', lvl:'A1', t:'الساعة', de:'Nach der Uhrzeit fragen',
 lines:[
  {who:'Ahmed', de:'Entschuldigung, wie spät ist es?', ar:'من فضلك، الساعة كم؟'},
  {who:'Frau', de:'Es ist halb neun.', ar:'الساعة تمانية ونص.'},
  {who:'Ahmed', de:'Danke. Wann beginnt der Kurs?', ar:'شكراً. الكورس يبدأ امتى؟'},
  {who:'Frau', de:'Um neun Uhr. Sie haben noch eine halbe Stunde.', ar:'الساعة ٩. ما زال معك نصف ساعة.'},
  {who:'Ahmed', de:'Gut, dann trinke ich noch einen Kaffee.', ar:'حسنًا، إذن سأشرب قهوة كذلك.'},
  {who:'Frau', de:'Der Kaffeeautomat ist dort hinten.', ar:'ماكينة القهوة هناك في الخلف.'}],
 quiz:[
  {q:'Wie spät ist es?', qar:'الساعة كم؟', say:'Es ist halb neun.', opts:['8:30','9:30','8:15'], a:0},
  {q:'Wann beginnt der Kurs?', qar:'الكورس يبدأ امتى؟', say:'Um neun Uhr. Sie haben noch eine halbe Stunde.', opts:['Um acht Uhr','Um halb neun','Um neun Uhr'], a:2}]},

{id:'horen-a1-5', lvl:'A1', t:'عيلتي', de:'Meine Familie',
 lines:[
  {who:'Lisa', de:'Hast du Geschwister?', ar:'عندك إخوة؟'},
  {who:'Ahmed', de:'Ja, ich habe einen Bruder und zwei Schwestern.', ar:'نعم، عندي أخ وأختان.'},
  {who:'Lisa', de:'Wie alt ist dein Bruder?', ar:'أخوك عنده كم سنة؟'},
  {who:'Ahmed', de:'Er ist zwanzig Jahre alt und studiert Medizin.', ar:'عنده عشرون سنة ويدرس الطب.'},
  {who:'Lisa', de:'Und deine Schwestern?', ar:'وأخواتك؟'},
  {who:'Ahmed', de:'Sie sind noch klein. Sie gehen zur Schule.', ar:'ما زالا صغيرين. يذهبان إلى المدرسة.'}],
 quiz:[
  {q:'Wie viele Schwestern hat Ahmed?', qar:'أحمد عنده كم أخت؟', say:'Ich habe einen Bruder und zwei Schwestern.', opts:['Eine','Zwei','Drei'], a:1},
  {q:'Was macht der Bruder?', qar:'أخوه يعمل ماذا؟', say:'Er ist zwanzig Jahre alt und studiert Medizin.', opts:['Er arbeitet in einer Firma','Er studiert Medizin','Er geht zur Schule'], a:1}]},

{id:'horen-a1-6', lvl:'A1', t:'المهنة', de:'Der Beruf',
 lines:[
  {who:'Herr Braun', de:'Was sind Sie von Beruf?', ar:'تعمل ماذا؟'},
  {who:'Frau Nour', de:'Ich bin Lehrerin. Und Sie?', ar:'أنا مدرسة. وحضرتك؟'},
  {who:'Herr Braun', de:'Ich bin Koch. Ich arbeite in einem Restaurant.', ar:'أنا طباخ. أعمل في مطعم.'},
  {who:'Frau Nour', de:'Das klingt interessant. Wie lange arbeiten Sie schon dort?', ar:'هذا يبدو ممتعًا. تعمل هناك منذ متى؟'},
  {who:'Herr Braun', de:'Seit fünf Jahren. Die Arbeit ist hart, aber ich mag sie.', ar:'من خمس سنين. الشغل تعب، بس بحبه.'}],
 quiz:[
  {q:'Was ist Herr Braun von Beruf?', qar:'مستر براون يعمل ماذا؟', say:'Ich bin Koch. Ich arbeite in einem Restaurant.', opts:['Lehrer','Koch','Arzt'], a:1},
  {q:'Wie lange arbeitet er dort?', qar:'يعمل هناك منذ متى؟', say:'Seit fünf Jahren.', opts:['Seit zwei Jahren','Seit fünf Jahren','Seit zehn Jahren'], a:1}]},

{id:'horen-a1-7', lvl:'A1', t:'السؤال عن الطريق', de:'Den Weg fragen',
 lines:[
  {who:'Tourist', de:'Entschuldigung, wo ist der Bahnhof?', ar:'من فضلك، محطة القطار أين؟'},
  {who:'Passant', de:'Gehen Sie geradeaus und dann die zweite Straße links.', ar:'امشِ مباشرة وبعدها الشارع الثاني شمالًا.'},
  {who:'Tourist', de:'Ist es weit?', ar:'بعيد؟'},
  {who:'Passant', de:'Nein, nur fünf Minuten zu Fuß.', ar:'لأ، خمس دقايق مشي بس.'},
  {who:'Tourist', de:'Gibt es auch einen Bus?', ar:'فيه باص كذلك؟'},
  {who:'Passant', de:'Ja, die Linie 5, aber zu Fuß ist es schneller.', ar:'أيوه، خط ٥، بس المشي أسرع.'}],
 quiz:[
  {q:'Wie geht man zum Bahnhof?', qar:'نذهب إلى المحطة كيف؟', say:'Gehen Sie geradeaus und dann die zweite Straße links.', opts:['Nach rechts','Geradeaus, dann links','Zurück'], a:1},
  {q:'Wie lange dauert es zu Fuß?', qar:'المشي يأخذ كم من الوقت؟', say:'Nein, nur fünf Minuten zu Fuß.', opts:['Fünf Minuten','Zehn Minuten','Zwanzig Minuten'], a:0}]},

{id:'horen-a1-8', lvl:'A1', t:'في المطعم', de:'Im Restaurant',
 lines:[
  {who:'Kellner', de:'Guten Abend. Haben Sie schon gewählt?', ar:'مساء الخير. اخترت بالفعل؟'},
  {who:'Gast', de:'Ja, ich nehme die Suppe und ein Wasser.', ar:'نعم، سآخذ الشوربة وماءً.'},
  {who:'Kellner', de:'Möchten Sie auch ein Dessert?', ar:'تحب حلويات كذلك؟'},
  {who:'Gast', de:'Nein, danke. Aber ich hätte gern einen Tee.', ar:'لا شكرًا. لكني أريد شايًا.'},
  {who:'Kellner', de:'Sehr gern. Möchten Sie die Rechnung jetzt?', ar:'حاضر. تحب الفاتورة الآن؟'},
  {who:'Gast', de:'Ja, bitte. Zusammen, bitte.', ar:'أيوه لو سمحت. الحساب كله مع بعض.'}],
 quiz:[
  {q:'Was bestellt der Gast?', qar:'الزبون يطلب ماذا؟', say:'Ich nehme die Suppe und ein Wasser.', opts:['Suppe und Wasser','Pizza und Cola','Salat und Tee'], a:0},
  {q:'Was möchte der Gast trinken?', qar:'الزبون يريد أن يشرب ماذا؟', say:'Ich hätte gern einen Tee.', opts:['Kaffee','Tee','Saft'], a:1}]},

{id:'horen-a1-9', lvl:'A1', t:'التهجّي', de:'Buchstabieren',
 lines:[
  {who:'Frau Klein', de:'Wie ist Ihr Name, bitte?', ar:'اسمك ماذا من فضلك؟'},
  {who:'Ahmed', de:'Ahmed Tawfik.', ar:'أحمد توفيق.'},
  {who:'Frau Klein', de:'Wie schreibt man das?', ar:'يُكتب كيف؟'},
  {who:'Ahmed', de:'A-H-M-E-D, T-A-W-F-I-K.', ar:'أ-ه-م-د، ت-ا-و-ف-ي-ك.'},
  {who:'Frau Klein', de:'Danke. Und Ihre Adresse?', ar:'شكراً. وعنوانك؟'},
  {who:'Ahmed', de:'Ich wohne in Kairo. Die genaue Adresse schreibe ich auf.', ar:'ساكن في القاهرة. العنوان بالتفصيل هكتبه.'}],
 quiz:[
  {q:'Wie heißt der Mann?', qar:'اسم الرجل ماذا؟', say:'Ahmed Tawfik.', opts:['Ahmed Tawfik','Tawfik Ahmed','Ahmed Salim'], a:0},
  {q:'Wo wohnt er?', qar:'تسكن أين؟', say:'Ich wohne in Kairo.', opts:['In Berlin','In Kairo','In Alexandria'], a:1}]},

{id:'horen-a1-10', lvl:'A1', t:'الجو', de:'Das Wetter',
 lines:[
  {who:'Mia', de:'Wie ist das Wetter heute?', ar:'الجو اليوم كيف؟'},
  {who:'Ahmed', de:'Es regnet und es ist kalt.', ar:'بتمطر والجو بارد.'},
  {who:'Mia', de:'Und morgen?', ar:'وبكرة؟'},
  {who:'Ahmed', de:'Morgen scheint die Sonne. Es wird warm.', ar:'غدًا الشمس ستطلع. الجو سيكون دافئًا.'},
  {who:'Mia', de:'Super. Dann gehen wir in den Park.', ar:'جميل. يبقى نروح الجنينة.'}],
 quiz:[
  {q:'Wie ist das Wetter morgen?', qar:'الجو غدًا كيف؟', say:'Morgen scheint die Sonne. Es wird warm.', opts:['Regen','Sonne','Schnee'], a:1},
  {q:'Wie ist das Wetter heute?', qar:'الجو اليوم كيف؟', say:'Es regnet und es ist kalt.', opts:['Es regnet und ist kalt','Es ist heiß','Es schneit'], a:0}]},

{id:'horen-a1-11', lvl:'A1', t:'الهوايات', de:'Hobbys',
 lines:[
  {who:'Tom', de:'Was machst du gern in deiner Freizeit?', ar:'تحب أن تفعل ماذا في وقت فراغك؟'},
  {who:'Yara', de:'Ich lese gern und gehe schwimmen.', ar:'أحب أن أقرأ وأذهب لأسبح.'},
  {who:'Tom', de:'Ich spiele Gitarre. Möchtest du mitkommen?', ar:'أنا بعزف جيتار. تحب تيجي معايا؟'},
  {who:'Yara', de:'Gern! Wann denn?', ar:'بكل سرور! متى إذن؟'},
  {who:'Tom', de:'Am Donnerstag um sieben bei mir.', ar:'الخميس الساعة ٧ عندي.'}],
 quiz:[
  {q:'Was macht Yara gern?', qar:'يارا تحب أن تفعل ماذا؟', say:'Ich lese gern und gehe schwimmen.', opts:['Fußball spielen','Lesen und schwimmen','Gitarre spielen'], a:1},
  {q:'Wann treffen sie sich?', qar:'هيتقابلوا امتى؟', say:'Am Donnerstag um sieben bei mir.', opts:['Am Donnerstag um sieben','Am Freitag um sechs','Am Samstag um acht'], a:0}]},

{id:'horen-a1-12', lvl:'A1', t:'شراء هدوم', de:'Kleidung kaufen',
 lines:[
  {who:'Verkäufer', de:'Kann ich Ihnen helfen?', ar:'أقدر أساعدك؟'},
  {who:'Kundin', de:'Ja, ich suche eine blaue Jacke in Größe M.', ar:'أيوه، بدور على جاكيت أزرق مقاس M.'},
  {who:'Verkäufer', de:'Hier, bitte. Sie kostet neunundvierzig Euro.', ar:'تفضل. سعرها ٤٩ يورو.'},
  {who:'Kundin', de:'Kann ich sie anprobieren?', ar:'أقدر أقيسها؟'},
  {who:'Verkäufer', de:'Natürlich. Die Kabine ist dort rechts.', ar:'طبعاً. غرفة القياس هناك يمين.'},
  {who:'Kundin', de:'Danke, die nehme ich.', ar:'شكراً، هاخدها.'}],
 quiz:[
  {q:'Wie viel kostet die Jacke?', qar:'الجاكيت بكم؟', say:'Sie kostet neunundvierzig Euro.', opts:['19 Euro','39 Euro','49 Euro'], a:2},
  {q:'Was möchte die Kundin?', qar:'العميلة تريد ماذا؟', say:'Ich suche eine blaue Jacke in Größe M.', opts:['Eine blaue Jacke','Ein weißes Hemd','Eine schwarze Hose'], a:0}]},

{id:'horen-a1-13', lvl:'A1', t:'يومي', de:'Mein Tag',
 lines:[
  {who:'Anna', de:'Wann stehst du auf?', ar:'بتصحى امتى؟'},
  {who:'Ahmed', de:'Ich stehe um sechs Uhr auf und frühstücke.', ar:'أصحو الساعة ٦ وأفطر.'},
  {who:'Anna', de:'Und wann beginnt deine Arbeit?', ar:'وشغلك يبدأ امتى؟'},
  {who:'Ahmed', de:'Um acht Uhr. Ich fahre mit dem Bus.', ar:'الساعة ٨. أذهب بالباص.'},
  {who:'Anna', de:'Wie lange fährst du?', ar:'تأخذ كم من الوقت في الطريق؟'},
  {who:'Ahmed', de:'Ungefähr dreißig Minuten.', ar:'حوالي تلاتين دقيقة.'}],
 quiz:[
  {q:'Wann steht Ahmed auf?', qar:'أحمد بيصحى امتى؟', say:'Ich stehe um sechs Uhr auf und frühstücke.', opts:['Um fünf','Um sechs','Um acht'], a:1},
  {q:'Wie fährt er zur Arbeit?', qar:'يذهب إلى العمل كيف؟', say:'Ich fahre mit dem Bus.', opts:['Mit dem Bus','Mit dem Zug','Mit dem Fahrrad'], a:0}]}
]);
