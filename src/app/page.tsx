import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Camera,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Code2,
  Dumbbell,
  Flame,
  ListChecks,
  ShieldCheck,
  Target,
  Users,
  Vote,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

type Market = {
  who: string;
  initials: string;
  category: "fitness" | "coding" | "habits";
  yes: number;
  change: number;
  volume: string;
  closes: string;
  title: string;
};

const categories: Record<Market["category"], { label: string; icon: LucideIcon }> = {
  fitness: { label: "Fitness", icon: Dumbbell },
  coding: { label: "Coding", icon: Code2 },
  habits: { label: "Habits", icon: Target },
};

const markets: Market[] = [
  {
    who: "Maya",
    initials: "MR",
    category: "fitness",
    yes: 64,
    change: 6,
    volume: "2.4k",
    closes: "2d",
    title: "Maya completes 5 gym sessions this week",
  },
  {
    who: "Dev",
    initials: "DK",
    category: "coding",
    yes: 32,
    change: -9,
    volume: "1.9k",
    closes: "4d",
    title: "Dev solves 30 coding problems by Sunday",
  },
  {
    who: "Lena",
    initials: "LP",
    category: "habits",
    yes: 88,
    change: 4,
    volume: "3.1k",
    closes: "1d",
    title: "Lena hits a 14-day no-sugar streak",
  },
  {
    who: "You",
    initials: "YOU",
    category: "coding",
    yes: 71,
    change: 12,
    volume: "1.2k",
    closes: "3d",
    title: "Ship the Proofly MVP by Friday at 6 PM",
  },
];

const chartSeries = [38, 42, 40, 47, 52, 49, 55, 53, 58, 56, 61, 60, 64];

const problemCards = [
  {
    title: "It is invisible",
    text: "Nobody sees the goal slipping at 11 PM, so nobody can help catch it.",
    color: "bg-[#ff5a6a]",
  },
  {
    title: "It is free to quit",
    text: "A checkbox costs nothing to ignore. A position your friends backed feels different.",
    color: "bg-[#f5b83b]",
  },
  {
    title: "It is too solo",
    text: "Motivation behaves like a group sport, but most tools make you play alone.",
    color: "bg-[#15b87b]",
  },
];

const steps = [
  {
    number: "01",
    title: "List the goal",
    text: "Make it measurable with a deadline, a subject, and the proof required to settle it.",
    icon: Target,
  },
  {
    number: "02",
    title: "Friends price it",
    text: "Your circle backs Yes or No with virtual points, turning belief into visible accountability.",
    icon: ArrowUpRight,
  },
  {
    number: "03",
    title: "It settles",
    text: "Proof resolves the contract. Correct backers win points, and the achiever builds reputation.",
    icon: Check,
  },
];

const verificationMethods = [
  { title: "GitHub", text: "Merged pull requests and commits since the contract opened.", icon: Code2 },
  { title: "Strava", text: "Workout activity, distance, and timestamps from connected fitness logs.", icon: Activity },
  { title: "Todoist", text: "Tasks marked complete before the deadline.", icon: ListChecks },
  { title: "Photo proof", text: "Timestamped evidence for offline habits and real-world goals.", icon: Camera },
  { title: "Peer vote", text: "Trusted friends confirm completion when automation cannot.", icon: Vote },
];

const mechanismCards = [
  {
    title: "Virtual points first",
    text: "Proofly proves the behavior loop without real-money risk or payment complexity.",
    icon: Zap,
  },
  {
    title: "Proof before payout",
    text: "Every market declares its resolution method before anyone backs an outcome.",
    icon: ShieldCheck,
  },
  {
    title: "Social commitment loop",
    text: "Friends become part of the follow-through system without turning productivity into homework.",
    icon: Users,
  },
  {
    title: "No real money risk",
    text: "The MVP is built around reputation, points, and friendly accountability.",
    icon: CheckCircle2,
  },
];

