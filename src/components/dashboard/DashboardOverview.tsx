import { CalendarCheck, Coins, Flame, Target, TrendingUp } from "lucide-react";

const activeBets = [
  { label: "Workout week", side: "Yes", amount: "250 pts", status: "72% implied" },
  { label: "Ship MVP", side: "No", amount: "100 pts", status: "46% implied" },
  { label: "Study blocks", side: "Yes", amount: "175 pts", status: "63% implied" },
];

const tasks = [
  { label: "Run 5K", progress: "3 of 5", color: "bg-[#19a974]" },
  { label: "Code sprint", progress: "2 PRs", color: "bg-[#3b82f6]" },
  { label: "Read", progress: "84 pages", color: "bg-[#f5b83b]" },
];

export function DashboardOverview() {
  return (
    <div className="space-y-5">
      <section className="rounded-lg bg-[#14211f] p-4 text-white shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-[#b7f2d9]">Wallet</p>
            <p className="mt-1 text-3xl font-black">12,450</p>
          </div>
          <div className="grid h-12 w-12 place-items-center rounded-lg bg-white/10">
            <Coins className="h-6 w-6 text-[#f5b83b]" />
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          <div className="rounded-lg bg-white/10 px-2 py-2">
            <Flame className="h-4 w-4 text-[#f97373]" />
            <p className="mt-1 text-sm font-black">14</p>
            <p className="text-xs text-white/70">streak</p>
          </div>
          <div className="rounded-lg bg-white/10 px-2 py-2">
            <Target className="h-4 w-4 text-[#b7f2d9]" />
            <p className="mt-1 text-sm font-black">8</p>
            <p className="text-xs text-white/70">goals</p>
          </div>
          <div className="rounded-lg bg-white/10 px-2 py-2">
            <TrendingUp className="h-4 w-4 text-[#90c2ff]" />
            <p className="mt-1 text-sm font-black">+18%</p>
            <p className="text-xs text-white/70">week</p>
          </div>
        </div>
      </section>

      <section className="rounded-lg bg-white p-4 shadow-sm ring-1 ring-[#dfe7e2]">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-black">Active positions</h2>
          <span className="rounded-full bg-[#eef5f1] px-2 py-1 text-xs font-black text-[#19a974]">
            6 live
          </span>
        </div>
        <div className="space-y-2">
          {activeBets.map((bet) => (
            <div
              key={bet.label}
              className="grid grid-cols-[1fr_auto] gap-2 rounded-lg border border-[#dfe7e2] px-3 py-2"
            >
              <div>
                <p className="text-sm font-black">{bet.label}</p>
                <p className="text-xs font-bold text-[#63706c]">{bet.status}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-black">{bet.side}</p>
                <p className="text-xs font-bold text-[#63706c]">{bet.amount}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-lg bg-white p-4 shadow-sm ring-1 ring-[#dfe7e2]">
        <div className="mb-3 flex items-center gap-2">
          <CalendarCheck className="h-5 w-5 text-[#3b82f6]" />
          <h2 className="font-black">Today</h2>
        </div>
        <div className="space-y-3">
          {tasks.map((task) => (
            <div key={task.label}>
              <div className="mb-1 flex items-center justify-between text-sm">
                <span className="font-black">{task.label}</span>
                <span className="font-bold text-[#63706c]">{task.progress}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-[#edf2ef]">
                <div className={`h-full w-2/3 rounded-full ${task.color}`} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
