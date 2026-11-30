"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/data/site";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href.replace(/\/$/, "")));

  return (
    <header className="sticky top-0 z-40 border-b border-forest/10 bg-ivory/95 backdrop-blur">
      <div className="mx-auto flex min-h-18 max-w-7xl items-center justify-between gap-4 px-5">
        <Link href="/" className="flex min-h-11 items-center gap-3">
          <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-full bg-forest text-lg font-bold text-gold">ع</span>
          <span className="font-bold text-forest">{site.name}</span>
        </Link>
        <button type="button" className="grid h-11 w-11 place-items-center rounded-full border border-forest/20 xl:hidden" aria-expanded={open} aria-controls="main-nav" aria-label={open ? "إغلاق القائمة" : "فتح القائمة"} onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
          </svg>
        </button>
        <nav id="main-nav" aria-label="التنقل الرئيسي" className={`${open ? "block" : "hidden"} absolute inset-x-0 top-full max-h-[80vh] overflow-y-auto border-b border-forest/10 bg-ivory p-4 shadow-lg xl:static xl:block xl:border-0 xl:bg-transparent xl:p-0 xl:shadow-none`}>
          <ul className="flex flex-col gap-1 xl:flex-row xl:items-center">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={active(n.href) ? "page" : undefined} className={`flex min-h-11 items-center rounded-full px-3 text-sm whitespace-nowrap transition ${active(n.href) ? "bg-forest font-semibold text-white" : "text-ink hover:bg-sage/30"}`}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
