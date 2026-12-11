"use client";

import { HeadingMapStruct } from "@/types";
import { formatSlug, debounce } from "@/lib/utils";
import { mergeHeadings } from "@/utils/MergeHeadings";
import { useEffect, useState, useMemo } from "react";
import { Link } from "react-scroll";
import { AlignLeft, Share2, Check } from "lucide-react";
import { toast } from "sonner";

interface IArticleSide {
  title: string;
  headings: HeadingMapStruct[];
}

const ArticleSide = ({ title: _title, headings }: IArticleSide) => {
  const mergedHeadings = useMemo(() => mergeHeadings(headings), [headings]);
  const [elementOnRead, setElementOnRead] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleScroll = debounce(() => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const headingElements = document.querySelectorAll('[id^="h-"]');
      headingElements.forEach((element) => {
        const elementTop = Math.round(
          element.getBoundingClientRect().top + scrollTop
        );
        if (scrollTop >= elementTop - 120) {
          setElementOnRead(element.id);
        }
      });
    }, 100);

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      handleScroll.cancel();
    };
  }, []);

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      toast.success("Article link copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <aside className="sticky top-28 space-y-5">
      <div className="bento-card space-y-3.5 p-5">
        <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] pb-3 font-mono text-[12px] font-semibold tracking-[0.12em] text-[var(--accent-amber)] uppercase">
          <AlignLeft className="h-4 w-4" />
          <span>Table of Contents</span>
        </div>

        {!mergedHeadings || mergedHeadings.length === 0 ? (
          <p className="py-2 text-xs italic text-[var(--text-muted)]">
            No sections in this article.
          </p>
        ) : (
          <nav className="max-h-[50vh] space-y-1 overflow-y-auto pr-1 text-xs">
            {mergedHeadings.map((heading: HeadingMapStruct) => {
              const targetId = `h-${formatSlug(heading.text)}`;
              const isActive = elementOnRead === targetId;

              return (
                <div key={heading.id} className="space-y-1">
                  <Link
                    to={targetId}
                    spy={true}
                    smooth={true}
                    duration={500}
                    offset={-100}
                    className={`block cursor-pointer rounded-xl px-3 py-1.5 transition-all ${
                      isActive
                        ? "border-l-2 border-[var(--accent-amber)] bg-[var(--accent-amber)]/10 font-semibold text-[var(--accent-amber)]"
                        : "text-[var(--text-muted)] hover:bg-[var(--bg-surface-2)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {heading.text}
                  </Link>

                  {heading.sub && heading.sub.length > 0 && (
                    <div className="ml-2 space-y-1 border-l border-[var(--border-subtle)] pl-3">
                      {heading.sub.map((sub: HeadingMapStruct) => {
                        const subTargetId = `h-${formatSlug(sub.text)}`;
                        const isSubActive = elementOnRead === subTargetId;

                        return (
                          <Link
                            key={sub.id}
                            to={subTargetId}
                            spy={true}
                            smooth={true}
                            duration={500}
                            offset={-100}
                            className={`block cursor-pointer rounded-lg px-2 py-1 text-[11.5px] transition-all ${
                              isSubActive
                                ? "bg-[var(--accent-amber)]/10 font-medium text-[var(--accent-amber)]"
                                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                            }`}
                          >
                            {sub.text}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        )}
      </div>

      <div className="bento-card space-y-4 p-5">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-full bg-[var(--accent-amber)] font-display text-sm font-bold text-[var(--accent-amber-ink)]">
            AR
          </div>
          <div>
            <h4 className="font-display text-sm font-bold text-[var(--text-primary)]">
              Achmad Raihan
            </h4>
            <p className="font-mono text-[11px] text-[var(--text-muted)]">
              ML &amp; Software Engineer
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopyLink}
          className="flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface-2)] font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-amber)] hover:text-[var(--accent-amber)]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
              <span className="text-[var(--accent-emerald)]">Link Copied</span>
            </>
          ) : (
            <>
              <Share2 className="h-3.5 w-3.5 text-[var(--accent-amber)]" />
              <span>Share this Article</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
};

export default ArticleSide;
