import { BarChart3, Home, Plus, Trophy, UserRound } from "lucide-react";

const items = [
  { label: "Home", href: "#dashboard", icon: Home },
  { label: "Market", href: "#market", icon: BarChart3 },
  { label: "Create", href: "#create", icon: Plus },
  { label: "Leaders", href: "#leaders", icon: Trophy },
  { label: "Profile", href: "#dashboard", icon: UserRound },
];

export function BottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-[#dfe7e2] bg-white/95 px-2 py-2 shadow-[0_-8px_28px_rgba(20,33,31,0.08)] backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-5 gap-1">
        {items.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="flex h-14 flex-col items-center justify-center gap-1 rounded-lg text-[11px] font-black text-[#63706c] transition hover:bg-[#f7f9f7] hover:text-[#14211f] active:scale-95"
          >
            <item.icon className="h-5 w-5" />
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
