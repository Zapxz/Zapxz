"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import { ApplyForm } from "@/components/jobs/apply-form";
import { DemoBadge } from "@/components/shared/demo-badge";
import { NeighborhoodBadge } from "@/components/shared/neighborhood-badge";
import { RelativeTime } from "@/components/shared/relative-time";
import { UserAvatar } from "@/components/shared/user-avatar";
import { Card, CardBody } from "@/components/ui/card";
import { categoryById } from "@/lib/constants/categories";
import { getProfile } from "@/lib/mock/data";
import { useDemo } from "@/lib/mock/demo-store";
import { formatBudget } from "@/lib/utils";

export function JobDetail({ id }: { id: string }) {
  const { jobs } = useDemo();
  const job = jobs.find((j) => j.id === id);
  if (!job) notFound();

  const poster = getProfile(job.posterId);
  const category = categoryById(job.categoryId);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">
            {category?.label ?? "Job"}
          </p>
          <DemoBadge />
          <span className="rounded-md bg-background px-2 py-0.5 text-xs capitalize text-muted">
            {job.status}
          </span>
        </div>
        <h1 className="font-display text-3xl text-foreground md:text-4xl">
          {job.title}
        </h1>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
          <NeighborhoodBadge
            neighborhood={job.neighborhood}
            city={job.city}
          />
          <span className="inline-flex items-center gap-1">
            Posted <RelativeTime date={job.createdAt} />
          </span>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-[1.4fr_0.8fr]">
        <Card>
          <CardBody className="space-y-5">
            <div>
              <h2 className="font-semibold text-foreground">Description</h2>
              <p className="mt-2 whitespace-pre-wrap text-[15px] leading-relaxed text-muted">
                {job.description}
              </p>
            </div>
            {job.scheduledFor ? (
              <div>
                <h2 className="font-semibold text-foreground">Timing</h2>
                <p className="mt-1 text-sm text-muted">
                  Around{" "}
                  {format(new Date(job.scheduledFor), "EEE, MMM d · h:mm a")}
                </p>
              </div>
            ) : null}
            {job.photoLabels?.length ? (
              <div>
                <h2 className="font-semibold text-foreground">Photos</h2>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {job.photoLabels.map((label) => (
                    <div
                      key={label}
                      className="flex aspect-video items-end rounded-xl bg-gradient-to-br from-accent-soft to-[#e8eef2] p-3 text-sm text-muted"
                    >
                      {label}
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
            {job.status === "open" ? <ApplyForm jobId={job.id} /> : null}
          </CardBody>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardBody className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                Budget estimate
              </p>
              <p className="font-display text-3xl text-accent">
                {formatBudget(job.budgetCents, job.budgetType)}
              </p>
              <p className="text-xs text-muted">
                Estimates only — Neighborly doesn’t handle payments in MVP.
              </p>
            </CardBody>
          </Card>

          {poster ? (
            <Card>
              <CardBody className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                  Posted by
                </p>
                <Link
                  href={`/profile/${poster.id}`}
                  className="flex items-center gap-3 rounded-xl transition hover:bg-accent-soft/50"
                >
                  <UserAvatar
                    name={poster.displayName}
                    hue={poster.avatarHue}
                  />
                  <div>
                    <p className="font-semibold">{poster.displayName}</p>
                    <NeighborhoodBadge neighborhood={poster.neighborhood} />
                  </div>
                </Link>
                {poster.bio ? (
                  <p className="text-sm text-muted line-clamp-3">{poster.bio}</p>
                ) : null}
              </CardBody>
            </Card>
          ) : null}
        </div>
      </div>
    </div>
  );
}
