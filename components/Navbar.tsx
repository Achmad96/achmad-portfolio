"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV_ITEMS = [
  { id: "focus", label: "Focus", href: "/#focus" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "skills", label: "Stack", href: "/#skills" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeId, setActiveId] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!isHome) {
      setActiveId("");
      return;
    }

    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
        (el): el is HTMLElement => Boolean(el)
      );

      if (sections.length === 0) return;

      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight > window.innerHeight && scrollBottom >= docHeight - 4) {
        const lastId = sections[sections.length - 1].id;
        setActiveId((prev) => (prev === lastId ? prev : lastId));
        return;
      }

      const triggerY = Math.max(120, window.innerHeight * 0.35);
      let currentId = "";
      for (const sec of sections) {
        if (sec.getBoundingClientRect().top <= triggerY) {
          currentId = sec.id;
        }
      }

      setActiveId((prev) => (prev === currentId ? prev : currentId));
    };

    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [isHome]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="fixed top-4 left-1/2 z-50 w-[min(calc(100%-24px),760px)] -translate-x-1/2">
      <div className="flex items-center justify-between gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[#0c0e16]/80 p-1.5 shadow-[0_14px_40px_-18px_#000] backdrop-blur-xl">
        {/* Circular Amber Brand Mark */}
        <Link
          href={isHome ? "#top" : "/"}
          aria-label="Achmad Raihan — Home"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[var(--accent-amber)] font-display text-[15px] font-bold tracking-[-0.04em] text-[var(--accent-amber-ink)] transition-transform duration-300 hover:scale-105"
        >
          AR
        </Link>

        {/* Desktop Section Links */}
        <nav aria-label="Sections" className="hidden items-center gap-0.5 md:flex">
          {NAV_ITEMS.map((item) => {
            const isCurrent = isHome && activeId === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`relative grid h-11 place-items-center rounded-full px-4 text-[14px] font-medium whitespace-nowrap transition-colors duration-300 ${
                  isCurrent
                    ? "bg-[var(--text-primary)]/10 text-[var(--text-primary)]"
                    : "text-[var(--text-muted)] hover:bg-[var(--text-primary)]/5 hover:text-[var(--text-primary)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions: Articles Pill + Mobile Toggle */}
        <div className="flex items-center gap-1.5">
          <Link
            href="/articles"
            className={`inline-flex h-11 items-center gap-1.5 rounded-full border px-4 font-mono text-[13px] font-medium transition-colors duration-300 ${
              pathname.startsWith("/articles")
                ? "border-transparent bg-[var(--accent-amber)] text-[var(--accent-amber-ink)]"
                : "border-[var(--border-strong)] bg-transparent text-[var(--text-primary)] hover:border-transparent hover:bg-[var(--text-primary)] hover:text-[var(--bg-canvas)]"
            }`}
          >
            <span>Articles</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="grid h-11 w-11 place-items-center rounded-full border border-[var(--border-strong)] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-2)] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="mt-2.5 rounded-[22px] border border-[var(--border-subtle)] bg-[#0f121c]/95 p-3 shadow-2xl backdrop-blur-xl md:hidden">
          <nav aria-label="Mobile sections" className="grid gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex h-11 items-center justify-between rounded-xl px-4 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-surface-2)] hover:text-[var(--text-primary)]"
              >
                <span>{item.label}</span>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">#{item.id}</span>
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
