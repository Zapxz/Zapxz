"use client";

import { PostCard } from "@/components/community/post-card";
import { PostComposer } from "@/components/community/post-composer";
import { DemoBadge } from "@/components/shared/demo-badge";
import { EmptyState } from "@/components/shared/empty-state";
import { useDemo } from "@/lib/mock/demo-store";

export default function CommunityPage() {
  const { posts } = useDemo();

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <div className="mb-2 flex items-center gap-2">
          <h1 className="font-display text-3xl text-foreground">Community</h1>
          <DemoBadge />
        </div>
        <p className="text-muted">
          Local updates, lost pets, freebies, and block notes. Likes and
          comments work in this demo session only.
        </p>
      </div>

      <PostComposer />

      {posts.length === 0 ? (
        <EmptyState
          title="Quiet for now"
          description="Be the first to share something with neighbors."
        />
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
