import type { IconName } from "@/data/site";

const paths: Record<IconName, string> = {
  design: "M4 20h4L19 9l-4-4L4 16v4M13.5 6.5l4 4",
  route: "M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4M18 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4M8 17h6a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h6",
  device: "M4 5h16v11H4zM2 19h20",
  spark: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16v4M17 18h4",
  game: "M7 8h10a5 5 0 0 1 0 10c-2 0-2.5-2-4-2h-2c-1.5 0-2 2-4 2A5 5 0 0 1 7 8M8 11v4M6 13h4M16 12h.01M18 14h.01",
  chart: "M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6",
  screen: "M3 4h18v12H3zM8 20h8M12 16v4M10 8l5 2-5 2z",
  bulb: "M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3",
};

export default function Icon({ name }: { name: IconName }) {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
