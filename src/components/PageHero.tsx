export default function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <section className="border-b border-forest/10 bg-gradient-to-bl from-sage/35 via-ivory to-ivory">
      <div className="wrap rise py-14 sm:py-20">
        <p className="eyebrow"><span className="ltr">{eyebrow}</span></p>
        <h1 className="text-3xl font-bold sm:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg text-muted">{intro}</p>}
      </div>
    </section>
  );
}
