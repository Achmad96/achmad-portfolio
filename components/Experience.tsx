"use client";

import React, { Suspense, lazy, useState } from "react";
import {
  EXPERIENCES_METADATA,
  EDUCATION_METADATA,
  CERTIFICATIONS_METADATA,
} from "@/constants/ExperienceMetadata";
import { ArrowUpRight, Award, Briefcase, GraduationCap, Activity } from "lucide-react";

const LanguagesCard = lazy(() => import("@/components/LanguagesCard"));
const LeetCodeCard = lazy(() => import("@/components/LeetCodeCard"));

type CvTab = "path" | "certs" | "metrics";

interface TimelineStop {
  id: string;
  lane: 0 | 1; // 0 = Study, 1 = Work
  row?: 0 | 1; // sub-row for concurrent work roles
  startYear: number;
  endYear: number;
  short: string;
  period: string;
  role: string;
  place: string;
  bullets: string[];
  tech: string[];
}

const Y0 = 2023.4;
const Y1 = 2027.75;
const NOW = 2026.95;

const toPercent = (year: number) =>
  `${Math.max(0, Math.min(100, ((year - Y0) / (Y1 - Y0)) * 100)).toFixed(2)}%`;

const TIMELINE_STOPS: TimelineStop[] = [
  {
    id: "uinsa-edu",
    lane: 0,
    startYear: 2023.6,
    endYear: 2027.6,
    short: "S.Kom · UINSA",
    period: EDUCATION_METADATA.period,
    role: EDUCATION_METADATA.degree,
    place: `${EDUCATION_METADATA.institution} · GPA ${EDUCATION_METADATA.gpa}`,
    bullets: [
      EDUCATION_METADATA.details,
      ...(EDUCATION_METADATA.highlights || []).map((h) => `Highlight: ${h}`),
    ],
    tech: ["Machine Learning", "Neural Networks", "Computer Vision", "Database Systems"],
  },
  {
    id: "freelance-swe",
    lane: 1,
    row: 0,
    startYear: 2025.33,
    endYear: 2025.96,
    short: "Freelance SWE",
    period: EXPERIENCES_METADATA[2].period,
    role: EXPERIENCES_METADATA[2].role,
    place: `${EXPERIENCES_METADATA[2].company} · ${EXPERIENCES_METADATA[2].location}`,
    bullets: EXPERIENCES_METADATA[2].bullets,
    tech: EXPERIENCES_METADATA[2].tech,
  },
  {
    id: "captiveau-intern",
    lane: 1,
    row: 1,
    startYear: 2026.0,
    endYear: 2026.33,
    short: "Captiveau · AI",
    period: EXPERIENCES_METADATA[1].period,
    role: EXPERIENCES_METADATA[1].role,
    place: `${EXPERIENCES_METADATA[1].company} · ${EXPERIENCES_METADATA[1].location}`,
    bullets: EXPERIENCES_METADATA[1].bullets,
    tech: EXPERIENCES_METADATA[1].tech,
  },
  {
    id: "webtocrat-intern",
    lane: 1,
    row: 0,
    startYear: 2026.04,
    endYear: 2026.46,
    short: "Webtocrat · ML",
    period: EXPERIENCES_METADATA[0].period,
    role: EXPERIENCES_METADATA[0].role,
    place: `${EXPERIENCES_METADATA[0].company} · ${EXPERIENCES_METADATA[0].location}`,
    bullets: EXPERIENCES_METADATA[0].bullets,
    tech: EXPERIENCES_METADATA[0].tech,
  },
];

const AXIS_YEARS = [2024, 2025, 2026, 2027];

