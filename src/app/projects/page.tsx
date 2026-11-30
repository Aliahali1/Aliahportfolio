import PageHero from "@/components/PageHero";
import ProjectExplorer from "@/components/ProjectExplorer";
import ContactCta from "@/components/ContactCta";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("المشاريع والتجارب التعليمية", "مشاريع في التعلم الفردي والذكاء الاصطناعي والتلعيب وتعليم البرمجة والتقييم الرقمي.", "/projects/");

export default function Projects() {
  return (
    <>
      <PageHero eyebrow="Projects & Learning Experiences" title="المشاريع والتجارب التعليمية" intro="لكل مشروع صفحة مستقلة تعرض التحدي والفكرة وتصميم التجربة وشواهدها." />
      <section className="section"><div className="wrap"><h2 className="sr-only">قائمة المشاريع</h2><ProjectExplorer /></div></section>
      <ContactCta />
    </>
  );
}
