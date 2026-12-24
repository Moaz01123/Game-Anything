const units = [
  {
    id: "real-numbers",
    title: "الأعداد الحقيقية",
    mission: "افتح بوابة الأعداد بتحديد المجموعات والجذور بدقة.",
    questions: [
      { topic: "الجذر التربيعي", q: "ما قيمة √49؟", hint: "ابحث عن العدد الموجب الذي مربعه 49.", choices: ["6", "7", "8", "9"], answer: 1 },
      { topic: "الجذر التكعيبي", q: "ما قيمة ∛(-64)؟", hint: "ما العدد الذي مكعبه -64؟", choices: ["-8", "-4", "4", "8"], answer: 1 },
      { topic: "الأعداد غير النسبية", q: "أي الأعداد الآتية غير نسبي؟", hint: "العدد غير النسبي لا يمكن كتابته في صورة كسر من عددين صحيحين.", choices: ["√2", "0.25", "3/5", "√49"], answer: 0 },
      { topic: "تبسيط الجذور", q: "بسّط √72 إلى أبسط صورة.", hint: "حلّل 72 إلى مربع كامل مضروباً في عدد آخر.", choices: ["6√2", "8√2", "3√8", "12√2"], answer: 0 },
      { topic: "الأسس", q: "ما قيمة 2³ × 2²؟", hint: "عند ضرب قوتين لهما الأساس نفسه، اجمع الأسين.", choices: ["32", "64", "16", "10"], answer: 0 },
      { topic: "ترتيب العمليات", q: "احسب: 3 + 2 × 5.", hint: "نفّذ الضرب قبل الجمع.", choices: ["13", "25", "17", "30"], answer: 0 },
      { topic: "مقارنة الجذور", q: "أي العبارات الآتية صحيحة؟", hint: "قارن مربعات الأعداد أو استخدم التقريب.", choices: ["√10 > 3", "√10 < 2", "√10 = 3", "√10 > 4"], answer: 0 }
    ]
  },
  {
    id: "relations",
    title: "العلاقات والدوال",
    mission: "أصلح خريطة الإحداثيات بفتح شفرات العلاقات والدوال.",
    questions: [
      { topic: "الضرب الديكارتي", q: "إذا كانت [[أ = {1، 2}]]، [[ب = {3، 4، 5}]]، فما عدد عناصر [[أ × ب]]؟", hint: "عدد عناصر أ × ب يساوي عدد عناصر أ مضروباً في عدد عناصر ب.", choices: ["5", "6", "3", "2"], answer: 1 },
      { topic: "الأزواج المرتبة", q: "إذا كانت أ = {1، 2}، ب = {س، ص}، فأي زوج ينتمي إلى أ × ب؟", hint: "العنصر الأول من أ، والثاني من ب.", choices: ["(س، 1)", "(2، ص)", "(ص، 2)", "(1، 3)"], answer: 1 },
      { topic: "المجال والمدى", q: "ما مجال العلاقة {(1، 4)، (2، 4)، (3، 5)}؟", hint: "المجال هو مجموعة الإحداثيات الأولى للأزواج المرتبة.", choices: ["{4، 5}", "{1، 2، 3}", "{1، 4}", "{2، 3، 5}"], answer: 1 },
      { topic: "تمييز الدالة", q: "أي علاقة مما يلي تمثل دالة؟", hint: "في الدالة، لكل عنصر من المجال صورة واحدة فقط.", choices: ["{(1، 2)، (1، 3)}", "{(1، 2)، (2، 2)، (3، 4)}", "{(2، 1)، (2، 4)}", "{(3، 1)، (3، 2)}"], answer: 1 },
      { topic: "قيمة الدالة", q: "إذا كان [[ق(س) = 3س - 2]]، فأوجد [[ق(4)]].", hint: "عوّض عن س بالعدد 4 في قاعدة الدالة.", choices: ["14", "10", "9", "6"], answer: 1 },
      { topic: "الدالة الخطية", q: "ما نقطة تقاطع المستقيم [[ص = 2س + 5]] مع محور الصادات؟", hint: "على محور الصادات تكون س = صفر.", choices: ["(5، 0)", "(0، 5)", "(0، 2)", "(2، 5)"], answer: 1 },
      { topic: "صفر الدالة", q: "ما صفر الدالة [[ق(س) = 3س - 6]]؟", hint: "صفر الدالة هو قيمة س التي تجعل ق(س) = صفر.", choices: ["6", "2", "-2", "3"], answer: 1 },
      { topic: "تمثيل المستقيم", q: "أي نقطة تقع على المستقيم [[ص = -س + 5]]؟", hint: "عوّض بإحداثيي النقطة في المعادلة.", choices: ["(1، 3)", "(2، 3)", "(3، 3)", "(2، 4)"], answer: 1 },
      { topic: "اتجاه التغير", q: "الدالة [[ص = -2س + 1]] تمثل مستقيماً:", hint: "إشارة معامل س تحدد اتجاه تغير الدالة الخطية.", choices: ["متزايداً", "متناقصاً", "أفقياً", "لا يمر بمحور الصادات"], answer: 1 }
    ]
  },
  {
    id: "statistics",
    title: "الإحصاء",
    mission: "اجمع بيانات المحطة واستخرج المؤشرات التي تحدد وجهة الإنقاذ.",
    questions: [
      { topic: "الوسط الحسابي", q: "ما الوسط الحسابي للقيم 6، 8، 10، 12؟", hint: "مجموع القيم ÷ عددها.", choices: ["8", "9", "10", "36"], answer: 1 },
      { topic: "الوسيط", q: "ما وسيط البيانات المرتبة 2، 4، 6، 8؟", hint: "عند وجود عدد زوجي من القيم، احسب متوسط القيمتين الوسطيتين.", choices: ["4", "5", "6", "10"], answer: 1 },
      { topic: "المنوال", q: "ما منوال البيانات 3، 5، 5، 7، 9، 9، 9؟", hint: "المنوال هو القيمة الأكثر تكراراً.", choices: ["5", "9", "7", "3"], answer: 1 },
      { topic: "المدى", q: "ما مدى القيم 14، 17، 20، 23؟", hint: "المدى = أكبر قيمة - أصغر قيمة.", choices: ["7", "9", "8", "23"], answer: 1 },
      { topic: "جدول تكراري", q: "في جدول تكراري، ظهرت القيمتان 1 و2 بتكرارين 3 و5. ما مجموع التكرارات؟", hint: "اجمع تكرار كل قيمة.", choices: ["8", "6", "5", "15"], answer: 0 },
      { topic: "الوسط من جدول تكراري", q: "القيم 1، 2، 3 تكراراتها 2، 3، 1 على الترتيب. ما الوسط الحسابي؟", hint: "احسب مجموع (القيمة × تكرارها)، ثم اقسم على مجموع التكرارات.", choices: ["11/6", "2", "3/2", "6/11"], answer: 0 },
      { topic: "التكرار النسبي", q: "نجح 12 طالباً من أصل 30. ما التكرار النسبي للناجحين؟", hint: "التكرار النسبي = التكرار ÷ مجموع التكرارات.", choices: ["2/5", "3/5", "12/18", "5/2"], answer: 0 },
      { topic: "قراءة البيانات", q: "إذا كان مجموع التكرارات 40، وكان تكرار فئة 10، فما نسبة هذه الفئة؟", hint: "اقسم التكرار على المجموع ثم حوّل الكسر إلى نسبة مئوية.", choices: ["25%", "20%", "10%", "40%"], answer: 0 }
    ]
  },
  {
    id: "similarity",
    title: "التشابه والهندسة",
    mission: "أعد بناء الجسر باستخدام التشابه ونظرية فيثاغورس.",
    questions: [
      { topic: "معامل التشابه", q: "مثلثان متشابهان، ونسبة ضلعين متناظرين للأول إلى الثاني 2 : 3. إذا كان الضلع في الأول 8 سم، فما نظيره؟", hint: "اضرب طول الضلع في 3/2.", choices: ["10 سم", "12 سم", "16 سم", "6 سم"], answer: 1 },
      { topic: "نسب الأضلاع", q: "نسبة ضلعين متناظرين في مثلثين متشابهين 2 : 5. إذا كان طول الضلع الأصغر 6 سم، فما طول الأكبر؟", hint: "أوجد معامل التكبير من 2 إلى 5.", choices: ["12 سم", "15 سم", "18 سم", "20 سم"], answer: 1 },
      { topic: "نسبة المساحتين", q: "نسبة أطوال أضلاع مثلثين متشابهين 2 : 3. إذا كانت مساحة الأصغر 16 سم²، فما مساحة الأكبر؟", hint: "نسبة المساحتين تساوي مربع نسبة الأضلاع.", choices: ["24 سم²", "36 سم²", "32 سم²", "48 سم²"], answer: 1 },
      { topic: "نظرية التناسب", q: "في المثلث أ ب ج، د على أ ب، هـ على أ ج، ود هـ يوازي ب ج. إذا أ د = 2، د ب = 3، أ هـ = 4، فما هـ ج؟", hint: "استخدم أ د/د ب = أ هـ/هـ ج.", choices: ["4", "6", "8", "10"], answer: 1 },
      { topic: "فيثاغورس", q: "مثلث قائم ضلعاه القائمان 6 سم و8 سم. ما طول الوتر؟", hint: "مربع الوتر يساوي مجموع مربعي الضلعين القائمين.", choices: ["8 سم", "10 سم", "12 سم", "14 سم"], answer: 1 },
      { topic: "عكس فيثاغورس", q: "أي مجموعة أطوال تمثل أضلاع مثلث قائم؟", hint: "اختبر ما إذا كان مربع الأكبر يساوي مجموع مربعي الآخرين.", choices: ["4، 5، 6", "5، 12، 13", "6، 7، 8", "3، 4، 6"], answer: 1 },
      { topic: "محيط مثلثين متشابهين", q: "نسبة التشابه من المثلث الأصغر إلى الأكبر 3 : 4، ومحيط الأصغر 18 سم. ما محيط الأكبر؟", hint: "المحيطان يتناسبان مع معامل التشابه.", choices: ["21 سم", "24 سم", "27 سم", "32 سم"], answer: 1 },
      { topic: "التحقق من التشابه", q: "مثلث أضلاعه 3، 4، 5 ومثلث أضلاعه 6، 8، 10. ما العلاقة بينهما؟", hint: "قارن نسب الأضلاع المتناظرة.", choices: ["متطابقان", "متشابهان بنسبة 1 : 2", "غير متشابهين", "متشابهان بنسبة 1 : 3"], answer: 1 }
    ]
  },
  {
    id: "circles",
    title: "الدائرة",
    mission: "احسب الأقواس والأوتار لفتح ممر المحطة الدائري.",
    questions: [
      { topic: "زاوية المركز والمحيط", q: "زاوية محيطية تقابل قوساً قياسه 100°. ما قياسها؟", hint: "الزاوية المحيطية تساوي نصف قياس القوس المقابل.", choices: ["50°", "100°", "200°", "80°"], answer: 0 },
      { topic: "الزاوية المحيطية", q: "زاوية مركزية قياسها 84°. ما قياس الزاوية المحيطية المرسومة على القوس نفسه؟", hint: "الزاوية المحيطية نصف الزاوية المركزية على القوس نفسه.", choices: ["42°", "84°", "168°", "96°"], answer: 0 },
      { topic: "الوتر والعمود", q: "عمود من مركز دائرة على وتر طوله 14 سم. ما طول الجزء من الوتر؟", hint: "العمود النازل من مركز الدائرة على الوتر ينصفه.", choices: ["7 سم", "14 سم", "28 سم", "3.5 سم"], answer: 0 },
      { topic: "محيط الدائرة", q: "دائرة نصف قطرها 7 سم. احسب محيطها مستخدماً ط = 22/7.", hint: "المحيط = 2 × ط × نصف القطر.", choices: ["44 سم", "154 سم", "22 سم", "88 سم"], answer: 0 },
      { topic: "مساحة الدائرة", q: "ما مساحة دائرة قطرها 10 سم؟", hint: "نصف القطر 5 سم؛ استخدم مساحة الدائرة = ط × نق².", choices: ["25ط سم²", "10ط سم²", "100ط سم²", "5ط سم²"], answer: 0 },
      { topic: "الزاوية في نصف دائرة", q: "ما قياس الزاوية المحيطية المرسومة على قطر؟", hint: "نصف الدائرة قوس قياسه 180°.", choices: ["90°", "180°", "45°", "60°"], answer: 0 }
    ]
  },
  {
    id: "analytic",
    title: "الهندسة التحليلية",
    mission: "ارسم طريق الإحداثيات بين السفينة ومحطة المعرفة.",
    questions: [
      { topic: "المسافة بين نقطتين", q: "ما المسافة بين النقطتين (1، 2) و(4، 6)؟", hint: "استخدم √[(فرق السينات)² + (فرق الصادات)²].", choices: ["5", "4", "6", "7"], answer: 0 },
      { topic: "منتصف قطعة مستقيمة", q: "ما إحداثيا منتصف القطعة بين [[(2، 4)]] و[[(6، 8)]]؟", hint: "منتصف القطعة هو متوسط الإحداثيين السينيين ومتوسط الصاديين.", choices: ["(4، 6)", "(8، 12)", "(2، 2)", "(3، 4)"], answer: 0 },
      { topic: "ميل مستقيم", q: "ما ميل المستقيم المار بالنقطتين (1، 2) و(3، 6)؟", hint: "الميل = التغير في الصادات ÷ التغير في السينات.", choices: ["2", "1/2", "4", "3"], answer: 0 },
      { topic: "المستقيم الأفقي", q: "ما ميل المستقيم ص = 5؟", hint: "لا تتغير قيمة الصاد عند التحرك على مستقيم أفقي.", choices: ["0", "5", "1", "غير معرّف"], answer: 0 },
      { topic: "المستقيم الرأسي", q: "ما ميل المستقيم س = 3؟", hint: "في المستقيم الرأسي يكون التغير في السينات صفراً.", choices: ["غير معرّف", "0", "3", "1"], answer: 0 },
      { topic: "معادلة مستقيم", q: "أي معادلة تمثل مستقيماً ميله 2 ويقطع محور الصادات عند 3؟", hint: "استخدم الصورة [[ص = م س + ب]].", choices: ["ص = 2س + 3", "ص = 3س + 2", "ص = 2س - 3", "ص = -2س + 3"], answer: 0 }
    ]
  },
  {
    id: "trigonometry",
    title: "حساب المثلثات",
    mission: "وجّه سفينة الإنقاذ بقياس الارتفاعات والزوايا من بعيد.",
    questions: [
      { topic: "جيب الزاوية", q: "في مثلث قائم، جا(أ) يساوي:", hint: "الجيب يربط الضلع المقابل بالوتر.", choices: ["المقابل ÷ الوتر", "المجاور ÷ الوتر", "المقابل ÷ المجاور", "الوتر ÷ المقابل"], answer: 0 },
      { topic: "جيب تمام الزاوية", q: "في مثلث قائم، جتا(أ) يساوي:", hint: "جتا الزاوية = الضلع المجاور ÷ الوتر.", choices: ["المجاور ÷ الوتر", "المقابل ÷ الوتر", "الوتر ÷ المجاور", "المقابل ÷ المجاور"], answer: 0 },
      { topic: "ظل الزاوية", q: "في مثلث قائم، ظا(أ) تساوي:", hint: "ظل الزاوية يقارن الضلع المقابل بالمجاور.", choices: ["المقابل ÷ المجاور", "المقابل ÷ الوتر", "المجاور ÷ الوتر", "الوتر ÷ المقابل"], answer: 0 },
      { topic: "القيم الخاصة", q: "ما قيمة جا 30°؟", hint: "تذكّر القيم المثلثية للزوايا الخاصة.", choices: ["1/2", "√3/2", "1", "0"], answer: 0 },
      { topic: "القيم الخاصة", q: "ما قيمة جتا 60°؟", hint: "جتا 60° تساوي جا 30°.", choices: ["1/2", "√3/2", "1", "0"], answer: 0 },
      { topic: "تطبيق على الجيب", q: "إذا كان جا(أ) = 3/5 وطول الوتر 20 سم، فما طول الضلع المقابل؟", hint: "المقابل = جا(أ) × الوتر.", choices: ["12 سم", "15 سم", "8 سم", "25 سم"], answer: 0 },
      { topic: "زاوية الارتفاع", q: "يقف شخص على بعد 15 م من قاعدة برج. إذا كانت زاوية الارتفاع 45°، فما ارتفاع البرج تقريباً؟", hint: "ظا 45° = 1، أي الارتفاع يساوي البعد الأفقي.", choices: ["15 م", "7.5 م", "30 م", "45 م"], answer: 0 },
      { topic: "مثلث 5-12-13", q: "في مثلث قائم أضلاعه 5، 12، 13، ما جتا الزاوية المقابلة للضلع 5؟", hint: "جتا الزاوية = الضلع المجاور ÷ الوتر.", choices: ["12/13", "5/13", "5/12", "13/12"], answer: 0 }
    ]
  }
];

