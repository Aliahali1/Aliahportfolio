import Link from "next/link";
import ContactCta from "@/components/ContactCta";
import Icon from "@/components/Icon";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { milestones, site, specializations } from "@/data/site";
import { masters, niepd, niepdHours } from "@/data/training";
import { asset } from "@/lib/asset";
import { pageMeta } from "@/lib/meta";

export const metadata = { ...pageMeta("الرئيسية", site.tagline, "/"), title: { absolute: `${site.name} | تصميم تجارب التعلم والابتكار التعليمي` } };

export default function Home() {
  return (
    <>
      <section className="overflow-hidden bg-gradient-to-bl from-sage/40 via-ivory to-ivory">
        <div className="wrap grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.5fr_1fr]">
          <div className="rise">
            <p className="eyebrow"><span className="ltr">Learning Experience Design · Educational Innovation</span></p>
            <h1 className="text-4xl font-bold sm:text-6xl">{site.name}</h1>
            <p className="mt-4 text-lg font-semibold text-petrol sm:text-xl">{site.heroRole}</p>
            <p className="mt-5 max-w-xl text-lg text-muted">{site.tagline}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/projects/" className="btn-primary">استكشف مشاريعي</Link>
              <Link href="/profile/" className="btn-ghost">تعرف على خبراتي</Link>
            </div>
          </div>
          <figure className="rise relative mx-auto w-64 sm:w-72" style={{ animationDelay: "0.15s" }}>
            <div aria-hidden="true" className="absolute -inset-4 -rotate-3 rounded-t-full rounded-b-3xl border border-gold" />
            <img src={asset("/images/profile/portrait.webp")} alt={`صورة ${site.name}`} width={246} height={408} className="relative aspect-[246/408] w-full rounded-t-full rounded-b-3xl bg-[#0c1b34] object-cover" />
          </figure>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="eyebrow">نبذة مهنية</p>
          <p className="max-w-4xl text-xl leading-loose text-forest sm:text-2xl">{site.about}</p>
          <h2 className="h2 mt-16 mb-8">محطات من رحلتي المهنية</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {milestones.map((m) => (
              <li key={m.title}>
                <Link href={m.href} className="card-link h-full !p-5">
                  <p className="text-xs font-semibold text-petrol">{m.title}</p>
                  <p className="my-2 text-2xl font-bold text-forest">{m.value}</p>
                  <p className="text-sm text-muted">{m.text}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap">
          <p className="eyebrow"><span className="ltr">Specializations</span></p>
          <h2 className="h2 mb-8">مجالات التخصص</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {specializations.map((s) => (
              <li key={s.en}>
                <Link href={s.href} className="card-link group h-full !bg-ivory">
                  <span className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-forest text-gold transition group-hover:bg-petrol"><Icon name={s.icon} /></span>
                  <h3 className="font-bold"><span className="ltr">{s.en}</span></h3>
                  <p className="text-sm font-semibold text-petrol">{s.ar}</p>
                  <p className="mt-2 text-sm text-muted">{s.text}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div><p className="eyebrow"><span className="ltr">Selected Work</span></p><h2 className="h2">مشاريع مختارة</h2></div>
            <Link href="/projects/" className="btn-ghost">كل المشاريع</Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{projects.map((p) => <ProjectCard key={p.slug} project={p} />)}</div>
        </div>
      </section>

      <section className="section bg-sage/20">
        <div className="wrap grid items-center gap-8 lg:grid-cols-2">
          <div>
            <p className="eyebrow">التدريب والتطوير المهني</p>
            <h2 className="h2">تمكين المعلمين بالتقنية</h2>
            <p className="mt-4 text-muted">برامج مع المعهد الوطني للتطوير المهني التعليمي، وورش لأعضاء هيئة التدريس المشاركين في مقررات الماجستير المهني في التدريس.</p>
            <Link href="/training/" className="btn-primary mt-7">استعرض البرامج</Link>
          </div>
          <dl className="grid grid-cols-3 gap-3 text-center">
            {[[niepd.length, "برامج مع المعهد الوطني"], [niepdHours, "ساعة في هذه البرامج"], [masters.delivery.hours, "ساعات ورش الماجستير المهني"]].map(([v, l]) => (
              <div key={String(l)} className="card flex flex-col-reverse justify-end !p-4"><dt className="text-xs text-muted">{l}</dt><dd className="text-4xl font-bold text-petrol">{v}</dd></div>
            ))}
          </dl>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
