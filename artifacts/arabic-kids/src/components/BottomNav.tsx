import { Link, useLocation } from "wouter";
import { Home, BookOpen, AlignJustify, MessageSquare, Trophy } from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/lessons", label: "Lessons", icon: BookOpen },
  { href: "/alphabet", label: "Alphabet", icon: AlignJustify },
  { href: "/words", label: "Words", icon: MessageSquare },
  { href: "/stats", label: "Progress", icon: Trophy },
];

export function BottomNav() {
  const [location] = useLocation();

  return (
    <nav className="fixed bottom-0 inset-x-0 z-30 bg-background/95 backdrop-blur border-t border-border">
      <div className="flex items-stretch max-w-2xl mx-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = item.href === "/" ? location === "/" : location.startsWith(item.href);
          return (
            <Link key={item.href} href={item.href} className="flex-1">
              <button
                className={`w-full flex flex-col items-center gap-0.5 py-2.5 transition-all ${
                  active ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <div className={`p-1.5 rounded-xl transition-all ${active ? "bg-primary/10" : ""}`}>
                  <Icon size={20} strokeWidth={active ? 2.5 : 1.8} />
                </div>
                <span className={`text-[10px] font-bold leading-none ${active ? "text-primary" : ""}`}>{item.label}</span>
              </button>
            </Link>
          );
        })}
      </div>
      <div className="h-safe-area-bottom" />
    </nav>
  );
}
