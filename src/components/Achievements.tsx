"use client";
import { useState } from "react";
import { achievements } from "@/data/achievements";
import { asset } from "@/lib/asset";

const types = ["الكل", ...Array.from(new Set(achievements.map((a) => a.type)))];

export default function Achievements() {
  const [t, setT] = useState("الكل");
  return (
    <>
      <div role="group" aria-label="تصنيف الإنجازات" className="mb-8 flex flex-wrap gap-2">
        {types.map((x) => <button key={x} type="button" aria-pressed={t === x} onClick={() => setT(x)} className={`min-h-11 rounded-full border px-4 text-sm ${t === x ? "border-forest bg-forest font-semibold text-white" : "border-forest/20 bg-white hover:border-forest"}`}>{x}</button>)}
      </div>
      <ul className="grid gap-5 md:grid-cols-2">
        {achievements.filter((a) => t === "الكل" || a.type === t).map((a) => (
          <li key={a.title} className="card flex flex-col">
            <div className="mb-2 flex flex-wrap items-center gap-2"><span className="chip">{a.type}</span><span className="text-sm font-semibold text-petrol">{a.year}</span></div>
            <h3 className="font-bold"><bdi>{a.title}</bdi></h3>
            <p className="text-sm text-petrol"><bdi>{a.org}</bdi></p>
            <p className="mt-2 grow text-sm text-muted">{a.text}</p>
            {a.image && <a href={asset(a.image)} target="_blank" rel="noopener" className="mt-3 inline-flex min-h-11 items-center font-semibold text-petrol underline underline-offset-4">عرض الشاهد</a>}
          </li>
        ))}
      </ul>
    </>
  );
}
