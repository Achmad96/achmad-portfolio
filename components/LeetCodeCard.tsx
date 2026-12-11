"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface LeetCodeStats {
  success: boolean;
  username: string;
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  ranking: number;
  profileUrl: string;
}

export default function LeetCodeCard() {
  const [stats, setStats] = useState<LeetCodeStats | null>(null);

  useEffect(() => {
    const fetchLeetCode = () => {
      fetch("/api/leetcode", { cache: "no-store" })
        .then((res) => (res.ok ? res.json() : null))
        .then((json) => {
          if (json && json.success) {
            setStats(json);
          }
        })
        .catch(() => {
          // Fallback handled gracefully
        });
    };

    fetchLeetCode();

    const interval = setInterval(
      () => {
        if (typeof document !== "undefined" && document.visibilityState === "visible") {
          fetchLeetCode();
        }
      },
      5 * 60 * 1000
    );

    return () => clearInterval(interval);
  }, []);

  const total = stats?.totalSolved || 0;
  const easy = stats?.easySolved || 0;
  const medium = stats?.mediumSolved || 0;
  const hard = stats?.hardSolved || 0;
  const username = stats?.username || "achmad-raihan";
  const profileUrl = stats?.profileUrl || `https://leetcode.com/u/${username}/`;
  const ranking = stats?.ranking ? stats.ranking.toLocaleString() : "-";

  const easyPercent = total > 0 ? (easy / total) * 100 : 0;
  const mediumPercent = total > 0 ? (medium / total) * 100 : 0;
  const hardPercent = total > 0 ? (hard / total) * 100 : 0;

  return (
    <div className="flex flex-col justify-between rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-viewport)] p-6 text-[var(--text-primary)]">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[12px] font-medium tracking-[0.12em] text-[var(--accent-amber)] uppercase">
            LeetCode Live Stats
          </span>
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-[12px] text-[var(--text-muted)] transition-colors hover:text-[var(--accent-amber)]"
          >
            <span>@{username}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="flex items-baseline justify-between">
          <div>
            <span className="block font-mono text-[11px] tracking-[0.1em] text-[var(--text-muted)] uppercase">
              Problems Solved
            </span>
            <div className="mt-0.5 font-display text-3xl font-bold text-[var(--text-primary)]">
              {total}
            </div>
          </div>
          <div className="text-right">
            <span className="block font-mono text-[11px] tracking-[0.1em] text-[var(--text-muted)] uppercase">
              Global Rank
            </span>
            <span className="font-mono text-[13px] font-medium text-[var(--text-secondary)]">
              #{ranking}
            </span>
          </div>
        </div>

        {/* Segmented Bar */}
        <div className="flex h-2 w-full gap-0.5 overflow-hidden rounded-full bg-[var(--bg-surface-2)]">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${easyPercent}%` }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="h-full bg-[var(--accent-emerald)]"
            title={`Easy: ${easy}`}
          />
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${mediumPercent}%` }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="h-full bg-[var(--accent-amber)]"
            title={`Medium: ${medium}`}
          />
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${hardPercent}%` }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="h-full bg-[var(--accent-coral)]"
            title={`Hard: ${hard}`}
          />
        </div>

        {/* Difficulty Breakdown */}
        <div className="grid grid-cols-3 gap-2 font-mono">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-2.5 text-center">
            <div className="text-[11px] font-medium text-[var(--accent-emerald)]">Easy</div>
            <div className="mt-0.5 font-display text-base font-bold text-[var(--text-primary)]">
              {easy}
            </div>
          </div>
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-2.5 text-center">
            <div className="text-[11px] font-medium text-[var(--accent-amber)]">Medium</div>
            <div className="mt-0.5 font-display text-base font-bold text-[var(--text-primary)]">
              {medium}
            </div>
          </div>
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-2.5 text-center">
            <div className="text-[11px] font-medium text-[var(--accent-coral)]">Hard</div>
            <div className="mt-0.5 font-display text-base font-bold text-[var(--text-primary)]">
              {hard}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3.5 font-mono text-[11.5px] text-[var(--text-muted)]">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[var(--accent-amber)]" />
          <span>Algorithms &amp; Data Structures</span>
        </div>
        <span>GraphQL Sync</span>
      </div>
    </div>
  );
}
