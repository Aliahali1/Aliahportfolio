"use client";
import { useState } from "react";
import { projectFilters, projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

const norm = (s: string) => s.toLowerCase().replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/[ً-ْ]/g, "");

export default function ProjectExplorer() {
  const [filter, setFilter] = useState("الكل");
  const [q, setQ] = useState("");
  const list = projects.filter(
    (p) =>
      (filter === "الكل" || p.filters.includes(filter)) &&
      norm([p.title, p.titleEn, p.summary, ...p.category, ...p.tools, ...p.filters].join(" ")).includes(norm(q.trim())),
  );
  return (
    <>
      <div className="mb-8 flex flex-col gap-4">
        <label className="block max-w-md">
          <span className="mb-1 block text-sm font-semibold">ابحث في المشاريع</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="مثال: Python أو التلعيب" className="min-h-12 w-full rounded-full border border-forest/25 bg-white px-5" />
        </label>
        <div role="group" aria-label="تصنيف المشاريع" className="flex flex-wrap gap-2">
          {projectFilters.map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className={`min-h-11 rounded-full border px-4 text-sm transition ${filter === f ? "border-forest bg-forest font-semibold text-white" : "border-forest/20 bg-white hover:border-forest"}`}>{f}</button>
          ))}
        </div>
        <p role="status" className="text-sm text-muted">عدد النتائج: {list.length}</p>
      </div>
      {list.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map((p) => <ProjectCard key={p.slug} project={p} />)}</div>
      ) : (
        <div className="card text-center">
          <p className="mb-4">لا توجد مشاريع مطابقة.</p>
          <button type="button" className="btn-ghost" onClick={() => { setQ(""); setFilter("الكل"); }}>عرض كل المشاريع</button>
        </div>
      )}
    </>
  );
}
