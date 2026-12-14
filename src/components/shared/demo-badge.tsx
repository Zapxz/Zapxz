import { cn } from "@/lib/utils";

export function DemoBadge({
  className,
  label = "Demo data",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md bg-warn-soft px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-warn",
        className,
      )}
    >
      {label}
    </span>
  );
}
