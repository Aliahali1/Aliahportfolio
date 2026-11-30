import { site } from "@/data/site";

export default function ContactCta() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="on-dark rounded-3xl bg-gradient-to-bl from-petrol to-forest px-6 py-12 text-center text-white sm:px-12">
          <h2 className="text-2xl font-bold !text-white sm:text-3xl">لنصمّم تجربة تعلم تصنع أثرًا</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/85">للتعاون في التصميم التعليمي والتدريب والابتكار التعليمي والذكاء الاصطناعي في التعليم.</p>
          <a href={`mailto:${site.email}`} className="btn-gold mt-7">راسلني عبر البريد المهني</a>
          <p className="mt-3 text-sm text-white/80"><span className="ltr">{site.email}</span></p>
        </div>
      </div>
    </section>
  );
}