let unitIndex = 0;
let questionIndex = 0;
let score = 0;
let lives = 3;
let streak = 0;
let correct = 0;
let attemptedTotal = 0;
let crystals = 0;
let answered = false;
let currentAnswerIndex = -1;
const completedUnits = new Set();

const $ = (id) => document.getElementById(id);
const activeUnit = () => units[unitIndex];

function renderUnits() {
  $("units").replaceChildren(...units.map((unit, i) => {
    const button = document.createElement("button");
    button.className = `unit-button${i === unitIndex ? " active" : ""}`;
    button.type = "button";
    button.setAttribute("aria-pressed", String(i === unitIndex));
    const name = document.createElement("span");
    name.textContent = unit.title;
    const count = document.createElement("small");
    count.textContent = completedUnits.has(unit.id) ? "✓ اكتملت" : `${unit.questions.length} تحديات`;
    if (completedUnits.has(unit.id)) button.classList.add("complete");
    button.append(name, count);
    button.addEventListener("click", () => selectUnit(i));
    return button;
  }));
}

function renderQuestion() {
  const item = activeUnit().questions[questionIndex];
  answered = false;
  $("topic").textContent = item.topic;
  $("numberBadge").textContent = String(questionIndex + 1);
  $("missionTitle").textContent = `مهمة: ${activeUnit().title}`;
  $("missionText").textContent = activeUnit().mission;
  $("crystals").textContent = String(crystals);
  $("streak").textContent = `سلسلة صحيحة: ${streak}`;
  $("level").textContent = String(questionIndex + 1);
  $("progressText").textContent = `التحدي ${questionIndex + 1} من ${activeUnit().questions.length}`;
  const progress = ((questionIndex + (answered ? 1 : 0)) / activeUnit().questions.length) * 100;
  $("progressFill").style.width = `${progress}%`;
  $("trackShip").style.right = `calc(${progress}% - 10px)`;
  $("next").disabled = true;
  $("next").textContent = questionIndex === activeUnit().questions.length - 1 ? "إنهاء المهمة" : "واصل الرحلة ←";

  renderQuestionText(item.q);
  $("hint").textContent = item.hint;
  $("hint").hidden = true;
  $("hintToggle").hidden = false;
  $("hintToggle").textContent = "◈ تلميح";
  const choices = shuffledChoices(item);
  currentAnswerIndex = choices.findIndex(({ index }) => index === item.answer);
  $("answers").replaceChildren(...choices.map(({ text: choice }, i) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.type = "button";
    button.textContent = choice;
    button.addEventListener("click", () => choose(i, button));
    return button;
  }));
  updateStats();
}

