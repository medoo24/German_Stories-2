(() => {
  'use strict';
  const D = window.MultikultiData;
  const TR = window.MultikultiTranslations;
  const $ = (s,r=document)=>r.querySelector(s);
  const $$ = (s,r=document)=>[...r.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
  const shuffle = arr => [...arr].sort(()=>Math.random()-.5);
  const load = (k,fallback)=>{try{return JSON.parse(localStorage.getItem(k)) ?? fallback}catch{return fallback}};
  const save = (k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};

  const state = {
    route: location.hash.replace('#/','') || 'home',
    lang: load('mk.lang','en'),
    theme: load('mk.theme','light'),
    visited: new Set(load('mk.visited',['home'])),
    vocabCat:'all', nounArticle:'all', flashCat:'all', practiceTab:'cloze',
    builderIndex:0, builderPicked:[], builderMessage:'',
    quizIndex:0, quizScore:0, quizAnswered:false, quizDone:false,
    matchLeft:null, matchRight:null, matched:new Set(), matchPairs:[], matchRightOrder:[],
    voices:[], voice:null, speechButton:null, utterance:null
  };
  const L=(ar,en)=>state.lang==='ar'?ar:en;
  const T=k=>TR[state.lang]?.[k] || TR.en[k] || k;

  const els={
    app:$('#app-content'),nav:$('#course-nav'),section:$('#current-section-label'),progressLabel:$('#progress-label'),progressBar:$('#progress-bar'),
    sidebar:$('#sidebar'),scrim:$('#sidebar-scrim'),menu:$('#menu-button'),close:$('#sidebar-close'),theme:$('#theme-toggle'),search:$('#site-search'),results:$('#search-results'),
    voice:$('#voice-select'),rate:$('#speech-rate'),stop:$('#stop-speech'),toast:$('#toast')
  };

  function applyLang(){
    document.documentElement.lang=state.lang==='ar'?'ar':'en';
    document.documentElement.dir=state.lang==='ar'?'rtl':'ltr';
    $$('[data-language]').forEach(b=>{const on=b.dataset.language===state.lang;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on))});
    $$('[data-ui]').forEach(el=>el.textContent=T(el.dataset.ui));
    els.search.placeholder=L('ابحث: Kühlschrank، Döner، gestern…','Search: Kühlschrank, Döner, gestern…');
  }
  function applyTheme(){document.documentElement.dataset.theme=state.theme;els.theme.textContent=state.theme==='dark'?'☀':'◐'}
  function showToast(text){els.toast.textContent=text;els.toast.hidden=false;clearTimeout(showToast.t);showToast.t=setTimeout(()=>els.toast.hidden=true,2000)}
  function speakButton(text,label=''){return `<button class="tiny-speak" type="button" data-speak="${esc(text)}" aria-label="${esc(T('listen'))}"><span class="speak-icon">▶</span>${label?`<span class="speak-label">${esc(label)}</span>`:''}</button>`}
  function setSpeechButton(btn,status){if(!btn)return;const i=$('.speak-icon',btn),l=$('.speak-label',btn);if(i)i.textContent=status==='pause'?'❚❚':'▶';if(l)l.textContent=status==='pause'?T('pause'):status==='resume'?T('resume'):T('listen')}
  function cancelSpeech(doCancel=true){if(doCancel && 'speechSynthesis' in window)speechSynthesis.cancel();if(state.speechButton)setSpeechButton(state.speechButton,'idle');state.speechButton=null;state.utterance=null}
  function speak(text,btn){
    if(!('speechSynthesis' in window)){showToast(L('النطق غير مدعوم في هذا المتصفح.','Speech is not supported in this browser.'));return}
    if(state.speechButton===btn && speechSynthesis.speaking){if(speechSynthesis.paused){speechSynthesis.resume();setSpeechButton(btn,'pause')}else{speechSynthesis.pause();setSpeechButton(btn,'resume')}return}
    cancelSpeech(); const u=new SpeechSynthesisUtterance(text);u.lang='de-DE';u.rate=parseFloat(els.rate.value)||.84;if(state.voice)u.voice=state.voice;
    state.speechButton=btn;state.utterance=u;setSpeechButton(btn,'pause');u.onend=()=>cancelSpeech(false);u.onerror=()=>cancelSpeech(false);speechSynthesis.speak(u);
  }
  function loadVoices(){if(!('speechSynthesis' in window))return;state.voices=speechSynthesis.getVoices().filter(v=>/^de([-_]|$)/i.test(v.lang));state.voice=state.voices[0]||null;els.voice.innerHTML=state.voices.length?state.voices.map((v,i)=>`<option value="${i}">${esc(v.name)} (${esc(v.lang)})</option>`).join(''):`<option>${L('استخدم صوت النظام','Use system voice')}</option>`}

  function navItems(){return D.nav.flatMap(g=>g.items.map(x=>({id:x[0],de:x[1],en:x[2],group:g.group})))}
  function renderNav(){
    els.nav.innerHTML=D.nav.map(g=>`<div class="nav-group"><div class="nav-group-title">${esc(g.group)}</div>${g.items.map((x,i)=>`<button class="nav-link ${state.route===x[0]?'active':''} ${state.visited.has(x[0])?'visited':''}" data-route="${x[0]}" type="button"><span class="nav-index">${String(i+1).padStart(2,'0')}</span><span>${esc(state.lang==='ar'?x[1]:x[2])}</span><span class="nav-mark"></span></button>`).join('')}</div>`).join('');
    const all=navItems(),idx=Math.max(0,all.findIndex(x=>x.id===state.route));
    els.section.textContent=state.lang==='ar'?all[idx]?.de:all[idx]?.en;
    els.progressLabel.textContent=`${state.visited.size} / ${all.length}`;els.progressBar.style.width=`${Math.min(100,state.visited.size/all.length*100)}%`;
  }
  function navigate(route){if(!navItems().some(x=>x.id===route))route='home';state.route=route;state.visited.add(route);save('mk.visited',[...state.visited]);history.replaceState(null,'',`#/${route}`);render();closeSidebar();window.scrollTo({top:0,behavior:'smooth'})}
  function pageHead(eye,title,lead,count,label){return `<header class="page-head"><div><p class="eyebrow">${esc(eye)}</p><h1>${title}</h1><p class="lead">${lead}</p></div>${count!==undefined?`<div class="page-counter"><div><strong>${count}</strong><small>${label}</small></div></div>`:''}</header>`}

  function renderHome(){
    return `<section class="hero"><div><p class="eyebrow" style="color:#ffd16f">Deutsch Reading Lab</p><h1>Multikulti</h1><p>${L('مختبر تفاعلي مبني على النص كاملًا: اقرأ، استمع، راجع المفردات والقواعد، ثم اختبر فهمك.','An interactive lab built around the complete text: read, listen, review vocabulary and grammar, then test your understanding.')}</p><div class="hero-pills"><span>📖 7 ${L('فقرات','paragraphs')}</span><span>🧠 ${D.vocab.length} ${L('مفردة/عبارة','glossary items')}</span><span>✅ ${D.quiz.length} ${L('سؤال','quiz questions')}</span></div><div class="hero-actions"><button class="primary-button" data-route="reading" type="button">${L('ابدأ القراءة','Start reading')}</button><button class="ghost-button" data-route="flashcards" type="button">${L('افتح البطاقات','Open flashcards')}</button></div></div><div class="hero-visual"><div class="hero-board"><span class="hero-circle">🥙</span><span class="hero-square">🍕</span><span class="hero-triangle">🌭</span><span class="hero-prep">Berlin · WG · Essen</span></div></div></section>
    <section class="section-block"><div class="section-head"><div><h2>${L('مسار التعلم','Learning path')}</h2><p>${L('ابدأ بالنص ثم انتقل من الفهم إلى الاستدعاء النشط.','Move from reading comprehension to active recall.')}</p></div></div><div class="learning-path">${[['reading','1','Lesetext',L('اقرأ كل فقرة مع الترجمة والنطق.','Read each paragraph with translation and audio.')],['vocabulary','2','Wortschatz',L('راجع كل عناصر القاموس المرفق.','Review every supplied glossary item.')],['grammar','3','Grammatik',L('استخرج الأنماط النحوية من النص نفسه.','See grammar patterns taken from the text.')],['practice','4','Übungen',L('تدرّب على الفراغات وترتيب الكلمات.','Practice cloze and word order.')],['quiz','5','Quiz',L('اختبار فهم وقواعد من 20 سؤالًا.','20-question comprehension and grammar test.')]].map(x=>`<button data-route="${x[0]}" type="button"><span>${x[1]}</span><strong>${x[2]}</strong><small>${x[3]}</small></button>`).join('')}</div></section>`;
  }

  function renderReading(){return `${pageHead('Lesetext',L('النص الكامل: Multikulti','Complete reading: Multikulti'),L('استمع لكل فقرة واقرأ الترجمة حسب لغة الواجهة.','Listen paragraph by paragraph and use the translation in your selected interface language.'),D.passage.length,L('فقرات','paragraphs'))}<section class="reading-stack">${D.passage.map((p,i)=>`<article class="reading-card"><div class="reading-index">${String(i+1).padStart(2,'0')}</div><div><p class="german-text">${esc(p.de)}</p><div class="translation-box"><strong>${L('الترجمة','Translation')}</strong><p>${esc(state.lang==='ar'?p.ar:p.en)}</p></div></div><div>${speakButton(p.de)}</div></article>`).join('')}</section>`}

  function categories(){return ['all',...new Set(D.vocab.map(v=>v.category))]}
  const catLabel=c=>({all:L('الكل','All'),food:L('طعام','Food'),verbs:L('أفعال','Verbs'),people:L('أشخاص','People'),time:L('زمن','Time'),place:L('مكان','Place'),home:L('المنزل','Home'),expressions:L('عبارات','Expressions'),culture:L('ثقافة','Culture'),grammar:L('قواعد','Grammar'),language:L('لغة','Language'),numbers:L('أرقام','Numbers')}[c]||c);
  function renderVocabulary(){const items=D.vocab.filter(v=>state.vocabCat==='all'||v.category===state.vocabCat);return `${pageHead('Wortschatz',L('القاموس التفاعلي','Interactive glossary'),L('كل المفردات والعبارات المرفقة مع النص، مع بحث وتصنيف ونطق ألماني.','All supplied vocabulary and phrases, organized for search, filtering, and German pronunciation.'),D.vocab.length,L('عنصر','items'))}<section class="section-block"><div class="filter-row">${categories().map(c=>`<button class="chip ${state.vocabCat===c?'active':''}" data-vocab-cat="${c}" type="button">${catLabel(c)}</button>`).join('')}</div><div class="word-grid">${items.map(v=>`<article class="word-card"><div class="word-top"><div class="word-icon">${v.icon}</div><div><span class="word-category">${catLabel(v.category)}</span><h3>${esc(v.de)}</h3></div>${speakButton(v.de)}</div><div class="word-translation"><strong>${esc(state.lang==='ar'?v.ar:v.en)}</strong><small>${esc(state.lang==='ar'?v.en:v.ar)}</small></div></article>`).join('')}</div></section>`}

  function renderPhrases(){return `${pageHead('Chunks',L('عبارات جاهزة من النص','Useful chunks from the text'),L('احفظ العبارة كوحدة واحدة بدل حفظ كلمات منفصلة فقط.','Learn these as complete chunks, not only as isolated words.'),D.phrases.length,L('عبارات','chunks'))}<section class="dialogue-lines">${D.phrases.map((p,i)=>`<article class="dialogue-card"><div class="chunk-row"><span class="chunk-number">${i+1}</span><div><h3 class="german-inline">${esc(p.de)}</h3><p>${esc(state.lang==='ar'?p.ar:p.en)}</p></div>${speakButton(p.de)}</div></article>`).join('')}</section>`}

  function renderGrammar(){return `${pageHead('Grammatik',L('القواعد داخل النص','Grammar inside the text'),L('ستة أنماط مهمة مأخوذة مباشرة من الجمل الأصلية.','Six useful patterns taken directly from the original sentences.'),D.grammar.length,L('أنماط','patterns'))}<section class="grammar-grid">${D.grammar.map((g,i)=>`<article class="grammar-card"><span class="grammar-num">${i+1}</span><h2>${esc(g.title)}</h2><p class="grammar-source">${esc(g.de)}</p><p>${esc(state.lang==='ar'?g.ar:g.en)}</p><div class="example-list">${g.examples.map(e=>`<div><span>${esc(e)}</span>${speakButton(e)}</div>`).join('')}</div></article>`).join('')}</section>`}

  function renderNouns(){const items=D.nouns.filter(n=>state.nounArticle==='all'||n.article===state.nounArticle);const counts={der:D.nouns.filter(n=>n.article==='der').length,die:D.nouns.filter(n=>n.article==='die').length,das:D.nouns.filter(n=>n.article==='das').length};return `${pageHead('Nomen & Artikel',L('الأسماء وأدوات التعريف','Nouns and articles'),L('راجع الأداة والجمع لأهم الأسماء الواردة في النص.','Review article and plural for key nouns appearing in the text.'),D.nouns.length,L('اسمًا','nouns'))}<section class="section-block"><div class="article-counts"><button class="article-pill der ${state.nounArticle==='der'?'active':''}" data-noun-article="der">der <b>${counts.der}</b></button><button class="article-pill die ${state.nounArticle==='die'?'active':''}" data-noun-article="die">die <b>${counts.die}</b></button><button class="article-pill das ${state.nounArticle==='das'?'active':''}" data-noun-article="das">das <b>${counts.das}</b></button><button class="article-pill ${state.nounArticle==='all'?'active':''}" data-noun-article="all">${L('الكل','All')}</button></div><div class="noun-table-wrap"><table class="noun-table"><thead><tr><th>Artikel</th><th>Nomen</th><th>Plural</th><th>${L('المعنى','Meaning')}</th><th>Audio</th></tr></thead><tbody>${items.map(n=>`<tr><td><b class="gender-cell ${n.article}">${n.article}</b></td><td>${esc(n.de)}</td><td>${esc(n.plural)}</td><td>${esc(n.en)}</td><td>${speakButton(`${n.article} ${n.de}`)}</td></tr>`).join('')}</tbody></table></div></section>`}

  function renderBuilder(){const q=D.reorder[state.builderIndex];const available=q.tokens.map((t,i)=>({t,i})).filter(x=>!state.builderPicked.includes(x.i));return `${pageHead('Satzbau',L('ابنِ الجملة','Sentence builder'),L('انقر الكلمات بالترتيب الصحيح ثم تحقّق من الجملة.','Tap the words in the correct order, then check your sentence.'),`${state.builderIndex+1}/${D.reorder.length}`,L('جملة','sentence'))}<section class="section-block builder-lab"><div class="builder-answer-line">${state.builderPicked.length?state.builderPicked.map((idx,pos)=>`<button data-builder-remove="${pos}" type="button">${esc(q.tokens[idx])}</button>`).join(''):`<span>${L('ابدأ باختيار الكلمات…','Start choosing words…')}</span>`}</div><div class="builder-token-bank">${available.map(x=>`<button data-builder-pick="${x.i}" type="button">${esc(x.t)}</button>`).join('')}</div><div class="builder-feedback ${state.builderMessage.startsWith('✓')?'good':state.builderMessage?'bad':''}">${esc(state.builderMessage)}</div><div class="action-row"><button class="primary-button" data-builder-check type="button">${L('تحقق','Check')}</button><button class="secondary-button" data-builder-reset type="button">${L('إعادة','Reset')}</button><button class="secondary-button" data-builder-next type="button">${L('التالي','Next')}</button>${speakButton(q.answer,T('listen'))}</div></section>`}
  function builderCheck(){const q=D.reorder[state.builderIndex];const sentence=state.builderPicked.map(i=>q.tokens[i]).join(' ');state.builderMessage=sentence===q.answer?`✓ ${L('صحيح','Correct')}`:`✗ ${L('حاول مرة أخرى','Try again')}`;render('builder')}

  function flashItems(){return D.vocab.filter(v=>state.flashCat==='all'||v.category===state.flashCat)}
  function renderFlashcards(){return `${pageHead('Karteikarten',L('بطاقات المفردات','Vocabulary flashcards'),L('اقلب البطاقة لرؤية المعنى. يمكنك التصفية حسب الفئة ثم الخلط.','Flip each card to reveal the meaning. Filter by category or shuffle the deck.'),flashItems().length,L('بطاقات','cards'))}<section class="section-block"><div class="flash-toolbar"><div class="filter-row">${categories().map(c=>`<button class="chip ${state.flashCat===c?'active':''}" data-flash-cat="${c}" type="button">${catLabel(c)}</button>`).join('')}</div><button class="secondary-button" data-shuffle-flash type="button">⤨ ${L('خلط','Shuffle')}</button></div><div class="flash-grid-custom" id="flash-grid">${flashItems().map(v=>flashCard(v)).join('')}</div></section>`}
  function flashCard(v){return `<article class="flashcard" data-flashcard tabindex="0"><div class="flash-inner"><div class="flash-face"><div><div style="font-size:2rem">${v.icon}</div><div class="flash-main">${esc(v.de)}</div>${speakButton(v.de)}</div><div class="flash-hint">${L('انقر للقلب','Click to flip')}</div></div><div class="flash-face flash-back"><div><div class="flash-main">${esc(state.lang==='ar'?v.ar:v.en)}</div><div class="flash-sub">${esc(state.lang==='ar'?v.en:v.ar)}</div></div><div class="flash-hint">${catLabel(v.category)}</div></div></div></article>`}

  function ensureMatch(){if(state.matchPairs.length)return;state.matchPairs=shuffle(D.vocab).slice(0,8).map((v,i)=>({id:i,de:v.de,tr:state.lang==='ar'?v.ar:v.en}));state.matchRightOrder=shuffle(state.matchPairs.map(p=>p.id));state.matched=new Set();state.matchLeft=null;state.matchRight=null}
  function renderPractice(){ensureMatch();return `${pageHead('Übungen',L('تمارين تفاعلية','Interactive practice'),L('بدّل بين إكمال الفراغات، وترتيب الكلمات، والمطابقة.','Switch between cloze, word-order, and matching practice.'))}<section class="section-block"><div class="practice-tabs"><button class="chip ${state.practiceTab==='cloze'?'active':''}" data-practice-tab="cloze">Lückentext</button><button class="chip ${state.practiceTab==='order'?'active':''}" data-practice-tab="order">Wortstellung</button><button class="chip ${state.practiceTab==='match'?'active':''}" data-practice-tab="match">Matching</button></div>${state.practiceTab==='cloze'?renderCloze():state.practiceTab==='order'?renderOrderPractice():renderMatch()}</section>`}
  function renderCloze(){return `<div class="cloze-list">${D.cloze.map((q,qi)=>`<article class="cloze-card"><p>${esc(q.q)}</p><div class="cloze-options">${q.opts.map((o,i)=>`<button data-cloze="${qi}:${i}" type="button">${esc(o)}</button>`).join('')}</div><div class="cloze-feedback" id="cloze-fb-${qi}"></div></article>`).join('')}</div>`}
  function renderOrderPractice(){return `<div class="order-list">${D.reorder.map((q,i)=>`<article class="cloze-card"><div><strong>${i+1}.</strong> ${esc(shuffle(q.tokens).join(' · '))}</div><button class="secondary-button reveal-answer" data-reveal-order="${i}" type="button">${L('أظهر الإجابة','Reveal answer')}</button><div class="cloze-feedback" id="order-fb-${i}"></div></article>`).join('')}</div>`}
  function renderMatch(){const left=state.matchPairs,right=state.matchRightOrder.map(id=>state.matchPairs.find(p=>p.id===id));return `<div class="match-grid-custom"><div class="match-column">${left.map(p=>`<button class="match-button ${state.matchLeft===p.id?'selected':''} ${state.matched.has(p.id)?'matched':''}" data-match-left="${p.id}" type="button">${esc(p.de)}</button>`).join('')}</div><div class="match-column">${right.map(p=>`<button class="match-button ${state.matchRight===p.id?'selected':''} ${state.matched.has(p.id)?'matched':''}" data-match-right="${p.id}" type="button">${esc(p.tr)}</button>`).join('')}</div></div><div class="action-row"><button class="secondary-button" data-reset-match type="button">${L('مجموعة جديدة','New set')}</button><strong>${state.matched.size}/8</strong></div>`}
  function tryMatch(){if(state.matchLeft===null||state.matchRight===null)return;if(state.matchLeft===state.matchRight){state.matched.add(state.matchLeft);showToast(L('صحيح ✓','Correct ✓'))}else showToast(L('ليست مطابقة','Not a match'));state.matchLeft=null;state.matchRight=null;render('practice')}

  function renderQuiz(){if(state.quizDone)return renderQuizResult();const q=D.quiz[state.quizIndex];return `${pageHead('Quiz',L('اختبار الفهم والقواعد','Comprehension & grammar quiz'),L('اختر أفضل إجابة. تظهر الملاحظة بعد الاختيار.','Choose the best answer. Feedback appears after each choice.'),`${state.quizIndex+1}/${D.quiz.length}`,L('سؤال','question'))}<section class="section-block quiz-shell"><div class="quiz-progress"><strong>${state.quizScore} ${L('صحيح','correct')}</strong><span>${Math.round(state.quizIndex/D.quiz.length*100)}%</span></div><div class="progress-track quiz-track"><span style="width:${state.quizIndex/D.quiz.length*100}%"></span></div><h2 class="quiz-question">${esc(q.q)}</h2><div class="option-grid-custom">${q.opts.map((o,i)=>`<button class="quiz-option" data-quiz-option="${i}" type="button">${esc(o)}</button>`).join('')}</div><div id="quiz-feedback"></div></section>`}
  function renderQuizResult(){const pct=Math.round(state.quizScore/D.quiz.length*100);return `${pageHead('Ergebnis',L('نتيجة الاختبار','Quiz result'),L('أعد الاختبار أو ارجع إلى النص والمفردات لمراجعة نقاط الضعف.','Retry or return to the reading and vocabulary to review weak points.'),`${state.quizScore}/${D.quiz.length}`,L('صحيح','correct'))}<section class="section-block quiz-shell" style="text-align:center"><div class="score-ring" style="--score:${pct*3.6}deg"><strong>${pct}%</strong></div><h2>${pct>=85?L('ممتاز','Excellent'):pct>=65?L('جيد جدًا — راجع بعض التفاصيل','Good — review a few details'):L('راجع النص ثم حاول مرة أخرى','Review the text and try again')}</h2><div class="hero-actions" style="justify-content:center"><button class="primary-button" data-restart-quiz type="button">${L('أعد الاختبار','Restart quiz')}</button><button class="secondary-button" data-route="reading" type="button">${L('راجع النص','Review reading')}</button></div></section>`}

  function renderReference(){return `${pageHead('Spickzettel',L('مرجع سريع','Quick reference'),L('ملخص مكثف للمراجعة السريعة والطباعة.','Compact review sheet for quick revision or printing.'))}<section class="reference-columns"><article class="reference-card"><h2>Perfekt</h2><p><b>haben + Partizip II</b></p><p>Ich <b>habe</b> Pizza <b>gegessen</b>.</p><p>Wir <b>haben</b> zwei Döner <b>bestellt</b>.</p></article><article class="reference-card"><h2>Wenn-Satz</h2><p>Wenn mein Fach leer <b>ist</b>, esse ich Käse.</p><p>${L('الفعل المصرف يأتي في نهاية الجملة الفرعية.','The conjugated verb goes to the end of the subordinate clause.')}</p></article><article class="reference-card"><h2>Dativ</h2><p>nach <b>einer Party</b></p><p>mit <b>einem syrischen Freund</b></p><p>von <b>meiner Wohnung</b></p><p>auf <b>einer Parkbank</b></p></article><article class="reference-card"><h2>${L('كلمات مفتاحية','Key words')}</h2><p>niemand = nobody</p><p>manchmal = sometimes</p><p>danach = afterwards</p><p>Vorsicht! = Watch out!</p><p>meins = mine</p></article><article class="reference-card"><h2>${L('طعام وثقافة','Food & culture')}</h2><p>die Currywurst · der Döner · die Thunfischpizza · gegrilltes Lamm · die Buletten</p></article><article class="reference-card"><h2>${L('أهم سؤال حواري','Useful question')}</h2><p class="german-text" style="font-size:1.2rem">Was hat der Dönermann zu dir gesagt?</p>${speakButton('Was hat der Dönermann zu dir gesagt?',T('listen'))}</article></section><section class="section-block"><button class="primary-button" onclick="window.print()" type="button">${L('طباعة المرجع','Print reference')}</button></section>`}

  const renderers={home:renderHome,reading:renderReading,vocabulary:renderVocabulary,phrases:renderPhrases,grammar:renderGrammar,nouns:renderNouns,builder:renderBuilder,flashcards:renderFlashcards,practice:renderPractice,quiz:renderQuiz,reference:renderReference};
  function render(route=state.route){state.route=route;applyLang();applyTheme();renderNav();cancelSpeech();els.app.innerHTML=(renderers[route]||renderHome)();requestAnimationFrame(()=>$('#main-content')?.focus({preventScroll:true}))}

  function searchIndex(){return [
    ...D.vocab.map(v=>({route:'vocabulary',title:v.de,meta:state.lang==='ar'?v.ar:v.en,keywords:`${v.de} ${v.en} ${v.ar}`})),
    ...D.phrases.map(p=>({route:'phrases',title:p.de,meta:state.lang==='ar'?p.ar:p.en,keywords:`${p.de} ${p.en} ${p.ar}`})),
    ...D.passage.map((p,i)=>({route:'reading',title:`Absatz ${i+1}`,meta:p.de.slice(0,80)+'…',keywords:`${p.de} ${p.en} ${p.ar}`}))
  ]}
  function updateSearch(){const q=els.search.value.trim().toLowerCase();if(!q){els.results.hidden=true;return}const hits=searchIndex().filter(x=>`${x.title} ${x.meta} ${x.keywords}`.toLowerCase().includes(q)).slice(0,12);els.results.innerHTML=hits.length?hits.map(x=>`<button class="search-result-row" data-search-route="${x.route}" type="button"><span><strong>${esc(x.title)}</strong><small>${esc(x.meta)}</small></span><span>↗</span></button>`).join(''):`<div class="search-result-row"><span>${L('لا توجد نتائج','No results')}</span></div>`;els.results.hidden=false}
  function openSidebar(){els.sidebar.classList.add('open');els.scrim.hidden=false;els.menu.setAttribute('aria-expanded','true')}
  function closeSidebar(){els.sidebar.classList.remove('open');els.scrim.hidden=true;els.menu.setAttribute('aria-expanded','false')}

  document.addEventListener('click',e=>{
    const r=e.target.closest('[data-route]');if(r){navigate(r.dataset.route);return}
    const sp=e.target.closest('[data-speak]');if(sp){e.stopPropagation();speak(sp.dataset.speak,sp);return}
    const vc=e.target.closest('[data-vocab-cat]');if(vc){state.vocabCat=vc.dataset.vocabCat;render('vocabulary');return}
    const na=e.target.closest('[data-noun-article]');if(na){state.nounArticle=na.dataset.nounArticle;render('nouns');return}
    const fc=e.target.closest('[data-flash-cat]');if(fc){state.flashCat=fc.dataset.flashCat;render('flashcards');return}
    if(e.target.closest('[data-shuffle-flash]')){$('#flash-grid').innerHTML=shuffle(flashItems()).map(v=>flashCard(v)).join('');return}
    const card=e.target.closest('[data-flashcard]');if(card){card.classList.toggle('flipped');return}
    const pt=e.target.closest('[data-practice-tab]');if(pt){state.practiceTab=pt.dataset.practiceTab;render('practice');return}
    const cl=e.target.closest('[data-cloze]');if(cl){const [qi,oi]=cl.dataset.cloze.split(':').map(Number),q=D.cloze[qi];const fb=$(`#cloze-fb-${qi}`);$$('[data-cloze]',cl.parentElement).forEach(b=>b.disabled=true);cl.classList.add(oi===q.a?'correct':'wrong');fb.textContent=oi===q.a?L('صحيح ✓','Correct ✓'):`${L('الإجابة','Answer')}: ${q.opts[q.a]}`;return}
    const ro=e.target.closest('[data-reveal-order]');if(ro){$(`#order-fb-${ro.dataset.revealOrder}`).textContent=D.reorder[+ro.dataset.revealOrder].answer;return}
    const ml=e.target.closest('[data-match-left]');if(ml){state.matchLeft=+ml.dataset.matchLeft;render('practice');tryMatch();return}
    const mr=e.target.closest('[data-match-right]');if(mr){state.matchRight=+mr.dataset.matchRight;render('practice');tryMatch();return}
    if(e.target.closest('[data-reset-match]')){state.matchPairs=[];state.matchRightOrder=[];ensureMatch();render('practice');return}
    const bp=e.target.closest('[data-builder-pick]');if(bp){state.builderPicked.push(+bp.dataset.builderPick);state.builderMessage='';render('builder');return}
    const br=e.target.closest('[data-builder-remove]');if(br){state.builderPicked.splice(+br.dataset.builderRemove,1);state.builderMessage='';render('builder');return}
    if(e.target.closest('[data-builder-check]')){builderCheck();return}
    if(e.target.closest('[data-builder-reset]')){state.builderPicked=[];state.builderMessage='';render('builder');return}
    if(e.target.closest('[data-builder-next]')){state.builderIndex=(state.builderIndex+1)%D.reorder.length;state.builderPicked=[];state.builderMessage='';render('builder');return}
    const qo=e.target.closest('[data-quiz-option]');if(qo&&!state.quizAnswered){state.quizAnswered=true;const q=D.quiz[state.quizIndex],choice=+qo.dataset.quizOption;const buttons=$$('[data-quiz-option]');buttons.forEach((b,i)=>{b.disabled=true;if(i===q.a)b.classList.add('correct');else if(i===choice)b.classList.add('wrong')});if(choice===q.a)state.quizScore++;$('#quiz-feedback').innerHTML=`<div class="quiz-explanation"><strong>${choice===q.a?L('صحيح ✓','Correct ✓'):L('غير صحيح','Not quite')}</strong><p>${esc(q.why)}</p><button class="primary-button" data-next-quiz type="button">${state.quizIndex===D.quiz.length-1?L('النتيجة','See result'):L('التالي','Next')}</button></div>`;return}
    if(e.target.closest('[data-next-quiz]')){state.quizAnswered=false;if(state.quizIndex===D.quiz.length-1)state.quizDone=true;else state.quizIndex++;render('quiz');return}
    if(e.target.closest('[data-restart-quiz]')){state.quizIndex=0;state.quizScore=0;state.quizAnswered=false;state.quizDone=false;render('quiz');return}
    const sr=e.target.closest('[data-search-route]');if(sr){els.search.value='';els.results.hidden=true;navigate(sr.dataset.searchRoute);return}
  });

  $$('[data-language]').forEach(b=>b.addEventListener('click',()=>{state.lang=b.dataset.language;save('mk.lang',state.lang);state.matchPairs=[];state.matchRightOrder=[];render()}));
  els.theme.addEventListener('click',()=>{state.theme=state.theme==='dark'?'light':'dark';save('mk.theme',state.theme);applyTheme()});
  els.search.addEventListener('input',updateSearch);
  els.voice.addEventListener('change',()=>{state.voice=state.voices[+els.voice.value]||null});
  els.stop.addEventListener('click',()=>cancelSpeech());
  els.menu.addEventListener('click',openSidebar);els.close.addEventListener('click',closeSidebar);els.scrim.addEventListener('click',closeSidebar);
  $('#reset-progress').addEventListener('click',()=>{state.visited=new Set(['home']);save('mk.visited',['home']);renderNav();showToast(L('تم تصفير التقدم','Progress reset'))});
  $('#skip-to-content').addEventListener('click',()=>$('#main-content').focus());
  document.addEventListener('keydown',e=>{if(e.key==='/'&&!/input|textarea|select/i.test(e.target.tagName)){e.preventDefault();els.search.focus()}if(e.key==='Escape'){els.results.hidden=true;closeSidebar()}if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-flashcard]')){e.preventDefault();e.target.classList.toggle('flipped')}});
  window.addEventListener('hashchange',()=>{const r=location.hash.replace('#/','');if(r&&r!==state.route)navigate(r)});
  if('speechSynthesis' in window){loadVoices();speechSynthesis.onvoiceschanged=loadVoices}
  applyLang();applyTheme();render();
})();
