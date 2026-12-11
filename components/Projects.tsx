"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Github,
  Cpu,
  ShieldCheck,
  Radar,
  Smartphone,
  Lock,
  Eye,
  Database,
  Sparkles,
  Rocket,
  Layers,
} from "lucide-react";
import {
  PROJECTS_METADATA,
  ProjectCategory,
  ProjectType,
} from "@/constants/ProjectsMetadata";

const CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI & ML" },
  { id: "web", label: "Full-Stack" },
  { id: "systems", label: "Mobile & Systems" },
  { id: "community", label: "Community" },
];

const PIPELINE_STEPS = [
  {
    id: "ingest",
    label: "01 · Ingest",
    desc: "Streams, GPS & WAL",
    icon: Database,
    projects: ["aerostride", "captiveau-ai-match-analysis", "jimamet-nutrition"],
  },
  {
    id: "detect",
    label: "02 · Detect",
    desc: "YOLO & Deep Classifiers",
    icon: Eye,
    projects: [
      "jimamet-nutrition",
      "synthetic-fraud-detection",
      "captiveau-ai-match-analysis",
      "driver-drowsiness-detection",
    ],
  },
  {
    id: "retrieve",
    label: "03 · Retrieve",
    desc: "Hybrid RAG & Synthesis",
    icon: Sparkles,
    projects: ["jimamet-nutrition", "synthetic-fraud-detection"],
  },
  {
    id: "ship",
    label: "04 · Ship",
    desc: "ASGI, Spring Boot & Expo",
    icon: Rocket,
    projects: ["jimamet-nutrition", "nongki", "aerostride"],
  },
] as const;

