import PageHero from "@/components/PageHero";
import Gallery from "@/components/Gallery";
import ContactCta from "@/components/ContactCta";
import { earlierTopics, masters, niepd, niepdHours, otherDelivered } from "@/data/training";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("التدريب والتطوير المهني", "برامج تدريبية مع المعهد الوطني للتطوير المهني التعليمي وورش الماجستير المهني في التدريس.", "/training/");

export default function Training() {
  return (
    <>
      <PageHero eyebrow="Training & Professional Development" title="التدريب والتطوير المهني" intro="تمكين المعلمين من توظيف التقنية والتلعيب وتحليل البيانات في الممارسة التعليمية." />
      <section className="section">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 className="h2">المعهد الوطني للتطوير المهني التعليمي – 2026</h2>
            <p className="rounded-full bg-forest px-5 py-2 text-white">{niepd.length} برامج · {niepdHours} ساعة</p>
          </div>
          <ol className="relative space-y-5 border-s-2 border-sage ps-8">
            {niepd.map((x) => (
              <li key={x.iso} className="relative">
                <span aria-hidden="true" className="absolute -start-[41px] top-7 h-4 w-4 rounded-full border-4 border-ivory bg-gold" />
                <div className="card flex flex-wrap items-center justify-between gap-3">
                  <div><time dateTime={x.iso} className="text-sm font-semibold text-petrol">{x.date}</time><h3 className="font-bold">{x.title}</h3></div>
                  <span className="chip !text-sm">{x.hours === 2 ? "ساعتان" : `${x.hours} ساعات`}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section bg-white">
        <div className="wrap">
          <p className="eyebrow">{masters.dates}</p>
          <h2 className="h2">مقررات الماجستير المهني في التدريس</h2>
          <p className="mt-4 max-w-3xl text-muted">{masters.context}</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="card !border-t-4 !border-t-petrol !bg-ivory"><p className="text-sm font-semibold text-petrol">تقديم تدريبي</p><p className="my-2 text-5xl font-bold text-forest">{masters.delivery.hours} <span className="text-lg">ساعات</span></p><h3 className="font-bold">{masters.delivery.title}</h3></div>
            <div className="card !border-t-4 !border-t-gold !bg-ivory"><p className="text-sm font-semibold text-petrol">إعداد حقيبة — مستقل عن ساعات التقديم</p><p className="my-2 text-5xl font-bold text-forest">{masters.bag.hours} <span className="text-lg">ساعة</span></p><h3 className="font-bold">{masters.bag.title}</h3></div>
          </div>
          <div className="mt-6"><Gallery items={[{ src: masters.delivery.cert, alt: masters.delivery.title, caption: "شكر على تقديم الورش" }, { src: masters.bag.cert, alt: masters.bag.title, caption: "شكر على إعداد الحقيبة" }]} /></div>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="h2 mb-6">برامج أخرى قدمتها</h2>
            <ul className="space-y-4">{otherDelivered.map((o) => <li key={o.title} className="card"><p className="text-sm font-semibold text-petrol"><bdi>{o.date}</bdi> · {o.meta}</p><h3 className="font-bold">{o.title}</h3><p className="text-sm text-muted">{o.org}</p></li>)}</ul>
          </div>
          <div>
            <h2 className="h2 mb-6">موضوعات تدريبية سابقة</h2>
            <ul className="list space-y-3">{earlierTopics.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
