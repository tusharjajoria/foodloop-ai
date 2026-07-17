import Link from "next/link";
import { BarChart3, Home, Settings, UserRound, Utensils } from "lucide-react";
import { Logo } from "@/components/brand/logo";

const items = [
  { label: "Home", href: "/customer", icon: Home },
  { label: "Food", href: "/food/paneer-thali", icon: Utensils },
  { label: "Dashboard", href: "/restaurant", icon: BarChart3 },
  { label: "Profile", href: "/profile", icon: UserRound },
  { label: "Settings", href: "/settings", icon: Settings }
];

export function Sidebar() {
  return (
    <aside className="hidden min-h-screen w-72 border-r bg-background/90 p-6 lg:block">
      <Logo />
      <nav className="mt-10 grid gap-2">
        {items.map((item) => (
          <Link key={item.href} href={item.href} className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground">
            <item.icon className="h-4 w-4" />
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
