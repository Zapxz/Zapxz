"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  Home,
  MessageCircle,
  Plus,
  User,
  Users,
} from "lucide-react";
import { MAIN_NAV, POST_JOB_HREF } from "@/lib/constants/nav";
import { cn } from "@/lib/utils";

const icons = {
  home: Home,
  briefcase: Briefcase,
  users: Users,
  message: MessageCircle,
  user: User,
};

export function MobileTopBar() {
  return (
    <header className="sticky top-0 z-40 flex items-center justify-between border-b border-card-border bg-white/90 px-4 py-3 backdrop-blur md:hidden">
      <Link href="/" className="font-display text-xl font-semibold text-foreground">
        Neighborly
      </Link>
      <Link
        href={POST_JOB_HREF}
        className="inline-flex h-9 items-center gap-1.5 rounded-full bg-accent px-3 text-sm font-semibold text-white"
      >
        <Plus className="h-4 w-4" aria-hidden />
        Post
      </Link>
    </header>
  );
}

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-card-border bg-white/95 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur md:hidden"
      aria-label="Mobile"
    >
      <ul className="grid grid-cols-5 gap-1">
        {MAIN_NAV.map((item) => {
          const Icon = icons[item.icon];
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-xl px-1 py-2 text-[11px] font-medium",
                  active ? "text-accent" : "text-muted",
                )}
              >
                <Icon className="h-5 w-5" aria-hidden />
                <span className="truncate">{item.label.split(" ")[0]}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
