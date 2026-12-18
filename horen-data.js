/* horen-data.js — نصف الاستماع: ٩ حوارات (٣ لكل مستوى)، ٥ سطور لكل حوار، وسؤالين فهم.
   كل حوار من عندنا. الصوت: horen/<id>-l<N>.mp3 للسطر، و horen/<id>-q<N>.mp3 لجملة السؤال. */
window.HOREN = [
/* ===== A1 ===== */
{id:'horen-a1-1', lvl:'A1', t:'التعارف في الكورس', de:'Sich vorstellen',
 lines:[
  {who:'Anna', de:'Guten Tag! Ich heiße Anna. Und Sie?', ar:'نهارك سعيد! اسمي آنا. وإنت؟'},
  {who:'Ahmed', de:'Hallo, ich heiße Ahmed. Ich komme aus Ägypten.', ar:'أهلاً، اسمي أحمد. أنا من مصر.'},
  {who:'Anna', de:'Aus welcher Stadt?', ar:'من أنهي مدينة؟'},
  {who:'Ahmed', de:'Aus Kairo. Ich wohne jetzt in Berlin.', ar:'من القاهرة. ساكن الآن في برلين.'},
  {who:'Anna', de:'Und was machen Sie hier?', ar:'وتفعل ماذا هنا؟'},
  {who:'Ahmed', de:'Ich lerne Deutsch. Ich möchte hier arbeiten.', ar:'أتعلم الألمانية. أريد أن أعمل هنا.'}],
 quiz:[
  {q:'Woher kommt Ahmed?', qar:'أحمد من أين؟', say:'Ich komme aus Ägypten. Aus Kairo.', opts:['Aus Berlin','Aus Kairo','Aus Alexandria'], a:1},
  {q:'Warum ist Ahmed in Berlin?', qar:'أحمد في برلين لماذا؟', say:'Ich lerne Deutsch. Ich möchte hier arbeiten.', opts:['Er macht Urlaub','Er lernt Deutsch und möchte arbeiten','Er studiert Medizin'], a:1}]},

{id:'horen-a1-2', lvl:'A1', t:'في المقهى', de:'Im Café',
 lines:[
  {who:'Kellner', de:'Guten Morgen! Was möchten Sie?', ar:'صباح الخير! تحب أن تطلب ماذا؟'},
  {who:'Gast', de:'Einen Kaffee, bitte.', ar:'قهوة لو سمحت.'},
  {who:'Kellner', de:'Mit Milch oder ohne Milch?', ar:'بحليب ولا من غير حليب؟'},
  {who:'Gast', de:'Mit Milch, aber ohne Zucker.', ar:'بحليب، بس من غير سكر.'},
  {who:'Kellner', de:'Gern. Das macht drei Euro fünfzig.', ar:'حاضر. الحساب تلات يورو وخمسين.'}],
 quiz:[
  {q:'Was trinkt der Gast?', qar:'الزبون يشرب ماذا؟', say:'Einen Kaffee mit Milch und ohne Zucker.', opts:['Tee mit Zucker','Kaffee mit Milch','Kaffee mit Zucker'], a:1},
  {q:'Wie viel kostet der Kaffee?', qar:'القهوة بكم؟', say:'Das macht drei Euro fünfzig.', opts:['3,15 €','13,50 €','3,50 €'], a:2}]},

{id:'horen-a1-3', lvl:'A1', t:'في السوبر ماركت', de:'Im Supermarkt',
 lines:[
  {who:'Ahmed', de:'Entschuldigung, wo ist das Brot?', ar:'من فضلك، الخبز أين؟'},
  {who:'Verkäuferin', de:'Hinten links, neben der Milch.', ar:'في الخلف على اليسار، جنب اللبن.'},
  {who:'Ahmed', de:'Danke. Und haben Sie Tomaten?', ar:'شكراً. وعندكم طماطم؟'},
  {who:'Verkäuferin', de:'Ja, aber nur noch wenige.', ar:'أيوه، بس فاضل قليل.'},
  {who:'Ahmed', de:'Dann nehme ich vier Tomaten und ein Brot.', ar:'إذن سآخذ أربع طماطم وخبزًا واحدًا.'}],
 quiz:[
  {q:'Wo ist das Brot?', qar:'الخبز أين؟', say:'Hinten links, neben der Milch.', opts:['Vorne rechts','Hinten links','Neben der Kasse'], a:1},
  {q:'Was kauft Ahmed?', qar:'أحمد يشتري ماذا؟', say:'Vier Tomaten und ein Brot.', opts:['Vier Tomaten und ein Brot','Vier Brote und eine Milch','Zwei Tomaten und Käse'], a:0}]},

/* ===== A2 ===== */
{id:'horen-a2-1', lvl:'A2', t:'عند الدكتور', de:'Beim Arzt',
 lines:[
  {who:'Ärztin', de:'Guten Morgen. Was fehlt Ihnen?', ar:'صباح الخير. ما الذي يؤلمك؟'},
  {who:'Patient', de:'Ich habe seit drei Tagen Kopfschmerzen und Fieber.', ar:'عندي صداع وحرارة منذ ثلاثة أيام.'},
  {who:'Ärztin', de:'Haben Sie auch Husten?', ar:'عندك كحة كذلك؟'},
  {who:'Patient', de:'Ja, ein bisschen. Und ich schlafe schlecht.', ar:'نعم، قليلًا. وأنام بشكل سيئ.'},
  {who:'Ärztin', de:'Sie sollten viel trinken und zwei Tage zu Hause bleiben.', ar:'لا بد أن تشرب كثيرًا وتقعد في البيت يومين.'}],
 quiz:[
  {q:'Seit wann hat der Patient Beschwerden?', qar:'المريض تعبان من امتى؟', say:'Ich habe seit drei Tagen Kopfschmerzen und Fieber.', opts:['Seit gestern','Seit einer Woche','Seit drei Tagen'], a:2},
  {q:'Was soll der Patient machen?', qar:'المريض المفروض أن يفعل ماذا؟', say:'Sie sollten viel trinken und zwei Tage zu Hause bleiben.', opts:['Viel trinken und zu Hause bleiben','Sofort ins Krankenhaus gehen','Mehr Sport machen'], a:0}]},

{id:'horen-a2-2', lvl:'A2', t:'سؤال عن شقة', de:'Wohnungssuche',
 lines:[
  {who:'Anrufer', de:'Guten Tag, ich rufe wegen der Wohnung an. Ist sie noch frei?', ar:'نهارك سعيد، أتصل بخصوص الشقة. ما زالت فاضية؟'},
  {who:'Vermieter', de:'Ja, sie ist ab dem ersten Mai frei.', ar:'أيوه، فاضية من أول مايو.'},
  {who:'Anrufer', de:'Wie groß ist die Wohnung?', ar:'الشقة كم غرفة؟'},
  {who:'Vermieter', de:'Sie hat zwei Zimmer, eine Küche und ein Bad.', ar:'فيها أوضتين ومطبخ وحمام.'},
  {who:'Anrufer', de:'Und wie hoch ist die Miete?', ar:'والإيجار كم؟'},
  {who:'Vermieter', de:'Vierhundertfünfzig Euro warm, ohne Strom.', ar:'٤٥٠ يورو شامل، من غير الكهربا.'}],
 quiz:[
  {q:'Ab wann ist die Wohnung frei?', qar:'الشقة فاضية من امتى؟', say:'Sie ist ab dem ersten Mai frei.', opts:['Ab dem ersten März','Ab dem ersten Mai','Ab dem ersten Juni'], a:1},
  {q:'Was ist in der Miete nicht enthalten?', qar:'ما الذي غير شامل في الإيجار؟', say:'Vierhundertfünfzig Euro warm, ohne Strom.', opts:['Das Wasser','Die Heizung','Der Strom'], a:2}]},

{id:'horen-a2-3', lvl:'A2', t:'اتفاق على خروجة', de:'Eine Verabredung',
 lines:[
  {who:'Lena', de:'Hast du am Samstag Zeit?', ar:'عندك وقت السبت؟'},
  {who:'Omar', de:'Am Samstag muss ich arbeiten. Warum?', ar:'السبت لا بد أن أعمل. لماذا؟'},
  {who:'Lena', de:'Wir wollten ins Kino gehen.', ar:'كنا نريد أن نذهب إلى السينما.'},
  {who:'Omar', de:'Schade. Geht es auch am Sonntag?', ar:'خسارة. ينفع الحد؟'},
  {who:'Lena', de:'Ja, am Sonntag um sechs passt es mir gut.', ar:'أيوه، الحد الساعة ٦ يناسبني.'}],
 quiz:[
  {q:'Warum kann Omar am Samstag nicht kommen?', qar:'عمر غير قادر السبت لماذا؟', say:'Am Samstag muss ich arbeiten.', opts:['Er ist krank','Er muss arbeiten','Er fährt weg'], a:1},
  {q:'Wann treffen sie sich?', qar:'هيتقابلوا امتى؟', say:'Am Sonntag um sechs passt es mir gut.', opts:['Samstag um sechs','Sonntag um sechs','Sonntag um acht'], a:1}]},

/* ===== B1 ===== */
{id:'horen-b1-1', lvl:'B1', t:'الشغل من البيت', de:'Homeoffice',
 lines:[
  {who:'Sara', de:'Ich finde, dass Homeoffice viele Vorteile hat.', ar:'أنا أرى أن العمل من البيت له مزايا كثيرة.'},
  {who:'Tim', de:'Das stimmt, aber man hat weniger Kontakt zu den Kollegen.', ar:'صح، بس التواصل مع الزمايل بيقل.'},
  {who:'Sara', de:'Deshalb arbeite ich zwei Tage zu Hause und drei im Büro.', ar:'لذلك أعمل يومين من البيت وثلاثة في المكتب.'},
  {who:'Tim', de:'Das ist ein guter Kompromiss. Und wie ist es mit der Konzentration?', ar:'هذا حل وسط جيد. والتركيز؟'},
  {who:'Sara', de:'Zu Hause arbeite ich ruhiger, aber ich muss Pausen planen.', ar:'في البيت أعمل أهدأ، لكن لا بد أن أخطط للراحات.'}],
 quiz:[
  {q:'Wie oft ist Sara im Büro?', qar:'سارة في المكتب كم من الوقت؟', say:'Ich arbeite zwei Tage zu Hause und drei im Büro.', opts:['Zwei Tage','Drei Tage','Fünf Tage'], a:1},
  {q:'Was ist laut Tim der Nachteil?', qar:'ما العيب في رأي تيم؟', say:'Man hat weniger Kontakt zu den Kollegen.', opts:['Weniger Kontakt zu den Kollegen','Mehr Arbeit','Weniger Geld'], a:0}]},

{id:'horen-b1-2', lvl:'B1', t:'جار جديد', de:'Ein neuer Nachbar',
 lines:[
  {who:'Herr Weber', de:'Guten Tag, ich bin Ihr neuer Nachbar.', ar:'نهارك سعيد، أنا جارك الجديد.'},
  {who:'Frau Klein', de:'Willkommen im Haus! Wann sind Sie eingezogen?', ar:'أهلاً بيك في العمارة! انتقلت امتى؟'},
  {who:'Herr Weber', de:'Am Montag. Ich habe noch viele Kartons.', ar:'يوم الاثنين. ما زال عندي كراتين كثيرة.'},
  {who:'Frau Klein', de:'Brauchen Sie Hilfe? Mein Sohn kann tragen.', ar:'تحتاج مساعدة؟ ابني يستطيع أن يشيل.'},
  {who:'Herr Weber', de:'Das wäre sehr nett. Vielleicht am Samstag?', ar:'هذا سيكون لطيفًا جدًا. يمكن السبت؟'}],
 quiz:[
  {q:'Wann ist Herr Weber eingezogen?', qar:'مستر فيبر انتقل امتى؟', say:'Am Montag. Ich habe noch viele Kartons.', opts:['Am Montag','Am Samstag','Am ersten Mai'], a:0},
  {q:'Was bietet Frau Klein an?', qar:'مدام كلاين عرضت ماذا؟', say:'Brauchen Sie Hilfe? Mein Sohn kann tragen.', opts:['Einen Parkplatz','Hilfe beim Tragen','Ein Zimmer'], a:1}]},

{id:'horen-b1-3', lvl:'B1', t:'مقابلة عمل', de:'Ein Bewerbungsgespräch',
 lines:[
  {who:'Personalchefin', de:'Warum haben Sie sich bei uns beworben?', ar:'لماذا تقدمت عندنا؟'},
  {who:'Bewerber', de:'Weil ich gern mit Menschen arbeite und die Stelle gut zu mir passt.', ar:'لأني أحب العمل مع الناس والوظيفة مناسبة لي.'},
  {who:'Personalchefin', de:'Welche Erfahrung bringen Sie mit?', ar:'عندك ماذا من خبرة؟'},
  {who:'Bewerber', de:'Ich habe drei Jahre in einer Werkstatt gearbeitet.', ar:'اشتغلت تلات سنين في ورشة.'},
  {who:'Personalchefin', de:'Und wann könnten Sie anfangen?', ar:'وتقدر تبدأ امتى؟'},
  {who:'Bewerber', de:'Ab dem ersten nächsten Monats.', ar:'من أول الشهر الجاي.'}],
 quiz:[
  {q:'Warum hat sich der Bewerber beworben?', qar:'لماذا تقدم المتقدم؟', say:'Weil ich gern mit Menschen arbeite und die Stelle gut zu mir passt.', opts:['Wegen des Gehalts','Weil er gern mit Menschen arbeitet','Weil die Firma nah ist'], a:1},
  {q:'Wann könnte er anfangen?', qar:'يقدر يبدأ امتى؟', say:'Ab dem ersten nächsten Monats.', opts:['Sofort','Ab dem ersten nächsten Monats','In einem Jahr'], a:1}]}
];
