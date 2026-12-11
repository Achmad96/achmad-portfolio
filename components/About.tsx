"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Eye,
  Sparkles,
  Server,
  Copy,
  CheckCheck,
} from "lucide-react";
import { toast } from "sonner";

type FocusId = "vision" | "rag" | "systems";

interface FocusTrack {
  id: FocusId;
  tabLabel: string;
  surfaceClass: string;
  inkColor: string;
  mutedColor: string;
  tileBg: string;
  borderColor: string;
  chip: string;
  question: string;
  summary: string;
  stack: string;
  primaryCta: { label: string; href: string; external?: boolean };
  secondaryCta: { label: string; href: string; external?: boolean };
  resultsTitle: string;
  results: string[];
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

const FOCUS_TRACKS: FocusTrack[] = [
  {
    id: "vision",
    tabLabel: "Computer Vision",
    surfaceClass: "bento-parchment",
    inkColor: "#191714",
    mutedColor: "#544e44",
    tileBg: "rgba(25, 23, 20, 0.075)",
    borderColor: "rgba(25, 23, 20, 0.16)",
    chip: "Real-Time Perception · YOLO & OpenCV",
    question: "Can deep learning models perceive fast and accurately under real-world noise?",
    summary:
      "I design and optimize computer vision pipelines for live camera feeds and broadcast video—combining Ultralytics YOLO detection, multi-object spatial tracking, and low-latency edge inference.",
    stack: "PyTorch · Ultralytics YOLOv12 / v11 · OpenCV · Diffusion Models · Spatial Telemetry",
    primaryCta: {
      label: "Inspect Jimamet",
      href: "https://github.com/Achmad96/jimamet",
      external: true,
    },
    secondaryCta: {
      label: "Drowsiness Detector",
      href: "https://github.com/Achmad96/DRIVER-DROWSINESS-DETECTION-YOLOV11",
      external: true,
    },
    resultsTitle: "Verified Outcomes",
    results: [
      "85% multi-object tracking accuracy on broadcast sports clips with sub-5s tactical summary latency (Captiveau).",
      "Reduced manual match-tagging workflow by ~30% via automated 2D on-field coordinate extraction.",
      "Live YOLOv12 food recognition paired with streaming clinical nutrition coaching in Jimamet.",
      "Real-time YOLOv11 facial fatigue & yawning monitoring for edge driver safety alerting.",
    ],
    icon: Eye,
  },
  {
    id: "rag",
    tabLabel: "Hybrid RAG & ML",
    surfaceClass: "bento-violet",
    inkColor: "#1b1636",
    mutedColor: "#483f72",
    tileBg: "rgba(27, 22, 54, 0.08)",
    borderColor: "rgba(27, 22, 54, 0.16)",
    chip: "98% Inference Accuracy · Grounded AI",
    question: "How do we ground model outputs in domain knowledge and beat severe class imbalance?",
    summary:
      "From blending dense pgvector embeddings with lexical TF-IDF retrieval to generating realistic synthetic transaction datasets with NVIDIA NeMo, I focus on rigorous evaluation and trustworthy inference.",
    stack: "pgvector · TF-IDF · NVIDIA NeMo Data Designer · PyTorch · Scikit-Learn · IndoBERT",
    primaryCta: {
      label: "Fraud Detection Pipeline",
      href: "https://github.com/Achmad96/synthetic-fraud-detection-dataset",
      external: true,
    },
    secondaryCta: {
      label: "Toddler Nutrition Live",
      href: "https://toddler-nutrition-analysis.streamlit.app/",
      external: true,
    },
    resultsTitle: "Verified Outcomes",
    results: [
      "98% held-out inference accuracy on supervised deep anomaly detection for financial fraud (Webtocrat).",
      "Built a synthetic tabular transaction generator with NVIDIA NeMo to counter extreme fraud class imbalance.",
      "Hybrid RAG (pgvector + TF-IDF) powering grounded clinical nutrition responses with Gemini 2.5 Flash.",
      "WHO Anthro z-score stunting risk classifier deployed live on Streamlit for pediatric growth screening.",
    ],
    icon: Sparkles,
  },
  {
    id: "systems",
    tabLabel: "Web & Mobile Systems",
    surfaceClass: "bento-emerald",
    inkColor: "#08291d",
    mutedColor: "#235c47",
    tileBg: "rgba(8, 41, 29, 0.085)",
    borderColor: "rgba(8, 41, 29, 0.16)",
    chip: "Production Engineering · Web & Edge",
    question: "How do backends and mobile apps stay fast under lock contention and network drops?",
    summary:
      "A strong model only matters when the software around it holds up in production. I architect transactional APIs, async ASGI services, and offline-first mobile apps engineered for reliability.",
    stack: "Django ASGI · Spring Boot 3 · Next.js · React Native · Expo · PostgreSQL · SQLite WAL",
    primaryCta: {
      label: "Nongki Source",
      href: "https://github.com/Achmad96/nongki",
      external: true,
    },
    secondaryCta: {
      label: "AeroStride Mobile",
      href: "https://github.com/Achmad96/AeroStride",
      external: true,
    },
    resultsTitle: "Verified Outcomes",
    results: [
      "Deterministic PESSIMISTIC_WRITE row locks + Idempotency-Key guards eliminating double-bookings in Nongki.",
      "Offline-native GPS tracker with Android foreground services and 5-second atomic SQLite WAL crash recovery.",
      "Cut average page load times by ~20% across freelance client platforms and 10,000-row live dashboards.",
      "Decoupled Daphne ASGI / Django REST + Next.js + Supabase stack serving real-time multimodal inference.",
    ],
    icon: Server,
  },
];

export default function About() {
  const [activeId, setActiveId] = useState<FocusId>("vision");
  const [copied, setCopied] = useState(false);

  const activeTrack = FOCUS_TRACKS.find((t) => t.id === activeId) ?? FOCUS_TRACKS[0];
  const DecoIcon = activeTrack.icon;
  const emailAddress = "work.achmadraihan@gmail.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    toast.success("Email copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="focus" className="pt-[clamp(80px,10vw,136px)]">
      {/* Preserve #about anchor compatibility */}
      <span id="about" className="sr-only" aria-hidden="true" />

      <div className="editorial-wrap">
        <p className="editorial-eyebrow mb-5">01 · Engineering Focus</p>

        {/* Section Header + Sliding Pill Tabs */}
        <div className="mb-9 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div className="max-w-[740px]">
            <h2 className="font-display text-[clamp(32px,4.5vw,62px)] font-semibold leading-[1.03] tracking-[-0.035em] text-[var(--text-primary)] text-balance">
              How do machine learning <em className="editorial-em">models</em> become reliable
              software in people&apos;s <em className="editorial-em">hands</em>?
            </h2>
            <p className="mt-4 max-w-[38em] text-[16.5px] leading-relaxed text-[var(--text-muted)]">
              Information Systems student at UIN Sunan Ampel Surabaya (GPA 3.86/4.00) bridging
              experimental deep learning notebooks and dependable production software.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Engineering focus areas"
            className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5"
          >
            {FOCUS_TRACKS.map((track) => {
              const Icon = track.icon;
              const isSelected = track.id === activeId;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(track.id)}
                  className={`inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 text-[14px] font-medium transition-all duration-300 ${
                    isSelected
                      ? "bg-[var(--accent-amber)] font-semibold text-[var(--accent-amber-ink)] shadow-sm"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{track.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Pastel Editorial Feature Bento Card (High-Contrast Ink Discipline) */}
        <article
          key={activeTrack.id}
          className={`bento-card bento-card-hero panel-reveal ${activeTrack.surfaceClass} grid grid-cols-1 gap-8 p-6 sm:p-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-10`}
        >
          {/* Left Narrative */}
          <div className="relative z-10 flex flex-col items-start">
            <span
              className="status-chip"
              style={{
                border: `1px solid ${activeTrack.borderColor}`,
                color: activeTrack.inkColor,
              }}
            >
              <i
                className="inline-block h-2 w-2 rounded-full"
                style={{ backgroundColor: activeTrack.inkColor }}
                aria-hidden="true"
              />
              <span>{activeTrack.chip}</span>
            </span>

            <h3
              className="mt-5 font-display text-[clamp(26px,3.1vw,42px)] font-semibold leading-[1.08] tracking-[-0.03em] text-balance"
              style={{ color: activeTrack.inkColor }}
            >
              {activeTrack.question}
            </h3>

            <p
              className="mt-4 max-w-[34em] text-[17px] leading-[1.6]"
              style={{ color: activeTrack.inkColor, opacity: 0.92 }}
            >
              {activeTrack.summary}
            </p>

            <p
              className="mt-4 font-mono text-[13px] leading-relaxed"
              style={{ color: activeTrack.mutedColor }}
            >
              {activeTrack.stack}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <a
                href={activeTrack.primaryCta.href}
                target={activeTrack.primaryCta.external ? "_blank" : undefined}
                rel={activeTrack.primaryCta.external ? "noopener noreferrer" : undefined}
                className="inline-flex h-12 items-center gap-2 rounded-full px-5 text-[14.5px] font-semibold transition-transform duration-300 hover:-translate-y-0.5"
                style={{
                  backgroundColor: activeTrack.inkColor,
                  color: "#f4f1ea",
                }}
              >
                <span>{activeTrack.primaryCta.label}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={activeTrack.secondaryCta.href}
                target={activeTrack.secondaryCta.external ? "_blank" : undefined}
                rel={activeTrack.secondaryCta.external ? "noopener noreferrer" : undefined}
                className="inline-flex h-12 items-center gap-2 rounded-full px-5 text-[14.5px] font-medium transition-transform duration-300 hover:-translate-y-0.5"
                style={{
                  border: `1px solid ${activeTrack.borderColor}`,
                  color: activeTrack.inkColor,
                }}
              >
                <span>{activeTrack.secondaryCta.label}</span>
                <ArrowUpRight className="h-4 w-4 opacity-70" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Results Panel (.mine) */}
          <div
            className="relative z-10 self-start rounded-[20px] p-6"
            style={{ backgroundColor: activeTrack.tileBg }}
          >
            <h4
              className="mb-4 font-mono text-[12px] font-semibold tracking-[0.14em] uppercase"
              style={{ color: activeTrack.mutedColor }}
            >
              {activeTrack.resultsTitle}
            </h4>
            <ul className="grid gap-3.5">
              {activeTrack.results.map((item, idx) => (
                <li
                  key={idx}
                  className="grid grid-cols-[18px_1fr] gap-2.5 text-[15px] leading-[1.48]"
                  style={{ color: activeTrack.inkColor }}
                >
                  <span
                    className="mt-2 h-2 w-2 rounded-full border-2"
                    style={{ borderColor: activeTrack.inkColor }}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Subtle Decorative Icon Watermark */}
          <span
            className="pointer-events-none absolute -right-7 -bottom-9 opacity-[0.08]"
            style={{ color: activeTrack.inkColor }}
            aria-hidden="true"
          >
            <DecoIcon className="h-60 w-60" strokeWidth={1.3} />
          </span>
        </article>

        {/* Compact Midnight Obsidian Profile Strip */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="bento-card px-5 py-4">
            <span className="block font-mono text-[11.5px] tracking-[0.1em] text-[var(--text-muted)] uppercase">
              Degree
            </span>
            <p className="mt-1 font-display text-[15.5px] font-semibold text-[var(--text-primary)]">
              S.Kom Information Systems
            </p>
            <p className="font-mono text-[12px] text-[var(--accent-amber)]">UINSA · GPA 3.86 / 4.00</p>
          </div>

          <div className="bento-card px-5 py-4">
            <span className="block font-mono text-[11.5px] tracking-[0.1em] text-[var(--text-muted)] uppercase">
              Location
            </span>
            <p className="mt-1 font-display text-[15.5px] font-semibold text-[var(--text-primary)]">
              Surabaya, Indonesia
            </p>
            <p className="font-mono text-[12px] text-[var(--text-muted)]">UTC+7 · Remote Ready</p>
          </div>

          <div className="bento-card px-5 py-4">
            <span className="block font-mono text-[11.5px] tracking-[0.1em] text-[var(--text-muted)] uppercase">
              Languages
            </span>
            <p className="mt-1 font-display text-[15.5px] font-semibold text-[var(--text-primary)]">
              ID · EN · JP
            </p>
            <p className="font-mono text-[12px] text-[var(--text-muted)]">
              Native · Working · JLPT N5
            </p>
          </div>

          <div className="bento-card flex items-center justify-between gap-3 px-5 py-4">
            <div className="min-w-0">
              <span className="block font-mono text-[11.5px] tracking-[0.1em] text-[var(--text-muted)] uppercase">
                Direct Email
              </span>
              <a
                href={`mailto:${emailAddress}`}
                className="mt-1 block truncate font-mono text-[13px] font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-amber)]"
              >
                {emailAddress}
              </a>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              title="Copy email address"
              aria-label="Copy email address"
              className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-amber)] hover:text-[var(--accent-amber)]"
            >
              {copied ? (
                <CheckCheck className="h-4 w-4 text-[var(--accent-emerald)]" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
