import Link from "next/link";
import HeroTerminal from "@/components/HeroTerminal";
import PlatformSwitcher from "@/components/PlatformSwitcher";

const APP_URL = "https://llm.stockyai.xyz";
const BLOG_URL = "https://terminal.stockyai.xyz/blog";
const WHATSAPP_URL = "https://chat.whatsapp.com/E2iyS3SmHcj9zJq8tUyPxk";

// Published figures, shown as stated. Period and basis sit next to them.
const START_L = 15;
const END_L = 37.62;
const METRICS = [
  { value: "150%+", label: "Returns since June 2025" },
  { value: "3.29", label: "Sharpe ratio" },
  { value: "72.9%", label: "Win rate" },
];

function Wordmark() {
  return (
    <span className="flex items-center gap-2">
      {/* The Stocky stroke mark, redrawn as SVG in the single accent. */}
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="text-signal" aria-hidden>
        <path d="M3 21l5.2-9.2c.9-1.6 2.6-1.4 2.8.4l.4 3.4c.2 1.6 1.9 1.9 2.8.5L21 3" />
      </svg>
      <span className="font-display text-[24px] leading-none text-ink">Stocky</span>
    </span>
  );
}

function PrimaryCta({ className = "" }: { className?: string }) {
  return (
    <a
      href={APP_URL}
      target="_blank"
      rel="noopener"
      className={`inline-flex min-h-11 items-center justify-center rounded-md bg-signal px-5 text-[15px] font-semibold text-signal-ink transition-colors hover:bg-signal-hover ${className}`}
    >
      Try Stocky AI
    </a>
  );
}

function Header() {
  const links = [
    { href: BLOG_URL, label: "Blog", external: true },
    { href: "/terminal", label: "Terminal", external: false },
    { href: "/signals", label: "Signals", external: false },
  ];
  return (
    <header className="relative z-20 border-b border-line">
      <nav className="mx-auto flex h-16 max-w-[76rem] items-center justify-between gap-3 px-4 md:px-8">
        <Link href="/" aria-label="Stocky home">
          <Wordmark />
        </Link>
        <div className="flex items-center gap-1 md:gap-2">
          <div className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                {...(l.external ? { target: "_blank", rel: "noopener" } : {})}
                className="rounded-md px-3 py-2 text-[14px] text-ink-2 transition-colors hover:bg-surface hover:text-ink"
              >
                {l.label}
              </a>
            ))}
          </div>
          <PrimaryCta className="ml-1 h-10 min-h-10 px-4 text-[14px]" />
          <details className="menu relative md:hidden">
            <summary
              aria-label="Menu"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md text-ink-2 hover:bg-surface hover:text-ink"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                <path d="M2 5h14M2 9h14M2 13h14" />
              </svg>
            </summary>
            <div className="card absolute right-0 top-12 w-48 rounded-lg p-1.5">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  {...(l.external ? { target: "_blank", rel: "noopener" } : {})}
                  className="block rounded-md px-3 py-2.5 text-[15px] text-ink-2 hover:bg-surface-2 hover:text-ink"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </details>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="mx-auto max-w-[76rem] px-4 pb-16 pt-10 md:px-8 md:pb-24 md:pt-14">
      <div className="grid items-end gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
        <h1 className="font-display display-xl text-ink">
          The AI trading desk for Indian markets.
        </h1>
        <div className="lg:pb-2">
          <p className="max-w-[46ch] text-[17px] leading-relaxed text-ink-2">
            Stock analysis on NSE and BSE, portfolio automation, and trade execution through Zerodha.{" "}
            <span className="text-ink">Precision. Discipline. Edge.</span>
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <PrimaryCta />
            <a href="/terminal" className="text-[15px] text-ink-2 underline-offset-4 transition-colors hover:text-ink hover:underline">
              Explore Terminal <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </div>
      <div className="mt-10 md:mt-12">
        <HeroTerminal />
      </div>
    </section>
  );
}

