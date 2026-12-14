"use client";

import { useMemo, useState } from "react";
import { JobCard } from "@/components/jobs/job-card";
import {
  filterJobs,
  JobFilters,
  type JobFilterState,
} from "@/components/jobs/job-filters";
import { EmptyState } from "@/components/shared/empty-state";
import { DemoBadge } from "@/components/shared/demo-badge";
import { PostJobButton } from "@/components/layout/post-job-button";
import { useDemo } from "@/lib/mock/demo-store";

export default function JobsPage() {
  const { jobs } = useDemo();
  const [filters, setFilters] = useState<JobFilterState>({
    q: "",
    category: "",
    neighborhood: "",
    budget: "",
  });

  const filtered = useMemo(() => filterJobs(jobs, filters), [jobs, filters]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <h1 className="font-display text-3xl text-foreground">Find Jobs</h1>
            <DemoBadge />
          </div>
          <p className="text-muted">
            Search and filter realistic demo listings. Exact addresses stay off
            the board.
          </p>
        </div>
        <PostJobButton />
      </div>

      <JobFilters
        value={filters}
        onChange={setFilters}
        resultCount={filtered.length}
      />

      {filtered.length === 0 ? (
        <EmptyState
          title="No jobs match"
          description="Try clearing a filter or posting a job for your neighborhood."
          action={<PostJobButton />}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {filtered.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
}