function shuffledChoices(item) {
  const choices = item.choices.map((text, index) => ({ text, index }));
  let seed = (Math.imul(unitIndex + 1, 0x9e3779b1) ^ Math.imul(questionIndex + 1, 0x85ebca6b)) >>> 0;
  for (let i = choices.length - 1; i > 0; i--) {
    seed = (seed + 0x6d2b79f5) >>> 0;
    let value = seed;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    const random = ((value ^ (value >>> 14)) >>> 0) / 4294967296;
    const j = Math.floor(random * (i + 1));
    [choices[i], choices[j]] = [choices[j], choices[i]];
  }
  return choices;
}

function renderQuestionText(text) {
  const target = $("question");
  const fragment = document.createDocumentFragment();
  const parts = text.split(/(\[\[.*?\]\])/g);
  for (const part of parts) {
    if (part.startsWith("[[") && part.endsWith("]]")) {
      const formula = document.createElement("bdi");
      formula.dir = "ltr";
      formula.className = "formula";
      formula.textContent = part.slice(2, -2);
      fragment.append(formula);
    } else fragment.append(document.createTextNode(part));
  }
  target.replaceChildren(fragment);
}

function choose(selected, button) {
  if (answered) return;
  answered = true;
  attemptedTotal += 1;
  const item = activeUnit().questions[questionIndex];
  const buttons = [...document.querySelectorAll(".answer")];
  buttons.forEach((answer) => { answer.disabled = true; });

  if (selected === currentAnswerIndex) {
    button.classList.add("correct");
    streak += 1;
    correct += 1;
    crystals += 1;
    score += 100 + streak * 10;
    $("missionText").textContent = `صحيح! ${item.hint}`;
    animateShip("launch");
    $("sideTitle").textContent = streak >= 3 ? "سلسلة أبطال!" : "البوابة مفتوحة!";
    $("sideText").textContent = `جمعت بلورة طاقة. ${activeUnit().mission}`;
  } else {
    button.classList.add("wrong");
    buttons[item.answer].classList.add("correct");
    lives -= 1;
    streak = 0;
    $("missionText").textContent = `الإجابة الصحيحة: ${item.choices[item.answer]}. ${item.hint}`;
    animateShip("stalled");
    $("sideTitle").textContent = "المحرك يحتاج تصحيحاً";
    $("sideText").textContent = item.hint;
  }

  $("hintToggle").hidden = true;
  $("hint").hidden = false;
  const progress = ((questionIndex + 1) / activeUnit().questions.length) * 100;
  $("progressFill").style.width = `${progress}%`;
  $("trackShip").style.right = `calc(${progress}% - 10px)`;
  function animateShip(animation) {
    const ship = document.querySelector(".ship-icon");
    ship.classList.remove("launch", "stalled");
    void ship.offsetWidth;
    ship.classList.add(animation);
    setTimeout(() => ship.classList.remove(animation), 700);
  }

  $("hearts").textContent = lives > 0 ? "♥ ".repeat(lives).trim() : "—";
  $("streak").textContent = `سلسلة صحيحة: ${streak}`;
  $("score").textContent = String(score);
  $("crystals").textContent = String(crystals);
  $("next").disabled = lives === 0;
  updateStats();
  if (lives === 0) setTimeout(showEnd, 500);
}

