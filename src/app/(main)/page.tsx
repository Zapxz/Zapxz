"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JobCard } from "@/components/jobs/job-card";
import { PostCard } from "@/components/community/post-card";
import { PostJobButton } from "@/components/layout/post-job-button";
import { DemoBadge } from "@/components/shared/demo-badge";
import { NeighborhoodBadge } from "@/components/shared/neighborhood-badge";
import { UserAvatar } from "@/components/shared/user-avatar";
import { Card, CardBody } from "@/components/ui/card";
import { CURRENT_USER_ID, getProfile, profiles } from "@/lib/mock/data";
import { useDemo } from "@/lib/mock/demo-store";

export default function HomePage() {
  const { jobs, posts } = useDemo();
  const me = getProfile(CURRENT_USER_ID);
  const nearbyJobs = jobs
    .filter((j) => j.status === "open")
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    .slice(0, 3);
  const community = posts.slice(0, 2);
  const workers = profiles
    .filter((p) => p.isAvailableWorker && p.id !== CURRENT_USER_ID)
    .slice(0, 4);

  return (
    <div className="space-y-10">
      <section className="animate-fade-up overflow-hidden rounded-[1.25rem] border border-card-border bg-white shadow-[var(--shadow-soft)]">
        <div className="relative grid gap-6 px-6 py-8 md:grid-cols-[1.2fr_0.8fr] md:px-10 md:py-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,#e5f3ec,transparent_55%),radial-gradient(ellipse_at_bottom_right,#e8eef2,transparent_50%)]" />
          <div className="relative space-y-4">
            <DemoBadge label="Mock frontend · no Supabase yet" />
            <p className="font-display text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
              Neighborly
            </p>
            <h1 className="max-w-xl text-xl font-medium leading-snug text-foreground/90 md:text-2xl">
              {me
                ? `Welcome back, ${me.displayName.split(" ")[0]}.`
                : "Welcome."}{" "}
              Find local help — or lend a hand — close to home.
            </h1>
            <p className="max-w-lg text-muted">
              Small jobs, community posts, and neighbor messaging. This build
              uses realistic demo data so you can click through the full flow.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <PostJobButton />
              <Link
                href="/jobs"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-card-border bg-white px-4 text-sm font-semibold text-foreground transition hover:bg-accent-soft/60"
              >
                Browse jobs
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
          <div className="relative hidden items-end justify-end md:flex">
            <div className="w-full max-w-xs rounded-2xl border border-white/70 bg-white/80 p-4 shadow-[var(--shadow-soft)] backdrop-blur animate-fade-up-delay">
              <p className="text-xs font-semibold uppercase tracking-wide text-accent">
                Near you
              </p>
              <p className="mt-2 font-display text-2xl text-foreground">
                {me?.neighborhood ?? "Riverside"}
              </p>
              <p className="mt-1 text-sm text-muted">
                {nearbyJobs.length} open jobs · {community.length} fresh posts
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="animate-fade-up-delay space-y-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl text-foreground">
              Nearby jobs
            </h2>
            <p className="text-sm text-muted">Open gigs around Boulder</p>
          </div>
          <Link
            href="/jobs"
            className="text-sm font-semibold text-accent hover:underline"
          >
            View all
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {nearbyJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
        <div className="space-y-4">
          <div className="flex items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl text-foreground">
                Community
              </h2>
              <p className="text-sm text-muted">What neighbors are sharing</p>
            </div>
            <Link
              href="/community"
              className="text-sm font-semibold text-accent hover:underline"
            >
              Open feed
            </Link>
          </div>
          <div className="space-y-4">
            {community.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <h2 className="font-display text-2xl text-foreground">
              Suggested workers
            </h2>
            <p className="text-sm text-muted">
              Neighbors open to helping — no fake ratings
            </p>
          </div>
          <ul className="space-y-3">
            {workers.map((worker) => (
              <li key={worker.id}>
                <Link href={`/profile/${worker.id}`}>
                  <Card className="transition hover:-translate-y-0.5">
                    <CardBody className="flex items-center gap-3">
                      <UserAvatar
                        name={worker.displayName}
                        hue={worker.avatarHue}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold">{worker.displayName}</p>
                        <NeighborhoodBadge
                          neighborhood={worker.neighborhood}
                        />
                        <p className="mt-1 truncate text-xs text-muted">
                          {worker.services.join(" · ")}
                        </p>
                      </div>
                    </CardBody>
                  </Card>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
