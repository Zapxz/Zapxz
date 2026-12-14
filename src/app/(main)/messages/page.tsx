import { ConversationList } from "@/components/messages/conversation-list";
import { EmptyState } from "@/components/shared/empty-state";
import { DemoBadge } from "@/components/shared/demo-badge";

export const metadata = {
  title: "Messages",
};

export default function MessagesPage() {
  return (
    <div className="space-y-6">
      <div>
        <div className="mb-2 flex items-center gap-2">
          <h1 className="font-display text-3xl text-foreground">Messages</h1>
          <DemoBadge label="Demo inbox" />
        </div>
        <p className="text-muted">
          Conversation list and chat threads use canned demo data — not
          realtime Supabase yet.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[20rem_1fr]">
        <ConversationList />
        <EmptyState
          title="Pick a conversation"
          description="Select a thread from the inbox to read and send demo messages."
          className="hidden lg:flex lg:flex-col lg:justify-center"
        />
      </div>
    </div>
  );
}
