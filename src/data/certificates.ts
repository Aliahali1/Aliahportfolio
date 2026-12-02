export type Cert = { id: string; name: string; issuer: string; date: string; sort: string; group: "شهادات مهنية" | "برامج وورش" | "تدريب مقدَّم وشكر"; image: string };
const c = (id: string) => `/images/certificates/${id}.webp`;
export const certificates: Cert[] = [
  { id: "edtech-fellowship", group: "شهادات مهنية", name: "الزمالة الوطنية في التعليم الإلكتروني – National EdTech Fellowship", issuer: "الجامعة السعودية الإلكترونية والمركز الوطني للتعليم الإلكتروني", date: "28 أبريل – 28 يوليو 2026", sort: "2026-07-28", image: c("edtech-fellowship") },
  { id: "ott", group: "شهادات مهنية", name: "شهادة مهنية: تقديم التعليم والتدريب الإلكتروني (OTT)", issuer: "المركز الوطني للتعليم الإلكتروني", date: "15 نوفمبر 2025 – صالحة حتى 15 نوفمبر 2029", sort: "2025-11-15", image: c("ott") },
  { id: "elxd", group: "شهادات مهنية", name: "شهادة مهنية احترافية: تصميم خبرات التعليم الإلكتروني (eLXD)", issuer: "المركز الوطني للتعليم الإلكتروني", date: "15 سبتمبر 2026 – صالحة حتى 15 سبتمبر 2030", sort: "2026-09-15", image: c("elxd") },
  { id: "word2019", group: "شهادات مهنية", name: "Microsoft Office Specialist: Word 2019 Associate", issuer: "Microsoft", date: "22 ديسمبر 2024", sort: "2024-12-22", image: c("word2019") },
  { id: "powerpoint2019", group: "شهادات مهنية", name: "Microsoft Office Specialist: PowerPoint 2019 Associate", issuer: "Microsoft", date: "12 فبراير 2024", sort: "2024-02-12", image: c("powerpoint2019") },
  { id: "tot", group: "برامج وورش", name: "حضور دورة تدريب المدربين (25 ساعة تدريبية)", issuer: "مركز إبداع الأصيل للتدريب – معتمد من المؤسسة العامة للتدريب التقني والمهني", date: "4 – 8 ذو القعدة 1437هـ", sort: "2016-08-08", image: c("tot") },
  { id: "statistics-ai", group: "برامج وورش", name: "التحليل الإحصائي للبيانات في عصر الذكاء الاصطناعي (ساعتان)", issuer: "جامعة الأميرة نورة بنت عبدالرحمن", date: "7 أكتوبر 2026", sort: "2026-10-07", image: c("statistics-ai") },
  { id: "agentic-ai", group: "برامج وورش", name: "الذكاء الاصطناعي التوكيلي في التعليم (12 ساعة)", issuer: "مركز تمكين الهدف للإشراف والتدريب التربوي", date: "25 – 27/3/1448هـ", sort: "2026-09-08", image: c("agentic-ai") },
  { id: "play-learning", group: "برامج وورش", name: "اللقاء التثقيفي: مسابقة التعلم عبر اللعب (ساعتان)", issuer: "المعهد الوطني للتطوير المهني التعليمي", date: "16 نوفمبر 2025", sort: "2025-11-16", image: c("play-learning") },
  { id: "mulhem-attendance", group: "برامج وورش", name: "حضور ملتقى مُلهم – النسخة الرابعة", issuer: "المعهد الوطني للتطوير المهني التعليمي", date: "5 أكتوبر 2025", sort: "2025-10-05", image: c("mulhem-attendance") },
  { id: "ai-in-education", group: "برامج وورش", name: "اجتياز: توظيف الذكاء الاصطناعي في التعليم (15 ساعة)", issuer: "المعهد الوطني للتطوير المهني التعليمي", date: "8 سبتمبر 2025", sort: "2025-09-08", image: c("ai-in-education") },
  { id: "masters-workshops", group: "تدريب مقدَّم وشكر", name: "شكر على تقديم ثلاث ورش في توظيف أدوات التلعيب (6 ساعات)", issuer: "وزارة التعليم – الإدارة العامة لقنوات التعليم الإلكتروني والتعليم عن بعد", date: "16 – 18 نوفمبر 2026", sort: "2026-11-18", image: c("masters-workshops") },
  { id: "training-bag", group: "تدريب مقدَّم وشكر", name: "شكر على إعداد حقيبة تدريبية في توظيف أدوات التلعيب (12 ساعة)", issuer: "وزارة التعليم – الإدارة العامة لقنوات التعليم الإلكتروني والتعليم عن بعد", date: "16 – 18 نوفمبر 2026", sort: "2026-11-18", image: c("training-bag") },
  { id: "applied-lesson", group: "تدريب مقدَّم وشكر", name: "شكر على تنفيذ درس تطبيقي: التعاملات الآمنة عبر الإنترنت", issuer: "المتوسطة السابعة والستون", date: "28/5/1448هـ", sort: "2026-11-08", image: c("applied-lesson") },
  { id: "learning-engineering-course", group: "تدريب مقدَّم وشكر", name: "شهادة تقديم دورة هندسة التعلم (5 ساعات)", issuer: "المتوسطة السابعة والستون", date: "14/3/1448هـ", sort: "2026-08-27", image: c("learning-engineering-course") },
  { id: "mulhem-thanks", group: "تدريب مقدَّم وشكر", name: "شكر على المشاركة في ملتقى مُلهم", issuer: "المعهد الوطني للتطوير المهني التعليمي", date: "5 أكتوبر 2025", sort: "2025-10-04", image: c("mulhem-thanks") },
];

// شهادات واردة في السيرة الذاتية ولم تتوفر صورها بعد — تُعرض بالاسم فقط.
export const listedOnly = [
  { name: "الشهادة المهنية الاحترافية في الذكاء الاصطناعي (CPD-AI)", issuer: "جامعة الملك عبدالعزيز" },
];