export default function Experience() {
  const [activeTab, setActiveTab] = useState<CvTab>("path");
  const [selectedStopId, setSelectedStopId] = useState<string>("webtocrat-intern");
  const [selectedCertId, setSelectedCertId] = useState<string>(CERTIFICATIONS_METADATA[0].id);

  const activeStop =
    TIMELINE_STOPS.find((stop) => stop.id === selectedStopId) ?? TIMELINE_STOPS[3];
  const activeCert =
    CERTIFICATIONS_METADATA.find((cert) => cert.id === selectedCertId) ??
    CERTIFICATIONS_METADATA[0];

  return (
    <div className="editorial-wrap">
        <p className="editorial-eyebrow mb-5">02 · Experience</p>

        <div className="mb-9 flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div>
            <h2 className="font-display text-[clamp(32px,4.5vw,62px)] font-semibold leading-[1.03] tracking-[-0.035em] text-[var(--text-primary)] text-balance">
              Systems foundation first, then <em className="editorial-em">applied ML</em>
            </h2>
            <p className="mt-4 max-w-[36em] text-[16.5px] leading-relaxed text-[var(--text-muted)]">
              Information Systems coursework, production web engineering, then computer vision
              tracking and deep anomaly detection. Pick a stop on the timeline.
            </p>
          </div>
        </div>

        {/* Parchment Editorial CV & Timeline Bento Card */}
        <div className="bento-card bento-card-hero bento-parchment p-6 sm:p-10">
          {/* Tab Bar */}
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Experience sections"
              className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-[#191714]/15 bg-[#191714]/[0.06] p-1"
            >
              {[
                { id: "path" as CvTab, label: "Path", icon: Briefcase },
                { id: "certs" as CvTab, label: "Certifications", icon: Award },
                { id: "metrics" as CvTab, label: "Live Metrics", icon: Activity },
              ].map((tab) => {
                const Icon = tab.icon;
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 text-[14px] font-medium transition-all duration-300 ${
                      isSelected
                        ? "bg-[#191714] font-semibold text-[#f4ede1]"
                        : "text-[#544e44] hover:text-[#191714]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <span className="font-mono text-[12px] text-[#544e44]">
              2023 → 2027 · Surabaya, ID
            </span>
          </div>

          {/* TAB 1: Interactive Timeline Path */}
          {activeTab === "path" && (
            <div className="panel-reveal">
              {/* Desktop Time Axis + Lanes */}
              <div className="hidden md:block">
                <div className="mb-7 grid grid-cols-[92px_minmax(0,1fr)] items-center gap-y-2.5">
                  {/* Axis: two-tier layout so "now" pill never collides with year ticks */}
                  <div className="col-start-2 relative h-12">
                    {AXIS_YEARS.map((y) => (
                      <span
                        key={y}
                        style={{ left: toPercent(y) }}
                        className="absolute top-6 -translate-x-1/2 font-mono text-[12px] font-medium text-[#544e44]"
                      >
                        {y}
                        <span
                          className="pointer-events-none absolute top-5 left-1/2 h-[176px] border-l border-dashed border-[#191714]/15"
                          aria-hidden="true"
                        />
                      </span>
                    ))}
                    <span
                      style={{ left: toPercent(NOW) }}
                      className="absolute top-0 z-10 -translate-x-1/2"
                    >
                      <span className="inline-flex items-center rounded-full bg-[#191714] px-2 py-0.5 font-mono text-[10.5px] font-semibold tracking-wide text-[#f5b841]">
                        now
                      </span>
                      <span
                        className="pointer-events-none absolute top-[22px] left-1/2 h-[196px] border-l-2 border-[#191714]/65"
                        aria-hidden="true"
                      />
                    </span>
                  </div>

                  {/* Lane 0: Study */}
                  <p className="inline-flex items-center gap-1.5 font-mono text-[12px] font-semibold tracking-[0.08em] text-[#544e44] uppercase">
                    <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                    Study
                  </p>
                  <div className="relative h-14 rounded-2xl bg-[#191714]/[0.07]">
                    {TIMELINE_STOPS.filter((s) => s.lane === 0).map((stop) => {
                      const active = stop.id === selectedStopId;
                      return (
                        <button
                          key={stop.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSelectedStopId(stop.id)}
                          style={{
                            left: toPercent(stop.startYear),
                            width: `${(((stop.endYear - stop.startYear) / (Y1 - Y0)) * 100).toFixed(2)}%`,
                          }}
                          className={`absolute top-1.5 bottom-1.5 flex cursor-pointer items-center truncate rounded-xl bg-[#191714] px-3.5 text-left text-[13.5px] font-semibold text-[#f4ede1] transition-all duration-300 ${
                            active
                              ? "z-10 -translate-y-0.5 opacity-100 ring-2 ring-[#191714] ring-offset-2 ring-offset-[#f4ede1]"
                              : "opacity-75 hover:opacity-95"
                          }`}
                        >
                          <span className="truncate">{stop.short}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Lane 1: Work (2 sub-rows so concurrent Jan 2026 internships never overlap) */}
                  <p className="inline-flex items-center gap-1.5 font-mono text-[12px] font-semibold tracking-[0.08em] text-[#544e44] uppercase">
                    <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                    Work
                  </p>
                  <div className="relative h-[104px] rounded-2xl bg-[#191714]/[0.07]">
                    {TIMELINE_STOPS.filter((s) => s.lane === 1).map((stop) => {
                      const active = stop.id === selectedStopId;
                      const isSecondRow = stop.row === 1;
                      return (
                        <button
                          key={stop.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSelectedStopId(stop.id)}
                          style={{
                            left: toPercent(stop.startYear),
                            width:
                              stop.id === "freelance-swe"
                                ? `${(((stop.endYear - stop.startYear) / (Y1 - Y0)) * 100).toFixed(2)}%`
                                : `max(136px, ${(((stop.endYear - stop.startYear) / (Y1 - Y0)) * 100).toFixed(2)}%)`,
                          }}
                          className={`absolute flex h-10 cursor-pointer items-center truncate rounded-xl bg-[#855916] px-3.5 text-left text-[13px] font-semibold text-[#f4f1ea] transition-all duration-300 ${
                            isSecondRow ? "bottom-2" : "top-2"
                          } ${
                            active
                              ? "z-10 -translate-y-0.5 bg-[#171104] text-[#f5b841] opacity-100 ring-2 ring-[#855916] ring-offset-2 ring-offset-[#f4ede1]"
                              : "opacity-80 hover:opacity-100"
                          }`}
                        >
                          <span className="truncate">{stop.short}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Mobile Stop Picker */}
              <div className="mb-6 grid gap-2 md:hidden">
                {TIMELINE_STOPS.slice()
                  .reverse()
                  .map((stop) => {
                    const active = stop.id === selectedStopId;
                    return (
                      <button
                        key={stop.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedStopId(stop.id)}
                        className={`flex flex-col items-start rounded-xl px-4 py-3 text-left transition-all ${
                          active
                            ? "bg-[#191714] text-[#f4ede1]"
                            : "bg-[#191714]/[0.08] text-[#191714]"
                        }`}
                      >
                        <span className="font-display text-[15px] font-semibold">{stop.short}</span>
                        <span className="font-mono text-[12px] opacity-80">
                          {stop.role} · {stop.period}
                        </span>
                      </button>
                    );
                  })}
              </div>

              {/* Selected Stop Detail Panel */}
              <div
                key={activeStop.id}
                className="panel-reveal grid grid-cols-1 gap-6 border-t border-[#191714]/15 pt-7 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12"
              >
                <div>
                  <time className="font-mono text-[13px] font-medium text-[#544e44]">
                    {activeStop.period}
                  </time>
                  <h3 className="mt-2 font-display text-[clamp(24px,2.6vw,34px)] font-semibold leading-[1.12] tracking-[-0.03em] text-[#191714]">
                    {activeStop.role}
                  </h3>
                  <p className="mt-2 text-[16px] text-[#544e44]">{activeStop.place}</p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {activeStop.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#191714]/18 bg-[#191714]/[0.06] px-2.5 py-1 font-mono text-[11.5px] font-medium text-[#191714]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <ul className="grid content-start gap-3">
                  {activeStop.bullets.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="grid grid-cols-[18px_1fr] gap-2.5 text-[15.5px] leading-[1.52] text-[#191714]"
                    >
                      <span
                        className="mt-2 h-2 w-2 rounded-full border-2 border-[#191714]"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* TAB 2: Interactive Certifications Picker (.pk layout) */}
          {activeTab === "certs" && (
            <div className="panel-reveal grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-10">
              <div className="grid gap-1">
                {CERTIFICATIONS_METADATA.map((cert) => {
                  const isActive = cert.id === activeCert.id;
                  return (
                    <button
                      key={cert.id}
                      type="button"
                      onMouseEnter={() => setSelectedCertId(cert.id)}
                      onClick={() => setSelectedCertId(cert.id)}
                      className={`grid cursor-pointer grid-cols-[90px_minmax(0,1fr)] items-baseline gap-4 rounded-2xl px-4 py-4 text-left transition-colors ${
                        isActive ? "bg-[#191714]/[0.09]" : "hover:bg-[#191714]/[0.05]"
                      }`}
                    >
                      <span className="font-mono text-[12.5px] font-medium text-[#544e44]">
                        {cert.issueDate || "Verified"}
                      </span>
                      <div>
                        <b className="block font-display text-[17.5px] font-semibold leading-snug text-[#191714]">
                          {cert.name}
                        </b>
                        <span className="text-[14px] text-[#544e44]">{cert.issuer}</span>
                      </div>
                    </button>
                  );
                })}
                <p className="mt-2 px-4 font-mono text-[12px] text-[#544e44]">
                  Hover or select any credential to inspect verification details.
                </p>
              </div>

              {/* Obsidian Detail Preview Card */}
              <div
                key={activeCert.id}
                className="panel-reveal rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-viewport)] p-6 text-[var(--text-primary)]"
              >
                <div className="flex items-center justify-between gap-3 font-mono text-[12px] tracking-[0.08em] uppercase">
                  <span className="text-[var(--accent-amber)]">Verified Credential</span>
                  <span className="text-[var(--text-muted)]">{activeCert.issueDate}</span>
                </div>

                <h4 className="mt-3 font-display text-[21px] font-semibold leading-snug text-[var(--text-primary)]">
                  {activeCert.name}
                </h4>

                <p className="mt-2 text-[14.5px] text-[var(--text-secondary)]">
                  Issued by {activeCert.issuer}
                </p>

                {activeCert.expiryDate && (
                  <p className="mt-1 font-mono text-[12.5px] text-[var(--text-muted)]">
                    Valid through {activeCert.expiryDate}
                  </p>
                )}

                {activeCert.credentialId && (
                  <div className="mt-4 inline-flex rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] px-3 py-1.5 font-mono text-[12px] text-[var(--text-secondary)]">
                    ID: {activeCert.credentialId}
                  </div>
                )}

                {activeCert.credentialUrl && (
                  <div className="mt-5">
                    <a
                      href={activeCert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--accent-amber)] px-4 text-[13.5px] font-semibold text-[var(--accent-amber-ink)] transition-transform hover:-translate-y-0.5"
                    >
                      <span>Verify Credential</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: Live Coding & Language Telemetry */}
          {activeTab === "metrics" && (
            <Suspense
              fallback={
                <div
                  aria-hidden="true"
                  className="section-placeholder-blur grid grid-cols-1 gap-5 lg:grid-cols-2"
                >
                  <div className="min-h-[260px] rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-viewport)]" />
                  <div className="min-h-[260px] rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-viewport)]" />
                </div>
              }
            >
              <div className="panel-reveal grid grid-cols-1 gap-5 lg:grid-cols-2">
                <LeetCodeCard />
                <LanguagesCard />
              </div>
            </Suspense>
          )}

          {/* Bottom CV Bar */}
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[#191714]/15 pt-6">
            <span className="font-mono text-[12px] font-semibold tracking-[0.14em] text-[#544e44] uppercase">
              Full Track Record
            </span>
            <div className="flex flex-wrap gap-2.5">
              <a
                href="https://www.linkedin.com/in/achmad-raihan-mamad"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#191714] px-5 text-[14px] font-semibold text-[#f4ede1] transition-transform hover:-translate-y-0.5"
              >
                <span>LinkedIn Profile</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://github.com/Achmad96"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[#191714]/20 px-4 text-[14px] font-medium text-[#191714] transition-colors hover:bg-[#191714] hover:text-[#f4ede1]"
              >
                <span>GitHub · @Achmad96</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://www.kaggle.com/achmadraihan96"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[#191714]/20 px-4 text-[14px] font-medium text-[#191714] transition-colors hover:bg-[#191714] hover:text-[#f4ede1]"
              >
                <span>Kaggle Profile</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
  );
}
