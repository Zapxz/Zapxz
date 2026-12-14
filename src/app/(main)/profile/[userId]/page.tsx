import { Suspense } from "react";
import { PublicProfile } from "@/components/profile/public-profile";
import { profiles } from "@/lib/mock/data";

export function generateStaticParams() {
  return profiles.map((p) => ({ userId: p.id }));
}

async function PublicProfileLoader({
  params,
}: {
  params: Promise<{ userId: string }>;
}) {
  const { userId } = await params;
  return <PublicProfile userId={userId} />;
}

export default function PublicProfilePage(
  props: PageProps<"/profile/[userId]">,
) {
  return (
    <Suspense
      fallback={
        <div className="h-48 animate-soft-pulse rounded-[var(--radius-card)] bg-card-border/40" />
      }
    >
      <PublicProfileLoader params={props.params} />
    </Suspense>
  );
}
