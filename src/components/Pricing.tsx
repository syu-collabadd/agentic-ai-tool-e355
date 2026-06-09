import { Check, Sparkles, Building2 } from 'lucide-react';
import { useState } from 'react';

const tiers = [
  {
    id: 'free',
    name: 'Free',
    icon: Sparkles,
    price: { monthly: 0, yearly: 0 },
    blurb: 'Try Lexicon, no card needed.',
    cta: 'Get started',
    ctaStyle: 'secondary' as const,
    features: [
      '5 generations / day',
      '3 output formats',
      '1 voice profile',
      'Public share links',
      'Community support',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    icon: Sparkles,
    price: { monthly: 19, yearly: 15 },
    blurb: 'For working creators shipping every week.',
    cta: 'Start 14-day trial',
    ctaStyle: 'primary' as const,
    popular: true,
    features: [
      'Unlimited generations',
      'All formats (thread, outline, script, hooks)',
      'Voice profile trained on 100 posts',
      'Live web research · 50 queries / day',
      'Citation export (Markdown, Notion)',
      'A/B hook ranking',
      'Email support',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    icon: Building2,
    price: { monthly: null, yearly: null },
    blurb: 'Teams of 5+ with shared voice & controls.',
    cta: 'Contact sales',
    ctaStyle: 'secondary' as const,
    features: [
      'Everything in Pro',
      'Shared team voice library',
      'Brand & compliance guardrails',
      'SSO + audit log',
      'Custom agents',
      'Dedicated CSM',
      '99.9% SLA',
    ],
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(true);

  return (
    <section id="pricing" className="py-24 sm:py-32">
      <div className="container-narrow">
        <div className="text-center max-w-2xl mx-auto">
          <p className="eyebrow">Pricing</p>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-gradient">
            One for tinkering. One for shipping. One for teams.
          </h2>
          <p className="mt-5 text-lg text-ink-muted">
            Start free. Upgrade when you're shipping weekly.
          </p>

          <div className="mt-7 inline-flex items-center gap-1 rounded-full border border-bg-border bg-bg-elevated p-1">
            <button
              onClick={() => setYearly(false)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-full transition ${
                !yearly ? 'bg-bg-card text-ink shadow' : 'text-ink-muted hover:text-ink'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-full transition inline-flex items-center gap-1.5 ${
                yearly ? 'bg-bg-card text-ink shadow' : 'text-ink-muted hover:text-ink'
              }`}
            >
              Yearly
              <span className="text-[10px] text-emerald-300 font-mono">−20%</span>
            </button>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
          {tiers.map((t) => (
            <div
              key={t.id}
              className={`relative card p-7 flex flex-col ${
                t.popular ? 'border-accent/50 shadow-glow' : ''
              }`}
            >
              {t.popular && (
                <span className="absolute -top-2.5 left-7 rounded-full bg-accent text-white text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5">
                  Most popular
                </span>
              )}

              <div className="flex items-center gap-2">
                <t.icon size={16} className={t.popular ? 'text-accent' : 'text-ink-muted'} />
                <h3 className="text-lg font-semibold text-ink">{t.name}</h3>
              </div>
              <p className="mt-1.5 text-sm text-ink-muted">{t.blurb}</p>

              <div className="mt-6 flex items-baseline gap-1.5">
                {t.price.monthly === null ? (
                  <span className="text-4xl font-bold tracking-tight text-gradient">Custom</span>
                ) : (
                  <>
                    <span className="text-4xl font-bold tracking-tight text-gradient">
                      ${yearly ? t.price.yearly : t.price.monthly}
                    </span>
                    <span className="text-sm text-ink-dim">/ month</span>
                  </>
                )}
              </div>
              {t.price.monthly !== null && yearly && t.price.monthly > 0 && (
                <div className="text-xs text-ink-dim mt-1">
                  billed yearly · ${(t.price.yearly ?? 0) * 12}/yr
                </div>
              )}

              <a
                href="#"
                className={`mt-6 ${t.ctaStyle === 'primary' ? 'btn-primary' : 'btn-secondary'}`}
              >
                {t.cta}
              </a>

              <ul className="mt-6 space-y-2.5 flex-1">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-ink-muted">
                    <Check
                      size={14}
                      className={`mt-0.5 shrink-0 ${t.popular ? 'text-accent' : 'text-ink-dim'}`}
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
