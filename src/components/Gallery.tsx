"use client";
import { useRef, useState } from "react";
import { asset } from "@/lib/asset";

export type GalleryItem = { src: string; alt: string; caption?: string; meta?: string; tag?: string };

export default function Gallery({ items, filterable = false, cols = "sm:grid-cols-2" }: { items: GalleryItem[]; filterable?: boolean; cols?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const [tag, setTag] = useState("الكل");
  const tags = ["الكل", ...Array.from(new Set(items.map((x) => x.tag).filter(Boolean) as string[]))];
  const list = tag === "الكل" ? items : items.filter((x) => x.tag === tag);
  const cur = list[Math.min(i, list.length - 1)];
  const step = (d: number) => setI((v) => (v + d + list.length) % list.length);

  return (
    <>
      {filterable && (
        <div role="group" aria-label="تصنيف الشهادات" className="mb-8 flex flex-wrap gap-2">
          {tags.map((t) => (
            <button key={t} type="button" aria-pressed={tag === t} onClick={() => { setTag(t); setI(0); }} className={`min-h-11 rounded-full border px-4 text-sm ${tag === t ? "border-forest bg-forest font-semibold text-white" : "border-forest/20 bg-white hover:border-forest"}`}>{t}</button>
          ))}
        </div>
      )}
      <ul className={`grid gap-5 ${cols}`}>
        {list.map((x, n) => (
          <li key={x.src}>
            <button type="button" onClick={() => { setI(n); dialog.current?.showModal(); }} className="card-link group flex h-full w-full flex-col !p-3 text-start" aria-label={`تكبير: ${x.caption || x.alt}`}>
              <span className="grid aspect-[4/3] w-full place-items-center overflow-hidden rounded-xl bg-ivory">
                <img src={asset(x.src)} alt={x.alt} loading="lazy" className="max-h-full max-w-full object-contain transition duration-300 group-hover:scale-[1.03]" />
              </span>
              {x.caption && <span className="mt-3 block px-1 text-sm font-semibold text-forest">{x.caption}</span>}
              {x.meta && <span className="block px-1 pb-1 text-xs text-muted">{x.meta}</span>}
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        aria-label="عرض الصورة"
        className="on-dark m-auto w-[min(96vw,1100px)] rounded-2xl bg-forest p-3 text-white backdrop:bg-black/75"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        onKeyDown={(e) => { if (e.key === "ArrowLeft") step(1); if (e.key === "ArrowRight") step(-1); }}
      >
        {cur && (
          <>
            <img src={asset(cur.src)} alt={cur.alt} className="mx-auto max-h-[72vh] w-auto rounded-lg bg-white" />
            <p className="mt-3 text-center text-sm">{cur.caption || cur.alt}{cur.meta ? ` — ${cur.meta}` : ""}</p>
            <div className="mt-3 flex justify-center gap-3">
              {list.length > 1 && <button type="button" className="btn border border-white/30" onClick={() => step(-1)}>السابق</button>}
              <button type="button" className="btn-gold" onClick={() => dialog.current?.close()}>إغلاق</button>
              {list.length > 1 && <button type="button" className="btn border border-white/30" onClick={() => step(1)}>التالي</button>}
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
