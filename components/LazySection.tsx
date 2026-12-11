"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";

export type SectionPlaceholderVariant =
  | "focus"
  | "experience"
  | "projects"
  | "skills"
  | "contact"
  | "footer";

interface LazySectionProps {
  id?: string;
  aliasId?: string;
  as?: "section" | "div";
  className?: string;
  variant: SectionPlaceholderVariant;
  loadMargin?: string;
  children: React.ReactNode;
}

export function SectionBlurPlaceholder({
  variant,
}: {
  variant: SectionPlaceholderVariant;
}) {
  if (variant === "footer") {
    return (
      <div
        aria-hidden="true"
        className="section-placeholder-blur mt-24 border-t border-[var(--border-subtle)] py-10"
      >
        <div className="editorial-wrap flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-3">
            <div className="flex flex-wrap gap-5">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-4 w-16 rounded-full bg-[var(--bg-surface-2)]"
                />
              ))}
            </div>
            <div className="h-3.5 w-36 rounded-full bg-[var(--bg-surface)]" />
          </div>
          <div className="flex items-center gap-3">
            <div className="h-11 w-56 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]" />
            <div className="h-11 w-11 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="editorial-wrap section-placeholder-blur">
      {/* Eyebrow & Heading Silhouette */}
      <div className="mb-9 flex flex-wrap items-end justify-between gap-8">
        <div className="w-full max-w-[680px] space-y-4">
          <div className="h-3.5 w-44 rounded-full bg-[var(--accent-amber)]/30" />
          <div className="h-11 w-4/5 rounded-2xl bg-[var(--bg-surface-2)]" />
          <div className="h-4 w-2/3 rounded-full bg-[var(--bg-surface)]" />
        </div>
        {(variant === "focus" || variant === "projects") && (
          <div className="h-13 w-72 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]" />
        )}
      </div>

      {/* Tailored Bento Silhouettes matching each section's visual rhythm */}
      {variant === "focus" && (
        <div className="space-y-4">
          <div className="bento-card bento-card-hero min-h-[380px] bg-[var(--bg-surface)] p-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.25fr_0.75fr]">
              <div className="space-y-4">
                <div className="h-7 w-52 rounded-full bg-[var(--bg-surface-2)]" />
                <div className="h-9 w-5/6 rounded-xl bg-[var(--bg-surface-2)]" />
                <div className="h-20 w-full rounded-xl bg-[var(--bg-surface-2)]/70" />
                <div className="flex gap-3 pt-4">
                  <div className="h-12 w-36 rounded-full bg-[var(--bg-surface-2)]" />
                  <div className="h-12 w-40 rounded-full bg-[var(--bg-surface-2)]/70" />
                </div>
              </div>
              <div className="min-h-[240px] rounded-[20px] bg-[var(--bg-surface-2)]/70" />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="bento-card h-24 bg-[var(--bg-surface)]" />
            ))}
          </div>
        </div>
      )}

      {variant === "experience" && (
        <div className="bento-card bento-card-hero min-h-[540px] bg-[var(--bg-surface)] p-8">
          <div className="mb-8 flex items-center justify-between">
            <div className="h-11 w-80 rounded-full bg-[var(--bg-surface-2)]" />
            <div className="h-4 w-36 rounded-full bg-[var(--bg-surface-2)]" />
          </div>
          <div className="space-y-4">
            <div className="h-14 w-full rounded-2xl bg-[var(--bg-surface-2)]/80" />
            <div className="h-24 w-full rounded-2xl bg-[var(--bg-surface-2)]/65" />
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[var(--border-subtle)] pt-7 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="space-y-3">
              <div className="h-4 w-32 rounded-full bg-[var(--bg-surface-2)]" />
              <div className="h-8 w-3/4 rounded-xl bg-[var(--bg-surface-2)]" />
              <div className="h-4 w-1/2 rounded-full bg-[var(--bg-surface-2)]/70" />
            </div>
            <div className="space-y-3">
              <div className="h-4 w-full rounded-full bg-[var(--bg-surface-2)]/75" />
              <div className="h-4 w-11/12 rounded-full bg-[var(--bg-surface-2)]/75" />
              <div className="h-4 w-4/5 rounded-full bg-[var(--bg-surface-2)]/75" />
            </div>
          </div>
        </div>
      )}

      {variant === "projects" && (
        <div className="space-y-4">
          <div className="bento-card bento-card-hero min-h-[340px] bg-[var(--accent-amber)]/15 p-8">
            <div className="space-y-4">
              <div className="h-8 w-64 rounded-xl bg-[var(--bg-surface-2)]" />
              <div className="h-16 w-3/4 rounded-xl bg-[var(--bg-surface-2)]/70" />
              <div className="mt-8 h-24 w-full rounded-2xl bg-[var(--bg-surface-2)]/60" />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="bento-card min-h-[250px] bg-[var(--bg-surface)]" />
            <div className="bento-card min-h-[250px] bg-[var(--bg-surface)]" />
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div className="bento-card min-h-[230px] bg-[var(--bg-surface)]" />
            <div className="bento-card min-h-[230px] bg-[var(--bg-surface)]" />
            <div className="bento-card min-h-[230px] bg-[var(--bg-surface)]" />
          </div>
          <div className="bento-card min-h-[150px] bg-[var(--bg-surface)]" />
        </div>
      )}

      {variant === "skills" && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="bento-card min-h-[240px] bg-[var(--bg-surface)] lg:col-span-6" />
          <div className="bento-card min-h-[240px] bg-[var(--bg-surface)] lg:col-span-6" />
          <div className="bento-card min-h-[220px] bg-[var(--bg-surface)] lg:col-span-4" />
          <div className="bento-card min-h-[220px] bg-[var(--bg-surface)] lg:col-span-4" />
          <div className="bento-card min-h-[220px] bg-[var(--bg-surface)] lg:col-span-4" />
        </div>
      )}

      {variant === "contact" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-6 lg:grid-cols-12">
            <div className="bento-card min-h-[215px] bg-[var(--accent-amber)]/15 sm:col-span-6 lg:col-span-6" />
            <div className="bento-card min-h-[215px] bg-[var(--bg-surface)] sm:col-span-3 lg:col-span-3" />
            <div className="bento-card min-h-[215px] bg-[var(--bg-surface)] sm:col-span-3 lg:col-span-3" />
            <div className="bento-card min-h-[215px] bg-[var(--bg-surface)] sm:col-span-3 lg:col-span-4" />
            <div className="bento-card min-h-[215px] bg-[var(--bg-surface)] sm:col-span-3 lg:col-span-4" />
            <div className="bento-card min-h-[240px] bg-[var(--bg-surface)] sm:col-span-6 lg:col-span-4" />
          </div>
          <div className="bento-card h-20 bg-[var(--bg-surface)]" />
        </div>
      )}
    </div>
  );
}