function TrackRecord() {
  const startPct = (START_L / END_L) * 100;
  return (
    <section aria-labelledby="track" className="border-y border-line bg-surface/40">
      <div className="mx-auto grid max-w-[76rem] gap-10 px-4 py-16 md:px-8 md:py-24 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
        <div>
          <h2 id="track" className="font-display text-[clamp(2.25rem,3.6vw,3.25rem)] leading-[0.95] text-ink">
            Track record
          </h2>
          <p className="mt-4 max-w-[38ch] text-[16px] leading-relaxed text-ink-2">
            15L to 37.62L. Eight months. One system.
          </p>
          <dl className="mt-6 space-y-2 text-[14px]">
            <div className="flex gap-3">
              <dt className="w-24 shrink-0 text-ink-3">Period</dt>
              <dd className="text-ink-2">June 2025 to February 2026</dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-24 shrink-0 text-ink-3">Capital</dt>
              <dd className="num text-ink-2">₹15L starting capital</dd>
            </div>
          </dl>
          <p className="mt-6 text-[14px] text-ink-2">Past results do not predict future results.</p>
        </div>

        <div>
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
            {METRICS.map((m) => (
              <div key={m.label} className="bg-canvas px-5 py-6">
                <div className="num font-display text-[clamp(3rem,5vw,4.25rem)] leading-none text-ink">
                  {m.value}
                </div>
                <div className="mt-3 text-[14px] text-ink-2">{m.label}</div>
              </div>
            ))}
          </div>

          {/* Two published endpoints only; no path between them is drawn. */}
          <figure className="mt-6 rounded-xl border border-line bg-canvas p-5">
            <div className="num flex items-end justify-between gap-4">
              <div>
                <div className="text-[12px] text-ink-3">Start · Jun 2025</div>
                <div className="font-display text-[32px] leading-none text-ink">₹15L</div>
              </div>
              <div className="text-right">
                <div className="text-[12px] text-ink-3">End · Feb 2026</div>
                <div className="font-display text-[32px] leading-none text-signal">₹37.62L</div>
              </div>
            </div>
            <div className="mt-4 flex h-3 overflow-hidden rounded-sm" aria-hidden>
              <div className="bg-ink-3/70" style={{ width: `${startPct}%` }} />
              <div className="flex-1 bg-signal" />
            </div>
            <figcaption className="num mt-3 flex flex-wrap justify-between gap-2 text-[12px] text-ink-3">
              <span>Starting capital</span>
              <span>Gain of ₹{(END_L - START_L).toFixed(2)}L</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

function Horizon() {
  return (
    <section aria-labelledby="horizon" className="mx-auto max-w-[76rem] px-4 py-16 md:px-8 md:py-24">
      <div className="max-w-[40rem]">
        <h2 id="horizon" className="font-display text-[clamp(2.25rem,3.6vw,3.25rem)] leading-[0.95] text-ink">
          On the horizon
        </h2>
        <p className="mt-3 text-[16px] leading-relaxed text-ink-2">Three things in the works.</p>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <article className="card grid gap-6 rounded-xl p-6 md:col-span-2 md:p-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
          <div>
          <h3 className="text-[24px] font-semibold leading-tight tracking-[-0.015em] text-ink md:text-[28px]">
            A mind trained on Indian markets.
          </h3>
          <p className="mt-3 max-w-[56ch] text-[16px] leading-relaxed text-ink-2">
            A fine-tuned LLM chat interface built on Claude Opus 4.6, purpose-built for NSE, BSE, and the patterns that
            move them. Ask anything. Get a take, not a disclaimer.
          </p>
          </div>
          <div className="rounded-lg border border-line bg-canvas p-4 md:p-5">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[12px] text-ink-2">Reasoning trace</span>
              <span className="text-[11px] font-medium text-ink-3">Sample</span>
            </div>
            <p className="mt-3 font-mono text-[13px] text-ink-2">
              <span className="text-signal">›</span> Is the PSU bank rally still worth chasing?
            </p>
            <ol className="mt-4 space-y-2.5 text-[14px]">
              {[
                ["read", "Index breadth, delivery volumes, sector index trend"],
                ["check", "Results calendar, block deals, credit growth data"],
                ["weigh", "Momentum against valuation and crowding"],
                ["answer", "Trend is intact, entries are late. Add on pullbacks, not breakouts."],
              ].map(([k, v], i) => (
                <li key={k} className="grid grid-cols-[1.5rem_4.5rem_minmax(0,1fr)] items-baseline gap-2">
                  <span className="num font-mono text-[12px] text-ink-3">{i + 1}</span>
                  <span className="font-mono text-[12px] text-signal">{k}</span>
                  <span className={k === "answer" ? "text-ink" : "text-ink-2"}>{v}</span>
                </li>
              ))}
            </ol>
          </div>
        </article>

        <article className="card flex flex-col rounded-xl p-6">
          <h3 className="text-[20px] font-semibold leading-tight tracking-[-0.01em] text-ink">Your portfolio on autopilot.</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
            Full portfolio automation, from entry logic to risk management to rebalancing. Define your rules once.
            Stocky executes, monitors, and adapts.
          </p>
          <div className="mt-5 rounded-lg border border-line bg-canvas p-4">
            <div className="flex items-center justify-between">
              <span className="text-[12px] text-ink-2">Guardrails</span>
              <span className="text-[11px] font-medium text-ink-3">Sample</span>
            </div>
            <dl className="num mt-3 space-y-1.5 font-mono text-[12px]">
              {[
                ["max_position", "10% of book"],
                ["daily_loss", "halt at −1.5%"],
                ["rebalance", "monthly"],
                ["orders", "confirm first"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-3">
                  <dt className="text-ink-3">{k}</dt>
                  <dd className="text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </article>

        <article className="card flex flex-col rounded-xl p-6">
          <h3 className="text-[20px] font-semibold leading-tight tracking-[-0.01em] text-ink">Your market. Delivered.</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
            Timely news, portfolio movements, and the signals that matter, delivered straight to your inbox. No noise.
            No searching. Just clarity, when it counts.
          </p>
          <div className="mt-5 rounded-lg border border-line bg-canvas p-4">
            <div className="flex items-center justify-between">
              <span className="text-[12px] text-ink-2">Morning brief</span>
              <span className="text-[11px] font-medium text-ink-3">Sample</span>
            </div>
            <ul className="mt-3 space-y-1.5 text-[13px] text-ink">
              <li>Pre-open cues point to a flat start.</li>
              <li>Two of your holdings report results today.</li>
              <li>One stop-loss sits within 2% of price.</li>
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}

function Platform() {
  return (
    <section aria-labelledby="platform" className="border-t border-line">
      <div className="mx-auto max-w-[76rem] px-4 py-16 md:px-8 md:py-24">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-6">
          <h2 id="platform" className="font-display text-[clamp(2.25rem,3.6vw,3.25rem)] leading-[0.95] text-ink">
            Seven tools. One conversation.
          </h2>
          <p className="max-w-[52ch] self-end text-[16px] leading-relaxed text-ink-2">
            News, research, options, analysis, data, charts and trading, all in Stocky. Pick a workflow to see the
            question you would ask instead of opening another tab.
          </p>
        </div>
        <div className="mt-10">
          <PlatformSwitcher />
        </div>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="mx-auto max-w-[76rem] px-4 pb-16 md:px-8 md:pb-24">
      <div className="card grain grid gap-8 overflow-hidden rounded-2xl p-8 md:p-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
        <div>
          <h2 className="font-display display-xl text-ink">Built for those who move first.</h2>
          <p className="mt-4 max-w-[48ch] text-[17px] leading-relaxed text-ink-2">
            Ask Stocky about any NSE or BSE stock, then take it to the Terminal or the community.
          </p>
        </div>
        <div className="flex flex-col items-start gap-4 lg:items-end">
          <PrimaryCta />
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
            <a href="/terminal" className="text-ink-2 underline-offset-4 hover:text-ink hover:underline">
              Open Terminal <span aria-hidden>→</span>
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener" className="text-ink-2 underline-offset-4 hover:text-ink hover:underline">
              Join WhatsApp <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const links = [
    { href: APP_URL, label: "Web App", external: true },
    { href: "/terminal", label: "Terminal", external: false },
    { href: "/signals", label: "Signals", external: false },
    { href: BLOG_URL, label: "Blog", external: true },
    { href: WHATSAPP_URL, label: "WhatsApp", external: true },
    { href: "https://charandeepkapoor.com", label: "By Charandeep Kapoor", external: true },
  ];
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-[76rem] px-4 py-10 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <Link href="/" aria-label="Stocky home">
            <Wordmark />
          </Link>
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-[14px]">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  {...(l.external ? { target: "_blank", rel: "noopener" } : {})}
                  className="text-ink-2 transition-colors hover:text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-8 max-w-[80ch] text-[12px] leading-relaxed text-ink-3">
          Not affiliated with Zerodha, TradingView, Sensibull, Tijori, Moneycontrol, LiveMint or Inshorts. Their names
          belong to their owners. Examples on this page are illustrative and are not investment advice.
        </p>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-clip">
      <Header />
      <Hero />
      <TrackRecord />
      <Horizon />
      <Platform />
      <Closing />
      <Footer />
    </main>
  );
}
