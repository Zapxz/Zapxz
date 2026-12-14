"use client";

import Link from "next/link";
import { JobCard } from "@/components/jobs/job-card";
import { ProfileHeader } from "@/components/profile/profile-header";
import { ReviewList } from "@/components/profile/review-list";
import { EmptyState } from "@/components/shared/empty-state";
import { Card, CardBody } from "@/components/ui/card";
import { CURRENT_USER_ID, getProfile, reviews } from "@/lib/mock/data";
import { useDemo } from "@/lib/mock/demo-store";

export default function OwnProfilePage() {
  const { jobs } = useDemo();
  const profile = getProfile(CURRENT_USER_ID);
  const reviewCount = reviews.filter(
    (r) => r.revieweeId === CURRENT_USER_ID,
  ).length;
  const completed = jobs.filter(
    (j) =>
      j.status === "completed" &&
      (j.posterId === CURRENT_USER_ID ||
        j.assignedWorkerId === CURRENT_USER_ID),
  );

  if (!profile) {
    return (
      <EmptyState
        title="Profile missing"
        description="Demo user could not be loaded."
      />
    );
  }

  return (
    <div className="space-y-8">
      <ProfileHeader userId={CURRENT_USER_ID} reviewCount={reviewCount} />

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
        <div className="flex items-end justify-between gap-3">
          <h2 className="font-display text-2xl">Completed jobs</h2>
          <p className="text-xs text-muted">Only real demo completions shown</p>
        </div>
        {completed.length ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {completed.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No completed jobs yet"
            description="When jobs finish, they’ll show up here — we don’t invent counts."
          />
        )}
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-2xl">Reviews</h2>
        <ReviewList userId={CURRENT_USER_ID} />
      </section>

      <Card>
        <CardBody className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-semibold">Demo session</p>
            <p className="text-sm text-muted">
              You’re browsing as {profile.displayName}. Auth is mocked.
            </p>
          </div>
          <div className="flex gap-3 text-sm font-semibold">
            <Link href="/login" className="text-accent hover:underline">
              Log in
            </Link>
            <Link href="/signup" className="text-accent hover:underline">
              Sign up
            </Link>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
