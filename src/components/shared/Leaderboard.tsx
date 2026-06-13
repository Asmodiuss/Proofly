import { Medal, TrendingUp } from "lucide-react";

const leaders = [
  { name: "Priya", score: "+3,420", badge: "Consistency" },
  { name: "Maya", score: "+2,880", badge: "Sharp odds" },
  { name: "Jordan", score: "+2,140", badge: "Streak" },
];

export function Leaderboard() {
  return (
    <section className="rounded-lg bg-white p-4 shadow-sm ring-1 ring-[#dfe7e2]">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-xs font-black uppercase text-[#f5a524]">Leaderboard</p>
          <h2 className="text-lg font-black">Top performers</h2>
        </div>
        <Medal className="h-6 w-6 text-[#f5b83b]" />
      </div>

      <div className="space-y-2">
        {leaders.map((leader, index) => (
          <div
            key={leader.name}
            className="flex items-center justify-between rounded-lg border border-[#dfe7e2] px-3 py-2"
          >
            <div className="flex items-center gap-3">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#14211f] text-sm font-black text-white">
                {index + 1}
              </span>
              <div>
                <p className="text-sm font-black">{leader.name}</p>
                <p className="text-xs font-bold text-[#63706c]">{leader.badge}</p>
              </div>
            </div>
            <span className="flex items-center gap-1 text-sm font-black text-[#19a974]">
              <TrendingUp className="h-4 w-4" />
              {leader.score}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
