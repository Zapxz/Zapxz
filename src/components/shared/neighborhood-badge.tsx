import { MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

export function NeighborhoodBadge({
  neighborhood,
  city,
  className,
}: {
  neighborhood: string;
  city?: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 text-sm text-muted",
        className,
      )}
    >
      <MapPin className="h-3.5 w-3.5" aria-hidden />
      {neighborhood}
      {city ? `, ${city}` : null}
    </span>
  );
}
