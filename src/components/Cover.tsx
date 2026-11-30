import { asset } from "@/lib/asset";
import type { Project } from "@/data/projects";

/** غلاف المشروع: صورة حقيقية إن وُجدت، وإلا رسم تجريدي أصيل. */
export default function Cover({ project, priority = false }: { project: Project; priority?: boolean }) {
  if (project.cover)
    return <img src={asset(project.cover.src)} alt={project.cover.alt} loading={priority ? "eager" : "lazy"} className="aspect-[16/9] w-full object-cover object-top" />;

  const quest = project.slug === "code-quest";
  return (
    <svg viewBox="0 0 640 360" className="aspect-[16/9] w-full" role="img" aria-label={`غلاف مشروع ${project.title}`}>
      <rect width="640" height="360" fill={quest ? "#204D68" : "#263B32"} />
      <circle cx={quest ? 110 : 540} cy="60" r="190" fill="#A8B9A8" opacity="0.14" />
      <circle cx={quest ? 560 : 90} cy="340" r="150" fill="#C9A66B" opacity="0.16" />
      {quest ? (
        <g direction="ltr" fontFamily="monospace" fontSize="26" fill="#F8F6F0">
          <rect x="120" y="86" width="400" height="188" rx="18" fill="#F8F6F0" opacity="0.08" stroke="#C9A66B" />
          <text x="160" y="140">secret = {"{"}</text>
          <text x="196" y="180" fill="#C9A66B">&quot;key&quot;: &quot;value&quot;,</text>
          <text x="160" y="220">{"}"}</text>
          <text x="160" y="254" fontSize="18" opacity="0.7">Code Quest · Prototype</text>
        </g>
      ) : (
        <g fill="none" stroke="#F8F6F0" strokeWidth="3">
          <path d="M110 250C200 250 190 130 290 130S380 230 450 210s60-90 90-100" stroke="#C9A66B" strokeDasharray="2 12" strokeLinecap="round" strokeWidth="6" />
          <rect x="70" y="222" width="80" height="56" rx="12" fill="#204D68" />
          <rect x="250" y="102" width="80" height="56" rx="12" fill="#204D68" />
          <rect x="410" y="182" width="80" height="56" rx="12" fill="#204D68" />
          <circle cx="540" cy="110" r="32" fill="#C9A66B" stroke="none" />
          <path d="M526 110l10 10 20-22" stroke="#263B32" strokeWidth="6" />
          <path d="M100 240l24 10-24 10zM270 122h40M270 138h28M430 202h40M430 218h24" />
        </g>
      )}
    </svg>
  );
}
