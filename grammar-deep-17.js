/* grammar-deep-17.js — الدرس ١٧: wollen والجملة المقوسة. بيتحمّل بعد grammar-deep.js. */
window.GDEEP[17]={
 de:'Modalverb wollen · Satzklammer',
 t:'wollen والجملة المقوسة',
 ref:'محتوى من عندنا — wollen والجملة المقوسة، مستوى A1',
 why:[
  'wollen من عيلة الأفعال المساعدة (Modalverben)، ودي عيلة ليها سلوك مختلف عن الأفعال العادية في حاجتين: تصريفها، ومكان الفعل التاني. لو فهمت الحاجتين دول، باقي الأفعال المساعدة (können، müssen، dürfen) هتيجي على نفس القالب.',
  'التصريف: ich will، du willst، er/sie/es will، wir wollen، ihr wollt، sie/Sie wollen. الغريبة الوحيدة اللي لازم تتحفظ: er وsie وes مابياخدوش نهاية خالص — will مش willt. وده عكس كل الأفعال العادية اللي خدتها لحد دلوقتي (er kommt، er lernt). والسبب إن الفعل المساعد نفسه بيشيل علامة الفاعل، فمش محتاج -t زيادة.',
  'المكان: الفعل المساعد في المكان التاني زي أي فعل، والفعل التاني (اللي بيقول إنت عايز تعمل إيه) بيروح آخر الجملة في صورة مصدر — يعني زي ما هو في القاموس، من غير أي نهاية. Ich will nach Berlin fahren. اللي بين الاتنين (nach Berlin) هو اللي بنسميه «القوس»: الفعل المساعد فتح القوس، والمصدر قفله.',
  'والقوس ده بيستوعب كل حاجة: الوقت، المكان، المفعول، والنفي. Ich will morgen mit dem Bus nach Berlin fahren. ولو فيه ضمير مفعول، بيروح قبل المصدر: Ich will es kaufen. اللي مابيدخلش جوه القوس هو المصدر نفسه، لأنه دايماً آخر حاجة.',
  'الفرق بين wollen وmöchten: الاتنين معناهم «عايز»، بس wollen أقوى — نية مؤكدة. möchten أهدى وبتستخدمها مع الغريب وفي المحل والمكتب. مع صحابك «Ich will» عادي، ومع موظف أو دكتور «Ich möchte» أفضل. وفيه فرق تاني مهم: möchten بتاخد اسم (Ich möchte einen Kaffee)، وwollen بتحتاج فعل بعدها (Ich will einen Kaffee trinken).'
 ],
 tables:[
  {t:'wollen في المضارع — لاحظ er/sie/es',
   note:'الضمير er وsie وes مابياخدوش نهاية. دي الحاجة الوحيدة اللي لازم تتحفظ في الجدول ده.',
   head:['الفاعل','wollen','الجملة'],
   rows:[
    ['ich','will','Ich will lernen.'],
    ['du','willst','Du willst lernen.'],
    ['er/sie/es','will','Er will lernen.'],
    ['wir','wollen','Wir wollen lernen.'],
    ['ihr','wollt','Ihr wollt lernen.'],
    ['sie/Sie','wollen','Sie wollen lernen.']
   ]},
  {t:'الجملة المقوسة: المساعد تاني، والمصدر آخر',
   note:'كل اللي بينهم جوه القوس. المصدر مابيتصرفش ومابيتحركش من الآخر. الجدول ده بالعرض الضيق: الجملة فوق، والقوس تحتها.',
   head:['الجملة','القوس'],
   rows:[
    ['Ich will nach Berlin fahren.','nach Berlin'],
    ['Ich will morgen aufstehen.','morgen'],
    ['Er will einen Kaffee trinken.','einen Kaffee'],
    ['Wir wollen Deutsch lernen.','Deutsch'],
    ['Ich will heute nicht arbeiten.','heute nicht'],
    ['Willst du mitkommen?','—']
   ]},
  {t:'wollen ولا möchten؟',
   note:'المعنى قريب، والأدب مختلف. ومهم كمان: möchten بتاخد اسم بعدها، وwollen لازم بعدها فعل. القاعدة: مع الغريب والموظف اختار möchten.',
   head:['الموقف','الصيغة'],
   rows:[
    ['مع موظف أو دكتور','Ich möchte einen Termin machen.'],
    ['مع صاحبك','Ich will mitkommen.'],
    ['اسم بس، من غير فعل','Ich möchte einen Kaffee.'],
    ['نية قوية + فعل','Ich will nach Berlin fahren.'],
    ['غلط شائع','Ich will einen Kaffee. (ناقصة فعل)']
   ]}
 ],
 verbs:[
  {t:'١٢ جملة بـwollen — بالترتيب الصح',
   note:'اقرأها بصوت عالي، وخد بالك إن المصدر آخر كلمة في كل جملة.',
   head:['الجملة','الترجمة'],
   rows:[
    ['Ich will Deutsch lernen.','عايز أتعلم ألماني.'],
    ['Ich will in Deutschland arbeiten.','عايز أشتغل في ألمانيا.'],
    ['Ich will eine Ausbildung machen.','عايز أعمل تدريب مهني.'],
    ['Ich will früh aufstehen.','عايز أصحى بدري.'],
    ['Ich will mit dem Bus fahren.','عايز أروح بالأتوبيس.'],
    ['Ich will heute zu Hause bleiben.','عايز أقعد في البيت النهاردة.'],
    ['Wir wollen zusammen kochen.','عايزين نطبخ مع بعض.'],
    ['Er will einen Termin machen.','عايز يعمل ميعاد.'],
    ['Sie will nicht kommen.','هي مش عايزة تيجي.'],
    ['Willst du etwas trinken?','عايز تشرب حاجة؟'],
    ['Wollt ihr mitkommen?','عايزين تيجوا معانا؟'],
    ['Ich will das nicht machen.','مش عايز أعمل ده.']
   ]}
 ],
 mistakes:[
  {wrong:'Er willt nach Berlin fahren.',right:'Er will nach Berlin fahren.',why:'الأفعال المساعدة مابتاخدش -t مع er/sie/es. will مش willt — زي kann وmuss.'},
  {wrong:'Ich will fahren nach Berlin.',right:'Ich will nach Berlin fahren.',why:'المصدر آخر الجملة دايماً. المكان بييجي قبله جوه القوس.'},
  {wrong:'Ich will morgen nach Berlin fahren kann.',right:'Ich will morgen nach Berlin fahren.',why:'مش بنجمع فعلين مساعدين. فعل مساعد واحد + مصدر.'},
  {wrong:'Ich will einen Kaffee.',right:'Ich möchte einen Kaffee.',why:'wollen بتحتاج فعل بعدها. لو عايز اسم بس، استخدم möchten.'}
 ],
 ex:[
  {pt:'تصريف wollen',type:'اختيار',q:'Ich ___ Deutsch lernen.',o:['will','willst','wollen'],a:0,why:'مع ich = will.'},
  {pt:'تصريف wollen',type:'اختيار',q:'Du ___ nach Berlin fahren.',o:['willst','will','wollt'],a:0,why:'مع du = willst.'},
  {pt:'تصريف wollen',type:'اختيار',q:'Er ___ einen Termin machen.',o:['will','willt','wollen'],a:0,why:'مع er مفيش نهاية: will.'},
  {pt:'تصريف wollen',type:'اختيار',q:'Wir ___ zusammen kochen.',o:['wollen','wollt','will'],a:0,why:'مع wir = wollen.'},
  {pt:'تصريف wollen',type:'اختيار',q:'Ihr ___ mitkommen.',o:['wollt','wollen','willst'],a:0,why:'مع ihr = wollt.'},
  {pt:'تصريف wollen',type:'اختيار',q:'Sie (هم) ___ früh aufstehen.',o:['wollen','wollt','will'],a:0,why:'مع sie = wollen.'},
  {pt:'ترتيب الجملة',type:'اختيار',q:'«عايز أروح برلين.»',o:['Ich will nach Berlin fahren.','Ich will fahren nach Berlin.','Ich nach Berlin will fahren.'],a:0,why:'المساعد تاني، والمصدر آخر الجملة.'},
  {pt:'ترتيب الجملة',type:'اختيار',q:'«عايز أصحى بدري بكرة.»',o:['Ich will morgen früh aufstehen.','Ich will aufstehen morgen früh.','Ich morgen früh will aufstehen.'],a:0,why:'الوقت جوه القوس، والمصدر آخر حاجة.'},
  {pt:'ترتيب الجملة',type:'اختيار',q:'«مش عايزة تيجي.»',o:['Sie will nicht kommen.','Sie will kommen nicht.','Sie nicht will kommen.'],a:0,why:'nicht جوه القوس، والمصدر آخر الجملة.'},
  {pt:'ترتيب الجملة',type:'اختيار',q:'«عايز تشرب حاجة؟»',o:['Willst du etwas trinken?','Du willst etwas trinken?','Willst du trinken etwas?'],a:0,why:'في السؤال المساعد بيطلع أول، والمصدر آخر الجملة.'},
  {pt:'ترتيب الجملة',type:'اختيار',q:'«عايزين نطبخ مع بعض.»',o:['Wir wollen zusammen kochen.','Wir wollen kochen zusammen.','Wir zusammen wollen kochen.'],a:0,why:'zusammen جوه القوس، وkochen آخر الجملة.'},
  {pt:'ترتيب الجملة',type:'اختيار',q:'«هو عايز يشرب قهوة.»',o:['Er will einen Kaffee trinken.','Er will trinken einen Kaffee.','Er einen Kaffee will trinken.'],a:0,why:'المفعول جوه القوس، والمصدر آخر الجملة.'},
  {pt:'ترتيب الجملة',type:'اختيار',q:'«عايز أشتغل في ألمانيا.»',o:['Ich will in Deutschland arbeiten.','Ich will arbeiten in Deutschland.','Ich in Deutschland will arbeiten.'],a:0,why:'المكان جوه القوس، وarbeiten آخر الجملة.'},
  {pt:'ترتيب الجملة',type:'اختيار',q:'«مش عايز أعمل ده.»',o:['Ich will das nicht machen.','Ich will nicht machen das.','Ich nicht will das machen.'],a:0,why:'المفعول قبل nicht، والمصدر آخر الجملة.'},
  {pt:'wollen ولا möchten',type:'اختيار',q:'مع موظف في المكتب: «___ einen Termin machen, bitte.»',o:['Ich möchte','Ich will','Ich willst'],a:0,why:'مع الموظف möchten أهدى وأدب.'},
  {pt:'wollen ولا möchten',type:'اختيار',q:'عايز قهوة (اسم بس، من غير فعل): «___ einen Kaffee.»',o:['Ich möchte','Ich will','Ich willst'],a:0,why:'wollen بتحتاج فعل بعدها، فمع الاسم بنستخدم möchten.'},
  {pt:'wollen ولا möchten',type:'اختيار',q:'مع صاحبك: «Ich ___ mitkommen.»',o:['will','möchte','willst'],a:0,why:'مع صاحبك wollen عادي، وmöchten برضه صح بس أهدى.'},
  {pt:'wollen ولا möchten',type:'اختيار',q:'«عايز أتعلم ألماني.» (نية قوية)',o:['Ich will Deutsch lernen.','Ich möchte Deutsch lernen.','Ich will Deutsch lerne.'],a:0,why:'النية القوية بـwollen، والمصدر في الآخر.'},
  {pt:'ترجمة',type:'ترجمة',q:'«عايز أعمل تدريب مهني.»',o:['Ich will eine Ausbildung machen.','Ich will machen eine Ausbildung.','Ich eine Ausbildung will machen.'],a:0,why:'المفعول جوه القوس، والمصدر آخر الجملة.'},
  {pt:'ترجمة',type:'ترجمة',q:'«عايز أقعد في البيت النهاردة.»',o:['Ich will heute zu Hause bleiben.','Ich will bleiben heute zu Hause.','Ich heute will zu Hause bleiben.'],a:0,why:'الوقت والمكان جوه القوس، وbleiben آخر الجملة.'},
  {pt:'ترجمة',type:'ترجمة',q:'«عايزين نروح بالأتوبيس.»',o:['Wir wollen mit dem Bus fahren.','Wir wollen fahren mit dem Bus.','Wir mit dem Bus wollen fahren.'],a:0,why:'mit dem Bus جوه القوس، وfahren آخر الجملة.'},
  {pt:'ترجمة',type:'ترجمة',q:'«عايزين تيجوا معانا؟»',o:['Wollt ihr mitkommen?','Ihr wollt mitkommen?','Wollt ihr mitkommen mit uns?'],a:0,why:'السؤال بالمساعد في الأول، والمصدر آخر الجملة.'},
  {pt:'ترجمة',type:'ترجمة',q:'«هي عايزة تعمل ميعاد.»',o:['Sie will einen Termin machen.','Sie will machen einen Termin.','Sie willt einen Termin machen.'],a:0,why:'sie = will (مش willt)، والمصدر آخر الجملة.'},
  {pt:'ترجمة',type:'ترجمة',q:'«عايز أشتري تذكرة.»',o:['Ich will eine Fahrkarte kaufen.','Ich will kaufen eine Fahrkarte.','Ich eine Fahrkarte will kaufen.'],a:0,why:'المفعول جوه القوس، وkaufen آخر الجملة.'},
  {pt:'نفي wollen',type:'اختيار',q:'«مش عايز آكل.»',o:['Ich will nicht essen.','Ich will esse nicht.','Ich nicht will essen.'],a:0,why:'nicht بعد المساعد، والمصدر آخر الجملة.'},
  {pt:'نفي wollen',type:'اختيار',q:'«إحنا مش عايزين نستنى.»',o:['Wir wollen nicht warten.','Wir wollen warten nicht.','Wir nicht wollen warten.'],a:0,why:'nicht جوه القوس، والمصدر آخر الجملة.'},
  {pt:'سؤال بـwollen',type:'اختيار',q:'«عايز حاجة تشربها؟» (رسمي)',o:['Möchten Sie etwas trinken?','Wollen Sie etwas trinken?','Möchtest du etwas trinken?'],a:0,why:'الرسمي مع Sie = möchten، والمصدر آخر الجملة.'},
  {pt:'سؤال بـwollen',type:'اختيار',q:'«عايز تيجي معايا؟» (مع صاحبك)',o:['Willst du mitkommen?','Will du mitkommen?','Du willst mitkommen?'],a:0,why:'المساعد أول في السؤال، والمصدر آخر الجملة.'},
  {pt:'غلط شائع',type:'اختيار',q:'إصلاح: «Er willt heute arbeiten.»',o:['Er will heute arbeiten.','Er will heute arbeitet.','Er willt heute arbeiten.'],a:0,why:'er مابياخدش -t مع المساعد، والمصدر في الآخر.'},
  {pt:'غلط شائع',type:'اختيار',q:'إصلاح: «Ich will einen Kaffee.» في محل',o:['Ich möchte einen Kaffee.','Ich will einen Kaffee trinken.','Ich will einen Kaffee bin.'],a:0,why:'مع اسم من غير فعل، möchten هي الصح — أو نضيف الفعل.'}
 ]
};
