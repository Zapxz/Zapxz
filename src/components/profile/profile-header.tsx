import { getProfile } from "@/lib/mock/data";
import { NeighborhoodBadge } from "@/components/shared/neighborhood-badge";
import { UserAvatar } from "@/components/shared/user-avatar";
import { DemoBadge } from "@/components/shared/demo-badge";
import { Card, CardBody } from "@/components/ui/card";

export function ProfileHeader({
  userId,
  reviewCount,
}: {
  userId: string;
  reviewCount: number;
}) {
  const profile = getProfile(userId);
  if (!profile) return null;

  return (
    <Card className="overflow-hidden">
      <div className="h-20 bg-[linear-gradient(120deg,#1f6b4a_0%,#3d8f6e_45%,#c9ddd2_100%)]" />
      <CardBody className="space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <UserAvatar
              name={profile.displayName}
              hue={profile.avatarHue}
              size="lg"
              className="-mt-12 ring-4 ring-white"
            />
            <div className="pt-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-3xl text-foreground">
                  {profile.displayName}
                </h1>
                <DemoBadge />
              </div>
              <NeighborhoodBadge
                neighborhood={profile.neighborhood}
                city={profile.city}
                className="mt-1"
              />
            </div>
          </div>
          <div className="rounded-xl bg-accent-soft px-3 py-2 text-sm text-accent">
            {profile.isAvailableWorker
              ? "Open to helping with jobs"
              : "Looking for help"}
          </div>
        </div>
        {profile.bio ? (
          <p className="max-w-2xl text-[15px] leading-relaxed text-muted">
            {profile.bio}
          </p>
        ) : null}
        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div className="rounded-xl bg-background px-3 py-2">
            <dt className="text-xs text-muted">Reviews received</dt>
            <dd className="text-lg font-semibold">{reviewCount}</dd>
          </div>
          <div className="rounded-xl bg-background px-3 py-2">
            <dt className="text-xs text-muted">Services listed</dt>
            <dd className="text-lg font-semibold">{profile.services.length}</dd>
          </div>
          <div className="rounded-xl bg-background px-3 py-2 sm:col-span-1 col-span-2">
            <dt className="text-xs text-muted">Member since</dt>
            <dd className="text-lg font-semibold">
              {new Date(profile.createdAt).toLocaleDateString("en-US", {
                month: "short",
                year: "numeric",
              })}
            </dd>
          </div>
        </dl>
      </CardBody>
    </Card>
  );
}
