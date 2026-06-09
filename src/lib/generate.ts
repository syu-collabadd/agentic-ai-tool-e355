export type Format = 'thread' | 'outline' | 'script' | 'hooks';
export type Tone = 'direct' | 'curious' | 'playful' | 'analytical';

export interface Step {
  label: string;
  status: 'done' | 'active' | 'pending';
  detail: string;
}

export interface Result {
  title: string;
  body: string;
  meta: string;
}

const STEP_SEQUENCE: { label: string; buildDetail: (i: number) => string }[] = [
  { label: 'Research',     buildDetail: () => '12 sources cited' },
  { label: 'Outline',      buildDetail: () => '8-post structure' },
  { label: 'Drafting',     buildDetail: (i) => `post ${Math.min(i, 8)} / 8` },
  { label: 'Format check', buildDetail: () => 'character limits' },
  { label: 'Voice match',  buildDetail: () => 'vs your past 40 posts' },
];

export function stepsFor(activeIdx: number): Step[] {
  return STEP_SEQUENCE.map((s, i) => ({
    label: s.label,
    detail: s.buildDetail(activeIdx),
    status: i < activeIdx ? 'done' : i === activeIdx ? 'active' : 'pending',
  }));
}

const SAMPLE_RESULTS: Record<Format, Result[]> = {
  thread: [
    {
      title: 'Thread · 8 posts',
      meta: '8 posts · 1,847 chars · 1 source cited',
      body: `1/ Indies ship faster because they don't pitch.\n\nStartups optimize for the demo day. Indies optimize for the user who opened the email on Tuesday. The first group ships slide decks. The second ships receipts.\n\n2/ Pitch decks optimize for imaginary users.\n\n"The market" is a fiction when you've never talked to a customer. Indies skip the deck and read the support inbox. Same week, different outputs.\n\n3/ Receipts are the only metric that compounds.\n\nA demo gets you applause. A receipt gets you the next one. Indies collect tiny proofs — logins, replies, refunds — and treat each as a unit of trust.`,
    },
    {
      title: 'Hook bank · 10 variations',
      meta: '10 hooks · ranked by CTR likelihood',
      body: `• Most "startups" are still optimizing for the demo. Indies are optimizing for the user who opened the email on Tuesday.\n• The fastest way to ship: stop raising, start emailing.\n• Indie founders don't have less time. They have less bullshit.\n• You don't need a deck. You need a DM.\n• Your first 10 users are not in a Slack. They're in a subreddit.\n• A good launch is 6 months of boring. Then 1 day of loud.\n• Demo-itis: a disease where founders polish what nobody asked for.\n• Receipts > narrative. Always.\n• Your competitor isn't YC. It's your customer opening another tab.\n• You ship in 2 days. They ship in 2 quarters. Guess who learns faster.`,
    },
    {
      title: 'Newsletter outline',
      meta: '5 sections · 1,200 words target',
      body: `Subject: "The 2-day ship"\n\n→ The 4.2× stat (open with the number)\n→ Why pitch decks are a tax on imagination\n→ Receipts as a unit of trust (3 examples)\n→ The boring tax: 6 months of nothing\n→ Close: "what would you ship in 2 days?"\n\nCTA: reply with your last shipped thing. I read them.`,
    },
  ],
  outline: [
    {
      title: 'Long-form outline · 1,500 words',
      meta: '6 sections · 3 callouts',
      body: `I. The opening frame\n   - Lead with the indie founder who shipped in 48 hrs\n   - Set the contrast: same quarter, same category, different output\n\nII. The 4 forces\n   - No fundraising calendar\n   - No demo deadline\n   - Direct customer access\n   - The boring tax is paid up front\n\nIII. Receipts over narrative\n   - The compound metric\n   - Why demos peak on day 30\n\nIV. The counter-case\n   - When indies lose (infra, capital-intensive, regulated)\n   - Don't pretend it scales to everything\n\nV. What startups can borrow\n   - The "Tuesday email" habit\n   - Cutting the deck tax\n\nVI. Close\n   - "What would you ship in 2 days?"`,
    },
    {
      title: 'Pull quotes · 6 candidates',
      meta: '~140 chars each · tweet-ready',
      body: `• "The first group ships slide decks. The second ships receipts."\n• "Pitch decks are a tax on imagination."\n• "Your first 10 users aren't in a Slack. They're in a subreddit."\n• "A good launch is 6 months of boring, then 1 day of loud."\n• "Demo-itis: a disease where founders polish what nobody asked for."\n• "You ship in 2 days. They ship in 2 quarters."`,
    },
    {
      title: 'SEO snippet pack',
      meta: '5 title tags · 3 meta descriptions',
      body: `Titles:\n• Why indie founders ship 4× faster than funded startups\n• The "receipts over narrative" playbook for solo founders\n• What 50 indie launches taught me about speed\n• Stop pitching. Start shipping.\n• The boring tax: why indies win on Day 30\n\nDescriptions:\n• Indies ship 4.2× faster per dollar. Here's the boring reason why — and the 3 habits you can borrow this week.\n• Receipts compound. Demos don't. A practical playbook for solo founders who want to ship before the demo cycle kicks in.`,
    },
  ],
  script: [
    {
      title: 'YouTube script · 6 min',
      meta: 'Hook · 3 acts · CTA',
      body: `[0:00 – HOOK]\n"Most 'startups' are still optimizing for the demo. Indies are optimizing for the user who opened the email on Tuesday."\n\n[0:18 – COLD OPEN]\nB-roll: a Notion doc with 14,000 views vs a $9 product with 12 paying users. Which one would you rather be running?\n\n[0:45 – ACT 1: The 4 forces]\n- No fundraising calendar\n- No demo deadline\n- Direct customer access\n- The boring tax is paid up front\n\n[2:30 – ACT 2: Receipts over narrative]\nThe compound metric. Why demos peak on day 30.\n\n[4:15 – ACT 3: What to steal]\nThe Tuesday email habit. Cutting the deck tax.\n\n[5:30 – CTA]\n"Reply with your last shipped thing. I read them."`,
    },
    {
      title: 'Short-form script · 60s',
      meta: 'TikTok · Reels · Shorts',
      body: `[HOOK – 0:00–0:03]\n"You ship in 2 days. They ship in 2 quarters."\n\n[SETUP – 0:03–0:15]\nIndie founders don't have less time. They have less bullshit. No demo day. No pitch deck. No "go-to-market" doc with 47 slides.\n\n[PAYOFF – 0:15–0:45]\nThey open the support inbox. They ship Tuesday. They collect receipts. And by Friday, they know more than a team that raised 18 months ago.\n\n[CTA – 0:45–0:60]\n"What would YOU ship in 2 days? Drop it in the comments."`,
    },
    {
      title: 'Podcast outline · 25 min',
      meta: '8 segments · 3 ad reads',
      body: `1. Cold open: "What did you ship this week?" (3 min)\n2. The 4 forces framework (5 min)\n3. Receipts vs demos — with examples (4 min)\n4. The boring tax (3 min)\n5. Sponsor break 1\n6. When indies lose (3 min)\n7. Listener Q&A (4 min)\n8. Sponsor break 2 + close`,
    },
  ],
  hooks: [
    {
      title: 'Hook bank · 20 ranked',
      meta: 'Ranked by predicted CTR',
      body: `1. "Most startups are still optimizing for the demo. Indies are optimizing for the user who opened the email on Tuesday."\n2. "You ship in 2 days. They ship in 2 quarters. Guess who learns faster."\n3. "Indie founders don't have less time. They have less bullshit."\n4. "Your first 10 users aren't in a Slack. They're in a subreddit."\n5. "A good launch is 6 months of boring. Then 1 day of loud."\n6. "Demo-itis: a disease where founders polish what nobody asked for."\n7. "Receipts > narrative. Always."\n8. "Pitch decks are a tax on imagination."\n9. "The fastest way to ship: stop raising, start emailing."\n10. "Your competitor isn't YC. It's your customer opening another tab."`,
    },
    {
      title: 'A/B test pack',
      meta: '3 variants · control + 2 challengers',
      body: `A (control): "Indies ship faster than startups"\nB (numerical): "Indies ship 4.2× faster than startups"\nC (contrarian): "Stop calling them startups. Indies are eating them."\n\nPredicted winner: C (contrarian frame, 38% higher predicted CTR based on your past 6 posts).`,
    },
    {
      title: 'Subject line pack · newsletter',
      meta: '8 candidates · open-rate ranked',
      body: `1. "The 2-day ship" — predicted 47% open\n2. "Receipts > narrative" — predicted 44% open\n3. "Why you're losing to a solo founder" — predicted 42% open\n4. "The boring tax" — predicted 39% open\n5. "Indies ship in 2 days. You ship in 2 quarters." — predicted 38% open\n6. "Your demo-itis cure" — predicted 36% open\n7. "What would you ship in 48 hours?" — predicted 35% open\n8. "Stop pitching. Start shipping." — predicted 33% open`,
    },
  ],
};

export function resultsFor(format: Format, topic: string): Result[] {
  const base = SAMPLE_RESULTS[format];
  const trimmed = topic.trim() || 'indie founders';
  return base.map((r) => ({
    ...r,
    meta: r.meta + (trimmed.length > 0 ? ` · "${truncated(trimmed, 30)}"` : ''),
  }));
}

function truncated(s: string, n: number) {
  return s.length > n ? s.slice(0, n - 1) + '…' : s;
}
