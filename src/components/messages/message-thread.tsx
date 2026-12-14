"use client";

import { useEffect, useRef, useState } from "react";
import { format } from "date-fns";
import { conversations, getJob, getProfile } from "@/lib/mock/data";
import { useDemo } from "@/lib/mock/demo-store";
import { UserAvatar } from "@/components/shared/user-avatar";
import { DemoBadge } from "@/components/shared/demo-badge";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function MessageThread({ conversationId }: { conversationId: string }) {
  const { currentUserId, messages, sendMessage } = useDemo();
  const conv = conversations.find((c) => c.id === conversationId);
  const [draft, setDraft] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  const thread = messages
    .filter((m) => m.conversationId === conversationId)
    .sort(
      (a, b) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    );

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [thread.length]);

  if (!conv) {
    return (
      <EmptyState
        title="Conversation not found"
        description="This demo thread doesn’t exist."
      />
    );
  }

  const otherId = conv.memberIds.find((id) => id !== currentUserId);
  const other = otherId ? getProfile(otherId) : undefined;
  const job = conv.jobId ? getJob(conv.jobId) : null;

  return (
    <div className="flex h-[min(70dvh,36rem)] flex-col overflow-hidden rounded-[var(--radius-card)] border border-card-border bg-white shadow-[var(--shadow-soft)]">
      <div className="flex items-center justify-between gap-3 border-b border-card-border px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          {other ? (
            <UserAvatar name={other.displayName} hue={other.avatarHue} />
          ) : null}
          <div className="min-w-0">
            <p className="truncate font-semibold">
              {other?.displayName ?? "Neighbor"}
            </p>
            <p className="truncate text-xs text-muted">
              {job ? `About: ${job.title}` : "Direct message"}
            </p>
          </div>
        </div>
        <DemoBadge label="Not realtime" />
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto bg-[linear-gradient(180deg,#f7faf8,transparent)] px-4 py-4">
        {thread.map((m) => {
          const mine = m.senderId === currentUserId;
          const sender = getProfile(m.senderId);
          return (
            <div
              key={m.id}
              className={cn("flex gap-2", mine ? "justify-end" : "justify-start")}
            >
              {!mine && sender ? (
                <UserAvatar
                  name={sender.displayName}
                  hue={sender.avatarHue}
                  size="sm"
                />
              ) : null}
              <div
                className={cn(
                  "max-w-[80%] rounded-2xl px-3.5 py-2 text-sm shadow-sm",
                  mine
                    ? "rounded-br-md bg-accent text-white"
                    : "rounded-bl-md bg-white text-foreground border border-card-border",
                )}
              >
                <p>{m.body}</p>
                <p
                  className={cn(
                    "mt-1 text-[10px]",
                    mine ? "text-white/70" : "text-muted",
                  )}
                >
                  {format(new Date(m.createdAt), "MMM d · h:mm a")}
                </p>
              </div>
            </div>
          );
        })}
        <div ref={endRef} />
      </div>

      <form
        className="flex gap-2 border-t border-card-border p-3"
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(conversationId, draft);
          setDraft("");
        }}
      >
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Write a demo message…"
          aria-label="Message"
        />
        <Button type="submit">Send</Button>
      </form>
    </div>
  );
}
