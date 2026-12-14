"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { JOB_CATEGORIES } from "@/lib/constants/categories";
import { NEIGHBORHOODS } from "@/lib/mock/data";
import { useDemo } from "@/lib/mock/demo-store";
import { jobFormSchema } from "@/lib/validations/job";
import { Button } from "@/components/ui/button";
import { Card, CardBody, CardFooter } from "@/components/ui/card";
import {
  FieldError,
  Input,
  Label,
  Select,
  Textarea,
} from "@/components/ui/input";
import { DemoBadge } from "@/components/shared/demo-badge";

type Errors = Partial<Record<string, string>>;

export function JobForm() {
  const router = useRouter();
  const { addJob, pushToast } = useDemo();
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const raw = {
      title: String(form.get("title") ?? ""),
      description: String(form.get("description") ?? ""),
      categoryId: String(form.get("categoryId") ?? ""),
      budgetType: String(form.get("budgetType") ?? "fixed"),
      budgetDollars: String(form.get("budgetDollars") ?? ""),
      neighborhood: String(form.get("neighborhood") ?? ""),
      city: String(form.get("city") ?? ""),
      photoNote: String(form.get("photoNote") ?? ""),
    };

    const parsed = jobFormSchema.safeParse(raw);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      pushToast("Please fix the highlighted fields.", "error");
      return;
    }

    setErrors({});
    setSubmitting(true);
    const data = parsed.data;
    const budgetCents =
      data.budgetType === "negotiable"
        ? null
        : Math.round(Number(data.budgetDollars) * 100);

    const job = addJob({
      title: data.title,
      description: data.description,
      categoryId: data.categoryId,
      budgetCents,
      budgetType: data.budgetType,
      neighborhood: data.neighborhood,
      city: data.city,
      scheduledFor: null,
      photoLabels: data.photoNote ? [data.photoNote] : undefined,
    });

    router.push(`/jobs/${job.id}`);
  }

  return (
    <Card>
      <form onSubmit={onSubmit} noValidate>
        <CardBody className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-muted">
              Approximate location only — no exact street addresses.
            </p>
            <DemoBadge />
          </div>

          <div>
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              name="title"
              placeholder="e.g. Help assembling IKEA bookshelf"
              aria-invalid={!!errors.title}
            />
            <FieldError>{errors.title}</FieldError>
          </div>

          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              name="description"
              placeholder="What needs doing, timing, tools, and anything a neighbor should know."
              aria-invalid={!!errors.description}
            />
            <FieldError>{errors.description}</FieldError>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="categoryId">Category</Label>
              <Select id="categoryId" name="categoryId" defaultValue="">
                <option value="" disabled>
                  Select a category
                </option>
                {JOB_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </Select>
              <FieldError>{errors.categoryId}</FieldError>
            </div>
            <div>
              <Label htmlFor="budgetType">Budget type</Label>
              <Select id="budgetType" name="budgetType" defaultValue="fixed">
                <option value="fixed">Fixed estimate</option>
                <option value="hourly">Hourly estimate</option>
                <option value="negotiable">Negotiable</option>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="budgetDollars">Budget amount (USD)</Label>
            <Input
              id="budgetDollars"
              name="budgetDollars"
              inputMode="decimal"
              placeholder="Leave blank if negotiable"
            />
            <FieldError>{errors.budgetDollars}</FieldError>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="neighborhood">Neighborhood / area</Label>
              <Input
                id="neighborhood"
                name="neighborhood"
                list="neighborhoods"
                placeholder="e.g. Riverside"
              />
              <datalist id="neighborhoods">
                {NEIGHBORHOODS.map((n) => (
                  <option key={n} value={n} />
                ))}
              </datalist>
              <FieldError>{errors.neighborhood}</FieldError>
            </div>
            <div>
              <Label htmlFor="city">City</Label>
              <Input id="city" name="city" defaultValue="Boulder" />
              <FieldError>{errors.city}</FieldError>
            </div>
          </div>

          <div>
            <Label htmlFor="photoNote">Optional photo note</Label>
            <Input
              id="photoNote"
              name="photoNote"
              placeholder="Describe a photo you’d upload (demo — no upload yet)"
            />
            <p className="mt-1.5 text-xs text-muted">
              Real photo upload arrives with Supabase Storage later.
            </p>
          </div>
        </CardBody>
        <CardFooter className="flex justify-end gap-3">
          <Button
            type="button"
            variant="secondary"
            onClick={() => router.back()}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={submitting}>
            {submitting ? "Posting…" : "Post job"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
