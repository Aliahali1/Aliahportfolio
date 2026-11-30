# الملف المهني – عالية علي اليامي

موقع عربي (RTL) متعدد الصفحات مبني بـ Next.js وTypeScript وTailwind، يُصدَّر ثابتًا ويُنشر على GitHub Pages أو Vercel.

## التشغيل
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # يُنتج مجلد out/
```

## النشر
- **GitHub Pages:** فعّلي النشر مرة واحدة من Settings ← Pages ← Source: **GitHub Actions**، ثم من تبويب Actions شغّلي **Deploy to GitHub Pages** (Run workflow).
  بعدها يُنشر كل تحديث على فرع `main` تلقائيًا. قبل التفعيل تفشل خطوة النشر وحدها، وهذا متوقع.
- **Vercel:** استوردي المستودع كما هو دون إعدادات إضافية، ثم حدّثي `url` في `src/data/site.ts`.

## تعديل المحتوى
| الملف | المحتوى |
|---|---|
| `src/data/site.ts` | التعريف والقائمة والتخصصات ومحطات الرحلة |
| `src/data/projects.ts` | المشاريع (إضافة مشروع هنا تنشئ صفحته تلقائيًا) |
| `src/data/profile.ts` | المؤهلات والخبرات والعضويات |
| `src/data/training.ts` | البرامج التدريبية |
| `src/data/initiative.ts` | المبادرة وتعريف LEA العام |
| `src/data/achievements.ts` | الإنجازات والمشاركات |
| `src/data/certificates.ts` | الشهادات (الصور في `public/images/certificates`) |

`src/data/todo.ts` ملاحظات داخلية لا تظهر في الموقع (لكنها ظاهرة في هذا المستودع العام).

## الخصوصية — قبل أي إضافة
- وسيلة التواصل الوحيدة المنشورة هي البريد المهني.
- احجبي رقم الهوية والجوال وأرقام العضويات والشهادات ورموز QR من أي صورة **قبل** إضافتها.
- لا تُضيفي أسماء طالبات أو صورهن أو أعمالًا تحمل هوياتهن.
