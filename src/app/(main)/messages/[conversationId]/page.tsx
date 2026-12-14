import { Suspense } from "react";
import { ConversationPageView } from "@/components/messages/conversation-page";
import { conversations } from "@/lib/mock/data";

export function generateStaticParams() {
  return conversations.map((c) => ({ conversationId: c.id }));
}

async function ConversationLoader({
  params,
}: {
  params: Promise<{ conversationId: string }>;
}) {
  const { conversationId } = await params;
  return <ConversationPageView conversationId={conversationId} />;
}

export default function ConversationPage(
  props: PageProps<"/messages/[conversationId]">,
) {
  return (
    <Suspense
      fallback={
        <div className="h-64 animate-soft-pulse rounded-[var(--radius-card)] bg-card-border/40" />
      }
    >
      <ConversationLoader params={props.params} />
    </Suspense>
  );
}
