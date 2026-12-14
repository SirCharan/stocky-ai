"use client";

import { useState } from "react";

// Every figure below is a round, made-up example. Nothing here is market data or advice.
type Level = { label: string; value: string; tone?: "up" | "down" };
type Leg = { side: "BUY" | "SELL"; symbol: string; detail: string };
type Sample = {
  id: string;
  tab: string;
  prompt: string;
  thesis: string;
  levels: Level[];
  rr: { risk: string; reward: string; ratio: string } | null;
  ticket: { venue: string; legs: Leg[] } | null;
  note: string;
};

const SAMPLES: Sample[] = [
  {
    id: "breakout",
    tab: "Analyze RELIANCE breakout",
    prompt: "Analyze the RELIANCE breakout on the daily chart",
    thesis:
      "Price is pressing the top of a multi-week range on rising delivery volume. Stocky waits for a daily close above the range before acting, and sizes so a failed breakout costs a fixed slice of capital.",
    levels: [
      { label: "Range top", value: "1,500" },
      { label: "Support", value: "1,420" },
      { label: "Stop", value: "1,450", tone: "down" },
      { label: "Target", value: "1,600", tone: "up" },
    ],
    rr: { risk: "50 pts", reward: "100 pts", ratio: "1 : 2.0" },
    ticket: {
      venue: "NSE · CNC · LIMIT",
      legs: [{ side: "BUY", symbol: "RELIANCE", detail: "10 @ 1,500 · SL 1,450 · TGT 1,600" }],
    },
    note: "Trigger: daily close above 1,500.",
  },
  {
    id: "hedge",
    tab: "Hedge Nifty expiry",
    prompt: "Hedge my long book into this week's Nifty expiry",
    thesis:
      "The book carries positive Nifty beta into expiry. A put spread caps the cost of protection: the long put absorbs a sharp drop, the short put pays for part of it.",
    levels: [
      { label: "Nifty ref.", value: "25,000" },
      { label: "Long put", value: "24,800", tone: "up" },
      { label: "Short put", value: "24,500", tone: "down" },
      { label: "Net debit", value: "100 pts" },
    ],
    rr: { risk: "100 pts", reward: "200 pts", ratio: "1 : 2.0" },
    ticket: {
      venue: "NFO · NRML · 2 legs",
      legs: [
        { side: "BUY", symbol: "NIFTY 24800 PE", detail: "1 lot · weekly" },
        { side: "SELL", symbol: "NIFTY 24500 PE", detail: "1 lot · weekly" },
      ],
    },
    note: "Max loss is the net debit.",
  },
  {
    id: "rebalance",
    tab: "Rebalance momentum book",
    prompt: "Rebalance my 10-stock momentum book to target weights",
    thesis:
      "Two winners have drifted above their caps and one name has dropped out of the top decile. Trim the overweights, exit the laggard, and add the new entrant at its target weight.",
    levels: [
      { label: "Holding A", value: "14% → 10%", tone: "down" },
      { label: "Holding B", value: "13% → 10%", tone: "down" },
      { label: "Laggard", value: "6% → 0%", tone: "down" },
      { label: "New entrant", value: "0% → 10%", tone: "up" },
    ],
    rr: null,
    ticket: {
      venue: "NSE · CNC · basket of 4",
      legs: [
        { side: "SELL", symbol: "Holding A", detail: "trim 4% of book" },
        { side: "SELL", symbol: "Holding B", detail: "trim 3% of book" },
        { side: "SELL", symbol: "Laggard", detail: "exit 6% of book" },
        { side: "BUY", symbol: "New entrant", detail: "add 10% of book" },
      ],
    },
    note: "Rules: 10% cap per name, monthly rebalance.",
  },
  {
    id: "flows",
    tab: "Summarize today's FII/DII flow",
    prompt: "Summarize today's FII and DII flows",
    thesis:
      "Foreign investors were net sellers in cash, domestic institutions absorbed most of it, and index futures positioning barely moved. Read: supply is being met, not a panic exit.",
    levels: [
      { label: "FII cash", value: "−2,000 Cr", tone: "down" },
      { label: "DII cash", value: "+1,800 Cr", tone: "up" },
      { label: "Net", value: "−200 Cr" },
      { label: "FII idx fut", value: "flat" },
    ],
    rr: null,
    ticket: null,
    note: "Brief only. No trade suggested.",
  },
];

