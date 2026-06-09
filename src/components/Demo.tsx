import { useState, useRef } from 'react';
import {
  Sparkles, Link2, ArrowRight, Check, Copy, RotateCcw, Loader2,
} from 'lucide-react';
import {
  type Format, type Tone, type Result, stepsFor, resultsFor,
} from '../lib/generate';

const FORMATS: { id: Format; label: string; desc: string }[] = [
  { id: 'thread',  label: 'Thread',     desc: '8-post X / LinkedIn thread' },
  { id: 'outline', label: 'Outline',    desc: 'Long-form post structure' },
  { id: 'script',  label: 'Script',     desc: 'YouTube / podcast script' },
  { id: 'hooks',   label: 'Hooks',      desc: '20 ranked opening lines' },
];

const TONES: { id: Tone; label: string }[] = [
  { id: 'direct',      label: 'Direct' },
  { id: 'curious',     label: 'Curious' },
  { id: 'playful',     label: 'Playful' },
  { id: 'analytical',  label: 'Analytical' },
];

const SAMPLE_PROMPTS = [
  'Why indie founders ship faster than startups',
  'The boring tax of building in public',
  'How AI tools are changing solo creator workflows',
];

type Phase = 'idle' | 'running' | 'done';

export default function Demo() {
  const [topic, setTopic] = useState('');
  const [link, setLink] = useState('');
  const [format, setFormat] = useState<Format>('thread');
  const [tone, setTone] = useState<Tone>('direct');
  const [phase, setPhase] = useState<Phase>('idle');
  const [stepIdx, setStepIdx] = useState(0);
  const [results, setResults] = useState<Result[]>([]);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const timerRef = useRef<number | null>(null);

  const run = () => {
    if (phase === 'running') return;
    setResults([]);
    setPhase('running');
    setStepIdx(0);

    let i = 0;
    const totalSteps = 5;
    const tick = () => {
      i += 1;
      setStepIdx(i);
      if (i >= totalSteps) {
        setResults(resultsFor(format, topic || 'indie founders'));
        setPhase('done');
        return;
      }
      timerRef.current = window.setTimeout(tick, 650 + Math.random() * 250);
    };
    timerRef.current = window.setTimeout(tick, 500);
  };

  const reset = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setPhase('idle');
    setStepIdx(0);
    setResults([]);
  };

  const copy = async (i: number, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(i);
      window.setTimeout(() => setCopiedIdx(null), 1500);
    } catch {
      /* noop */
    }
  };

  return (
    <section id="demo" className="py-24 sm:py-32 border-t border-bg-border bg-bg-elevated/20">
      <div className="container-narrow">
        <div className="text-center max-w-2xl mx-auto">
          <p className="eyebrow">Try it</p>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-gradient">
            From prompt to publishable, in seconds.
          </h2>
          <p className="mt-5 text-lg text-ink-muted">
            Real Lexicon workflow, simulated. Type a topic, pick a format, watch the agents work.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-6">
          <div className="card p-6 space-y-5 h-fit">
            <div>
              <label className="text-xs font-semibold text-ink-muted uppercase tracking-wider">
                Topic or angle
              </label>
              <input
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. Why indie founders ship faster"
                className="mt-2 w-full rounded-md border border-bg-border bg-bg px-3 py-2.5 text-sm text-ink placeholder:text-ink-dim focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-ink-muted uppercase tracking-wider">
                Source link <span className="text-ink-dim normal-case font-normal">(optional — agent will scrape)</span>
              </label>
              <div className="mt-2 relative">
                <Link2 size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-dim" />
                <input
                  value={link}
                  onChange={(e) => setLink(e.target.value)}
                  placeholder="https://example.com/article"
                  className="w-full rounded-md border border-bg-border bg-bg pl-9 pr-3 py-2.5 text-sm text-ink placeholder:text-ink-dim focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-ink-muted uppercase tracking-wider">
                Format
              </label>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {FORMATS.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setFormat(f.id)}
                    className={`text-left rounded-md border px-3 py-2.5 transition ${
                      format === f.id
                        ? 'border-accent bg-accent/10 text-ink'
                        : 'border-bg-border bg-bg text-ink-muted hover:border-ink-dim hover:text-ink'
                    }`}
                  >
                    <div className="text-sm font-medium">{f.label}</div>
                    <div className="text-[11px] text-ink-dim mt-0.5">{f.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-ink-muted uppercase tracking-wider">
                Tone
              </label>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {TONES.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTone(t.id)}
                    className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                      tone === t.id
                        ? 'border-accent bg-accent/15 text-ink'
                        : 'border-bg-border bg-bg text-ink-muted hover:border-ink-dim'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold text-ink-muted uppercase tracking-wider mb-2">
                Try a sample
              </div>
              <div className="flex flex-wrap gap-1.5">
                {SAMPLE_PROMPTS.map((p) => (
                  <button
                    key={p}
                    onClick={() => { setTopic(p); reset(); }}
                    className="text-[11px] text-ink-muted hover:text-ink border border-bg-border bg-bg rounded-full px-2.5 py-1 transition hover:border-ink-dim"
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 flex gap-2">
              <button
                onClick={run}
                disabled={phase === 'running'}
                className="btn-primary flex-1"
              >
                {phase === 'running' ? (
                  <>
                    <Loader2 size={14} className="animate-spin" />
                    Generating…
                  </>
                ) : (
                  <>
                    <Sparkles size={14} />
                    Generate
                  </>
                )}
              </button>
              {phase !== 'idle' && (
                <button
                  onClick={reset}
                  className="btn-secondary px-3"
                  aria-label="Reset"
                >
                  <RotateCcw size={14} />
                </button>
              )}
            </div>
          </div>

          <div className="card p-6 sm:p-8 min-h-[500px] flex flex-col">
            {phase === 'idle' && (
              <EmptyState />
            )}

            {phase === 'running' && (
              <RunningState stepIdx={stepIdx} />
            )}

            {phase === 'done' && (
              <ResultsState
                results={results}
                copiedIdx={copiedIdx}
                onCopy={copy}
                onReset={reset}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function EmptyState() {
  return (
    <div className="m-auto text-center max-w-sm">
      <div className="mx-auto h-12 w-12 rounded-xl bg-accent/10 ring-1 ring-accent/30 grid place-items-center mb-4">
        <Sparkles size={20} className="text-accent" />
      </div>
      <h3 className="text-lg font-semibold text-ink">Ready when you are</h3>
      <p className="mt-2 text-sm text-ink-muted">
        Pick a topic on the left, hit Generate, and watch 5 specialized agents collaborate.
      </p>
    </div>
  );
}

function RunningState({ stepIdx }: { stepIdx: number }) {
  const steps = stepsFor(stepIdx);
  return (
    <div className="flex-1 flex flex-col">
      <div className="flex items-center gap-2 mb-5">
        <span className="h-2 w-2 rounded-full bg-accent animate-pulse-soft" />
        <span className="text-sm font-medium text-ink">Agent team working</span>
        <span className="ml-auto text-xs font-mono text-ink-dim">
          step {Math.min(stepIdx, 5)} / 5
        </span>
      </div>
      <div className="space-y-2.5">
        {steps.map((s) => (
          <div
            key={s.label}
            className={`rounded-md border p-3 transition ${
              s.status === 'active'
                ? 'border-accent/40 bg-accent/5'
                : s.status === 'done'
                  ? 'border-bg-border bg-bg-elevated/40'
                  : 'border-bg-border bg-bg-elevated/20 opacity-60'
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`h-5 w-5 rounded-full grid place-items-center text-[10px] font-bold ${
                  s.status === 'done'
                    ? 'bg-emerald-400/20 text-emerald-300 ring-1 ring-emerald-400/40'
                    : s.status === 'active'
                      ? 'bg-accent/20 text-accent ring-1 ring-accent/40'
                      : 'bg-bg-card text-ink-dim ring-1 ring-bg-border'
                }`}
              >
                {s.status === 'done' ? '✓' : s.status === 'active' ? '●' : '○'}
              </div>
              <div className="flex-1">
                <div className={`text-sm ${s.status === 'pending' ? 'text-ink-dim' : 'text-ink'}`}>
                  {s.label}
                </div>
                <div className="text-[11px] text-ink-dim">{s.detail}</div>
              </div>
              {s.status === 'active' && (
                <Loader2 size={12} className="text-accent animate-spin" />
              )}
            </div>
            {s.status === 'active' && (
              <div className="mt-2.5 h-1 rounded-full bg-bg overflow-hidden">
                <div className="h-full w-1/2 shimmer-bg animate-shimmer" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function ResultsState({
  results, copiedIdx, onCopy, onReset,
}: {
  results: Result[];
  copiedIdx: number | null;
  onCopy: (i: number, text: string) => void;
  onReset: () => void;
}) {
  return (
    <div className="flex-1 flex flex-col animate-fade-in">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="text-sm font-medium text-ink">
            {results.length} variations ready
          </span>
        </div>
        <button
          onClick={onReset}
          className="text-xs text-ink-muted hover:text-ink inline-flex items-center gap-1.5"
        >
          <RotateCcw size={11} />
          Start over
        </button>
      </div>

      <div className="space-y-3 flex-1">
        {results.map((r, i) => (
          <div
            key={r.title}
            className="rounded-md border border-bg-border bg-bg-elevated/40 p-4 hover:border-ink-dim transition animate-slide-up"
            style={{ animationDelay: `${i * 80}ms`, animationFillMode: 'both' }}
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <div>
                <div className="text-sm font-semibold text-ink">{r.title}</div>
                <div className="text-[11px] text-ink-dim mt-0.5 font-mono">{r.meta}</div>
              </div>
              <button
                onClick={() => onCopy(i, r.body)}
                className="shrink-0 text-xs inline-flex items-center gap-1.5 rounded border border-bg-border bg-bg px-2 py-1 text-ink-muted hover:text-ink hover:border-ink-dim transition"
              >
                {copiedIdx === i ? (
                  <>
                    <Check size={11} className="text-emerald-300" />
                    <span className="text-emerald-300">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={11} />
                    Copy
                  </>
                )}
              </button>
            </div>
            <pre className="text-[13px] text-ink-muted leading-relaxed whitespace-pre-wrap font-sans">
              {r.body}
            </pre>
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-md border border-accent/30 bg-accent/5 p-3.5 flex items-center gap-3">
        <Sparkles size={14} className="text-accent shrink-0" />
        <div className="text-xs text-ink-muted flex-1">
          Want to refine one? Open it in the editor to keep iterating.
        </div>
        <a href="#pricing" className="text-xs font-medium text-accent hover:text-accent-hover inline-flex items-center gap-1">
          Upgrade <ArrowRight size={11} />
        </a>
      </div>
    </div>
  );
}
