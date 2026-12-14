"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  Home,
  MessageCircle,
  User,
  Users,
} from "lucide-react";
import { MAIN_NAV } from "@/lib/constants/nav";
import { DemoBadge } from "@/components/shared/demo-badge";
import { PostJobButton } from "@/components/layout/post-job-button";
import { cn } from "@/lib/utils";

const icons = {
  home: Home,
  briefcase: Briefcase,
  users: Users,
  message: MessageCircle,
  user: User,
};

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-card-border bg-white/80 px-4 py-6 backdrop-blur md:flex">
      <Link href="/" className="group px-2">
        <p className="font-display text-2xl font-semibold tracking-tight text-foreground transition group-hover:text-accent">
          Neighborly
        </p>
        <p className="mt-1 text-xs text-muted">Local help, close to home</p>
      </Link>

      <div className="mt-4 px-2">
        <DemoBadge label="Mock frontend" />
      </div>

      <nav className="mt-8 flex flex-1 flex-col gap-1" aria-label="Main">
        {MAIN_NAV.map((item) => {
          const Icon = icons[item.icon];
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition",
                active
                  ? "bg-accent-soft text-accent"
                  : "text-muted hover:bg-accent-soft/50 hover:text-foreground",
              )}
            >
              <Icon className="h-4 w-4" aria-hidden />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-3 px-1">
        <PostJobButton className="w-full" />
        <div className="flex gap-2 px-1 text-xs text-muted">
          <Link href="/login" className="hover:text-accent">
            Log in
          </Link>
          <span aria-hidden>·</span>
          <Link href="/signup" className="hover:text-accent">
            Sign up
          </Link>
        </div>
      </div>
    </aside>
  );
}
