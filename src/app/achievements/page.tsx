import PageHero from "@/components/PageHero";
import Achievements from "@/components/Achievements";
import ContactCta from "@/components/ContactCta";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("الإنجازات والمشاركات", "الجوائز والملتقيات ولجان التحكيم والمبادرات والبحث المنشور.", "/achievements/");

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Achievements & Contributions" title="الإنجازات والمشاركات" />
      <section className="section"><div className="wrap"><h2 className="sr-only">قائمة الإنجازات</h2><Achievements /></div></section>
      <ContactCta />
    </>
  );
}
