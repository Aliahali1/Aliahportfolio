import Link from "next/link";
import { nav, site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="on-dark bg-forest text-white/85">
      <div className="wrap grid gap-8 py-12 md:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="text-lg font-bold text-white">{site.name}</p>
          <p className="mt-2 max-w-md text-sm">{site.heroRole}</p>
          <a href={`mailto:${site.email}`} className="mt-4 inline-flex min-h-11 items-center text-gold underline-offset-4 hover:underline"><span className="ltr">{site.email}</span></a>
        </div>
        <ul className="grid grid-cols-2 gap-x-6 text-sm">
          {nav.map((n) => (
            <li key={n.href}><Link href={n.href} className="inline-flex min-h-10 items-center hover:text-gold">{n.label}</Link></li>
          ))}
        </ul>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs">© {new Date().getFullYear()} {site.name}. جميع الحقوق محفوظة.</p>
    </footer>
  );
}
