window.MultikultiData = (() => {
  const passage = [
    {
      id:'p1',
      de:'Gestern habe ich Pizza gegessen. Die Pizzeria heißt O Sole Mio, aber niemand dort spricht Italienisch. In der Pizzeria arbeiten zwei palästinensische Brüder. Ich habe eine Thunfischpizza gegessen. Der Preis war super (zwei Euro fünfzig). Die Pizza war nicht so gut, aber die Pizzeria ist nur wenige Meter von meiner Wohnung entfernt.',
      en:'Yesterday I ate pizza. The pizzeria is called O Sole Mio, but nobody there speaks Italian. Two Palestinian brothers work in the pizzeria. I ate a tuna pizza. The price was great (two euros and fifty cents). The pizza was not that good, but the pizzeria is only a few meters away from my apartment.',
      ar:'أمس أكلت بيتزا. اسم مطعم البيتزا هو O Sole Mio، لكن لا أحد هناك يتحدث الإيطالية. يعمل في المطعم أخوان فلسطينيان. أكلت بيتزا بالتونة. كان السعر ممتازًا (يوروين وخمسين سنتًا). لم تكن البيتزا جيدة جدًا، لكن المطعم يبعد بضعة أمتار فقط عن شقتي.'
    },
    {
      id:'p2',
      de:'In unserer WG ist es schwierig mit dem Essen. Niemand kocht, aber wir haben immer Berge von Geschirr. Es ist ein Mysterium. Unser Kühlschrank ist wie ein Schwarzes Loch. Wenn ich etwas im Supermarkt kaufe und in den Kühlschrank lege, ist es nach zwei Stunden verschwunden.',
      en:'In our shared flat, food is difficult. Nobody cooks, but we always have mountains of dishes. It is a mystery. Our refrigerator is like a black hole. When I buy something in the supermarket and put it in the refrigerator, it has disappeared after two hours.',
      ar:'في شقتنا المشتركة، موضوع الطعام صعب. لا أحد يطبخ، لكن لدينا دائمًا جبال من الأطباق. إنه لغز. ثلاجتنا مثل ثقب أسود. عندما أشتري شيئًا من السوبرماركت وأضعه في الثلاجة، يكون قد اختفى بعد ساعتين.'
    },
    {
      id:'p3',
      de:'Wir haben vier Fächer in unserem Kühlschrank. Ganz oben ist Gustavos, darunter Changs, dann Teds und dann meins.',
      en:'We have four compartments in our refrigerator. At the very top is Gustavo’s, below that Chang’s, then Ted’s, and then mine.',
      ar:'لدينا أربع خانات في ثلاجتنا. في الأعلى تمامًا خانة غوستافو، وتحتها خانة تشانغ، ثم خانة تيد، ثم خانتي.'
    },
    {
      id:'p4',
      de:'Ted, Chang und Gustavo sagen, sie essen nur ihre eigenen Sachen. Ich sage das auch. Aber wenn mein Fach leer ist, esse ich manchmal einen Joghurt oder Käse aus Gustavos Fach.',
      en:'Ted, Chang, and Gustavo say they only eat their own things. I say that too. But when my compartment is empty, I sometimes eat a yogurt or cheese from Gustavo’s compartment.',
      ar:'يقول تيد وتشانغ وغوستافو إنهم يأكلون أشياءهم فقط. وأنا أقول ذلك أيضًا. لكن عندما تكون خانتي فارغة، آكل أحيانًا زباديًا أو جبنًا من خانة غوستافو.'
    },
    {
      id:'p5',
      de:'Es ist einfacher draußen zu essen – und billiger. Es gibt viele verschiedene Restaurants. Es gibt Döner aus der Türkei, gegrilltes Lamm aus Pakistan, Berliner Buletten, die palästinensische Pizza von nebenan und vieles mehr.',
      en:'It is easier to eat out — and cheaper. There are many different restaurants. There is döner from Turkey, grilled lamb from Pakistan, Berlin-style meat patties, the Palestinian pizza from next door, and much more.',
      ar:'الأكل خارج المنزل أسهل — وأرخص. توجد مطاعم كثيرة ومتنوعة. هناك دونر من تركيا، ولحم ضأن مشوي من باكستان، وBuletten برلينية، والبيتزا الفلسطينية من المطعم المجاور، وغير ذلك الكثير.'
    },
    {
      id:'p6',
      de:'Eine Berliner Spezialität ist die Currywurst. Die Currywurst hat eine interessante Geschichte. Im Jahr 1949 hatte eine Berliner Frau von britischen Soldaten Worcestershiresauce und indisches Curry bekommen. Sie hat die beiden Zutaten mit amerikanischem Ketchup vermischt und auf eine deutsche Wurst gegeben. Man sagt, die Currywurst ist typisch deutsch. Ist multikulti typisch deutsch?',
      en:'A Berlin specialty is currywurst. Currywurst has an interesting history. In 1949, a Berlin woman had received Worcestershire sauce and Indian curry from British soldiers. She mixed the two ingredients with American ketchup and put them on a German sausage. People say currywurst is typically German. Is multiculturalism typically German?',
      ar:'من تخصصات برلين الـ Currywurst. ولها قصة مثيرة للاهتمام. في عام 1949 كانت امرأة من برلين قد حصلت من جنود بريطانيين على صلصة ورشيستر وكاري هندي. خلطت المكونين مع كاتشب أمريكي ووضعتهما على نقانق ألمانية. يقال إن الـ Currywurst ألمانية نموذجية. فهل التعدد الثقافي أيضًا ألماني نموذجي؟'
    },
    {
      id:'p7',
      de:'Einmal war ich nach einer Party um zwei Uhr morgens Döner essen mit Jamaal, einem syrischen Freund. Wir haben zwei Döner bestellt. Der Dönermann sagte zu Jamaal etwas auf Arabisch. Wir haben unseren Döner auf einer Parkbank gegessen. Danach fragte ich Jamaal: „Was hat der Dönermann zu dir gesagt?“ „Vorsicht, Habibi, ist Schweinefleisch drin“, sagte Jamaal.',
      en:'Once, after a party at two in the morning, I went to eat döner with Jamaal, a Syrian friend. We ordered two döners. The döner seller said something in Arabic to Jamaal. We ate our döner on a park bench. Afterwards I asked Jamaal, “What did the döner seller say to you?” “Watch out, habibi, there is pork in it,” Jamaal said.',
      ar:'ذات مرة، بعد حفلة عند الساعة الثانية صباحًا، ذهبت لأكل الدونر مع جمال، وهو صديق سوري. طلبنا اثنين دونر. قال بائع الدونر شيئًا بالعربية لجمال. أكلنا الدونر على مقعد في الحديقة. بعد ذلك سألت جمال: «ماذا قال لك بائع الدونر؟» فقال جمال: «انتبه يا حبيبي، فيه لحم خنزير».'
    }
  ];

  const vocab = [
    ['gestern','gestern','yesterday','أمس','time','🕒'],
    ['gegessen','ich habe gegessen','I have eaten / I ate','لقد أكلت / أكلت','verbs','🍽️'],
    ['pizzeria','die Pizzeria','pizza place / pizzeria','مطعم بيتزا','food','🍕'],
    ['heisst','heißt','is called','يُسمّى / اسمه','expressions','🏷️'],
    ['niemand','niemand','nobody','لا أحد','people','👤'],
    ['dort','dort','there','هناك','place','📍'],
    ['italienisch','Italienisch','Italian','الإيطالية','language','🇮🇹'],
    ['arbeiten','arbeiten','to work','يعمل','verbs','🧑‍💼'],
    ['palaestinensisch','palästinensisch','Palestinian','فلسطيني','people','🇵🇸'],
    ['brueder','die Brüder','brothers','إخوة','people','👬'],
    ['thunfischpizza','die Thunfischpizza','tuna pizza','بيتزا بالتونة','food','🐟'],
    ['preis','der Preis','price','السعر','food','💶'],
    ['zwei-euro-fuenfzig','zwei Euro fünfzig','two euros and fifty cents','يوروين وخمسون سنتًا','numbers','2,50€'],
    ['nicht-so-gut','nicht so gut','not so good','ليس جيدًا جدًا','expressions','🙂'],
    ['wenige-meter','nur wenige Meter','just a few meters','بضعة أمتار فقط','place','📏'],
    ['wohnung-entfernt','von meiner Wohnung entfernt','away from my apartment','بعيدًا عن شقتي','place','🏠'],
    ['schwierig','es ist schwierig','it is difficult','إنه صعب','expressions','🧩'],
    ['essen','das Essen','food','الطعام','food','🥘'],
    ['kocht','kochen / niemand kocht','to cook / nobody cooks','يطبخ / لا أحد يطبخ','verbs','🍳'],
    ['berge-geschirr','Berge von Geschirr','mountains of dishes','جبال من الأطباق','home','🍽️'],
    ['mysterium','das Mysterium','mystery','لغز','home','❓'],
    ['kuehlschrank','der Kühlschrank','refrigerator','ثلاجة','home','🧊'],
    ['schwarzes-loch','das Schwarze Loch','black hole','ثقب أسود','home','⚫'],
    ['wenn-kaufe','wenn ich etwas kaufe','when I buy something','عندما أشتري شيئًا','grammar','🛒'],
    ['kuehlschrank-legen','in den Kühlschrank legen','to put in the refrigerator','يضع في الثلاجة','verbs','➡️'],
    ['zwei-stunden','nach zwei Stunden','after two hours','بعد ساعتين','time','⏱️'],
    ['verschwunden','verschwunden','disappeared','اختفى','verbs','💨'],
    ['faecher','die Fächer','compartments','خانات / أقسام','home','🗄️'],
    ['ganz-oben','ganz oben','at the very top','في الأعلى تمامًا','place','⬆️'],
    ['darunter','darunter','below / underneath','تحت ذلك','place','⬇️'],
    ['meins','meins','mine','ملكي / خاصتي','grammar','🙋'],
    ['eigene-sachen','ihre eigenen Sachen','their own things','أشياؤهم الخاصة','home','📦'],
    ['sage-auch','Ich sage das auch.','I also say that.','وأنا أقول ذلك أيضًا','expressions','💬'],
    ['leer','leer','empty','فارغ','home','🫙'],
    ['manchmal','manchmal','sometimes','أحيانًا','time','🔁'],
    ['joghurt','der Joghurt','yoghurt','زبادي','food','🥛'],
    ['kaese','der Käse','cheese','جبن','food','🧀'],
    ['einfacher','es ist einfacher','it is easier','إنه أسهل','expressions','✅'],
    ['draussen-essen','draußen zu essen','to eat out','الأكل خارج المنزل','food','🌆'],
    ['billiger','billiger','cheaper','أرخص','food','💸'],
    ['viele-verschiedene','viele verschiedene','many different','كثير ومتنوع','expressions','🌈'],
    ['doener','der Döner','döner kebab','دونر كباب','food','🥙'],
    ['tuerkei','die Türkei','Turkey','تركيا','place','🇹🇷'],
    ['gegrilltes-lamm','gegrilltes Lamm','grilled lamb','لحم ضأن مشوي','food','🍖'],
    ['buletten','die Buletten','meat patties / burgers','أقراص لحم / برغر','food','🍔'],
    ['von-nebenan','von nebenan','from next door','من المكان المجاور','place','🚪'],
    ['vieles-mehr','und vieles mehr','and much more','وغير ذلك الكثير','expressions','➕'],
    ['spezialitaet','die Spezialität','specialty','طبق / شيء مميز','culture','⭐'],
    ['currywurst','die Currywurst','curry sausage','نقانق بالكاري','food','🌭'],
    ['geschichte','eine interessante Geschichte','an interesting story','قصة مثيرة للاهتمام','culture','📖'],
    ['1949','im Jahr 1949','in the year 1949','في عام 1949','time','1949'],
    ['berliner-frau','eine Berliner Frau','a Berlin woman','امرأة من برلين','people','👩'],
    ['hatte-bekommen','hatte bekommen','had gotten / had received','كانت قد حصلت','grammar','⏮️'],
    ['britische-soldaten','britische Soldaten','British soldiers','جنود بريطانيون','people','💂'],
    ['worcester','die Worcestershiresauce','Worcestershire sauce','صلصة ورشيستر','food','🥫'],
    ['indisches-curry','indisches Curry','Indian curry','كاري هندي','food','🍛'],
    ['vermischt','hat vermischt','has mixed / mixed','خلطت','verbs','🥄'],
    ['beiden','die beiden','both / the two','كلاهما / الاثنان','grammar','2️⃣'],
    ['zutaten','die Zutaten','ingredients','مكونات','food','🧂'],
    ['deutsche-wurst','eine deutsche Wurst','a German sausage','نقانق ألمانية','food','🌭'],
    ['man-sagt','man sagt','they say / people say','يقال / يقول الناس','expressions','🗣️'],
    ['typisch-deutsch','typisch deutsch','typically German','ألماني نموذجي','culture','🇩🇪'],
    ['multikulti','multikulti','multicultural mix','مزيج متعدد الثقافات','culture','🌍'],
    ['einmal','einmal','once','ذات مرة','time','1️⃣'],
    ['nach-party','nach einer Party','after a party','بعد حفلة','time','🎉'],
    ['zwei-uhr','um zwei Uhr morgens','at two in the morning','الساعة الثانية صباحًا','time','2:00'],
    ['syrisch','syrisch','Syrian','سوري','people','🇸🇾'],
    ['freund','der Freund','friend','صديق','people','🤝'],
    ['bestellt','haben bestellt','ordered','طلبوا / طلبنا','verbs','🧾'],
    ['doenermann','der Dönermann','kebab seller','بائع الدونر','people','👨‍🍳'],
    ['sagte','sagte','said','قال','verbs','💬'],
    ['arabisch','etwas auf Arabisch','something in Arabic','شيء بالعربية','language','🗨️'],
    ['parkbank','auf einer Parkbank','on a park bench','على مقعد في الحديقة','place','🪑'],
    ['danach','danach','afterwards','بعد ذلك','time','➡️'],
    ['fragte','fragte','asked','سأل','verbs','❔'],
    ['was-gesagt','Was hat er zu dir gesagt?','What did he say to you?','ماذا قال لك؟','expressions','❓'],
    ['vorsicht','Vorsicht!','Watch out!','انتبه!','expressions','⚠️'],
    ['habibi','Habibi','my friend / dear [Arabic]','حبيبي / يا صديقي','culture','❤️'],
    ['ist-drin','ist drin','is inside / is in it','موجود بداخله','expressions','📦'],
    ['schweinefleisch','das Schweinefleisch','pork','لحم خنزير','food','🐖']
  ].map(([id,de,en,ar,category,icon])=>({id,de,en,ar,category,icon}));

  const nouns = [
    ['die','Pizzeria','Pizzerien','pizza place'],['die','Thunfischpizza','Thunfischpizzen','tuna pizza'],['der','Preis','Preise','price'],['die','Wohnung','Wohnungen','apartment'],['das','Essen','—','food'],['das','Geschirr','—','dishes / crockery'],['das','Mysterium','Mysterien','mystery'],['der','Kühlschrank','Kühlschränke','refrigerator'],['das','Loch','Löcher','hole'],['das','Fach','Fächer','compartment'],['der','Joghurt','Joghurts','yoghurt'],['der','Käse','—','cheese'],['das','Restaurant','Restaurants','restaurant'],['der','Döner','Döner','döner'],['die','Türkei','—','Turkey'],['das','Lamm','Lämmer','lamb'],['die','Bulette','Buletten','meat patty'],['die','Spezialität','Spezialitäten','specialty'],['die','Currywurst','Currywürste','currywurst'],['die','Geschichte','Geschichten','story'],['die','Frau','Frauen','woman'],['der','Soldat','Soldaten','soldier'],['die','Worcestershiresauce','Worcestershiresaucen','Worcestershire sauce'],['das','Curry','Currys','curry'],['die','Zutat','Zutaten','ingredient'],['der','Ketchup','—','ketchup'],['die','Wurst','Würste','sausage'],['die','Party','Partys','party'],['der','Freund','Freunde','friend'],['der','Dönermann','Dönermänner','döner seller'],['die','Parkbank','Parkbänke','park bench'],['das','Schweinefleisch','—','pork']
  ].map(([article,de,plural,en],i)=>({id:`n${i+1}`,article,de,plural,en}));

  const grammar = [
    {title:'Perfekt: past events',de:'Gestern habe ich Pizza gegessen. / Wir haben zwei Döner bestellt.',en:'The passage often uses haben + past participle to report completed events.',ar:'يستخدم النص كثيرًا صيغة Perfekt: فعل haben المصرف + اسم المفعول في نهاية الجملة.',examples:['Ich habe eine Thunfischpizza gegessen.','Wir haben zwei Döner bestellt.','Sie hat die Zutaten vermischt.']},
    {title:'Plusquamperfekt: earlier past',de:'Im Jahr 1949 hatte eine Berliner Frau ... bekommen.',en:'hatte + Partizip II describes something that had already happened before another past event.',ar:'صيغة Plusquamperfekt تستخدم hatte + اسم المفعول لحدث وقع قبل حدث آخر في الماضي.',examples:['Sie hatte Worcestershiresauce bekommen.','Danach hat sie die Zutaten vermischt.']},
    {title:'Verb-final after wenn',de:'Wenn ich etwas im Supermarkt kaufe und in den Kühlschrank lege, ist es ... verschwunden.',en:'In the wenn-clause, the conjugated verbs move to the end of their clause.',ar:'بعد wenn ينتقل الفعل المصرف إلى نهاية الجملة الفرعية.',examples:['Wenn mein Fach leer ist, esse ich Käse.','Wenn ich etwas kaufe, lege ich es in den Kühlschrank.']},
    {title:'Dative after certain prepositions',de:'nach einer Party · mit Jamaal · von meiner Wohnung · auf einer Parkbank',en:'nach, mit, and von take dative. A location with auf can also use dative.',ar:'حروف الجر nach وmit وvon تأخذ الداتيف، والمكان الثابت مع auf يأتي غالبًا بالداتيف.',examples:['mit einem syrischen Freund','nach einer Party','von meiner Wohnung','auf einer Parkbank']},
    {title:'Possession and pronouns',de:'Gustavos Fach · ihre eigenen Sachen · meins',en:'A name can take -s for possession. meins stands alone and means “mine.”',ar:'يمكن إضافة -s للاسم للدلالة على الملكية، وmeins ضمير ملكية مستقل بمعنى «ملكي».',examples:['Gustavos Fach','ihre eigenen Sachen','Das unterste Fach ist meins.']},
    {title:'Negation and quantity',de:'niemand · nicht so gut · nur wenige Meter · nur ihre eigenen Sachen',en:'The passage contrasts niemand, nicht, and nur to express nobody, negation, and limitation.',ar:'يميز النص بين niemand للنفي عن الأشخاص، وnicht للنفي، وnur للحصر.',examples:['Niemand kocht.','Die Pizza war nicht so gut.','Sie essen nur ihre eigenen Sachen.']}
  ];

  const phrases = [
    ['Die Pizzeria heißt O Sole Mio.','The pizzeria is called O Sole Mio.','اسم مطعم البيتزا O Sole Mio.'],
    ['Niemand dort spricht Italienisch.','Nobody there speaks Italian.','لا أحد هناك يتحدث الإيطالية.'],
    ['Die Pizzeria ist nur wenige Meter von meiner Wohnung entfernt.','The pizzeria is only a few meters from my apartment.','المطعم يبعد بضعة أمتار فقط عن شقتي.'],
    ['Unser Kühlschrank ist wie ein Schwarzes Loch.','Our refrigerator is like a black hole.','ثلاجتنا مثل ثقب أسود.'],
    ['Wenn mein Fach leer ist, esse ich manchmal einen Joghurt.','When my compartment is empty, I sometimes eat a yogurt.','عندما تكون خانتي فارغة، آكل أحيانًا زباديًا.'],
    ['Es ist einfacher draußen zu essen – und billiger.','It is easier to eat out — and cheaper.','الأكل خارج المنزل أسهل — وأرخص.'],
    ['Man sagt, die Currywurst ist typisch deutsch.','People say currywurst is typically German.','يقال إن Currywurst ألمانية نموذجية.'],
    ['Was hat der Dönermann zu dir gesagt?','What did the döner seller say to you?','ماذا قال لك بائع الدونر؟'],
    ['Vorsicht, Habibi, ist Schweinefleisch drin.','Watch out, habibi, there is pork in it.','انتبه يا حبيبي، فيه لحم خنزير.']
  ].map(([de,en,ar],i)=>({id:`ph${i+1}`,de,en,ar}));

  const cloze = [
    {q:'Gestern ___ ich Pizza gegessen.',opts:['habe','bin','hat','war'],a:0},
    {q:'Niemand ___, aber wir haben Berge von Geschirr.',opts:['kocht','kochen','gekocht','koch'],a:0},
    {q:'Unser Kühlschrank ist wie ein Schwarzes ___.',opts:['Loch','Fach','Preis','Döner'],a:0},
    {q:'Wenn mein Fach leer ___, esse ich manchmal Käse.',opts:['ist','hat','bin','sind'],a:0},
    {q:'Es ist einfacher draußen zu ___.',opts:['essen','gegessen','isst','aß'],a:0},
    {q:'Im Jahr 1949 ___ eine Berliner Frau ... bekommen.',opts:['hatte','hat','war','ist'],a:0},
    {q:'Wir haben zwei Döner ___.',opts:['bestellt','bestellen','bestellte','bestellst'],a:0},
    {q:'Was hat der Dönermann zu dir ___?',opts:['gesagt','sagen','sagte','sagst'],a:0}
  ];

  const reorder = [
    {tokens:['Gestern','habe','ich','Pizza','gegessen.'],answer:'Gestern habe ich Pizza gegessen.'},
    {tokens:['Niemand','dort','spricht','Italienisch.'],answer:'Niemand dort spricht Italienisch.'},
    {tokens:['Unser','Kühlschrank','ist','wie','ein','Schwarzes','Loch.'],answer:'Unser Kühlschrank ist wie ein Schwarzes Loch.'},
    {tokens:['Wenn','mein','Fach','leer','ist,','esse','ich','manchmal','Käse.'],answer:'Wenn mein Fach leer ist, esse ich manchmal Käse.'},
    {tokens:['Wir','haben','zwei','Döner','bestellt.'],answer:'Wir haben zwei Döner bestellt.'},
    {tokens:['Was','hat','der','Dönermann','zu','dir','gesagt?'],answer:'Was hat der Dönermann zu dir gesagt?'}
  ];

  const quiz = [
    {q:'Wie heißt die Pizzeria?',opts:['O Sole Mio','Bella Berlin','Habibi Grill','Curry Haus'],a:0,why:'Im ersten Absatz: „Die Pizzeria heißt O Sole Mio.“'},
    {q:'Wer arbeitet in der Pizzeria?',opts:['Zwei palästinensische Brüder','Zwei italienische Brüder','Jamaal und Ted','Britische Soldaten'],a:0,why:'Dort arbeiten zwei palästinensische Brüder.'},
    {q:'Wie viel kostet die Pizza?',opts:['2,50 €','5,20 €','2,00 €','4,90 €'],a:0,why:'Der Preis war zwei Euro fünfzig.'},
    {q:'Was ist wie ein Schwarzes Loch?',opts:['Der Kühlschrank','Die Pizzeria','Das Restaurant','Die Parkbank'],a:0,why:'„Unser Kühlschrank ist wie ein Schwarzes Loch.“'},
    {q:'Wie viele Fächer hat der Kühlschrank?',opts:['Vier','Drei','Fünf','Zwei'],a:0,why:'„Wir haben vier Fächer in unserem Kühlschrank.“'},
    {q:'Wessen Fach ist ganz oben?',opts:['Gustavos','Changs','Teds','Das des Erzählers'],a:0,why:'Ganz oben ist Gustavos.'},
    {q:'Was isst der Erzähler manchmal aus Gustavos Fach?',opts:['Joghurt oder Käse','Pizza oder Lamm','Döner oder Wurst','Curry und Ketchup'],a:0,why:'Er isst manchmal einen Joghurt oder Käse.'},
    {q:'Warum ist draußen essen attraktiv?',opts:['Es ist einfacher und billiger.','Es ist immer italienisch.','Es gibt keine Restaurants.','Es ist näher als die Pizzeria.'],a:0,why:'Der Text sagt: einfacher und billiger.'},
    {q:'Welche Berliner Spezialität wird genannt?',opts:['Currywurst','Thunfischpizza','Döner','Gegrilltes Lamm'],a:0,why:'Eine Berliner Spezialität ist die Currywurst.'},
    {q:'In welchem Jahr spielt die Currywurst-Geschichte?',opts:['1949','1939','1959','1989'],a:0,why:'Im Jahr 1949.'},
    {q:'Von wem bekam die Frau Worcestershiresauce und Curry?',opts:['Von britischen Soldaten','Von Jamaal','Von palästinensischen Brüdern','Von Ted'],a:0,why:'Sie hatte die Zutaten von britischen Soldaten bekommen.'},
    {q:'Was wurde mit Worcestershiresauce und Curry vermischt?',opts:['Amerikanischer Ketchup','Joghurt','Käse','Thunfisch'],a:0,why:'Sie vermischte die Zutaten mit amerikanischem Ketchup.'},
    {q:'Wann ging der Erzähler mit Jamaal Döner essen?',opts:['Um zwei Uhr morgens','Um zwölf Uhr mittags','Um fünf Uhr abends','Um acht Uhr morgens'],a:0,why:'Nach einer Party um zwei Uhr morgens.'},
    {q:'Wo aßen sie ihren Döner?',opts:['Auf einer Parkbank','In der WG','In der Pizzeria','Im Supermarkt'],a:0,why:'Sie aßen ihn auf einer Parkbank.'},
    {q:'Wovor warnte der Dönermann?',opts:['Vor Schweinefleisch','Vor zu viel Curry','Vor einem hohen Preis','Vor einer Party'],a:0,why:'„Vorsicht ... ist Schweinefleisch drin.“'},
    {q:'Welche Form passt? „Gestern ___ ich Pizza gegessen.“',opts:['habe','hatte','bin','werde'],a:0,why:'Perfekt mit „haben“: habe gegessen.'},
    {q:'Welche Form passt? „Wenn mein Fach leer ___ ...“',opts:['ist','hat','warst','sind'],a:0,why:'Das Subjekt „mein Fach“ ist Singular: ist.'},
    {q:'Welche Präposition steht im Text mit Dativ?',opts:['mit Jamaal','für Jamaal','durch Jamaal','gegen Jamaal'],a:0,why:'„mit“ verlangt Dativ.'},
    {q:'Was bedeutet „meins“?',opts:['mine','yours','ours','theirs'],a:0,why:'„meins“ ist ein selbstständiges Possessivpronomen.'},
    {q:'Was bedeutet „niemand“?',opts:['nobody','everybody','sometimes','next door'],a:0,why:'„niemand“ = nobody.'}
  ];

  const nav = [
    {group:'Lesson',items:[
      ['home','Start','Start'],['reading','Lesetext','Reading'],['vocabulary','Wortschatz','Vocabulary'],['phrases','Chunks','Useful phrases'],['grammar','Grammatik','Grammar'],['nouns','Nomen & Artikel','Nouns & articles']
    ]},
    {group:'Practice',items:[
      ['builder','Satzbau','Sentence builder'],['flashcards','Karteikarten','Flashcards'],['practice','Übungen','Practice'],['quiz','Quiz','Quiz'],['reference','Spickzettel','Quick reference']
    ]}
  ];

  return {passage,vocab,nouns,grammar,phrases,cloze,reorder,quiz,nav};
})();
