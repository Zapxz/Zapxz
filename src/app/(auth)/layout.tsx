import Link from "next/link";
import { ToastViewport } from "@/components/shared/toast-viewport";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="relative flex min-h-dvh flex-col">
      <header className="flex items-center justify-between px-5 py-5">
        <Link
          href="/"
          className="font-display text-2xl font-semibold text-foreground hover:text-accent"
        >
          Neighborly
        </Link>
        <Link
          href="/"
          className="text-sm font-medium text-muted hover:text-accent"
        >
          Back to home
        </Link>
      </header>
      <main className="flex flex-1 items-center justify-center px-4 pb-16 pt-4">
        {children}
      </main>
      <ToastViewport />
    </div>
  );
}
