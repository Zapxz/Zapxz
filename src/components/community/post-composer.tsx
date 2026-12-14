"use client";

import { useState } from "react";
import { useDemo } from "@/lib/mock/demo-store";
import { getProfile } from "@/lib/mock/data";
import { postFormSchema } from "@/lib/validations/job";
import { UserAvatar } from "@/components/shared/user-avatar";
import { DemoBadge } from "@/components/shared/demo-badge";
import { Button } from "@/components/ui/button";
import { Card, CardBody } from "@/components/ui/card";
import { FieldError, Input, Textarea } from "@/components/ui/input";

export function PostComposer() {
  const { addPost, currentUserId, pushToast } = useDemo();
  const me = getProfile(currentUserId);
  const [error, setError] = useState<string | null>(null);

  if (!me) return null;

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const raw = {
      body: String(form.get("body") ?? ""),
      imageLabel: String(form.get("imageLabel") ?? "") || undefined,
    };
    const parsed = postFormSchema.safeParse(raw);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Invalid post");
      pushToast("Couldn’t publish — check your post.", "error");
      return;
    }
    setError(null);
    addPost(parsed.data.body, parsed.data.imageLabel?.trim() || null);
    e.currentTarget.reset();
  }

  return (
    <Card>
      <CardBody>
        <form onSubmit={onSubmit} className="space-y-3" noValidate>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <UserAvatar name={me.displayName} hue={me.avatarHue} />
              <div>
                <p className="font-semibold">{me.displayName}</p>
                <p className="text-xs text-muted">Share with neighbors</p>
              </div>
            </div>
            <DemoBadge />
          </div>
          <Textarea
            name="body"
            placeholder="What’s happening on your block?"
            className="min-h-24"
          />
          <Input
            name="imageLabel"
            placeholder="Optional photo caption (demo — no upload)"
          />
          <FieldError>{error}</FieldError>
          <div className="flex justify-end">
            <Button type="submit">Post</Button>
          </div>
        </form>
      </CardBody>
    </Card>
  );
}
