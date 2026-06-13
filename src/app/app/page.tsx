import { ContractCreationFlow } from "@/components/contracts/ContractCreationFlow";
import { DashboardOverview } from "@/components/dashboard/DashboardOverview";
import { MarketFeed } from "@/components/market/MarketFeed";
import { BottomNav } from "@/components/shared/BottomNav";
import { Leaderboard } from "@/components/shared/Leaderboard";
import { Activity, Plus, Trophy } from "lucide-react";
import Link from "next/link";

const navItems = [
  { label: "Dashboard", icon: Activity },
  { label: "Create", icon: Plus },
  { label: "Leaders", icon: Trophy },
];

export default function ProductApp() {
  return (
    <main className="min-h-screen pb-24 md:pb-8">
      <header className="sticky top-0 z-30 border-b border-[#dfe7e2] bg-[#f7f9f7]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
          <Link className="flex items-center gap-3" href="/">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#14211f] text-lg font-black text-white">
              P
            </span>
            <span>
              <span className="block text-base font-black leading-5">Proofly</span>
              <span className="block text-xs font-medium text-[#63706c]">Productivity markets</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={`#${item.label.toLowerCase()}`}
                className="flex h-10 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-[#4d5c57] transition hover:bg-white hover:text-[#14211f]"
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-black shadow-sm ring-1 ring-[#dfe7e2]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#19a974]" />
            12,450 pts
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-5 px-4 py-5 md:grid-cols-[360px_minmax(0,1fr)] md:px-6 lg:grid-cols-[360px_minmax(0,1fr)_320px]">
        <aside id="dashboard" className="space-y-5 md:sticky md:top-20 md:self-start">
          <DashboardOverview />
        </aside>

        <section id="market" className="min-w-0">
          <MarketFeed />
        </section>

        <aside className="space-y-5 lg:sticky lg:top-20 lg:self-start">
          <section id="create">
            <ContractCreationFlow />
          </section>
          <section id="leaders">
            <Leaderboard />
          </section>
        </aside>
      </div>

      <BottomNav />
    </main>
  );
}
