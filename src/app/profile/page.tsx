import Gallery from "@/components/Gallery";
import Link from "next/link";
import ContactCta from "@/components/ContactCta";
import PageHero from "@/components/PageHero";
import { education, experience, languages, membershipCards, memberships, vision } from "@/data/profile";
import { certificates, listedOnly } from "@/data/certificates";
import { identityAreas, site } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("الملف المهني", "المؤهلات العلمية والخبرات المهنية والشهادات والعضويات لعالية علي اليامي.", "/profile/");

export default function Profile() {
  return (
    <>
      <PageHero eyebrow="Professional Profile" title="الملف المهني" intro={site.title} />
      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div><p className="eyebrow">نبذة</p><p className="text-lg">{site.about}</p></div>
          <div><p className="eyebrow">الرؤية</p><p className="text-lg text-petrol">{vision}</p></div>
        </div>
        <div className="wrap mt-10"><ul className="flex flex-wrap gap-2">{identityAreas.map((a) => <li key={a} className="chip !text-sm">{a}</li>)}</ul></div>
      </section>
      <section className="section bg-white">
        <div className="wrap">
          <h2 className="h2 mb-8">المؤهلات العلمية</h2>
          <ol className="grid gap-4 md:grid-cols-3">
            {education.map((e) => (
              <li key={e.degree} className="card !border-t-4 !border-t-gold !bg-ivory">
                <p className="text-sm font-semibold text-petrol"><span className="ltr">{e.years}</span></p>
                <h3 className="mt-2 font-bold">{e.degree}</h3>
                <p className="mt-1 text-sm text-muted">{e.org}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2 className="h2 mb-8">الخبرات المهنية</h2>
          <ul className="grid gap-4 md:grid-cols-2">
            {experience.map((x) => <li key={x.title} className="card"><h3 className="font-bold">{x.title}</h3><p className="mt-2 text-muted">{x.text}</p></li>)}
          </ul>
        </div>
      </section>
      <section className="section bg-white">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="h2 mb-6">الشهادات المهنية</h2>
            <ul className="divide-y divide-forest/10">
              {certificates.filter((c) => c.group === "شهادات مهنية").map((c) => <li key={c.id} className="py-4"><p className="font-semibold">{c.name}</p><p className="text-sm text-muted">{c.issuer} · {c.date}</p></li>)}
              {listedOnly.map((c) => <li key={c.name} className="py-4"><p className="font-semibold">{c.name}</p>{c.issuer && <p className="text-sm text-muted">{c.issuer}</p>}</li>)}
            </ul>
            <Link href="/certificates/" className="btn-ghost mt-6">معرض الشهادات</Link>
          </div>
          <div>
            <h2 className="h2 mb-6">العضويات والمشاركة المهنية</h2>
            <ul className="list space-y-3">{memberships.map((m) => <li key={m}>{m}</li>)}</ul>
            <h3 className="mt-8 mb-3 font-bold !text-petrol">شواهد العضويات</h3>
            <Gallery items={membershipCards} cols="sm:grid-cols-2" />
            <h2 className="h2 mt-10 mb-4">اللغات</h2>
            <ul className="flex flex-wrap gap-2">{languages.map((l) => <li key={l} className="chip !text-sm">{l}</li>)}</ul>
          </div>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