function updateStats() {
  $("correctCount").textContent = String(correct);
  $("accuracy").textContent = `${attemptedTotal ? Math.round((correct / attemptedTotal) * 100) : 0}%`;
}

function nextQuestion() {
  if (!answered || lives === 0) return;
  if (questionIndex >= activeUnit().questions.length - 1) {
    showEnd(true);
  } else {
    questionIndex += 1;
    renderQuestion();
  }
}

function selectUnit(index) {
  unitIndex = index;
  questionIndex = 0;
  lives = 3;
  streak = 0;
  $("endModal").hidden = true;
  $("hearts").textContent = "♥ ♥ ♥";
  $("sideTitle").textContent = "انطلق في المهمة";
  $("sideText").textContent = activeUnit().mission;
  renderUnits();
  renderQuestion();
}

function showEnd(completed = false) {
  if (completed) completedUnits.add(activeUnit().id);
  renderUnits();
  $("endModal").hidden = false;
  const allComplete = completedUnits.size === units.length;
  $("endTitle").textContent = completed
    ? allComplete ? "وصلت إلى محطة المعرفة!" : `اكتملت مهمة ${activeUnit().title}!`
    : "نفدت طاقة السفينة";
  $("endText").textContent = completed
    ? allComplete
      ? `أنهيت جميع الوحدات وجمعت ${crystals} بلورة طاقة. أنقذت المحطة وأتقنت مسارات الرياضيات!`
      : `فتحت بوابة الوحدة وجمعت ${crystals} بلورة طاقة. اختر المسار التالي أو أعد هذه المهمة.`
    : `جمعت ${crystals} بلورة طاقة وأجبت إجابة صحيحة عن ${correct} تحدياً. راجع التلميحات ثم أعد المهمة.`;
  $("chooseUnit").textContent = allComplete ? "ابدأ رحلة جديدة" : completed ? "الوحدة التالية" : "اختيار وحدة أخرى";
}

function restart() {
  questionIndex = 0;
  lives = 3;
  streak = 0;
  $("hearts").textContent = "♥ ♥ ♥";
  $("sideTitle").textContent = "انطلق في المهمة";
  $("sideText").textContent = activeUnit().mission;
  $("endModal").hidden = true;
  renderQuestion();
}

function toggleHint() {
  const hint = $("hint");
  hint.hidden = !hint.hidden;
  $("hintToggle").textContent = hint.hidden ? "◈ تلميح" : "إخفاء التلميح";
}

$("next").addEventListener("click", nextQuestion);
$("again").addEventListener("click", restart);
$("hintToggle").addEventListener("click", toggleHint);
$("chooseUnit").addEventListener("click", () => {
  const next = units.findIndex((unit, i) => i !== unitIndex && !completedUnits.has(unit.id));
  if (next >= 0) selectUnit(next);
  else if (completedUnits.size === units.length) {
    completedUnits.clear();
    crystals = 0;
    score = 0;
    correct = 0;
    attemptedTotal = 0;
    $("score").textContent = "0";
    selectUnit(0);
  } else $("endModal").hidden = true;
});
renderUnits();
renderQuestion();
