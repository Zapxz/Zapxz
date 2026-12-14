import Link from "next/link";
import { Plus } from "lucide-react";
import { POST_JOB_HREF } from "@/lib/constants/nav";
import { cn } from "@/lib/utils";

export function PostJobButton({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <Link
      href={POST_JOB_HREF}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40",
        compact && "h-10 w-10 rounded-full p-0",
        className,
      )}
      aria-label={compact ? "Post a Job" : undefined}
    >
      <Plus className="h-4 w-4" aria-hidden />
      {compact ? null : <span>Post a Job</span>}
    </Link>
  );
}
