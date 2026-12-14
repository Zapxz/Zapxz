import { Suspense } from "react";
import { MobileBottomNav, MobileTopBar } from "@/components/layout/mobile-nav";
import { SidebarNav } from "@/components/layout/sidebar-nav";
import { ToastViewport } from "@/components/shared/toast-viewport";

function NavFallback({ className }: { className?: string }) {
  return (
    <div
      className={className}
      aria-hidden
    />
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh md:flex">
      <Suspense
        fallback={
          <NavFallback className="sticky top-0 hidden h-dvh w-64 shrink-0 border-r border-card-border bg-white/80 md:block" />
        }
      >
        <SidebarNav />
      </Suspense>
      <div className="flex min-w-0 flex-1 flex-col">
        <MobileTopBar />
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-28 pt-5 md:px-8 md:pb-10 md:pt-8">
          {children}
        </main>
        <Suspense
          fallback={
            <NavFallback className="fixed inset-x-0 bottom-0 h-16 border-t border-card-border bg-white md:hidden" />
          }
        >
          <MobileBottomNav />
        </Suspense>
      </div>
      <ToastViewport />
    </div>
  );
}
