import PageHero from "@/components/PageHero";
import CopyEmail from "@/components/CopyEmail";
import { identityAreas, site } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("تواصل معي", "التواصل المهني مع عالية علي اليامي عبر البريد الإلكتروني.", "/contact/");

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="تواصل معي" intro="يسعدني التعاون مع الجهات التدريبية والمدارس ومؤسسات الابتكار التعليمي والمؤتمرات." />
      <section className="section">
        <div className="wrap grid gap-8 lg:grid-cols-2">
          <div className="card text-center">
            <h2 className="text-xl font-bold">البريد المهني</h2>
            <p className="my-4 text-lg break-all sm:text-2xl"><span className="ltr">{site.email}</span></p>
            <div className="flex flex-wrap justify-center gap-3">
              <a className="btn-primary" href={`mailto:${site.email}?subject=${encodeURIComponent("تواصل مهني من موقع الملف المهني")}`}>إرسال بريد إلكتروني</a>
              <CopyEmail email={site.email} />
            </div>
          </div>
          <div><h2 className="mb-4 text-xl font-bold">مجالات التعاون</h2><ul className="list space-y-2">{identityAreas.map((a) => <li key={a}>{a}</li>)}</ul></div>
        </div>
      </section>
    </>
  );
}
