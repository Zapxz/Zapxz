"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { conversations, getJob, getProfile } from "@/lib/mock/data";
import { useDemo } from "@/lib/mock/demo-store";
import { RelativeTime } from "@/components/shared/relative-time";
import { UserAvatar } from "@/components/shared/user-avatar";
import { DemoBadge } from "@/components/shared/demo-badge";
import { cn } from "@/lib/utils";

export function ConversationList() {
  const pathname = usePathname();
  const { currentUserId, messages } = useDemo();

  const mine = conversations.filter((c) =>
    c.memberIds.includes(currentUserId),
  );

  return (
    <div className="overflow-hidden rounded-[var(--radius-card)] border border-card-border bg-white shadow-[var(--shadow-soft)]">
      <div className="flex items-center justify-between border-b border-card-border px-4 py-3">
        <h2 className="font-semibold">Inbox</h2>
        <DemoBadge label="Demo chats" />
      </div>
      <ul>
        {mine.map((conv) => {
          const otherId = conv.memberIds.find((id) => id !== currentUserId);
          const other = otherId ? getProfile(otherId) : undefined;
          const thread = messages
            .filter((m) => m.conversationId === conv.id)
            .sort(
              (a, b) =>
                new Date(b.createdAt).getTime() -
                new Date(a.createdAt).getTime(),
            );
          const last = thread[0];
          const job = conv.jobId ? getJob(conv.jobId) : null;
          const href = `/messages/${conv.id}`;
          const active = pathname === href;
          if (!other) return null;
          return (
            <li key={conv.id} className="border-b border-card-border last:border-0">
              <Link
                href={href}
                className={cn(
                  "flex gap-3 px-4 py-3 transition hover:bg-accent-soft/40",
                  active && "bg-accent-soft/70",
                )}
              >
                <UserAvatar name={other.displayName} hue={other.avatarHue} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="truncate font-semibold">{other.displayName}</p>
                    {last ? (
                      <RelativeTime
                        date={last.createdAt}
                        className="shrink-0 text-[11px] text-muted"
                      />
                    ) : null}
                  </div>
                  {job ? (
                    <p className="truncate text-xs text-accent">Re: {job.title}</p>
                  ) : (
                    <p className="truncate text-xs text-muted">Neighbor chat</p>
                  )}
                  <p className="mt-0.5 truncate text-sm text-muted">
                    {last?.body ?? "No messages yet"}
                  </p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
