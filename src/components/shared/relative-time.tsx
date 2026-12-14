"use client";

import { useEffect, useState } from "react";
import { formatDistanceToNow } from "date-fns";

export function RelativeTime({
  date,
  className,
}: {
  date: string;
  className?: string;
}) {
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      setLabel(formatDistanceToNow(new Date(date), { addSuffix: true }));
    };
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, [date]);

  return (
    <time dateTime={date} className={className} suppressHydrationWarning>
      {label ?? new Date(date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      })}
    </time>
  );
}
