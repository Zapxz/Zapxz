"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, MessageCircle, ImageIcon } from "lucide-react";
import { getProfile } from "@/lib/mock/data";
import { useDemo } from "@/lib/mock/demo-store";
import { RelativeTime } from "@/components/shared/relative-time";
import { UserAvatar } from "@/components/shared/user-avatar";
import { Button } from "@/components/ui/button";
import { Card, CardBody } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { Post } from "@/types/neighborly";
import { cn } from "@/lib/utils";

export function PostCard({ post }: { post: Post }) {
  const { comments, likesByPost, toggleLike, addComment, currentUserId } =
    useDemo();
  const author = getProfile(post.authorId);
  const likes = likesByPost[post.id] ?? [];
  const liked = likes.includes(currentUserId);
  const postComments = comments.filter((c) => c.postId === post.id);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");

  if (!author) return null;

  return (
    <Card>
      <CardBody className="space-y-4">
        <div className="flex items-start gap-3">
          <Link href={`/profile/${author.id}`}>
            <UserAvatar name={author.displayName} hue={author.avatarHue} />
          </Link>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <Link
                href={`/profile/${author.id}`}
                className="font-semibold text-foreground hover:text-accent"
              >
                {author.displayName}
              </Link>
              <RelativeTime date={post.createdAt} className="text-xs text-muted" />
            </div>
            <p className="text-sm text-muted">
              {author.neighborhood}, {author.city}
            </p>
          </div>
        </div>

        <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-foreground">
          {post.body}
        </p>

        {post.imageLabel ? (
          <div className="flex aspect-[16/9] items-end rounded-xl bg-gradient-to-br from-accent-soft via-white to-[#e8eef2] p-4">
            <div className="inline-flex items-center gap-2 rounded-lg bg-white/80 px-3 py-1.5 text-sm text-muted shadow-sm">
              <ImageIcon className="h-4 w-4" aria-hidden />
              {post.imageLabel}
            </div>
          </div>
        ) : null}

        <div className="flex items-center gap-2 border-t border-card-border pt-3">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className={cn(liked && "text-accent")}
            onClick={() => toggleLike(post.id)}
            aria-pressed={liked}
          >
            <Heart
              className={cn("h-4 w-4", liked && "fill-accent text-accent")}
            />
            {likes.length}
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setOpen((v) => !v)}
          >
            <MessageCircle className="h-4 w-4" />
            {postComments.length}
          </Button>
        </div>

        {open ? (
          <div className="space-y-3 border-t border-card-border pt-3">
            {postComments.length === 0 ? (
              <p className="text-sm text-muted">No comments yet.</p>
            ) : (
              <ul className="space-y-3">
                {postComments.map((c) => {
                  const cAuthor = getProfile(c.authorId);
                  if (!cAuthor) return null;
                  return (
                    <li key={c.id} className="flex gap-2">
                      <UserAvatar
                        name={cAuthor.displayName}
                        hue={cAuthor.avatarHue}
                        size="sm"
                      />
                      <div className="rounded-xl bg-background px-3 py-2 text-sm">
                        <p className="font-medium">{cAuthor.displayName}</p>
                        <p className="text-muted">{c.body}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
            <form
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                addComment(post.id, draft);
                setDraft("");
              }}
            >
              <Input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Write a comment…"
                aria-label="Comment"
              />
              <Button type="submit" size="sm">
                Reply
              </Button>
            </form>
          </div>
        ) : null}
      </CardBody>
    </Card>
  );
}