function RevealOnMount({
  inView,
  children,
}: {
  inView: boolean;
  children: React.ReactNode;
}) {
  const [mounted, setMounted] = useState(false);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setMounted(true);
      });
    });

    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, []);

  const isClear = mounted && inView;

  useEffect(() => {
    if (!isClear || settled) return;
    const fallbackTimer = window.setTimeout(() => {
      setSettled(true);
    }, 900);
    return () => window.clearTimeout(fallbackTimer);
  }, [isClear, settled]);

  return (
    <div
      onTransitionEnd={(e) => {
        if (e.target === e.currentTarget && isClear) {
          setSettled(true);
        }
      }}
      className={
        settled
          ? undefined
          : `section-blur-transition ${isClear ? "is-revealed" : "is-blurred"}`
      }
    >
      {children}
    </div>
  );
}

export default function LazySection({
  id,
  aliasId,
  as = "section",
  className = "",
  variant,
  loadMargin = "140px 0px 140px 0px",
  children,
}: LazySectionProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const checkHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (hash && (hash === id || (aliasId && hash === aliasId))) {
        setShouldLoad(true);
        setInView(true);
      }
    };

    checkHash();
    window.addEventListener("hashchange", checkHash);

    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      setInView(true);
      return () => window.removeEventListener("hashchange", checkHash);
    }

    const loadObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          loadObserver.disconnect();
        }
      },
      { rootMargin: loadMargin, threshold: 0.01 }
    );

    const revealObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          setInView(true);
          revealObserver.disconnect();
        }
      },
      { rootMargin: "0px 0px -24px 0px", threshold: 0.01 }
    );

    loadObserver.observe(el);
    revealObserver.observe(el);

    return () => {
      window.removeEventListener("hashchange", checkHash);
      loadObserver.disconnect();
      revealObserver.disconnect();
    };
  }, [id, aliasId, loadMargin]);

  const content = shouldLoad ? (
    <Suspense fallback={<SectionBlurPlaceholder variant={variant} />}>
      <RevealOnMount inView={inView}>{children}</RevealOnMount>
    </Suspense>
  ) : (
    <SectionBlurPlaceholder variant={variant} />
  );

  if (as === "div") {
    return (
      <div
        ref={(node) => {
          containerRef.current = node;
        }}
        id={id}
        className={className}
      >
        {aliasId && <span id={aliasId} className="sr-only" aria-hidden="true" />}
        {content}
      </div>
    );
  }

  return (
    <section
      ref={(node) => {
        containerRef.current = node;
      }}
      id={id}
      className={className}
    >
      {aliasId && <span id={aliasId} className="sr-only" aria-hidden="true" />}
      {content}
    </section>
  );
}
