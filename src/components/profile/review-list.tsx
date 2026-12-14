import { getJob, getProfile, reviews } from "@/lib/mock/data";
import { EmptyState } from "@/components/shared/empty-state";
import { RelativeTime } from "@/components/shared/relative-time";
import { UserAvatar } from "@/components/shared/user-avatar";
import { Card, CardBody } from "@/components/ui/card";

export function ReviewList({ userId }: { userId: string }) {
  const mine = reviews.filter((r) => r.revieweeId === userId);

  if (!mine.length) {
    return (
      <EmptyState
        title="No reviews yet"
        description="Neighborly only shows reviews after real completed jobs — nothing invented here."
      />
    );
  }

  return (
    <ul className="space-y-3">
      {mine.map((review) => {
        const reviewer = getProfile(review.reviewerId);
        const job = getJob(review.jobId);
        if (!reviewer) return null;
        return (
          <li key={review.id}>
            <Card>
              <CardBody className="space-y-3">
                <div className="flex items-start gap-3">
                  <UserAvatar
                    name={reviewer.displayName}
                    hue={reviewer.avatarHue}
                    size="sm"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-semibold">{reviewer.displayName}</p>
                      <RelativeTime
                        date={review.createdAt}
                        className="text-xs text-muted"
                      />
                    </div>
                    <p className="text-sm text-accent" aria-label={`${review.rating} of 5`}>
                      {"★".repeat(review.rating)}
                      <span className="text-card-border">
                        {"★".repeat(5 - review.rating)}
                      </span>
                    </p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-foreground">
                  {review.body}
                </p>
                {job ? (
                  <p className="text-xs text-muted">After job: {job.title}</p>
                ) : null}
              </CardBody>
            </Card>
          </li>
        );
      })}
    </ul>
  );
}
