import PageHero from "@/components/PageHero";
import Gallery from "@/components/Gallery";
import ContactCta from "@/components/ContactCta";
import { initiative as v, lea } from "@/data/initiative";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("الابتكار والمبادرات", "مبادرة معلمة رقمية لمستقبل رقمي، وفكرة LEA لهندسة تجارب التعلم.", "/innovation/");

const List = ({ items }: { items: string[] }) => <ul className="list space-y-2">{items.map((x) => <li key={x}>{x}</li>)}</ul>;

export default function Innovation() {
  return (
    <>
      <PageHero eyebrow="Innovation & Initiatives" title="الابتكار والمبادرات" intro="مبادرات تمكّن المعلمين، وأفكار قيد التطوير في هندسة تجارب التعلم." />
      <section className="section">
        <div className="wrap">
          <p className="eyebrow">مبادرة</p>
          <h2 className="text-3xl font-bold sm:text-4xl">{v.title}</h2>
          <p className="mt-2 text-lg font-semibold text-petrol">{v.tagline}</p>
          <p className="mt-4 max-w-3xl">{v.summary}</p>
          <p className="mt-3 text-sm text-muted">المدة: {v.duration}</p>

          <h3 className="mt-12 mb-5 text-xl font-bold">مؤشرات الأثر</h3>
          <dl className="grid gap-4 sm:grid-cols-3">
            {v.stats.map((s) => (
              <div key={s.label} className="on-dark flex flex-col-reverse rounded-2xl bg-forest p-7 text-center text-white">
                <dt className="text-white/85">{s.label}</dt><dd className="text-5xl font-bold text-gold"><span className="ltr">{s.value.toLocaleString("en-US")}</span></dd>
              </div>
            ))}
          </dl>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <div className="card"><h3 className="mb-3 font-bold">المشكلة</h3><List items={v.problems} /></div>
            <div className="card"><h3 className="mb-3 font-bold">الأهداف</h3><List items={v.goals} /></div>
            <div className="card"><h3 className="mb-3 font-bold">الفئة المستهدفة</h3><List items={v.audience} /></div>
            <div className="card"><h3 className="mb-3 font-bold">الاستراتيجيات</h3><List items={v.strategies} /></div>
            <div className="card"><h3 className="mb-3 font-bold">الشراكات والجهات المتعاونة</h3><List items={v.partners} /></div>
            <div className="card"><h3 className="mb-3 font-bold">الأدوات</h3><ul className="flex flex-wrap gap-2">{v.tools.map((t) => <li key={t} className="chip !text-sm"><bdi>{t}</bdi></li>)}</ul></div>
          </div>

          <h3 className="mt-12 mb-2 text-xl font-bold">من برامج المبادرة (1445 – 1446هـ)</h3>
          <p className="mb-5 text-sm text-muted">قائمة تفصيلية بالبرامج الموثقة في هذه الفترة، ولا تمثل كامل برامج المبادرة.</p>
          <div className="overflow-x-auto rounded-2xl border border-forest/10 bg-white" tabIndex={0} role="region" aria-label="جدول برامج المبادرة">
            <table className="w-full min-w-[560px] text-sm">
              <thead className="bg-sage/30 text-start"><tr>{["البرنامج", "التاريخ (هـ)", "النمط", "الساعات"].map((h) => <th key={h} scope="col" className="p-3 text-start">{h}</th>)}</tr></thead>
              <tbody>{v.programs.map(([t, d, m, h]) => <tr key={t} className="border-t border-forest/10"><td className="p-3">{t}</td><td className="p-3 whitespace-nowrap"><span className="ltr">{d}</span></td><td className="p-3">{m}</td><td className="p-3">{h}</td></tr>)}</tbody>
            </table>
          </div>
          <h3 className="mt-12 mb-5 text-xl font-bold">من وثائق المبادرة</h3>
          <Gallery items={v.images.map((x) => ({ ...x, caption: x.alt }))} />
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="lea">
        <div className="wrap">
          <p className="eyebrow">قيد التطوير</p>
          <h2 id="lea" className="h2"><bdi>{lea.title}</bdi></h2>
          <p className="mt-4 max-w-3xl text-lg">{lea.definition}</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{lea.axes.map((a, i) => <li key={a} className="card !bg-ivory"><span className="text-sm font-bold text-gold">0{i + 1}</span><p className="font-bold text-forest">{a}</p></li>)}</ul>
          <p className="mt-6 text-sm text-muted">فكرة وملكية فكرية خاصة قيد التطوير؛ يُعرض هنا تعريف عام فقط.</p>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
