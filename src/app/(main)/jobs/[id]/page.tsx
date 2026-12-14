import { Suspense } from "react";
import { JobDetail } from "@/components/jobs/job-detail";
import { jobs } from "@/lib/mock/data";

export function generateStaticParams() {
  return jobs.map((job) => ({ id: job.id }));
}

async function JobDetailLoader({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <JobDetail id={id} />;
}

export default function JobDetailPage(props: PageProps<"/jobs/[id]">) {
  return (
    <Suspense
      fallback={
        <div className="animate-soft-pulse space-y-4">
          <div className="h-8 w-2/3 rounded-lg bg-card-border/60" />
          <div className="h-40 rounded-[var(--radius-card)] bg-card-border/40" />
        </div>
      }
    >
      <JobDetailLoader params={props.params} />
    </Suspense>
  );
}
