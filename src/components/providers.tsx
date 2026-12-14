"use client";

import { DemoProvider } from "@/lib/mock/demo-store";

export function Providers({ children }: { children: React.ReactNode }) {
  return <DemoProvider>{children}</DemoProvider>;
}
