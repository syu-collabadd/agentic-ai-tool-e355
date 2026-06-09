const logos = [
  'Lattice', 'Notion', 'Linear', 'Vercel', 'Ramp', 'Cursor', 'Figma', 'Stripe',
];

export default function LogoStrip() {
  return (
    <section className="py-14 border-y border-bg-border bg-bg-elevated/30">
      <div className="container-wide">
        <p className="text-center text-xs uppercase tracking-[0.2em] text-ink-dim">
          Trusted by 8,000+ creators and teams shipping faster
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-5 opacity-70">
          {logos.map((name) => (
            <div
              key={name}
              className="text-lg font-semibold tracking-tight text-ink-muted hover:text-ink transition"
              style={{ fontVariantCaps: 'all-small-caps', letterSpacing: '0.04em' }}
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
