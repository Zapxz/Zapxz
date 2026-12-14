"use client";

import { Search } from "lucide-react";
import { JOB_CATEGORIES } from "@/lib/constants/categories";
import { NEIGHBORHOODS } from "@/lib/mock/data";
import { Input, Label, Select } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { Job } from "@/types/neighborly";

export interface JobFilterState {
  q: string;
  category: string;
  neighborhood: string;
  budget: string;
}

export function JobFilters({
  value,
  onChange,
  resultCount,
}: {
  value: JobFilterState;
  onChange: (next: JobFilterState) => void;
  resultCount: number;
}) {
  return (
    <div className="space-y-4 rounded-[var(--radius-card)] border border-card-border bg-white p-4 shadow-[var(--shadow-soft)] md:p-5">
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
          aria-hidden
        />
        <Input
          className="pl-10"
          placeholder="Search jobs by title or description"
          value={value.q}
          onChange={(e) => onChange({ ...value, q: e.target.value })}
          aria-label="Search jobs"
        />
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div>
          <Label htmlFor="filter-category">Category</Label>
          <Select
            id="filter-category"
            value={value.category}
            onChange={(e) => onChange({ ...value, category: e.target.value })}
          >
            <option value="">All categories</option>
            {JOB_CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <Label htmlFor="filter-neighborhood">Neighborhood</Label>
          <Select
            id="filter-neighborhood"
            value={value.neighborhood}
            onChange={(e) =>
              onChange({ ...value, neighborhood: e.target.value })
            }
          >
            <option value="">All areas</option>
            {NEIGHBORHOODS.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <Label htmlFor="filter-budget">Budget</Label>
          <Select
            id="filter-budget"
            value={value.budget}
            onChange={(e) => onChange({ ...value, budget: e.target.value })}
          >
            <option value="">Any budget</option>
            <option value="0-50">Under $50</option>
            <option value="50-100">$50 – $100</option>
            <option value="100+">$100+</option>
            <option value="negotiable">Negotiable</option>
          </Select>
        </div>
      </div>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted">
          {resultCount} job{resultCount === 1 ? "" : "s"} match
        </p>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() =>
            onChange({ q: "", category: "", neighborhood: "", budget: "" })
          }
        >
          Clear filters
        </Button>
      </div>
    </div>
  );
}

export function filterJobs(jobs: Job[], filters: JobFilterState): Job[] {
  const q = filters.q.trim().toLowerCase();
  return jobs.filter((job) => {
    if (job.status === "cancelled") return false;
    if (q) {
      const hay = `${job.title} ${job.description}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (filters.category && job.categoryId !== filters.category) return false;
    if (filters.neighborhood && job.neighborhood !== filters.neighborhood)
      return false;
    if (filters.budget === "negotiable") {
      if (job.budgetType !== "negotiable") return false;
    } else if (filters.budget) {
      const cents = job.budgetCents;
      if (cents == null) return false;
      const dollars = cents / 100;
      if (filters.budget === "0-50" && !(dollars < 50)) return false;
      if (filters.budget === "50-100" && !(dollars >= 50 && dollars <= 100))
        return false;
      if (filters.budget === "100+" && !(dollars > 100)) return false;
    }
    return true;
  });
}
