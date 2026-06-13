"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  BadgeCheck,
  Check,
  Clock,
  Code2,
  Filter,
  Flame,
  Image as ImageIcon,
  Search,
  ShieldCheck,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { useMemo, useState } from "react";

type Contract = {
  id: string;
  creator: string;
  creatorHandle: string;
  subject: string;
  title: string;
  deadline: string;
  verification: "GitHub" | "Strava" | "Photo proof" | "Peer vote";
  yesPool: number;
  noPool: number;
  participants: number;
  streak: number;
  category: "Fitness" | "Shipping" | "Learning" | "Focus";
  proof: string;
  avatarClass: string;
};

const contracts: Contract[] = [
  {
    id: "workouts",
    creator: "Maya",
    creatorHandle: "@maya",
    subject: "Jordan",
    title: "Will Jordan complete 5 workouts before Sunday night?",
    deadline: "Sun, 8 PM",
    verification: "Strava",
    yesPool: 1880,
    noPool: 740,
    participants: 38,
    streak: 9,
    category: "Fitness",
    proof: "Auto-checks logged activities",
    avatarClass: "bg-[#3b82f6]",
  },
  {
    id: "mvp",
    creator: "Alex",
    creatorHandle: "@alexbuilds",
    subject: "Alex",
    title: "Will Alex merge the MVP dashboard by Friday?",
    deadline: "Fri, 11:59 PM",
    verification: "GitHub",
    yesPool: 1210,
    noPool: 1025,
    participants: 51,
    streak: 4,
    category: "Shipping",
    proof: "Requires merged pull request",
    avatarClass: "bg-[#14211f]",
  },
  {
    id: "deep-work",
    creator: "Sam",
    creatorHandle: "@sam",
    subject: "Priya",
    title: "Will Priya finish 8 focused study blocks this week?",
    deadline: "Sat, 6 PM",
    verification: "Peer vote",
    yesPool: 860,
    noPool: 510,
    participants: 27,
    streak: 12,
    category: "Learning",
    proof: "Three friends confirm timer logs",
    avatarClass: "bg-[#f5b83b]",
  },
];

const filters = ["Friends", "Trending", "Ending soon", "Mine"];

function VerificationIcon({ type }: { type: Contract["verification"] }) {
  if (type === "GitHub") return <Code2 className="h-4 w-4" />;
  if (type === "Photo proof") return <ImageIcon className="h-4 w-4" />;
  return <ShieldCheck className="h-4 w-4" />;
}

