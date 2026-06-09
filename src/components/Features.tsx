import { Search, GitBranch, Mic, Quote } from 'lucide-react';

const features = [
  {
    icon: Search,
    eyebrow: 'Live research',
    title: 'Sources that aren’t from 2021.',
    body:
      'Lexicon’s research agent pulls from current articles, threads, and docs in real time. Every claim links back to a source — no more hallucinated stats.',
    visual: <ResearchVisual />,
  },
  {
    icon: GitBranch,
    eyebrow: 'Structured outputs',
    title: 'Hooks, threads, scripts, outlines.',
    body:
      'Choose a format. Lexicon plans the structure first, then drafts each section. You get 3 ranked variations per format, not 3 random ones.',
    visual: <StructuredVisual />,
  },
  {
    icon: Mic,
    eyebrow: 'Your voice',
    title: 'Sounds like you, not a robot.',
    body:
      'Train a voice profile from your past 20 posts. Lexicon learns your cadence, swear words, and pet phrases — and stays out of your way.',
    visual: <VoiceVisual />,
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 sm:py-32">
      <div className="container-narrow">
        <div className="text-center max-w-2xl mx-auto">
          <p className="eyebrow">What it does</p>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-gradient">
            One prompt. Five formats. Zero blank pages.
          </h2>
          <p className="mt-5 text-lg text-ink-muted">
            Lexicon runs a small team of agents — researcher, outliner, drafter,
            editor — and gives you a clean workspace to ship the output.
          </p>
        </div>

        <div className="mt-20 space-y-24">
          {features.map((f, i) => (
            <div
              key={f.title}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
                i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
              }`}
            >
              <div>
                <span className="inline-flex items-center gap-2 rounded-md border border-bg-border bg-bg-elevated px-2.5 py-1 text-xs text-ink-muted">
                  <f.icon size={12} className="text-accent" />
                  {f.eyebrow}
                </span>
                <h3 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-gradient">
                  {f.title}
                </h3>
                <p className="mt-4 text-lg text-ink-muted leading-relaxed">{f.body}</p>
              </div>
              <div className="card p-6 sm:p-8">{f.visual}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ResearchVisual() {
  const sources = [
    { title: 'Indie Hackers 2026 Report', domain: 'indiehackers.com', snippet: '…indies ship 4.2× faster per dollar spent…' },
    { title: 'YC Open Office Hours notes', domain: 'yc-logs.com', snippet: '…demo-day deck optimizers vs shipped-receipt optimizers…' },
    { title: 'Build in Public thread', domain: 'twitter.com', snippet: '…Tuesday email open rate vs Friday launch announcement…' },
  ];
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-xs text-ink-dim">
        <Search size={12} className="text-accent" />
        12 sources found · sorted by relevance
      </div>
      {sources.map((s) => (
        <div key={s.title} className="rounded-md border border-bg-border bg-bg-elevated/50 p-3.5">
          <div className="flex items-baseline justify-between gap-2">
            <div className="text-sm font-medium text-ink truncate">{s.title}</div>
            <div className="text-[10px] text-ink-dim font-mono shrink-0">{s.domain}</div>
          </div>
          <div className="text-xs text-ink-muted mt-1 italic">{s.snippet}</div>
        </div>
      ))}
    </div>
  );
}

function StructuredVisual() {
  const posts = [
    { n: 1, hook: 'Indies ship faster because they don’t pitch.' },
    { n: 2, hook: 'Pitch decks optimize for imaginary users.' },
    { n: 3, hook: 'Receipts are the only metric that compounds.' },
  ];
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between mb-2">
        <div className="text-xs text-ink-dim">Thread · 8 posts · 3 variations</div>
        <span className="rounded bg-accent/15 text-accent text-[10px] font-mono px-1.5 py-0.5">VAR B</span>
      </div>
      {posts.map((p) => (
        <div key={p.n} className="rounded-md border border-bg-border bg-bg-elevated/50 p-3.5 flex gap-3">
          <div className="h-6 w-6 shrink-0 rounded bg-bg-card grid place-items-center text-[10px] font-mono text-ink-dim ring-1 ring-bg-border">
            {p.n}
          </div>
          <div className="text-sm text-ink leading-snug">{p.hook}</div>
        </div>
      ))}
      <div className="rounded-md border border-dashed border-bg-border p-3 text-center text-xs text-ink-dim">
        + 5 more posts
      </div>
    </div>
  );
}

function VoiceVisual() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-ink-dim">
          <Mic size={12} className="text-accent" />
          Voice profile · 40 posts trained
        </div>
        <span className="text-[10px] text-emerald-300 font-mono">97% match</span>
      </div>
      <div className="rounded-md border border-bg-border bg-bg-elevated/50 p-4 space-y-3">
        <div className="flex items-center gap-2">
          <Quote size={12} className="text-ink-dim shrink-0" />
          <p className="text-sm text-ink leading-relaxed">
            Most launches die in <span className="bg-accent/20 text-accent rounded px-1">demo-itis</span> —
            a disease where founders keep polishing the thing nobody asked for.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {['"die in"', 'lowercase emphasis', 'short clauses', 'curious digresser', 'no hedge words'].map((t) => (
            <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded border border-bg-border text-ink-muted">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
