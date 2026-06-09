import { Sparkles, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden">
      <div className="absolute inset-0 bg-grid-fade pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 grid-bg opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)] pointer-events-none" aria-hidden="true" />

      <div className="container-narrow relative">
        <div className="flex justify-center">
          <a
            href="#"
            className="group inline-flex items-center gap-2 rounded-full border border-bg-border bg-bg-elevated/70 px-3 py-1.5 text-xs text-ink-muted hover:border-accent/40 transition"
          >
            <span className="flex h-1.5 w-1.5 rounded-full bg-accent animate-pulse-soft" />
            <span>New: live web research agent — </span>
            <span className="text-ink font-medium group-hover:text-accent transition flex items-center gap-1">
              read the changelog
              <ArrowRight size={11} className="transition group-hover:translate-x-0.5" />
            </span>
          </a>
        </div>

        <h1 className="mt-8 text-center text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.05] text-gradient">
          Turn one idea into
          <br />
          a week of content.
        </h1>

        <p className="mt-6 mx-auto max-w-2xl text-center text-lg sm:text-xl text-ink-muted leading-relaxed">
          Lexicon is the AI ideation workspace for creators. Drop a topic or link,
          and get research-backed outlines, hooks, threads, and scripts — in your
          voice, ready to ship.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a href="#demo" className="btn-primary px-6 py-3 text-base">
            <Sparkles size={16} />
            Get started free
          </a>
          <a href="#pricing" className="btn-secondary px-6 py-3 text-base">
            Contact sales
          </a>
        </div>

        <p className="mt-4 text-center text-xs text-ink-dim">
          No credit card. 5 free generations / day.
        </p>

        <div className="mt-16 relative">
          <div className="absolute -inset-x-20 -inset-y-10 bg-accent/10 blur-3xl rounded-full pointer-events-none" aria-hidden="true" />

          <div className="relative mx-auto max-w-5xl">
            <div className="card overflow-hidden">
              <div className="flex items-center gap-2 border-b border-bg-border px-4 py-3">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-bg-border" />
                  <span className="h-2.5 w-2.5 rounded-full bg-bg-border" />
                  <span className="h-2.5 w-2.5 rounded-full bg-bg-border" />
                </div>
                <div className="mx-auto flex items-center gap-2 text-xs text-ink-dim font-mono">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  lexicon.app/workspace
                </div>
              </div>

              <HeroScreenshot />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroScreenshot() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] min-h-[420px]">
      <div className="border-b md:border-b-0 md:border-r border-bg-border p-5 space-y-5 bg-bg-elevated/40">
        <div>
          <div className="text-[10px] uppercase tracking-wider text-ink-dim mb-2">Project</div>
          <div className="text-sm font-medium text-ink">Creator newsletter Q2</div>
          <div className="text-xs text-ink-dim mt-0.5">12 generations</div>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wider text-ink-dim mb-2">Voice profile</div>
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-full bg-gradient-to-br from-accent to-indigo-500" />
            <div className="text-sm">Direct, curious</div>
          </div>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wider text-ink-dim mb-2">Recent</div>
          <ul className="space-y-1.5 text-xs text-ink-muted">
            <li className="text-ink">• Why your launch died</li>
            <li>• 5 prompts for ship-fast teams</li>
            <li>• The boring SaaS playbook</li>
            <li>• Subscription fatigue</li>
          </ul>
        </div>
      </div>

      <div className="p-5 sm:p-7 space-y-5">
        <div>
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-ink-dim mb-2">
            <Sparkles size={10} className="text-accent" /> Source prompt
          </div>
          <div className="rounded-lg border border-bg-border bg-bg-elevated p-3.5 text-sm text-ink-muted leading-relaxed">
            Topic: <span className="text-ink">"Why indie founders ship faster than startups"</span>
            <br />
            Format: <span className="text-ink">Twitter thread, 8 posts</span>
          </div>
        </div>

        <div className="rounded-lg border border-accent/30 bg-accent/5 p-4">
          <div className="flex items-center justify-between mb-2.5">
            <div className="flex items-center gap-2 text-xs font-medium text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-soft" />
              Agent running · 3 / 5 steps
            </div>
            <span className="text-[10px] text-ink-dim font-mono">2.4s</span>
          </div>
          <div className="space-y-1.5">
            <StepRow label="Research" status="done" detail="12 sources cited" />
            <StepRow label="Outline" status="done" detail="8-post structure" />
            <StepRow label="Drafting posts" status="active" detail="post 4 / 8" />
            <StepRow label="Format check" status="pending" detail="character limits" />
            <StepRow label="Voice match" status="pending" detail="vs your past 40 posts" />
          </div>
        </div>

        <div className="rounded-lg border border-bg-border p-4 space-y-2">
          <div className="text-xs font-semibold text-ink">3 / 8</div>
          <p className="text-sm leading-relaxed text-ink-muted">
            Most "startups" are still optimizing for the demo. Indies are optimizing for
            the user who opened the email on Tuesday. The first group ships slide decks.
            <span className="text-ink"> The second ships receipts.</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function StepRow({
  label,
  status,
  detail,
}: {
  label: string;
  status: 'done' | 'active' | 'pending';
  detail: string;
}) {
  return (
    <div className="flex items-center gap-3 text-xs">
      <div
        className={`h-4 w-4 rounded-full grid place-items-center text-[9px] font-bold ${
          status === 'done'
            ? 'bg-emerald-400/20 text-emerald-300 ring-1 ring-emerald-400/40'
            : status === 'active'
              ? 'bg-accent/20 text-accent ring-1 ring-accent/40'
              : 'bg-bg-card text-ink-dim ring-1 ring-bg-border'
        }`}
      >
        {status === 'done' ? '✓' : status === 'active' ? '●' : '○'}
      </div>
      <span className={status === 'pending' ? 'text-ink-dim' : 'text-ink'}>{label}</span>
      <span className="text-ink-dim">·</span>
      <span className="text-ink-dim">{detail}</span>
    </div>
  );
}