const FLAGSHIP_META: Record<
  string,
  {
    metric: string;
    metricSub: string;
    accent: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  "synthetic-fraud-detection": {
    metric: "98%",
    metricSub: "held-out accuracy",
    accent: "var(--accent-amber)",
    icon: ShieldCheck,
  },
  "captiveau-ai-match-analysis": {
    metric: "85%",
    metricSub: "tracking · <5s latency",
    accent: "var(--accent-violet)",
    icon: Radar,
  },
  aerostride: {
    metric: "5s",
    metricSub: "atomic SQLite WAL",
    accent: "var(--accent-emerald)",
    icon: Smartphone,
  },
  nongki: {
    metric: "0",
    metricSub: "double-bookings · locks",
    accent: "var(--accent-amber)",
    icon: Lock,
  },
  "driver-drowsiness-detection": {
    metric: "v11",
    metricSub: "real-time fatigue CV",
    accent: "var(--accent-coral)",
    icon: Eye,
  },
};

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("all");
  const [activePipeline, setActivePipeline] = useState<string | null>(null);
  const [showArchive, setShowArchive] = useState<boolean>(false);

  const flagshipPrimary = PROJECTS_METADATA.find((p) => p.id === "jimamet-nutrition")!;
  const flagshipRow2 = PROJECTS_METADATA.filter((p) =>
    ["synthetic-fraud-detection", "captiveau-ai-match-analysis"].includes(p.id)
  );
  const flagshipRow3 = PROJECTS_METADATA.filter((p) =>
    ["aerostride", "nongki", "driver-drowsiness-detection"].includes(p.id)
  );
  const archiveProjects = PROJECTS_METADATA.filter((p) => !p.featured);

  const filteredProjects = PROJECTS_METADATA.filter(
    (p) => selectedCategory === "all" || p.category === selectedCategory
  );

  const activePipelineProjects = activePipeline
    ? PIPELINE_STEPS.find((s) => s.id === activePipeline)?.projects ?? []
    : null;

  const isHighlightedByPipeline = (id: string) =>
    activePipelineProjects ? activePipelineProjects.includes(id as never) : false;

  const isDimmedByPipeline = (id: string) =>
    Boolean(activePipelineProjects && !activePipelineProjects.includes(id as never));

  const renderObsidianTile = (project: ProjectType, large = false) => {
    const meta = FLAGSHIP_META[project.id];
    const Icon = meta?.icon ?? Cpu;
    const highlighted = isHighlightedByPipeline(project.id);
    const dimmed = isDimmedByPipeline(project.id);

    return (
      <article
        key={project.id}
        className={`bento-card bento-card-hover flex flex-col justify-between p-6 transition-all duration-300 ${
          large ? "min-h-[250px] sm:p-7" : "min-h-[230px]"
        } ${
          highlighted
            ? "ring-2 ring-[var(--accent-amber)] ring-offset-2 ring-offset-[var(--bg-canvas)]"
            : ""
        } ${dimmed ? "opacity-35" : "opacity-100"}`}
      >
        <div>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <span
                className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[var(--bg-surface-2)]"
                style={{ color: meta?.accent ?? "var(--accent-amber)" }}
              >
                <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-[19px] font-semibold leading-snug text-[var(--text-primary)]">
                  {project.title}
                </h3>
                <span className="font-mono text-[11.5px] text-[var(--text-muted)]">
                  {project.company ? `${project.company} · ` : ""}
                  {project.categoryLabel}
                </span>
              </div>
            </div>

            {meta && (
              <div className="shrink-0 text-right">
                <span
                  className="block font-display text-[26px] font-bold leading-none tracking-[-0.03em]"
                  style={{ color: meta.accent }}
                >
                  {meta.metric}
                </span>
                <span className="mt-0.5 block font-mono text-[10.5px] text-[var(--text-muted)]">
                  {meta.metricSub}
                </span>
              </div>
            )}
          </div>

          <p className="mt-4 text-[14.5px] leading-[1.58] text-[var(--text-secondary)]">
            {project.description}
          </p>
        </div>

        <div className="mt-5 space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {project.tech.slice(0, 5).map((t) => (
              <span
                key={t}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] px-2.5 py-0.5 font-mono text-[11.5px] text-[var(--text-secondary)]"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-3.5 font-mono text-[12px]">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-amber)]"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Source Code</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <span className="text-[var(--text-muted)]">Industry / Proprietary</span>
            )}

            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[var(--accent-amber)] hover:underline"
              >
                <span>Live App</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </article>
    );
  };

  return (
    <section id="projects" className="pt-[clamp(88px,11vw,148px)]">
      <div className="editorial-wrap">
        <p className="editorial-eyebrow mb-5">03 · Projects</p>

        {/* Section Header + Category Filter Pills */}
        <div className="mb-9 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div>
            <h2 className="font-display text-[clamp(32px,4.5vw,62px)] font-semibold leading-[1.03] tracking-[-0.035em] text-[var(--text-primary)] text-balance">
              ML pipelines and systems I <em className="editorial-em">build</em> and ship
            </h2>
            <p className="mt-4 max-w-[36em] text-[16.5px] leading-relaxed text-[var(--text-muted)]">
              Weighted by engineering complexity—from multimodal vision &amp; Hybrid RAG to
              deadlock-free booking backends and offline-first mobile telemetry.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5"
          >
            {CATEGORIES.map((cat) => {
              const selected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setActivePipeline(null);
                  }}
                  className={`h-10 shrink-0 cursor-pointer rounded-full px-4 text-[13.5px] font-medium transition-all duration-300 ${
                    selected
                      ? "bg-[var(--accent-amber)] font-semibold text-[var(--accent-amber-ink)] shadow-sm"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* ALL VIEW: Weighted Flagship Bento Mosaic + Pipeline Band + Expandable Archive */}
        {selectedCategory === "all" ? (
          <div className="space-y-4">
            {/* Row 1: Flagship Electric Amber Hero Tile (Jimamet) with inline Architecture Route Map */}
            <article
              className={`bento-card bento-card-hero bento-amber p-6 transition-all duration-300 sm:p-9 ${
                isHighlightedByPipeline(flagshipPrimary.id)
                  ? "ring-2 ring-[var(--text-primary)] ring-offset-2 ring-offset-[var(--bg-canvas)]"
                  : ""
              } ${isDimmedByPipeline(flagshipPrimary.id) ? "opacity-35" : "opacity-100"}`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#171104]/12 text-[#171104]">
                    <Cpu className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-[clamp(24px,2.5vw,32px)] font-bold leading-none text-[#171104]">
                        {flagshipPrimary.title}
                      </h3>
                      <span className="rounded-full border border-[#171104]/25 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#171104]">
                        FLAGSHIP · MULTIMODAL AI
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[12.5px] text-[#453112]">
                      Real-Time YOLOv12 · Hybrid RAG (pgvector + TF-IDF) · Gemini 2.5 Flash
                    </p>
                  </div>
                </div>

                {flagshipPrimary.githubUrl && (
                  <a
                    href={flagshipPrimary.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-[#171104] px-5 text-[13.5px] font-semibold text-[#f4f1ea] transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>Explore Repository</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>

              <p className="mt-4 max-w-[44em] text-[16px] leading-[1.6] text-[#171104]/90">
                {flagshipPrimary.description}
              </p>

              {/* Tech Tags (Strict Contrast: Deep Ink on Amber) */}
              <div className="mt-5 flex flex-wrap gap-2">
                {flagshipPrimary.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-[#171104]/25 bg-[#171104]/[0.07] px-3 py-1 font-mono text-[12px] font-medium text-[#171104]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Bottom Metric + Inline Architecture Route Map (mirrors reference .rmap) */}
              <div className="mt-7 flex flex-wrap items-end justify-between gap-6 border-t border-[#171104]/15 pt-6">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-[clamp(48px,6.2vw,84px)] font-bold leading-[0.85] tracking-[-0.04em] text-[#171104]">
                    4-Stage
                  </span>
                  <span className="font-mono text-[13px] font-medium text-[#453112]">
                    vision → RAG → ASGI → client
                  </span>
                </div>

                {/* Inline SVG Route Diagram */}
                <svg
                  viewBox="0 0 540 112"
                  className="hidden h-auto w-full max-w-[540px] text-[#171104] md:block"
                  role="img"
                  aria-label="Jimamet pipeline route: Camera Frame to YOLOv12 Detection, branching into pgvector and TF-IDF Hybrid RAG, converging at Django ASGI and shipping to Next.js and Expo."
                >
                  <path
                    d="M36 56 H148 C176 56 176 30 206 30 H334 C362 30 362 56 392 56 H504"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeDasharray="3 6"
                    strokeOpacity="0.65"
                  />
                  <path
                    d="M148 56 C176 56 176 82 206 82 H334 C362 82 362 56 392 56"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeDasharray="3 6"
                    strokeOpacity="0.65"
                  />

                  {[
                    { x: 36, y: 56, label: "Cam" },
                    { x: 118, y: 56, label: "YOLO" },
                    { x: 248, y: 30, label: "pgvec" },
                    { x: 248, y: 82, label: "TF-IDF" },
                    { x: 422, y: 56, label: "ASGI" },
                  ].map((node) => (
                    <g key={node.label}>
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r="19"
                        fill="#f5b841"
                        stroke="#171104"
                        strokeWidth="1.8"
                      />
                      <text
                        x={node.x}
                        y={node.y + 4}
                        textAnchor="middle"
                        fill="#171104"
                        fontSize="10.5"
                        fontWeight="600"
                        className="font-mono"
                      >
                        {node.label}
                      </text>
                    </g>
                  ))}

                  {/* Hub Pill: Ship */}
                  <rect x="474" y="34" width="58" height="44" rx="22" fill="#171104" />
                  <text
                    x="503"
                    y="60"
                    textAnchor="middle"
                    fill="#f5b841"
                    fontSize="11.5"
                    fontWeight="700"
                    className="font-mono"
                  >
                    SHIP
                  </text>

                  <text x="194" y="13" fill="#453112" fontSize="10.5" className="font-mono">
                    Dense semantic vector search
                  </text>
                  <text x="194" y="106" fill="#453112" fontSize="10.5" className="font-mono">
                    Lexical TF-IDF clinical grounding
                  </text>
                </svg>
              </div>
            </article>

            {/* Row 2: Two Weighted AI Tiles */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {flagshipRow2.map((p) => renderObsidianTile(p, true))}
            </div>

            {/* Row 3: Three Systems & Edge Tiles */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {flagshipRow3.map((p) => renderObsidianTile(p, false))}
            </div>

            {/* Interactive Workflow Band (mirrors Wenyu's .flow.band) */}
            <div className="bento-card bento-glass mt-6 p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-[21px] font-semibold text-[var(--text-primary)]">
                  How models go from notebook to production
                </h3>
                <span className="font-mono text-[12px] text-[var(--text-muted)]">
                  {activePipeline
                    ? "Showing matching flagship projects · click again to reset"
                    : "Click a stage to highlight matching projects"}
                </span>
              </div>

              <ol className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                {PIPELINE_STEPS.map((step) => {
                  const Icon = step.icon;
                  const active = activePipeline === step.id;
                  return (
                    <li key={step.id}>
                      <button
                        type="button"
                        aria-pressed={active}
                        onClick={() =>
                          setActivePipeline((prev) => (prev === step.id ? null : step.id))
                        }
                        className={`grid w-full cursor-pointer grid-cols-[44px_minmax(0,1fr)] items-center gap-x-3.5 rounded-2xl border p-3 text-left transition-all duration-300 ${
                          active
                            ? "-translate-y-1 border-transparent bg-[var(--accent-amber)] text-[var(--accent-amber-ink)]"
                            : "border-[var(--border-subtle)] bg-[var(--bg-surface-2)]/70 text-[var(--text-primary)] hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
                        }`}
                      >
                        <span
                          className={`grid h-11 w-11 place-items-center rounded-xl ${
                            active
                              ? "bg-[#171104]/12 text-[#171104]"
                              : "bg-[var(--bg-surface)] text-[var(--accent-amber)]"
                          }`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <b className="block font-display text-[15.5px] font-semibold">
                            {step.label}
                          </b>
                          <code
                            className={`block truncate font-mono text-[11.5px] ${
                              active ? "text-[#453112]" : "text-[var(--text-muted)]"
                            }`}
                          >
                            {step.desc}
                          </code>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Expandable Ledger of Additional Projects (11 more projects) */}
            <div className="bento-card mt-6 p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--bg-surface-2)] text-[var(--accent-violet)]">
                    <Layers className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-[20px] font-semibold text-[var(--text-primary)]">
                      More shipped work &amp; open-source archive
                    </h3>
                    <p className="font-mono text-[12px] text-[var(--text-muted)]">
                      {archiveProjects.length} additional web, ML, community &amp; desktop projects
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setShowArchive((v) => !v)}
                    className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface-2)] px-4 font-mono text-[12.5px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-amber)] hover:text-[var(--accent-amber)]"
                  >
                    {showArchive
                      ? "Collapse archive"
                      : `Browse all ${PROJECTS_METADATA.length} projects`}
                  </button>
                  <a
                    href="https://github.com/Achmad96?tab=repositories"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[var(--text-primary)] px-4 font-mono text-[12.5px] font-semibold text-[var(--bg-canvas)] transition-transform hover:-translate-y-0.5"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>GitHub Repos</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {showArchive && (
                <div className="panel-reveal mt-6 divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
                  {archiveProjects.map((project) => (
                    <div
                      key={project.id}
                      className="grid grid-cols-1 items-center gap-3 py-4 transition-colors sm:grid-cols-[minmax(170px,0.9fr)_minmax(0,1.8fr)_auto] sm:gap-6"
                    >
                      <div>
                        <span className="font-mono text-[11px] text-[var(--accent-amber)]">
                          {project.categoryLabel}
                        </span>
                        <h4 className="font-display text-[17px] font-semibold text-[var(--text-primary)]">
                          {project.title}
                        </h4>
                      </div>

                      <div>
                        <p className="text-[14px] leading-relaxed text-[var(--text-secondary)]">
                          {project.highlight}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {project.tech.slice(0, 4).map((t) => (
                            <span
                              key={t}
                              className="rounded-md bg-[var(--bg-surface-2)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center gap-3 font-mono text-[12px]">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
                          >
                            <Github className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Code</span>
                          </a>
                        )}
                        {project.url && (
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-[var(--accent-amber)] hover:underline"
                          >
                            <span>Live</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          /* FILTERED CATEGORY VIEW */
          <div className="panel-reveal grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => renderObsidianTile(project, false))}
          </div>
        )}
      </div>
    </section>
  );
}
