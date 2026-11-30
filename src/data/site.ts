export const site = {
  name: "عالية علي اليامي",
  nameEn: "Aliah Alyami",
  title: "مصممة تجارب تعلم رقمية | مدربة تقنيات التعليم | متخصصة في الابتكار التعليمي والذكاء الاصطناعي",
  heroRole: "مصممة تجارب تعلم رقمية ومدربة في تقنيات التعليم والابتكار التعليمي.",
  tagline: "أصمم تجارب تعلم ذكية، وأحوّل الأفكار التعليمية إلى منتجات رقمية تصنع أثرًا في التعلم.",
  about:
    "أعمل على تصميم وتطوير تجارب تعلم رقمية تتمحور حول المتعلم، وتوظف الذكاء الاصطناعي والتقنيات التعليمية والتلعيب وتحليلات التعلم لتحسين نواتج التعلم. أهتم بتحويل النظريات والنماذج التربوية إلى تجارب تعليمية عملية، وتصميم منتجات رقمية تعليمية، وتطوير قدرات المعلمين في توظيف التقنية والابتكار في الممارسات التعليمية.",
  // البريد المهني هو وسيلة التواصل الوحيدة المسموح بنشرها.
  email: "Alyamialiah@outlook.com",
  url: "https://aliahali1.github.io/Aliahportfolio",
};

export const nav = [
  { href: "/", label: "الرئيسية" },
  { href: "/profile/", label: "الملف المهني" },
  { href: "/projects/", label: "المشاريع والتجارب التعليمية" },
  { href: "/innovation/", label: "الابتكار والمبادرات" },
  { href: "/training/", label: "التدريب والتطوير المهني" },
  { href: "/achievements/", label: "الإنجازات والمشاركات" },
  { href: "/certificates/", label: "الشهادات والمؤهلات" },
  { href: "/contact/", label: "تواصل معي" },
];

export const identityAreas = [
  "التصميم التعليمي وهندسة تجارب التعلم",
  "الابتكار التعليمي والتحول الرقمي",
  "الذكاء الاصطناعي في التعليم",
  "التعلم القائم على الألعاب والتلعيب",
  "تحليلات التعلم وقياس الأثر",
  "تطوير المحتوى الرقمي",
  "تدريب المعلمين والتطوير المهني",
  "البرمجة وتطوير التطبيقات التعليمية",
];

export type IconName = "design" | "route" | "device" | "spark" | "game" | "chart" | "screen" | "bulb";

export const specializations: { en: string; ar: string; text: string; icon: IconName; href: string }[] = [
  { en: "Instructional Design", ar: "التصميم التعليمي", icon: "design", href: "/projects/learning-unit/", text: "تحويل المحتوى الدراسي إلى وحدات وأنشطة منظمة وفق أهداف واضحة." },
  { en: "Learning Experience Design", ar: "تصميم تجارب التعلم", icon: "route", href: "/projects/python-lessons/", text: "رحلات تعلم تتمحور حول المتعلمة: خطوات قصيرة وتغذية راجعة ومسار واضح." },
  { en: "Educational Technology", ar: "تقنيات التعليم", icon: "device", href: "/training/", text: "توظيف المنصات والأدوات الرقمية في التدريس والتقويم." },
  { en: "AI in Education", ar: "الذكاء الاصطناعي في التعليم", icon: "spark", href: "/projects/learning-unit/", text: "أدوات الذكاء الاصطناعي في إنتاج المحتوى والأنشطة ودعم التعلم الفردي." },
  { en: "Gamification", ar: "التلعيب", icon: "game", href: "/projects/code-quest/", text: "مهمات وشارات ونقاط تخدم الهدف التعليمي وتحفّز على المحاولة." },
  { en: "Learning Analytics", ar: "تحليلات التعلم", icon: "chart", href: "/projects/mastery-journey/", text: "قراءة نتائج التشخيص والتقويم لتحديد المهارات وتوجيه المعالجة." },
  { en: "Digital Learning", ar: "التعلم الرقمي", icon: "screen", href: "/projects/", text: "تجارب ويب تفاعلية تعمل من المتصفح دون تثبيت." },
  { en: "Educational Innovation", ar: "الابتكار التعليمي", icon: "bulb", href: "/innovation/", text: "مبادرات تمكّن المعلمات وتنشر ثقافة التعلم الرقمي." },
];

export const milestones = [
  { title: "الخبرة التعليمية", value: "+11 عامًا", text: "في التعليم للمرحلتين المتوسطة والثانوية، معلمة حاسب آلي.", href: "/profile/" },
  { title: "المؤهلات العلمية", value: "ماجستير", text: "في التعليم (القيادة والإدارة التربوية)، وبكالوريوس علوم الحاسب الآلي.", href: "/profile/" },
  { title: "التدريب", value: "مدربة", text: "متعاونة مع المعهد الوطني للتطوير المهني التعليمي وتعليم مكة المكرمة.", href: "/training/" },
  { title: "المشاريع الرقمية", value: "6", text: "تجارب ومشاريع تعليمية، منها نموذج أولي قيد التطوير.", href: "/projects/" },
  { title: "المبادرات", value: "معلمة رقمية", text: "مبادرة لتمكين المعلمين والمعلمات تقنيًا نحو تعليم رقمي فعال.", href: "/innovation/" },
];