export function MarketFeed() {
  const [filter, setFilter] = useState(filters[0]);
  const [selected, setSelected] = useState<Record<string, "yes" | "no" | undefined>>({});
  const [stake, setStake] = useState<Record<string, number>>({});
  const [resolved, setResolved] = useState<string | null>(null);

  const volume = useMemo(
    () => contracts.reduce((sum, contract) => sum + contract.yesPool + contract.noPool, 0),
    [],
  );

  return (
    <div className="space-y-5">
      <div className="rounded-lg bg-white p-4 shadow-sm ring-1 ring-[#dfe7e2]">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-black uppercase text-[#19a974]">Live market</p>
            <h1 className="mt-1 text-2xl font-black text-[#14211f] sm:text-3xl">
              Friends betting on follow-through
            </h1>
          </div>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="rounded-lg bg-[#f7f9f7] px-3 py-2">
              <p className="text-xs font-bold text-[#63706c]">Volume</p>
              <p className="font-black">{volume.toLocaleString()} pts</p>
            </div>
            <div className="rounded-lg bg-[#f7f9f7] px-3 py-2">
              <p className="text-xs font-bold text-[#63706c]">Live</p>
              <p className="font-black">{contracts.length} markets</p>
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]">
          <label className="relative block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#87918d]" />
            <input
              className="h-11 w-full rounded-lg border border-[#dfe7e2] bg-[#f7f9f7] pl-10 pr-3 text-sm font-medium text-[#14211f] placeholder:text-[#87918d]"
              placeholder="Search friends, goals, or proof type"
            />
          </label>
          <button className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#14211f] px-4 text-sm font-black text-white transition hover:bg-[#24332f] active:scale-[0.98]">
            <Filter className="h-4 w-4" />
            Filters
          </button>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {filters.map((item) => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-black transition active:scale-95 ${
              filter === item
                ? "bg-[#14211f] text-white shadow-sm"
                : "bg-white text-[#63706c] ring-1 ring-[#dfe7e2] hover:text-[#14211f]"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {contracts.map((contract, index) => {
          const totalPool = contract.yesPool + contract.noPool;
          const yesPercent = Math.round((contract.yesPool / totalPool) * 100);
          const pick = selected[contract.id];
          const currentStake = stake[contract.id] ?? 100;

          return (
            <motion.article
              key={contract.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06, type: "spring", stiffness: 120, damping: 18 }}
              className="overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-[#dfe7e2]"
            >
              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 gap-3">
                    <div
                      className={`grid h-12 w-12 shrink-0 place-items-center rounded-lg text-sm font-black text-white ${contract.avatarClass}`}
                    >
                      {contract.subject.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#63706c]">
                        <span>{contract.creator}</span>
                        <span>{contract.creatorHandle}</span>
                        <span className="rounded-full bg-[#eef5f1] px-2 py-1 text-[#19a974]">
                          {contract.category}
                        </span>
                      </div>
                      <h2 className="mt-1 text-lg font-black leading-snug text-[#14211f]">
                        {contract.title}
                      </h2>
                    </div>
                  </div>
                  <motion.div
                    key={`${contract.id}-${yesPercent}`}
                    initial={{ scale: 0.92 }}
                    animate={{ scale: 1 }}
                    className="shrink-0 rounded-lg bg-[#e9fbf3] px-2.5 py-1.5 text-sm font-black text-[#08764e]"
                  >
                    {yesPercent}% Yes
                  </motion.div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2 text-xs font-bold text-[#63706c] sm:grid-cols-4">
                  <span className="flex min-h-9 items-center gap-1.5 rounded-lg bg-[#f7f9f7] px-2">
                    <Clock className="h-4 w-4 text-[#3b82f6]" />
                    {contract.deadline}
                  </span>
                  <span className="flex min-h-9 items-center gap-1.5 rounded-lg bg-[#f7f9f7] px-2">
                    <VerificationIcon type={contract.verification} />
                    {contract.verification}
                  </span>
                  <span className="flex min-h-9 items-center gap-1.5 rounded-lg bg-[#f7f9f7] px-2">
                    <Users className="h-4 w-4 text-[#7c5cff]" />
                    {contract.participants}
                  </span>
                  <span className="flex min-h-9 items-center gap-1.5 rounded-lg bg-[#f7f9f7] px-2">
                    <Flame className="h-4 w-4 text-[#f97373]" />
                    {contract.streak} day streak
                  </span>
                </div>

                <div className="mt-4">
                  <div className="mb-2 flex items-center justify-between text-xs font-bold text-[#63706c]">
                    <span>{contract.yesPool.toLocaleString()} Yes</span>
                    <span>{contract.noPool.toLocaleString()} No</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[#ffe7e7]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${yesPercent}%` }}
                      transition={{ type: "spring", stiffness: 80, damping: 18 }}
                      className="h-full rounded-full bg-[#19a974]"
                    />
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <motion.button
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setSelected((value) => ({ ...value, [contract.id]: "yes" }))}
                    className={`h-12 rounded-lg text-sm font-black transition ${
                      pick === "yes"
                        ? "bg-[#19a974] text-white shadow-lg shadow-emerald-200"
                        : "bg-[#e9fbf3] text-[#08764e] hover:bg-[#d6f7e9]"
                    }`}
                  >
                    Bet Yes
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setSelected((value) => ({ ...value, [contract.id]: "no" }))}
                    className={`h-12 rounded-lg text-sm font-black transition ${
                      pick === "no"
                        ? "bg-[#f97373] text-white shadow-lg shadow-rose-200"
                        : "bg-[#ffe7e7] text-[#b42323] hover:bg-[#ffd6d6]"
                    }`}
                  >
                    Bet No
                  </motion.button>
                </div>

                <AnimatePresence>
                  {pick && (
                    <motion.div
                      initial={{ opacity: 0, height: 0, y: 8 }}
                      animate={{ opacity: 1, height: "auto", y: 0 }}
                      exit={{ opacity: 0, height: 0, y: 8 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 rounded-lg border border-[#dfe7e2] bg-[#f7f9f7] p-3">
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <p className="text-xs font-bold text-[#63706c]">Stake</p>
                            <p className="text-lg font-black">{currentStake} pts on {pick.toUpperCase()}</p>
                          </div>
                          <button
                            onClick={() => setResolved(contract.id)}
                            className="flex h-10 items-center gap-2 rounded-lg bg-[#14211f] px-3 text-sm font-black text-white transition hover:bg-[#24332f] active:scale-[0.98]"
                          >
                            <Zap className="h-4 w-4 text-[#f5b83b]" />
                            Place
                          </button>
                        </div>
                        <input
                          aria-label="Stake amount"
                          type="range"
                          min="25"
                          max="500"
                          step="25"
                          value={currentStake}
                          onChange={(event) =>
                            setStake((value) => ({
                              ...value,
                              [contract.id]: Number(event.target.value),
                            }))
                          }
                          className="mt-3 w-full accent-[#19a974]"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-[#dfe7e2] bg-[#fbfcfb] px-4 py-3 text-xs font-bold text-[#63706c]">
                <span className="flex items-center gap-2">
                  <BadgeCheck className="h-4 w-4 text-[#3b82f6]" />
                  {contract.proof}
                </span>
                <span className="flex items-center gap-1 text-[#19a974]">
                  <TrendingUp className="h-4 w-4" />
                  Live
                </span>
              </div>

              <AnimatePresence>
                {resolved === contract.id && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 hidden"
                    onAnimationComplete={() => setResolved(null)}
                  />
                )}
              </AnimatePresence>
              <AnimatePresence>
                {resolved === contract.id && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.86, y: 16 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94, y: -8 }}
                    transition={{ type: "spring", stiffness: 170, damping: 17 }}
                    className="mx-4 mb-4 flex items-center gap-2 rounded-lg bg-[#14211f] px-3 py-2 text-sm font-black text-white"
                  >
                    <Check className="h-4 w-4 text-[#b7f2d9]" />
                    Order staged. Wire this to Supabase positions next.
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
