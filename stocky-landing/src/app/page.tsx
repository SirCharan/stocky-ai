import Link from "next/link";

const APP_URL = "https://llm.stockyai.xyz";
const BLOG_URL = "https://terminal.stockyai.xyz/blog";
const WHATSAPP_URL = "https://chat.whatsapp.com/E2iyS3SmHcj9zJq8tUyPxk";
const IMG = "/home-static/img";

// Published figures, shown exactly as stated; period and basis sit beside them.
const PROOF = [
  { value: "150%+", label: "Returns" },
  { value: "3.29", label: "Sharpe ratio" },
  { value: "72.9%", label: "Win rate" },
];

function Mark() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-signal"
      aria-hidden
    >
      <path d="M3 21l5.2-9.2c.9-1.6 2.6-1.4 2.8.4l.4 3.4c.2 1.6 1.9 1.9 2.8.5L21 3" />
    </svg>
  );
}

function Wordmark() {
  return (
    <span className="flex items-center gap-2">
      <Mark />
      <span className="font-display text-[24px] leading-none text-ink">
        Stocky
      </span>
    </span>
  );
}

function Button({ className = "" }: { className?: string }) {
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
    <header className="relative z-20">
      <nav className="mx-auto flex h-16 max-w-[80rem] items-center justify-between gap-3 px-4 md:h-20 md:px-10">
        <Link href="/" aria-label="Stocky home">
          <Wordmark />
        </Link>
        <div className="flex items-center gap-1 md:gap-2">
          <div className="hidden items-center md:flex">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                {...(l.external ? { target: "_blank", rel: "noopener" } : {})}
                className="rounded-md px-3 py-2 text-[14px] text-ink-2 transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            ))}
          </div>
          <Button className="ml-2 h-10 min-h-10 px-4 text-[14px]" />
          <details className="menu relative md:hidden">
            <summary
              aria-label="Menu"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md text-ink-2 hover:text-ink"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden
              >
                <path d="M2 6h14M2 12h14" />
              </svg>
            </summary>
            <div className="card absolute right-0 top-12 w-44 rounded-lg p-1.5">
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
    <section className="mx-auto max-w-[80rem] px-4 pt-10 md:px-10 md:pt-20">
      <h1 className="font-display max-w-[16ch] text-[clamp(3.25rem,7.4vw,6.75rem)] leading-[0.9] text-ink">
        Your AI desk for Indian markets.
      </h1>
      <div className="mt-6 flex flex-col gap-6 md:mt-8 md:flex-row md:items-center md:justify-between">
        <p className="max-w-[34ch] text-[17px] leading-snug text-ink-2 md:text-[19px]">
          Analysis, automation and Zerodha execution for NSE and BSE.
        </p>
        <div className="flex items-center gap-6">
          <Button />
          <a
            href="/terminal"
            className="text-[15px] text-ink-2 transition-colors hover:text-ink"
          >
            Explore Terminal <span aria-hidden>→</span>
          </a>
        </div>
      </div>

      {/* Real screen from Stocky Terminal; it runs past the fold and fades into the page. */}
      <div className="rise relative mt-10 md:mt-16">
        <div className="shot w-[190%] sm:w-[140%] md:w-full [mask-image:linear-gradient(to_bottom,#000_72%,transparent)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${IMG}/terminal-markets-2400.webp`}
            srcSet={`${IMG}/terminal-markets-1200.webp 1200w, ${IMG}/terminal-markets-2400.webp 2400w`}
            sizes="(min-width: 1280px) 1200px, (min-width: 768px) 100vw, 190vw"
            width={2400}
            height={1380}
            alt="Stocky Terminal markets view: NSE and BSE indices with prices, changes, 52-week position and 7-day sparklines"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}

function Proof() {
  return (
    <section
      aria-label="Track record"
      className="mx-auto max-w-[80rem] px-4 pb-24 pt-8 md:px-10 md:pb-40"
    >
      <div className="grid grid-cols-3 gap-4 md:gap-10">
        {PROOF.map((m) => (
          <div key={m.label} className="border-t border-line pt-5">
            <p className="num font-display text-[clamp(2.5rem,9vw,8.5rem)] leading-[0.9] text-ink">
              {m.value}
            </p>
            <p className="mt-3 text-[13px] text-ink-3 md:text-[15px]">
              {m.label}
            </p>
          </div>
        ))}
      </div>
      <p className="mt-10 text-[13px] leading-relaxed text-ink-3 md:text-[14px]">
        <span className="num">₹15L to ₹37.62L</span>, June 2025 to February
        2026. Past results do not predict future results.
      </p>
    </section>
  );
}

