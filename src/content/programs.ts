// Default program content. In a later milestone these become database records
// that the SARAD team edits from the admin dashboard.

export type ProgramSlug = "waei" | "tamkeen" | "ittizan";

export type Program = {
  slug: ProgramSlug;
  name: string;
  motto: string;
  tagline: string;
  summary: string;
  values: { name: string; description: string }[];
  image: string;
};

export const programs: Program[] = [
  {
    slug: "waei",
    name: "وعي",
    motto: "أنت المتحكم",
    tagline: "الشاشة أداة… وأنت من يمسك الزمام.",
    summary:
      "استخدام ذكي للأجهزة ووسائل التواصل، يقلّل الإدمان الرقمي والعزلة، ويعيد للطفل وقته وعلاقاته.",
    values: [
      { name: "توازن", description: "وقت متوازن بين الشاشة والدراسة واللعب والأسرة." },
      { name: "انضباط", description: "التزام بالوقت والقواعد المتفق عليها دون رقيب." },
      { name: "تواصل", description: "حضور حقيقي مع الأسرة والأصدقاء وجهًا لوجه." },
    ],
    image: "/images/kids-activity.jpg",
  },
  {
    slug: "tamkeen",
    name: "تمكين",
    motto: "أؤمن بقدراتي",
    tagline: "يؤمن بنفسه… فيصنع فرصته.",
    summary:
      "ثقة بالنفس وتقدير للذات وتفكير إيجابي ومبادرة، ليكتشف الطفل ما يستطيع فعله ويبدأ.",
    values: [
      { name: "ثقة", description: "يجرّب ويتحدث ويعبّر عن رأيه دون خوف." },
      { name: "إيجابية", description: "يرى الفرصة في الموقف الصعب ويعيد المحاولة." },
      { name: "مسؤولية", description: "يبادر وينجز ويعترف بخطئه ويصلحه." },
    ],
    image: "/images/team-planning.jpg",
  },
  {
    slug: "ittizan",
    name: "اتزان",
    motto: "أتحكم بانفعالاتي",
    tagline: "هدوءٌ يصنع القوة.",
    summary:
      "إدارة المزاج والغضب، والتعبير الهادئ عن المشاعر، وعلاقات أسرية أكثر دفئًا.",
    values: [
      { name: "صبر", description: "ينتظر ويتحمّل ويكمل ما بدأه." },
      { name: "ضبط نفس", description: "يهدأ قبل أن يرد، ويعبّر بكلام لا يجرح." },
      { name: "تسامح", description: "يعتذر ويقبل الاعتذار ويعود للودّ." },
    ],
    image: "/images/event-night.jpg",
  },
];

export const stages = [
  { name: "افهم", kind: "ورشة", description: "ورشة تفاعلية تشرح القيمة بأمثلة من حياة الطفل." },
  { name: "رسّخ", kind: "ألعاب المهارات الذكية", description: "ألعاب ومسابقات تحوّل القيمة إلى عادة." },
  { name: "انطلق", kind: "مشروع القيمة", description: "مشروع يطبّق فيه الطفل القيمة لنفسه وأسرته ومجتمعه." },
];

export const programNumbers = [
  { value: 10, label: "لقاءات" },
  { value: 9, label: "ورش عمل" },
  { value: 9, label: "مسابقات رياضية وثقافية" },
  { value: 3, label: "مبادرات مجتمعية" },
  { value: 3, label: "مقاييس قيم" },
  { value: 1, label: "رحلة" },
  { value: 1, label: "حفل ختام" },
];

export const outcomes = [
  { title: "شهادة قيم معتمدة", description: "مع نتائج مقياس القيم في بداية البرنامج ونهايته." },
  { title: "هدية", description: "تذكار يحمله الطفل من رحلته مع القيم." },
  { title: "تقرير لولي الأمر", description: "تقرير سلوكي تربوي يوضح نقاط القوة وفرص النمو." },
];

export const joinSteps = [
  { title: "الاختبار التشخيصي", description: "3 دقائق تعرف بعدها البرنامج الأنسب لطفلك." },
  { title: "التسجيل", description: "أنشئ حسابك وأضف طفلك وأعطِ موافقتك." },
  { title: "المقابلة", description: "احجز موعدًا لمقابلة شخصية قصيرة مع فريق سُراد." },
  { title: "الدفع بعد القبول", description: "لا تدفع إلا بعد قبول طفلك: مدى أو فيزا أو ماستركارد." },
];

// Prices approved by moof on 2026-12-06 (Self Studio): 300 SAR per program, 750 SAR for all three.
// All values are editable from the admin dashboard.
export const pricing = {
  pricePerProgramSar: 300,
  threeProgramsBundleSar: 750, // same child in all three programs; 0 turns the bundle off
  siblingDiscountPercent: 0,
  twoProgramsDiscountPercent: 0,
  vatEnabled: false,
  vatPercent: 15,
};

export const faqs = [
  {
    q: "لمن البرنامج؟",
    a: "للأبناء من 8 إلى 16 سنة، حضوريًا في جدة.",
  },
  {
    q: "كيف أعرف البرنامج المناسب لطفلي؟",
    a: "ابدأ بالاختبار التشخيصي القصير، وسيقترح عليك البرنامج الأنسب مع شرح بسيط. وتؤكد المقابلة الاختيار.",
  },
  {
    q: "لماذا توجد مقابلة؟",
    a: "القبول في البرنامج يتطلب اجتياز مقابلة شخصية قصيرة، لنتأكد أن البرنامج يناسب طفلك ويحقق له أفضل فائدة.",
  },
  {
    q: "متى أدفع؟",
    a: "بعد قبول طفلك في المقابلة فقط. الدفع إلكتروني عبر مدى أو فيزا أو ماستركارد.",
  },
  {
    q: "من يجيب على الاختبارات؟",
    a: "من 8 إلى 11 سنة يجيب ولي الأمر عن طفله، ومن 12 إلى 16 سنة يجيب الطفل بنفسه بلغة بسيطة. ويختار الموقع النسخة تلقائيًا من تاريخ الميلاد، ولا يبدأ أي اختبار قبل موافقة ولي الأمر.",
  },
  {
    q: "هل الاختبارات تشخيص نفسي؟",
    a: "لا. اختبارات سُراد أدوات تربوية للتعرف على القيم ومتابعة نموها، وليست أدوات تشخيص نفسي أو طبي.",
  },
  {
    q: "ماذا يحصل طفلي في النهاية؟",
    a: "شهادة قيم معتمدة مع نتائج المقياس، وهدية، وتقرير سلوكي تربوي لولي الأمر.",
  },
  {
    q: "كيف تحمون بيانات طفلي؟",
    a: "نجمع أقل قدر من البيانات، ولا يطّلع عليها إلا من يحتاجها من الفريق، ويمكنك طلب نسخة منها أو حذفها في أي وقت.",
  },
];
