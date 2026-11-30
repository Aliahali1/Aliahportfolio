import Link from "next/link";
import type { Project } from "@/data/projects";
import Cover from "./Cover";

export default function ProjectCard({ project }: { project: Project }) {
  const proto = project.status.includes("Prototype");
  return (
    <Link href={`/projects/${project.slug}/`} className="card-link group flex h-full flex-col overflow-hidden !p-0">
      <div className="overflow-hidden"><div className="transition duration-500 group-hover:scale-[1.04]"><Cover project={project} /></div></div>
      <div className="flex grow flex-col p-6">
        <div className="mb-3 flex flex-wrap gap-2">
          <span className="chip">{project.category[0]}</span>
          {proto && <span className="chip !bg-gold/30">{project.status}</span>}
        </div>
        <h3 className="text-lg font-bold">{project.title}</h3>
        <p className="mt-2 grow text-sm text-muted">{project.summary}</p>
        <span className="mt-5 font-semibold text-petrol">استكشف المشروع <span aria-hidden="true" className="inline-block transition group-hover:-translate-x-1">←</span></span>
      </div>
    </Link>
  );
}