export default function IndexPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#070a0d] text-[#f8fafc]">
      <style>{`
        @keyframes ticker {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        @keyframes draw {
          from { stroke-dashoffset: 1200; }
          to { stroke-dashoffset: 0; }
        }

        .ticker-track {
          animation: ticker 30s linear infinite;
        }

        .chart-line {
          animation: draw 1.2s ease-out forwards;
        }

        @media (prefers-reduced-motion: reduce) {
          .ticker-track,
          .chart-line {
            animation: none;
          }
        }
      `}</style>

      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070a0d]/88 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 md:px-6">
          <Link href="/" className="flex min-w-0 items-center gap-2.5">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#15b87b] text-sm font-black text-white shadow-[0_0_26px_rgba(21,184,123,0.45)]">
              P
            </span>
            <span className="truncate text-lg font-black">Proofly</span>
          </Link>

          <nav className="hidden items-center gap-5 md:flex">
            <a href="#how" className="text-sm font-bold text-[#9aa7b5] transition hover:text-white">
              How it works
            </a>
            <a href="#proof" className="text-sm font-bold text-[#9aa7b5] transition hover:text-white">
              Why it works
            </a>
          </nav>

          <Link
            href="/app"
            className="flex h-10 shrink-0 items-center gap-2 rounded-lg bg-[#15b87b] px-3 text-sm font-black text-white transition hover:bg-[#18c986] active:scale-[0.98] sm:px-4"
          >
            Open app
            <ArrowRight className="hidden h-4 w-4 sm:block" />
          </Link>
        </div>
      </header>

      <section className="border-b border-white/10 bg-[#0d1218] py-2.5">
        <div className="flex w-max ticker-track">
          {[...markets, ...markets, ...markets, ...markets].map((market, index) => {
            const isUp = market.change >= 0;
            const MoveIcon = isUp ? ArrowUpRight : ArrowDownRight;

            return (
              <span
                key={`${market.title}-${index}`}
                className="inline-flex items-center gap-2 whitespace-nowrap px-3 text-xs font-semibold text-[#9aa7b5] sm:px-5 sm:text-sm"
              >
                <span className="font-bold text-white">{market.who}</span>
                <span className={`font-black ${isUp ? "text-[#32d99b]" : "text-[#ff6b7a]"}`}>
                  {market.yes} yes
                </span>
                <span className={`inline-flex items-center text-xs font-black ${isUp ? "text-[#32d99b]" : "text-[#ff6b7a]"}`}>
                  <MoveIcon className="h-3 w-3" />
                  {Math.abs(market.change)}
                </span>
                <span className="text-[#4d5a66]">/</span>
              </span>
            );
          })}
        </div>
      </section>

      <section className="relative border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(21,184,123,0.22),transparent_32%),linear-gradient(180deg,#0d1218_0%,#070a0d_72%)]" />
        <div className="relative mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-20">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#1e8f67]/45 bg-[#0f2a22] px-3 py-1.5 text-xs font-bold text-[#7cf4bd] sm:text-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#15b87b]" />
                The accountability exchange
              </span>
              <h1 className="mt-5 max-w-2xl text-4xl font-black leading-[0.98] sm:text-6xl md:text-7xl">
                Your goals, now a <span className="text-[#32d99b]">market.</span>
              </h1>
              <p className="mt-5 max-w-xl text-base font-medium leading-7 text-[#a9b3be] sm:text-lg sm:leading-8">
                Proofly turns personal goals into prediction markets. Friends back Yes or No on your follow-through, so an intention you might quietly drop becomes a public position you actually keep.
              </p>
              <div className="mt-7 grid gap-3 sm:flex">
                <Link
                  href="/app"
                  className="flex h-12 items-center justify-center gap-2 rounded-lg bg-[#15b87b] px-6 text-base font-black text-white shadow-[0_18px_38px_-20px_rgba(21,184,123,0.9)] transition hover:bg-[#18c986] active:scale-[0.98]"
                >
                  Open the exchange
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <a
                  href="#how"
                  className="flex h-12 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] px-6 text-base font-bold text-white transition hover:bg-white/[0.08] active:scale-[0.98]"
                >
                  See how it works
                </a>
              </div>
              <p className="mt-5 flex max-w-full items-start gap-2 text-sm font-semibold leading-6 text-[#7d8a99]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#32d99b]" />
                Virtual points only / no real money / friendly stakes
              </p>
            </div>

            <div className="w-full min-w-0 rounded-lg border border-white/12 bg-[#0e141b]/92 p-4 shadow-[0_24px_70px_-34px_rgba(0,0,0,0.9)] backdrop-blur md:p-5">
              <div className="mb-4 flex items-center gap-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.06] text-xs font-black text-[#c7d0da]">
                  MR
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-black text-white">Maya R.</p>
                  <p className="truncate text-xs font-semibold text-[#7d8a99]">Fitness / closes in 2 days</p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#1e8f67]/35 bg-[#0f2a22] px-2.5 py-1 text-xs font-black text-[#7cf4bd]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#15b87b]" />
                  LIVE
                </span>
              </div>

              <p className="mb-4 text-base font-black leading-snug text-white sm:text-lg">
                Maya completes 5 gym sessions this week
              </p>
              <div className="mb-2 flex flex-wrap items-end gap-2">
                <span className="text-4xl font-black text-[#32d99b]">64%</span>
                <span className="pb-1 text-sm font-semibold text-[#7d8a99]">chance / Yes</span>
                <span className="inline-flex items-center pb-1 text-sm font-black text-[#32d99b]">
                  <ArrowUpRight className="h-4 w-4" />
                  6 today
                </span>
              </div>

              <Chart series={chartSeries} color="#15b87b" gridColor="#26313d" dotStroke="#0e141b" />

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-[#15b87b] px-3 py-3 text-center text-sm font-black text-white">
                  Yes 64 pts
                </div>
                <div className="rounded-lg border border-[#5f2530] bg-[#2b1117] px-3 py-3 text-center text-sm font-black text-[#ff8a96]">
                  No 36 pts
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-[#0a0f14] px-4 py-14 md:px-6 md:py-16">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-black uppercase text-[#32d99b]">The problem</p>
          <h2 className="mt-2 max-w-3xl text-3xl font-black leading-tight text-white md:text-5xl">
            Productivity apps track intentions, not outcomes.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#a9b3be] sm:text-lg sm:leading-8">
            A to-do list never knew or cared whether you finished. Streaks die in private. Nothing is at stake. The goals that need accountability most are exactly the ones nothing holds you to.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {problemCards.map((card) => (
              <article
                key={card.title}
                className="rounded-lg border border-white/10 bg-[#0e141b] p-5 shadow-[0_18px_42px_-32px_rgba(0,0,0,0.9)] transition hover:-translate-y-0.5 hover:border-white/18"
              >
                <div className={`mb-4 h-2 w-2 rounded-full ${card.color}`} />
                <h3 className="text-lg font-black text-white">{card.title}</h3>
                <p className="mt-2 leading-7 text-[#a9b3be]">{card.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="px-4 py-14 md:px-6 md:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-8 max-w-3xl text-left sm:text-center">
            <p className="text-sm font-black uppercase text-[#32d99b]">The insight</p>
            <h2 className="mt-2 text-3xl font-black leading-tight text-white md:text-5xl">
              People keep the promises a crowd can see.
            </h2>
            <p className="mt-4 text-base leading-7 text-[#a9b3be] sm:text-lg sm:leading-8">
              Prediction markets turn scattered opinions into clear prices. Proofly points that machinery at your own behavior, using friendly points instead of real money.
            </p>
          </div>

          <div className="overflow-hidden rounded-lg border border-white/10 bg-[#0e141b]">
            <div className="grid md:grid-cols-3">
              {steps.map((step, index) => (
                <article
                  key={step.number}
                  className={`p-5 sm:p-6 ${index === 0 ? "" : "border-t border-white/10 md:border-l md:border-t-0"}`}
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="grid h-10 w-10 place-items-center rounded-lg border border-[#1e8f67]/35 bg-[#0f2a22] text-[#7cf4bd]">
                      <step.icon className="h-5 w-5" />
                    </div>
                    <span className="text-2xl font-black text-white/10">{step.number}</span>
                  </div>
                  <h3 className="text-lg font-black text-white">{step.title}</h3>
                  <p className="mt-2 leading-7 text-[#a9b3be]">{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-14 md:px-6 md:pb-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="text-2xl font-black text-white">Live markets</h2>
            <Link href="/app" className="flex shrink-0 items-center gap-1 text-sm font-black text-[#32d99b]">
              Open app
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="overflow-hidden rounded-lg border border-white/10 bg-[#0e141b]">
            {markets.map((market, index) => {
              const category = categories[market.category];
              const isUp = market.change >= 0;

              return (
                <article
                  key={market.title}
                  className={`grid grid-cols-[auto_minmax(0,1fr)] gap-3 p-4 sm:grid-cols-[auto_minmax(0,1fr)_auto_auto_auto] sm:items-center ${
                    index === 0 ? "" : "border-t border-white/10"
                  }`}
                >
                  <div className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/[0.06] text-xs font-black text-[#c7d0da]">
                    {market.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold leading-snug text-white sm:truncate">{market.title}</p>
                    <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-[#7d8a99]">
                      <span className="inline-flex items-center gap-1">
                        <category.icon className="h-3 w-3" />
                        {category.label}
                      </span>
                      <span>/</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {market.closes}
                      </span>
                      <span>/</span>
                      <span>{market.volume} pts volume</span>
                    </p>
                  </div>
                  <div className={`col-span-2 text-left text-lg font-black sm:col-span-1 sm:text-right ${isUp ? "text-[#32d99b]" : "text-[#ff6b7a]"}`}>
                    {market.yes}%
                  </div>
                  <span className="rounded-lg border border-[#1e8f67]/35 bg-[#0f2a22] px-3 py-2 text-center text-sm font-black text-[#7cf4bd]">
                    Yes {market.yes}
                  </span>
                  <span className="rounded-lg border border-[#5f2530] bg-[#2b1117] px-3 py-2 text-center text-sm font-black text-[#ff8a96]">
                    No {100 - market.yes}
                  </span>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#0a0f14] px-4 py-14 md:px-6 md:py-16">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-black uppercase text-[#32d99b]">The difference</p>
          <h2 className="mt-2 text-3xl font-black leading-tight text-white md:text-5xl">Provable, not honor-system.</h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#a9b3be] sm:text-lg sm:leading-8">
            A market is only as good as how it settles. Every goal picks a verification method up front, so payouts are earned, not argued over.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {verificationMethods.map((method) => (
              <article
                key={method.title}
                className="rounded-lg border border-white/10 bg-[#0e141b] p-4 shadow-[0_18px_42px_-32px_rgba(0,0,0,0.9)] transition hover:-translate-y-0.5 hover:border-white/18"
              >
                <div className="mb-4 grid h-10 w-10 place-items-center rounded-lg border border-[#1e8f67]/35 bg-[#0f2a22] text-[#7cf4bd]">
                  <method.icon className="h-5 w-5" />
                </div>
                <h3 className="font-black text-white">{method.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#a9b3be]">{method.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="proof" className="px-4 py-14 md:px-6 md:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {mechanismCards.map((card) => (
              <article key={card.title} className="rounded-lg border border-white/10 bg-[#0e141b] p-5 shadow-[0_18px_42px_-32px_rgba(0,0,0,0.9)]">
                <card.icon className="h-7 w-7 text-[#32d99b]" />
                <h3 className="mt-5 text-xl font-black text-white">{card.title}</h3>
                <p className="mt-2 leading-7 text-[#a9b3be]">{card.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-14 md:px-6 md:pb-16">
        <div className="mx-auto max-w-6xl">
          <div className="overflow-hidden rounded-lg border border-white/10 bg-[#0e141b] px-5 py-12 text-center text-white shadow-[0_24px_70px_-42px_rgba(0,0,0,0.95)] md:px-8">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#1e8f67]/35 bg-[#0f2a22] px-3 py-1.5 text-sm font-bold text-[#7cf4bd]">
              <Flame className="h-4 w-4 text-[#f5b83b]" />
              Start with virtual points
            </span>
            <h2 className="mx-auto max-w-2xl text-3xl font-black leading-tight md:text-5xl">
              Make this the week you actually finish.
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-8 text-[#a9b3be]">
              List your first goal, let your friends price it, and put your follow-through somewhere everyone can see.
            </p>
            <Link
              href="/app"
              className="mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#15b87b] px-6 text-base font-black text-white shadow-[0_18px_38px_-20px_rgba(21,184,123,0.9)] transition hover:bg-[#18c986] active:scale-[0.98] sm:w-auto"
            >
              Try the prototype
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>

          <footer className="mt-8 flex flex-col gap-3 text-sm font-semibold text-[#7d8a99] sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 flex-wrap items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#15b87b] text-xs font-black text-white">
                P
              </span>
              <span className="font-black text-white">Proofly</span>
              <span>/ the accountability exchange</span>
            </div>
            <span>Virtual points only / built with Next.js + Supabase</span>
          </footer>
        </div>
      </section>
    </main>
  );
}

function Chart({
  series,
  color,
  gridColor,
  dotStroke,
}: {
  series: number[];
  color: string;
  gridColor: string;
  dotStroke: string;
}) {
  const width = 560;
  const height = 150;
  const pad = 8;
  const x = (index: number) => pad + (index / (series.length - 1)) * (width - 2 * pad);
  const y = (value: number) => pad + (1 - value / 100) * (height - 2 * pad);
  const line = series.map((value, index) => `${x(index).toFixed(1)},${y(value).toFixed(1)}`).join(" ");
  const last = series[series.length - 1];

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="block h-auto w-full overflow-visible">
      <line
        x1={pad}
        x2={width - pad}
        y1={y(50)}
        y2={y(50)}
        stroke={gridColor}
        strokeWidth={1}
        strokeDasharray="3 4"
      />
      <polygon points={`${pad},${height - pad} ${line} ${width - pad},${height - pad}`} fill={color} opacity={0.14} />
      <polyline
        points={line}
        fill="none"
        stroke={color}
        strokeWidth={2.4}
        strokeLinejoin="round"
        strokeLinecap="round"
        strokeDasharray="1200"
        className="chart-line"
      />
      <circle cx={x(series.length - 1)} cy={y(last)} r={4.5} fill={color} stroke={dotStroke} strokeWidth={2} />
    </svg>
  );
}
