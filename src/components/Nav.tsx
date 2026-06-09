import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { href: '#features', label: 'Features' },
  { href: '#demo', label: 'Demo' },
  { href: '#pricing', label: 'Pricing' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all ${
        scrolled
          ? 'border-b border-bg-border bg-bg/80 backdrop-blur-md'
          : 'border-b border-transparent'
      }`}
    >
      <div className="container-wide flex h-16 items-center justify-between">
        <a href="#" className="flex items-center gap-2.5 group">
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
          <span className="hidden sm:inline-block text-[10px] font-medium uppercase tracking-wider text-accent border border-accent/30 rounded px-1.5 py-0.5 ml-1">
            beta
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-ink-muted hover:text-ink transition"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <a href="#" className="text-sm text-ink-muted hover:text-ink transition px-3 py-2">
            Sign in
          </a>
          <a href="#demo" className="btn-primary">
            Get started
          </a>
        </div>

        <button
          aria-label="Toggle menu"
          className="md:hidden p-2 text-ink-muted"
          onClick={() => setOpen((s) => !s)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-bg-border bg-bg-elevated">
          <div className="container-wide py-4 flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 text-sm text-ink-muted hover:text-ink hover:bg-bg-card rounded-md transition"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#demo"
              onClick={() => setOpen(false)}
              className="btn-primary mt-2"
            >
              Get started
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
