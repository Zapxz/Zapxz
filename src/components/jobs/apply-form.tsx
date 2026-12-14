"use client";

import { useState } from "react";
import { useDemo } from "@/lib/mock/demo-store";
import { applyFormSchema } from "@/lib/validations/job";
import { Button } from "@/components/ui/button";
import { FieldError, Label, Textarea } from "@/components/ui/input";
import { DemoBadge } from "@/components/shared/demo-badge";

export function ApplyForm({ jobId }: { jobId: string }) {
  const { applyToJob, hasApplied } = useDemo();
  const [error, setError] = useState<string | null>(null);
  const already = hasApplied(jobId);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const message = String(form.get("message") ?? "");
    const parsed = applyFormSchema.safeParse({ message });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Invalid message");
      return;
    }
    const result = applyToJob(jobId, parsed.data.message);
    if (!result.ok) {
      setError(result.error ?? "Could not apply");
      return;
    }
    setError(null);
    e.currentTarget.reset();
  }

  if (already) {
    return (
      <div className="rounded-xl border border-accent/20 bg-accent-soft px-4 py-3 text-sm text-accent-hover">
        <div className="mb-1 flex items-center gap-2">
          <span className="font-semibold">Interest recorded</span>
          <DemoBadge />
        </div>
        You’ve already shown interest in this job for this demo session.
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3" noValidate>
      <div className="flex items-center justify-between gap-2">
        <Label htmlFor="apply-message">Show interest</Label>
        <DemoBadge />
      </div>
      <Textarea
        id="apply-message"
        name="message"
        placeholder="Introduce yourself and share availability…"
      />
      <FieldError>{error}</FieldError>
      <Button type="submit">Send interest</Button>
    </form>
  );
}