type Door = {
  pos?: string;
  href: string;
  name: string;
  line: string;
  src: string;
  srcSet: string;
  w: number;
  h: number;
  alt: string;
  external?: boolean;
};

function DoorCard({
  d,
  className = "",
  big = false,
}: {
  d: Door;
  className?: string;
  big?: boolean;
}) {
  return (
    <a
      href={d.href}
      {...(d.external ? { target: "_blank", rel: "noopener" } : {})}
      className={`group flex flex-col overflow-hidden rounded-[14px] border border-line bg-surface transition-colors hover:border-line-strong ${className}`}
    >
      <div className="relative min-h-0 flex-1 overflow-hidden border-b border-line">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={d.src}
          srcSet={d.srcSet}
          sizes={
            big
              ? "(min-width: 1024px) 760px, 100vw"
              : "(min-width: 1024px) 440px, 100vw"
          }
          width={d.w}
          height={d.h}
          alt={d.alt}
          loading="lazy"
          className={`h-full w-full object-cover ${d.pos ?? "object-left-top"}`}
        />
      </div>
      <div className="flex items-baseline justify-between gap-4 px-5 py-4 md:px-6 md:py-5">
        <span className="font-display text-[28px] leading-none text-ink md:text-[32px]">
          {d.name}
        </span>
        <span className="text-right text-[14px] text-ink-2">
          {d.line}{" "}
          <span
            aria-hidden
            className="text-ink-3 transition-colors group-hover:text-signal"
          >
            →
          </span>
        </span>
      </div>
    </a>
  );
}

const DOORS: Door[] = [
  {
    href: "/terminal",
    name: "Terminal",
    line: "Every market, one screen.",
    src: `${IMG}/terminal-map-1600.webp`,
    srcSet: `${IMG}/terminal-map-800.webp 800w, ${IMG}/terminal-map-1600.webp 1600w`,
    w: 1600,
    h: 1161,
    alt: "Stocky Terminal map: shipping routes, ports, exchanges and live news around India",
  },
  {
    href: "/signals",
    pos: "object-[center_35%]",
    name: "Signals",
    line: "Trade calls from AI agents.",
    src: `${IMG}/signals-performance-1400.webp`,
    srcSet: `${IMG}/signals-performance-700.webp 700w, ${IMG}/signals-performance-1400.webp 1400w`,
    w: 1400,
    h: 1066,
    alt: "Stocky Signals performance chart since August 2026",
  },
  {
    href: APP_URL,
    name: "Stocky AI",
    line: "Ask about any stock.",
    src: `${IMG}/stocky-ai-overview-800.webp`,
    srcSet: `${IMG}/stocky-ai-overview-800.webp 800w`,
    w: 800,
    h: 410,
    alt: "Stocky AI chat answering a market overview question with index cards",
    external: true,
  },
];

function Products() {
  return (
    <section
      aria-labelledby="products"
      className="mx-auto max-w-[80rem] px-4 pb-24 md:px-10 md:pb-40"
    >
      <h2
        id="products"
        className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.9] text-ink"
      >
        Three ways in.
      </h2>
      <div className="mt-10 grid gap-4 md:mt-14 lg:h-[760px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:grid-rows-2 lg:gap-5">
        <DoorCard d={DOORS[0]} big className="lg:row-span-2" />
        <DoorCard d={DOORS[1]} />
        <DoorCard d={DOORS[2]} />
      </div>
    </section>
  );
}

function Close() {
  return (
    <section className="mx-auto max-w-[80rem] px-4 md:px-10">
      <div className="border-t border-line py-24 md:py-36">
        <h2 className="font-display max-w-[14ch] text-[clamp(3rem,7vw,6.5rem)] leading-[0.9] text-ink">
          Built for those who move first.
        </h2>
        <div className="mt-10 flex items-center gap-6">
          <Button />
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener"
            className="text-[15px] text-ink-2 transition-colors hover:text-ink"
          >
            Join WhatsApp <span aria-hidden>→</span>
          </a>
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
    {
      href: "https://charandeepkapoor.com",
      label: "By Charandeep Kapoor",
      external: true,
    },
  ];
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[80rem] flex-col gap-5 px-4 py-8 md:flex-row md:items-center md:justify-between md:px-10">
        <div className="flex items-center gap-4">
          <Link href="/" aria-label="Stocky home">
            <Wordmark />
          </Link>
          <span className="text-[12px] text-ink-3">
            Not affiliated with Zerodha.
          </span>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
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
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main className="overflow-x-clip">
        <Hero />
        <Proof />
        <Products />
        <Close />
      </main>
      <Footer />
    </>
  );
}
