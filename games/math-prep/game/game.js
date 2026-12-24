const units = [
  {
    id: "algebra",
    title: "الجبر والعلاقات",
    questions: [
      { topic: "المعادلات", q: "حل المعادلة: 3س + 7 = 25", hint: "اطرح 7 من الطرفين، ثم اقسم على 3.", choices: ["س = 6", "س = 9", "س = 5", "س = 12"], answer: 0 },
      { topic: "ضرب المقادير", q: "حاصل ضرب: (س + 3)(س + 2)", hint: "اضرب كل حد في القوس الأول بكل حد في القوس الثاني.", choices: ["س² + 5س + 6", "س² + 6س + 5", "س² + 5س + 5", "س² + 6"], answer: 0 },
      { topic: "التحليل", q: "حلل المقدار: س² - 9", hint: "استخدم قاعدة الفرق بين مربعين.", choices: ["(س - 3)(س + 3)", "(س - 9)(س + 1)", "(س - 3)²", "(س + 9)(س - 1)"], answer: 0 },
      { topic: "التعويض", q: "إذا كان س = -2، فما قيمة س² - 3س؟", hint: "عوّض عن س ثم احسب الأس قبل الضرب.", choices: ["10", "4", "-2", "-10"], answer: 0 },
      { topic: "التناسب", q: "إذا كان سعر 3 أقلام 18 جنيهاً، فكم سعر 5 أقلام؟", hint: "أوجد سعر القلم الواحد أولاً.", choices: ["30 جنيهاً", "27 جنيهاً", "35 جنيهاً", "15 جنيهاً"], answer: 0 },
      { topic: "المعادلات", q: "حل المعادلة: 5س - 4 = 21", hint: "أضف 4 للطرفين ثم اقسم على 5.", choices: ["س = 5", "س = 4", "س = 17", "س = 25"], answer: 0 },
      { topic: "تحليل ثلاثي الحدود", q: "حلل المقدار: س² + 7س + 12", hint: "ابحث عن عددين حاصل ضربهما 12 ومجموعهما 7.", choices: ["(س + 3)(س + 4)", "(س + 2)(س + 6)", "(س - 3)(س - 4)", "(س + 1)(س + 12)"], answer: 0 },
      { topic: "تبسيط المقادير", q: "بسط: 2س + 3س - 4", hint: "اجمع الحدود المتشابهة فقط.", choices: ["5س - 4", "5س + 4", "6س - 4", "5س"], answer: 0 },
      { topic: "العلاقة الدالية", q: "إذا كانت ص = 2س + 1، فأوجد ص عندما س = 3.", hint: "عوّض عن س بالعدد 3.", choices: ["7", "6", "5", "4"], answer: 0 }
    ]
  },
  {
    id: "statistics",
    title: "الإحصاء والاحتمال",
    questions: [
      { topic: "الوسط الحسابي", q: "ما الوسط الحسابي للأعداد: 4، 6، 8، 10؟", hint: "اجمع القيم واقسم الناتج على عددها.", choices: ["7", "6", "8", "28"], answer: 0 },
      { topic: "الوسيط", q: "ما وسيط القيم: 2، 5، 7، 9، 12؟", hint: "رتّب القيم، ثم اختر القيمة التي في المنتصف.", choices: ["7", "5", "9", "12"], answer: 0 },
      { topic: "المنوال", q: "ما منوال القيم: 3، 4، 4، 6، 8؟", hint: "المنوال هو القيمة الأكثر تكراراً.", choices: ["4", "3", "6", "8"], answer: 0 },
      { topic: "الاحتمال", q: "ما احتمال ظهور عدد فردي عند رمي مكعب أرقام من 1 إلى 6؟", hint: "الأعداد الفردية هي 1 و3 و5.", choices: ["1/2", "1/3", "2/3", "1/6"], answer: 0 },
      { topic: "المدى", q: "ما مدى القيم: 4، 6، 8، 10؟", hint: "المدى = أكبر قيمة - أصغر قيمة.", choices: ["6", "4", "8", "10"], answer: 0 },
      { topic: "احتمال بسيط", q: "كيس فيه 3 كرات حمراء وكرتان زرقاوان. ما احتمال سحب كرة حمراء؟", hint: "عدد النواتج المطلوبة على عدد النواتج الكلي.", choices: ["3/5", "2/5", "1/3", "1/5"], answer: 0 },
      { topic: "مقارنة البيانات", q: "أي مجموعة لها أكبر وسط حسابي؟", hint: "احسب مجموع كل مجموعة ثم اقسم على عدد قيمها.", choices: ["2، 4، 6", "1، 4، 6", "2، 3، 6", "2، 4، 5"], answer: 0 }
    ]
  },
  {
    id: "geometry",
    title: "الهندسة",
    questions: [
      { topic: "مساحة المثلث", q: "ما مساحة مثلث قاعدته 6 سم وارتفاعه 4 سم؟", hint: "مساحة المثلث = نصف × القاعدة × الارتفاع.", choices: ["12 سم²", "24 سم²", "10 سم²", "20 سم²"], answer: 0 },
      { topic: "تشابه المثلثات", q: "مثلثان متشابهان بنسبة 2 : 3. إذا كان ضلع الأول 8 سم، فما طول الضلع المناظر في الثاني؟", hint: "اضرب طول الضلع في معامل التشابه 3/2.", choices: ["12 سم", "16 سم", "10 سم", "6 سم"], answer: 0 },
      { topic: "محيط الدائرة", q: "ما محيط دائرة نصف قطرها 7 سم؟ استخدم ط = 22/7.", hint: "محيط الدائرة = 2 × ط × نصف القطر.", choices: ["44 سم", "154 سم", "22 سم", "88 سم"], answer: 0 },
      { topic: "فيثاغورس", q: "مثلث قائم ضلعاه القائمان 6 سم و8 سم. ما طول الوتر؟", hint: "مربع الوتر يساوي مجموع مربعي الضلعين القائمين.", choices: ["10 سم", "14 سم", "48 سم", "7 سم"], answer: 0 },
      { topic: "زوايا المثلث", q: "في مثلث زاويتان قياسهما 65° و45°. ما قياس الزاوية الثالثة؟", hint: "مجموع زوايا المثلث 180°.", choices: ["70°", "80°", "90°", "110°"], answer: 0 },
      { topic: "الزوايا المتقابلة", q: "تقاطع مستقيمان، وإذا كانت إحدى الزوايا 72°، فما قياس الزاوية المقابلة لها بالرأس؟", hint: "الزاويتان المتقابلتان بالرأس متساويتان.", choices: ["72°", "108°", "118°", "90°"], answer: 0 },
      { topic: "مساحة الدائرة", q: "ما مساحة دائرة نصف قطرها 7 سم؟ استخدم ط = 22/7.", hint: "مساحة الدائرة = ط × (نصف القطر)².", choices: ["154 سم²", "44 سم²", "49 سم²", "308 سم²"], answer: 0 }
    ]
  },
  {
    id: "trigonometry",
    title: "حساب المثلثات",
    questions: [
      { topic: "النسب المثلثية", q: "في مثلث قائم، جا(أ) يساوي:", hint: "الجيب يربط الضلع المقابل بالوتر.", choices: ["المقابل ÷ الوتر", "المجاور ÷ الوتر", "المقابل ÷ المجاور", "الوتر ÷ المقابل"], answer: 0 },
      { topic: "الجيب", q: "إذا كان جا(أ) = 3/5، وطول الوتر 20 سم، فما طول الضلع المقابل للزاوية؟", hint: "جا(أ) = المقابل ÷ الوتر.", choices: ["12 سم", "15 سم", "8 سم", "25 سم"], answer: 0 },
      { topic: "جيب تمام", q: "في مثلث قائم، جتا(أ) يساوي:", hint: "جيب التمام يربط الضلع المجاور بالوتر.", choices: ["المجاور ÷ الوتر", "المقابل ÷ الوتر", "الوتر ÷ المجاور", "المقابل ÷ المجاور"], answer: 0 },
      { topic: "ظل الزاوية", q: "في مثلث قائم، ظا(أ) تساوي:", hint: "ظل الزاوية يقارن الضلع المقابل بالمجاور.", choices: ["المقابل ÷ المجاور", "المقابل ÷ الوتر", "المجاور ÷ الوتر", "الوتر ÷ المقابل"], answer: 0 },
      { topic: "القيم المثلثية", q: "ما قيمة جا 30°؟", hint: "تذكّر القيم المثلثية للزوايا الخاصة.", choices: ["1/2", "√3/2", "1", "0"], answer: 0 },
      { topic: "القيم المثلثية", q: "ما قيمة جتا 60°؟", hint: "جتا 60° تساوي جا 30°.", choices: ["1/2", "√3/2", "1", "0"], answer: 0 },
      { topic: "تطبيق على النسب", q: "في مثلث قائم، الضلع المقابل للزاوية 5 سم والمجاور 12 سم. ما ظا الزاوية؟", hint: "ظا الزاوية = المقابل ÷ المجاور.", choices: ["5/12", "12/5", "5/13", "12/13"], answer: 0 }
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
let answered = false;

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
    count.textContent = `${unit.questions.length} تدريبات`;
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
  $("question").textContent = item.q;
  $("hint").textContent = item.hint;
  $("streak").textContent = `سلسلة صحيحة: ${streak}`;
  $("level").textContent = String(questionIndex + 1);
  $("progressText").textContent = `السؤال ${questionIndex + 1} من ${activeUnit().questions.length}`;
  $("progress").style.width = `${((questionIndex + 1) / activeUnit().questions.length) * 100}%`;
  $("next").disabled = true;
  $("next").textContent = questionIndex === activeUnit().questions.length - 1 ? "إنهاء الوحدة" : "السؤال التالي ←";

  $("answers").replaceChildren(...item.choices.map((choice, i) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.type = "button";
    button.textContent = choice;
    button.addEventListener("click", () => choose(i, button));
    return button;
  }));
  updateStats();
}

function choose(selected, button) {
  if (answered) return;
  answered = true;
  attemptedTotal += 1;
  const item = activeUnit().questions[questionIndex];
  const buttons = [...document.querySelectorAll(".answer")];
  buttons.forEach((answer) => { answer.disabled = true; });

  if (selected === item.answer) {
    button.classList.add("correct");
    streak += 1;
    correct += 1;
    score += 100 + streak * 10;
    $("sideTitle").textContent = streak >= 3 ? "مفاعل قوي!" : "إجابة ممتازة!";
    $("sideText").textContent = streak >= 3 ? "سلسلة صحيحة تبني طاقة إضافية للهدف." : "أحسنت! استمر في حل أسئلة الوحدة.";
  } else {
    button.classList.add("wrong");
    buttons[item.answer].classList.add("correct");
    lives -= 1;
    streak = 0;
    $("sideTitle").textContent = "راجع الفكرة";
    $("sideText").textContent = item.hint;
  }

  $("hearts").textContent = lives > 0 ? "♥ ".repeat(lives).trim() : "—";
  $("streak").textContent = `سلسلة صحيحة: ${streak}`;
  $("score").textContent = String(score);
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
  $("sideTitle").textContent = "ابدأ الوحدة";
  $("sideText").textContent = `حلّ أسئلة ${activeUnit().title} وتابع تقدمك خطوة بخطوة.`;
  renderUnits();
  renderQuestion();
}

function showEnd(completed = false) {
  $("endModal").hidden = false;
  $("endTitle").textContent = completed ? `أحسنت! أنهيت ${activeUnit().title}` : "انتهت المحاولات";
  $("endText").textContent = completed
    ? `أجبت عن أسئلة الوحدة وحصلت على ${score} نقطة إجمالاً. يمكنك اختيار وحدة أخرى أو مراجعة هذه الوحدة.`
    : `حصلت على ${score} نقطة وأجبت إجابة صحيحة عن ${correct} سؤالاً. راجع الفكرة ثم أعد الوحدة.`;
}

function restart() {
  questionIndex = 0;
  lives = 3;
  streak = 0;
  $("hearts").textContent = "♥ ♥ ♥";
  $("sideTitle").textContent = "ابدأ الوحدة";
  $("sideText").textContent = `حلّ أسئلة ${activeUnit().title} وتابع تقدمك خطوة بخطوة.`;
  $("endModal").hidden = true;
  renderQuestion();
}

$("next").addEventListener("click", nextQuestion);
$("again").addEventListener("click", restart);
$("chooseUnit").addEventListener("click", () => { $("endModal").hidden = true; });
renderUnits();
renderQuestion();
