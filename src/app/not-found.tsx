import Link from "next/link";
export default function NotFound() {
  return (
    <section className="wrap section text-center">
      <p className="text-6xl font-bold text-gold">404</p>
      <h1 className="h2 mt-4">الصفحة غير موجودة</h1>
      <p className="mt-3 text-muted">ربما تغيّر الرابط. يمكنك العودة إلى الرئيسية أو تصفح المشاريع.</p>
      <div className="mt-8 flex justify-center gap-3"><Link href="/" className="btn-primary">الرئيسية</Link><Link href="/projects/" className="btn-ghost">المشاريع</Link></div>
    </section>
  );
}
