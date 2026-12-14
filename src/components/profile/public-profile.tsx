"use client";

import { notFound } from "next/navigation";
import { JobCard } from "@/components/jobs/job-card";
import { ProfileHeader } from "@/components/profile/profile-header";
import { ReviewList } from "@/components/profile/review-list";
import { EmptyState } from "@/components/shared/empty-state";
import { getProfile, reviews } from "@/lib/mock/data";
import { useDemo } from "@/lib/mock/demo-store";

export function PublicProfile({ userId }: { userId: string }) {
  const { jobs } = useDemo();
  const profile = getProfile(userId);
  if (!profile) notFound();

  const reviewCount = reviews.filter(
    (r) => r.revieweeId === profile.id,
  ).length;
  const completed = jobs.filter(
    (j) =>
      j.status === "completed" &&
      (j.posterId === profile.id || j.assignedWorkerId === profile.id),
  );

  return (
    <div className="space-y-8">
      <ProfileHeader userId={profile.id} reviewCount={reviewCount} />

      <section className="space-y-3">
        <h2 className="font-display text-2xl">Services</h2>
        {profile.services.length ? (
          <div className="flex flex-wrap gap-2">
            {profile.services.map((service) => (
              <span
                key={service}
                className="rounded-xl border border-card-border bg-white px-3 py-1.5 text-sm font-medium shadow-sm"
              >
                {service}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted">No services listed.</p>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-2xl">Completed jobs</h2>
        {completed.length ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {completed.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No completed jobs yet"
            description="This neighbor doesn’t have completed demo jobs on record."
          />
        )}
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-2xl">Reviews</h2>
        <ReviewList userId={profile.id} />
      </section>
    </div>
  );
}
