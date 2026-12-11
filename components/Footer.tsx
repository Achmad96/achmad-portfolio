"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import SpotifyStatus from "@/components/SpotifyStatus";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 mt-24 border-t border-[var(--border-subtle)] py-10">
      <div className="editorial-wrap space-y-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link href="/#focus" className="text-[13.5px] font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]">
                Focus
              </Link>
              <Link href="/#experience" className="text-[13.5px] font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]">
                Experience
              </Link>
              <Link href="/#projects" className="text-[13.5px] font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]">
                Projects
              </Link>
              <Link href="/#skills" className="text-[13.5px] font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]">
                Stack
              </Link>
              <Link href="/articles" className="text-[13.5px] font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]">
                Articles
              </Link>
              <Link href="/#contact" className="text-[13.5px] font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]">
                Contact
              </Link>
            </nav>

            <p className="mt-3 font-mono text-[12.5px] text-[var(--text-muted)]">&copy; {new Date().getFullYear()} Achmad Raihan</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <SpotifyStatus />

            <button
              type="button"
              onClick={scrollToTop}
              title="Back to Top"
              aria-label="Back to top"
              className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-amber)] hover:text-[var(--accent-amber)]"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
