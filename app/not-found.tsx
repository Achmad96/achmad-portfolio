import Link from "next/link";
import { Compass, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[85vh] flex-col items-center justify-center px-4 text-center">
      <div className="bento-card flex max-w-md flex-col items-center space-y-6 p-10">
        <div className="grid h-16 w-16 place-items-center rounded-2xl border border-[var(--accent-amber)]/30 bg-[var(--accent-amber)]/10 text-[var(--accent-amber)]">
          <Compass className="h-8 w-8" />
        </div>

        <div className="space-y-2">
          <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--accent-amber)] uppercase">
            Error 404
          </span>
          <h1 className="font-display text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
            Page Not Found
          </h1>
          <p className="text-sm text-[var(--text-muted)]">
            The page or article you are looking for doesn&apos;t exist or may have been moved.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--accent-amber)] px-6 text-sm font-semibold text-[var(--accent-amber-ink)] transition-transform hover:-translate-y-0.5"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    </div>
  );
}
