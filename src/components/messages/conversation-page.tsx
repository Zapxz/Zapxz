"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ConversationList } from "@/components/messages/conversation-list";
import { MessageThread } from "@/components/messages/message-thread";
import { DemoBadge } from "@/components/shared/demo-badge";

export function ConversationPageView({
  conversationId,
}: {
  conversationId: string;
}) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            href="/messages"
            className="mb-2 inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-accent lg:hidden"
          >
            <ArrowLeft className="h-4 w-4" />
            Inbox
          </Link>
          <div className="flex items-center gap-2">
            <h1 className="font-display text-3xl text-foreground">Messages</h1>
            <DemoBadge label="Demo chat" />
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[20rem_1fr]">
        <div className="hidden lg:block">
          <ConversationList />
        </div>
        <MessageThread conversationId={conversationId} />
      </div>
    </div>
  );
}