export default function HeroTerminal() {
  const [active, setActive] = useState(0);
  const s = SAMPLES[active];

  return (
    <div className="card overflow-hidden rounded-xl shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)]">
      {/* Frame bar */}
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <span className="h-2 w-2 shrink-0 rounded-full bg-signal" aria-hidden />
          <span className="truncate font-mono text-[12px] text-ink-2">stocky / desk</span>
        </div>
        <span className="shrink-0 rounded border border-line-strong px-2 py-0.5 text-[11px] font-medium text-ink">
          Example output
        </span>
      </div>

      <div className="grid md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]">
        {/* Query tabs */}
        <div
          role="tablist"
          aria-label="Sample Stocky queries"
          aria-orientation="vertical"
          className="flex flex-col border-b border-line p-2 md:border-b-0 md:border-r"
        >
          {SAMPLES.map((x, i) => {
            const on = i === active;
            return (
              <button
                key={x.id}
                type="button"
                role="tab"
                id={`q-${x.id}`}
                aria-selected={on}
                aria-controls="q-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                    e.preventDefault();
                    const n = (i + 1) % SAMPLES.length;
                    setActive(n);
                    document.getElementById(`q-${SAMPLES[n].id}`)?.focus();
                  }
                  if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                    e.preventDefault();
                    const n = (i - 1 + SAMPLES.length) % SAMPLES.length;
                    setActive(n);
                    document.getElementById(`q-${SAMPLES[n].id}`)?.focus();
                  }
                }}
                className={`group flex min-h-11 items-start gap-2 rounded-md px-3 py-2.5 text-left text-[14px] leading-snug transition-colors ${
                  on ? "bg-surface-2 text-ink" : "text-ink-2 hover:bg-surface-2/60 hover:text-ink"
                }`}
              >
                <span
                  aria-hidden
                  className={`mt-[3px] font-mono text-[11px] ${on ? "text-signal" : "text-ink-3"}`}
                >
                  {on ? "▸" : "›"}
                </span>
                <span>{x.tab}</span>
              </button>
            );
          })}
        </div>

        {/* Output */}
        <div
          id="q-panel"
          role="tabpanel"
          aria-labelledby={`q-${s.id}`}
          className="min-w-0 p-4 md:p-6"
        >
          <div key={s.id} className="settle">
            <p className="font-mono text-[13px] text-ink-2">
              <span className="text-signal">›</span> {s.prompt}
              <span className="caret ml-1 inline-block h-[13px] w-[7px] translate-y-[2px] bg-ink-3" aria-hidden />
            </p>

            <h3 className="mt-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">Thesis</h3>
            <p className="mt-1.5 max-w-[62ch] text-[15px] leading-relaxed text-ink">{s.thesis}</p>

            <div className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-4">
              {s.levels.map((l) => (
                <div key={l.label} className="bg-surface px-3 py-2.5">
                  <div className="text-[11px] text-ink-3">{l.label}</div>
                  <div
                    className={`num mt-0.5 font-mono text-[15px] ${
                      l.tone === "up" ? "text-up" : l.tone === "down" ? "text-down" : "text-ink"
                    }`}
                  >
                    {l.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-col gap-4 lg:flex-row">
              {s.rr && (
                <div className="lg:w-56 lg:shrink-0">
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">Risk / reward</h3>
                  <div className="mt-2 flex h-2 overflow-hidden rounded-full" aria-hidden>
                    <div className="w-1/3 bg-down/80" />
                    <div className="w-2/3 bg-up/80" />
                  </div>
                  <div className="num mt-2 flex justify-between font-mono text-[12px] text-ink-2">
                    <span>risk {s.rr.risk}</span>
                    <span>reward {s.rr.reward}</span>
                  </div>
                  <div className="num mt-1 font-mono text-[15px] text-ink">{s.rr.ratio}</div>
                </div>
              )}

              {s.ticket ? (
                <div className="min-w-0 flex-1 rounded-lg border border-dashed border-line-strong p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[12px] font-semibold text-ink">Kite order ticket</span>
                    <span className="text-[11px] text-ink-3">Preview mock-up · not placed</span>
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-ink-3">{s.ticket.venue}</div>
                  <ul className="mt-2 space-y-1.5">
                    {s.ticket.legs.map((leg, i) => (
                      <li key={i} className="flex flex-wrap items-baseline gap-x-2 font-mono text-[12px]">
                        <span className={leg.side === "BUY" ? "text-up" : "text-down"}>{leg.side}</span>
                        <span className="text-ink">{leg.symbol}</span>
                        <span className="num text-ink-2">{leg.detail}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 flex items-center gap-2 text-[11px] text-ink-3">
                    <span className="rounded border border-line px-2 py-1">Confirm in Kite</span>
                    <span>Two-step confirmation before any order.</span>
                  </div>
                </div>
              ) : (
                <div className="flex-1 rounded-lg border border-dashed border-line-strong p-3 text-[13px] text-ink-2">
                  No order ticket for this query.
                </div>
              )}
            </div>

            <p className="mt-4 text-[12px] text-ink-3">
              {s.note} Illustrative levels, not current prices or a recommendation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
