import { JobForm } from "@/components/jobs/job-form";

export const metadata = {
  title: "Post a Job",
};

export default function NewJobPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="font-display text-3xl text-foreground">Post a Job</h1>
        <p className="mt-1 text-muted">
          Describe the work, set a budget estimate, and share your area — not
          your street address.
        </p>
      </div>
      <JobForm />
    </div>
  );
}
