import PageHero from "@/components/PageHero";
import Gallery from "@/components/Gallery";
import ContactCta from "@/components/ContactCta";
import { certificates, listedOnly } from "@/data/certificates";
import { education } from "@/data/profile";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("الشهادات والمؤهلات", "معرض الشهادات المهنية والتدريبية والمؤهلات العلمية.", "/certificates/");

export default function Page() {
  const items = [...certificates].sort((a, b) => b.sort.localeCompare(a.sort)).map((c) => ({ src: c.image, alt: `${c.name} – ${c.issuer}`, caption: c.name, meta: `${c.issuer} · ${c.date}`, tag: c.group }));
  return (
    <>
      <PageHero eyebrow="Certificates & Qualifications" title="الشهادات والمؤهلات" intro="اضغط على أي شهادة لتكبيرها. حُجبت أرقام الهوية وأرقام التحقق حفاظًا على الخصوصية." />
      <section className="section"><div className="wrap"><h2 className="sr-only">معرض الشهادات</h2><Gallery items={items} filterable cols="sm:grid-cols-2 lg:grid-cols-3" /></div></section>
      <section className="section bg-white">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div><h2 className="h2 mb-6">المؤهلات العلمية</h2><ul className="space-y-4">{education.map((e) => <li key={e.degree}><p className="font-semibold">{e.degree}</p><p className="text-sm text-muted">{e.org} · <span className="ltr">{e.years}</span></p></li>)}</ul></div>
          <div><h2 className="h2 mb-6">شهادات أخرى</h2><ul className="list space-y-3">{listedOnly.map((c) => <li key={c.name}><bdi>{c.name}</bdi>{c.issuer ? ` — ${c.issuer}` : ""}</li>)}</ul></div>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
