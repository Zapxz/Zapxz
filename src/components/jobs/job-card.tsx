import Link from "next/link";
import { categoryById } from "@/lib/constants/categories";
import { getProfile } from "@/lib/mock/data";
import { formatBudget } from "@/lib/utils";
import { NeighborhoodBadge } from "@/components/shared/neighborhood-badge";
import { UserAvatar } from "@/components/shared/user-avatar";
import { Card, CardBody } from "@/components/ui/card";
import type { Job } from "@/types/neighborly";
import { RelativeTime } from "@/components/shared/relative-time";

export function JobCard({ job }: { job: Job }) {
  const category = categoryById(job.categoryId);
  const poster = getProfile(job.posterId);

  return (
    <Link href={`/jobs/${job.id}`} className="block transition hover:-translate-y-0.5">
      <Card className="h-full overflow-hidden">
        <CardBody className="space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-accent">
                {category?.label ?? "Job"}
              </p>
              <h3 className="mt-1 font-display text-lg leading-snug text-foreground">
                {job.title}
              </h3>
            </div>
            <span className="shrink-0 rounded-lg bg-accent-soft px-2.5 py-1 text-sm font-semibold text-accent">
              {formatBudget(job.budgetCents, job.budgetType)}
            </span>
          </div>
          <p className="line-clamp-2 text-sm text-muted">{job.description}</p>
          <div className="flex items-center justify-between gap-3 pt-1">
            <NeighborhoodBadge
              neighborhood={job.neighborhood}
              city={job.city}
            />
            <RelativeTime date={job.createdAt} className="text-xs text-muted" />
          </div>
          {poster ? (
            <div className="flex items-center gap-2 border-t border-card-border pt-3">
              <UserAvatar name={poster.displayName} hue={poster.avatarHue} size="sm" />
              <span className="text-sm text-muted">{poster.displayName}</span>
              {job.status !== "open" ? (
                <span className="ml-auto rounded-md bg-background px-2 py-0.5 text-xs capitalize text-muted">
                  {job.status}
                </span>
              ) : null}
            </div>
          ) : null}
        </CardBody>
      </Card>
    </Link>
  );
}
