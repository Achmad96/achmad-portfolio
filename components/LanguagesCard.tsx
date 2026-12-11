"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface LanguageItem {
  name: string;
  level: string;
  percent: number;
  note?: string;
}

interface DuolingoResponse {
  success: boolean;
  username: string;
  totalXp: number;
  streak: number;
  profileUrl: string;
}

export default function LanguagesCard() {
  const [duo, setDuo] = useState<DuolingoResponse | null>(null);

  useEffect(() => {
    const fetchDuolingo = () => {
      fetch("/api/duolingo")
        .then((res) => (res.ok ? res.json() : null))
        .then((json) => {
          if (json && json.success) {
            setDuo(json);
          }
        })
        .catch(() => {
          // Silent fallback to static values
        });
    };

    fetchDuolingo();

    const interval = setInterval(() => {
      if (typeof document !== "undefined" && document.visibilityState === "visible") {
        fetchDuolingo();
      }
    }, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  const totalXp = duo?.totalXp || 3689;
  const username = duo?.username || "Achmad96";
  const profileUrl = duo?.profileUrl || `https://www.duolingo.com/profile/${username}`;

  const languages: LanguageItem[] = [
    {
      name: "Indonesian",
      level: "Native / Bilingual",
      percent: 100,
    },
    {
      name: "English",
      level: "Professional Working",
      percent: 85,
      note: `${totalXp.toLocaleString()} XP`,
    },
    {
      name: "Japanese",
      level: "Elementary",
      percent: 35,
      note: "JLPT N5",
    },
  ];

  return (
    <div className="flex flex-col justify-between rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-viewport)] p-6 text-[var(--text-primary)]">
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[12px] font-medium tracking-[0.12em] text-[var(--accent-emerald)] uppercase">
            Languages &amp; Duolingo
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

        <div className="mt-5 space-y-4">
          {languages.map((lang, idx) => (
            <div key={lang.name} className="space-y-1.5">
              <div className="flex items-center justify-between text-[13px]">
                <span className="font-display font-semibold text-[var(--text-primary)]">
                  {lang.name}
                </span>
                <div className="flex items-center gap-2 font-mono text-[11.5px]">
                  {lang.note && (
                    <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] px-2 py-0.5 text-[var(--accent-amber)]">
                      {lang.note}
                    </span>
                  )}
                  <span className="text-[var(--text-muted)]">{lang.level}</span>
                </div>
              </div>

              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-surface-2)]">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${lang.percent}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.75, delay: 0.1 + idx * 0.1, ease: "easeOut" }}
                  className="h-full rounded-full bg-[var(--accent-amber)]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3.5 font-mono text-[11.5px] text-[var(--text-muted)]">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[var(--accent-emerald)]" />
          <span>Duolingo Live Sync</span>
        </div>
        <span className="text-[var(--text-secondary)]">{totalXp.toLocaleString()} XP</span>
      </div>
    </div>
  );
}
