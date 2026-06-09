const cols = [
  {
    title: 'Product',
    links: ['Features', 'Demo', 'Pricing', 'Changelog', 'Roadmap'],
  },
  {
    title: 'Use cases',
    links: ['Newsletters', 'YouTube scripts', 'Twitter threads', 'LinkedIn posts', 'Podcasts'],
  },
  {
    title: 'Resources',
    links: ['Docs', 'API reference', 'Prompt library', 'Blog', 'Status'],
  },
  {
    title: 'Company',
    links: ['About', 'Customers', 'Careers', 'Press kit', 'Contact'],
  },
  {
    title: 'Legal',
    links: ['Terms', 'Privacy', 'Security', 'DPA', 'Cookies'],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-bg-border bg-bg-elevated/30">
      <div className="container-wide py-16">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-10">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <a href="#" className="flex items-center gap-2.5">
              <span className="grid h-7 w-7 place-items-center rounded-md bg-accent/15 ring-1 ring-accent/30">
                <svg viewBox="0 0 32 32" className="h-4 w-4 text-accent" fill="none">
                  <path
                    d="M9 9h14M9 16h10M9 23h7"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="logo-mono text-ink">lexicon</span>
            </a>
            <p className="mt-4 text-sm text-ink-muted max-w-xs">
              The AI ideation workspace for creators. Built in Brooklyn, used
              everywhere.
            </p>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-dim">
                {c.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-ink-muted hover:text-ink transition"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-bg-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-ink-dim">
            © 2026 Lexicon Labs, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a href="#" className="text-xs text-ink-muted hover:text-ink transition">
              Twitter
            </a>
            <a href="#" className="text-xs text-ink-muted hover:text-ink transition">
              LinkedIn
            </a>
            <a href="#" className="text-xs text-ink-muted hover:text-ink transition">
              GitHub
            </a>
            <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              All systems normal
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
