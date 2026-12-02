import Link from "next/link";
import { notFound } from "next/navigation";
import Cover from "@/components/Cover";
import Gallery from "@/components/Gallery";
import ProjectCard from "@/components/ProjectCard";
import { getProject, projects } from "@/data/projects";
import { pageMeta } from "@/lib/meta";
import { asset } from "@/lib/asset";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props) {
  const p = getProject((await params).slug);
  return p ? pageMeta(p.title, p.summary, `/projects/${p.slug}/`, p.cover?.src) : {};
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="border-t border-forest/10 py-9"><h2 className="mb-4 text-xl font-bold sm:text-2xl">{title}</h2>{children}</section>;
}
const List = ({ items }: { items: string[] }) => <ul className="list grid gap-2 sm:grid-cols-2">{items.map((x) => <li key={x}>{x}</li>)}</ul>;

export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const external = p.externalUrl && (
    <a href={p.externalUrl} target="_blank" rel="noopener noreferrer" className="btn-gold">{p.externalLabel}<span aria-hidden="true">↗</span><span className="sr-only">(يفتح في نافذة جديدة)</span></a>
  );
  return (
    <article>
      <header className="on-dark bg-forest text-white">
        <div className="wrap rise grid items-center gap-10 py-12 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <Link href="/projects/" className="inline-flex min-h-11 items-center text-sm text-gold hover:underline">→ العودة إلى المشاريع</Link>
            <h1 className="mt-3 text-3xl font-bold !text-white sm:text-4xl">{p.title}</h1>
            {p.titleEn && <p className="mt-2 text-sage"><span className="ltr">{p.titleEn}</span></p>}
            <ul className="mt-5 flex flex-wrap gap-2">{p.category.map((c) => <li key={c} className="rounded-full border border-white/25 px-3 py-1 text-xs">{c}</li>)}</ul>
            <p className="mt-5 text-white/85">{p.description}</p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              {external}
              <span className="text-sm text-white/80">الحالة: <strong className="text-white">{p.status}</strong></span>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-white/15 shadow-2xl"><Cover project={p} priority /></div>
        </div>
      </header>

      <div className="wrap py-8">
        <div className="grid gap-6 py-6 md:grid-cols-2">
          <div className="card"><h2 className="mb-2 font-bold !text-petrol">المشكلة</h2><p>{p.problem}</p></div>
          <div className="card"><h2 className="mb-2 font-bold !text-petrol">الفكرة / الحل</h2><p>{p.idea}</p></div>
        </div>
        {p.role && <Block title="دوري"><p>{p.role}</p></Block>}
        {p.objectives.length > 0 && <Block title="الأهداف"><List items={p.objectives} /></Block>}
        {p.sections.map((s) => <Block key={s.title} title={s.title}>{s.text && <p className="mb-3 max-w-3xl">{s.text}</p>}{s.items && <List items={s.items} />}</Block>)}
        {p.methodology.length > 0 && <Block title="المنهجية والاستراتيجيات"><ul className="flex flex-wrap gap-2">{p.methodology.map((x) => <li key={x} className="chip !text-sm">{x}</li>)}</ul></Block>}
        {p.tools.length > 0 && <Block title="الأدوات المستخدمة"><ul className="flex flex-wrap gap-2">{p.tools.map((x) => <li key={x} className="rounded-full border border-forest/20 bg-white px-3 py-1 text-sm"><bdi>{x}</bdi></li>)}</ul></Block>}
        {p.stages.length > 0 && (
          <Block title="مراحل التنفيذ">
            <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{p.stages.map((x, i) => <li key={x} className="card flex items-start gap-3 !p-4"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-forest text-sm text-gold">{i + 1}</span><span>{x}</span></li>)}</ol>
          </Block>
        )}
        {p.video && <Block title="الفيديو التعريفي"><video controls preload="none" playsInline poster={asset(p.video.poster)} className="w-full max-w-4xl rounded-2xl border border-forest/15 bg-black" aria-label={p.video.title}><source src={asset(p.video.src)} type="video/mp4" /></video></Block>}
        {p.gallery.length > 0 && <Block title="من مشاهد التجربة"><Gallery items={p.gallery.map((g) => ({ ...g, caption: g.alt }))} cols="sm:grid-cols-2 lg:grid-cols-4" /></Block>}
        {p.evidence.length > 0 && <Block title="الشواهد البصرية"><Gallery items={p.evidence} /></Block>}
        {p.outcomes.length > 0 && <Block title="النتائج والأثر"><List items={p.outcomes} />{p.outcomesNote && <p className="mt-4 max-w-3xl text-sm text-muted">{p.outcomesNote}</p>}</Block>}
        {external && (
          <div className="on-dark my-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-petrol p-6 text-white">
            <p>جرّب التجربة بنفسك — تفتح في نافذة جديدة.</p>{external}
          </div>
        )}
        <section className="border-t border-forest/10 py-10">
          <h2 className="mb-6 text-2xl font-bold">مشاريع مرتبطة</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{p.related.map((s) => getProject(s)!).map((r) => <ProjectCard key={r.slug} project={r} />)}</div>
          <Link href="/projects/" className="btn-ghost mt-8">→ العودة إلى المشاريع</Link>
        </section>
      </div>
    </article>
  );
}
