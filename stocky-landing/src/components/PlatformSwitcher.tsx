"use client";

import { useState } from "react";

// Neutral marks drawn for Stocky. Third-party names appear as plain text only.
function Mark({ kind }: { kind: string }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: "0 0 20 20",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    "aria-hidden": true,
  };
  switch (kind) {
    case "news":
      return (
        <svg {...common}>
          <path d="M4 5h12M4 9h12M4 13h8" />
        </svg>
      );
    case "data":
      return (
        <svg {...common}>
          <path d="M5 15V9M10 15V5M15 15v-4" />
        </svg>
      );
    case "charts":
      return (
        <svg {...common}>
          <path d="M3 14l4-4 3 2 6-6" />
        </svg>
      );
    case "options":
      return (
        <svg {...common}>
          <path d="M3 13h6l8-8" />
          <path d="M3 16h14" strokeOpacity=".5" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M4 10h11M11 6l4 4-4 4" />
        </svg>
      );
  }
}

type Flow = {
  id: string;
  name: string;
  tools: string[];
  prompt: string;
  answer: string[];
};

const FLOWS: Flow[] = [
  {
    id: "news",
    name: "Market news",
    tools: ["Inshorts", "LiveMint"],
    prompt: "What moved banks this morning?",
    answer: [
      "Three stories, ranked by how much they touch your holdings.",
      "1. Policy commentary lifted rate-sensitive names.",
      "2. One lender flagged higher slippages in its update.",
      "3. Sector index opened higher, breadth narrow.",
    ],
  },
  {
    id: "data",
    name: "Fundamentals & data",
    tools: ["Tijori", "Moneycontrol"],
    prompt: "Compare margins for two cement makers over five years",
    answer: [
      "Company A: operating margin 18% → 22%, steady expansion.",
      "Company B: 20% → 15%, squeezed by fuel costs.",
      "Debt / equity: A 0.3, B 0.8.",
      "Read: A has the cleaner balance sheet.",
    ],
  },
  {
    id: "charts",
    name: "Charts",
    tools: ["TradingView"],
    prompt: "Chart INFY with 50 and 200-day averages",
    answer: [
      "Chart rendered with 50-DMA and 200-DMA overlays.",
      "50-DMA sits above the 200-DMA.",
      "Price is between the two averages.",
      "Next check: does it hold the 200-DMA on a retest?",
    ],
  },
  {
    id: "options",
    name: "Options & OI",
    tools: ["Sensibull"],
    prompt: "Where is open interest building for Nifty weekly?",
    answer: [
      "Heaviest put OI: 24,500. Heaviest call OI: 25,500.",
      "Put-call ratio near 1.1.",
      "Range implied by OI: 24,500 to 25,500.",
      "Read: writers expect a range-bound week.",
    ],
  },
  {
    id: "execution",
    name: "Execution",
    tools: ["Kite by Zerodha"],
    prompt: "Buy 10 shares of TCS at 3,500 limit",
    answer: [
      "Order preview: BUY TCS · NSE · CNC · LIMIT 3,500 · qty 10.",
      "Margin check passed.",
      "Reply “confirm” to send to Kite.",
      "Nothing is sent until you confirm.",
    ],
  },
];

export default function PlatformSwitcher() {
  const [active, setActive] = useState(0);
  const f = FLOWS[active];

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-6">
      <div role="tablist" aria-label="Workflows" aria-orientation="vertical" className="flex flex-col gap-2">
        {FLOWS.map((x, i) => {
          const on = i === active;
          return (
            <button
              key={x.id}
              type="button"
              role="tab"
              id={`flow-${x.id}`}
              aria-selected={on}
              aria-controls="flow-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
                if (!d) return;
                e.preventDefault();
                const n = (i + d + FLOWS.length) % FLOWS.length;
                setActive(n);
                document.getElementById(`flow-${FLOWS[n].id}`)?.focus();
              }}
              className={`flex min-h-14 items-center gap-4 rounded-lg border px-4 py-3 text-left transition-colors ${
                on
                  ? "border-signal/60 bg-surface-2"
                  : "border-line bg-surface hover:border-line-strong"
              }`}
            >
              <span className={on ? "text-signal" : "text-ink-3"}>
                <Mark kind={x.id} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-medium text-ink">{x.name}</span>
                <span className="block text-[13px] text-ink-2">{x.tools.join(" · ")}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        id="flow-panel"
        role="tabpanel"
        aria-labelledby={`flow-${f.id}`}
        className="card flex min-w-0 flex-col rounded-xl"
      >
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5">
          <span className="text-[12px] text-ink-2">
            Instead of opening <span className="text-ink">{f.tools.join(" and ")}</span>
          </span>
          <span className="shrink-0 rounded border border-line-strong px-2 py-0.5 text-[11px] font-medium text-ink">
            Example output
          </span>
        </div>
        <div key={f.id} className="settle flex-1 p-4 md:p-6">
          <p className="font-mono text-[13px] text-ink-2">
            <span className="text-signal">›</span> {f.prompt}
          </p>
          <ul className="mt-4 space-y-2">
            {f.answer.map((line) => (
              <li key={line} className="num text-[15px] leading-relaxed text-ink">
                {line}
              </li>
            ))}
          </ul>
        </div>
        <p className="border-t border-line px-4 py-2.5 text-[12px] text-ink-3 md:px-6">
          Illustrative figures, not current market data or a recommendation.
        </p>
      </div>
    </div>
  );
}
