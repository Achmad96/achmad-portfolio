"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Github, Linkedin, Mail, BookOpen, Code2, Award } from "lucide-react";

const PHASES = [
  {
    id: 0,
    short: "Ingest",
    code: "01 · INGEST",
    headline: "Raw frames, telemetry, and user events stream in from web and mobile clients.",
    stack: "camera.frame · events.stream · gps.sqlite.wal",
    color: "#d8d4cb",
  },
  {
    id: 1,
    short: "Detect",
    code: "02 · DETECT",
    headline: "YOLO and deep classifiers detect objects, fatigue, and anomalies in real time.",
    stack: "Ultralytics YOLOv12/v11 · PyTorch · NVIDIA NeMo",
    color: "#f5b841",
  },
  {
    id: 2,
    short: "Retrieve",
    code: "03 · RETRIEVE",
    headline: "Hybrid RAG blends pgvector embeddings with TF-IDF to retrieve grounded context.",
    stack: "pgvector · TF-IDF · Gemini 2.5 · IndoBERT",
    color: "#c4b5fd",
  },
  {
    id: 3,
    short: "Ship",
    code: "04 · SHIP",
    headline: "Django ASGI, Spring Boot, Next.js, and Expo deliver low-latency results to users.",
    stack: "200 OK · 42ms · atomic SQLite · PESSIMISTIC_WRITE",
    color: "#34d399",
  },
] as const;

const MARQUEE_ITEMS = [
  "Deep Learning & Computer Vision",
  "Real-Time YOLO Inference",
  "Hybrid RAG (pgvector + TF-IDF)",
  "Synthetic Data & Fraud Anomaly ML",
  "Django ASGI & Spring Boot 3",
  "Offline-First Mobile & Atomic SQLite",
  "Next.js & TypeScript Systems",
];

const HERO_LINKS = [
  { label: "GitHub", href: "https://github.com/Achmad96", icon: Github, external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/achmad-raihan-mamad", icon: Linkedin, external: true },
  { label: "Kaggle", href: "https://www.kaggle.com/achmadraihan96", icon: Award, external: true },
  { label: "LeetCode", href: "https://leetcode.com/u/achmad-raihan/", icon: Code2, external: true },
  { label: "Email", href: "mailto:work.achmadraihan@gmail.com", icon: Mail, external: false },
  { label: "Articles", href: "/articles", icon: BookOpen, external: false },
];

export default function Hero() {
  const [phase, setPhase] = useState<number>(1);
  const [autoPlay, setAutoPlay] = useState<boolean>(true);
  const [confidence, setConfidence] = useState<number>(75);
  const [hybridRag, setHybridRag] = useState<boolean>(true);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setPhase((prev) => (prev + 1) % PHASES.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const activePhase = PHASES[phase];
  const confDecimal = (confidence / 100).toFixed(2);
  const showPrimaryBox = confidence <= 98;
  const showSecondaryBox = confidence <= 95;
  const ringProgress = ((phase + 1) / PHASES.length) * 4;

  const selectPhase = (idx: number) => {
    setAutoPlay(false);
    setPhase(idx);
  };

  return (
    <section className="hero-blur-reveal relative pt-28 sm:pt-32">
      <div className="editorial-wrap">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-10">
          {/* Left Column: Editorial Identity */}
          <div className="flex flex-col items-start">
            {/* Identity Pill */}
            <span className="inline-flex items-center gap-3 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 py-1.5 pr-4 pl-1.5 text-[13.5px] font-medium text-[var(--text-secondary)]">
              <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface-2)]">
                <Image
                  src="/profile-avatar.png"
                  alt="Achmad Raihan portrait"
                  fill
                  priority
                  sizes="36px"
                  className="object-cover object-top"
                />
              </span>
              <span className="font-mono text-[12.5px] text-[var(--text-secondary)]">
                Surabaya, ID · ML &amp; Software Engineering
              </span>
            </span>

            {/* Monumental Display Heading */}
            <h1 className="mt-7 font-display text-[clamp(56px,8.8vw,122px)] font-semibold leading-[0.88] tracking-[-0.03em]">
              <span className="block text-[var(--text-primary)]">Achmad</span>
              <span className="hero-name-amber block">Raihan</span>
            </h1>

            {/* Editorial Lead with Italic Serif Emphasis */}
            <p className="mt-7 max-w-[18em] font-display text-[clamp(22px,2.45vw,33px)] font-medium leading-[1.22] tracking-[-0.025em] text-[var(--text-secondary)] text-balance">
              I build deep learning &amp; computer vision{" "}
              <em className="editorial-em">models</em>, and the web and mobile systems that{" "}
              <em className="editorial-em">ship</em> them.
            </p>

            {/* Expanding Social Pill Links */}
            <div className="mt-8 flex flex-wrap items-center gap-2">
              {HERO_LINKS.map((item) => {
                const Icon = item.icon;
                if (item.external) {
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      title={item.label}
                      className="expand-pill"
                    >
                      <Icon className="h-[19px] w-[19px] shrink-0" aria-hidden="true" />
                      <span className="expand-label">{item.label}</span>
                    </a>
                  );
                }
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    aria-label={item.label}
                    title={item.label}
                    className="expand-pill"
                  >
                    <Icon className="h-[19px] w-[19px] shrink-0" aria-hidden="true" />
                    <span className="expand-label">{item.label}</span>
                  </Link>
                );
              })}
            </div>

            {/* Live Status Chip */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="status-chip border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 text-[var(--text-primary)]">
                <i className="live-dot" aria-hidden="true" />
                <span>Open to ML &amp; SWE internships and collaborations</span>
              </span>
            </div>
          </div>

          {/* Right Column: Interactive ML-to-Prod Loop Stage (mirrors banner.svg) */}
          <div className="hero-surface relative flex flex-col overflow-hidden shadow-[0_28px_70px_-34px_#000]">
            {/* Visual Stage */}
            <div className="relative px-4 pt-12 pb-3 sm:px-5 sm:pt-12">
              <span className="absolute top-4 left-5 font-mono text-[11px] font-medium tracking-[0.1em] text-[var(--text-muted)] uppercase">
                Illustration · ML-to-Prod Loop
              </span>

              {/* Cycle Ring */}
              <svg
                className="absolute top-3 right-4 h-10 w-10 -rotate-90"
                viewBox="0 0 44 44"
                aria-hidden="true"
              >
                <circle
                  cx="22"
                  cy="22"
                  r="17"
                  fill="none"
                  stroke="rgba(244,241,234,0.12)"
                  strokeWidth="3"
                />
                <circle
                  cx="22"
                  cy="22"
                  r="17"
                  fill="none"
                  stroke="#f5b841"
                  strokeWidth="3"
                  strokeLinecap="round"
                  pathLength={4}
                  strokeDasharray={`${ringProgress} 4`}
                  style={{ transition: "stroke-dasharray 0.7s cubic-bezier(0.22,1,0.36,1)" }}
                />
              </svg>

              {/* 4-Stage Pipeline Schematic SVG */}
              <svg
                viewBox="0 0 640 340"
                className="block h-auto w-full"
                role="img"
                aria-label="Interactive illustration of an ML-to-production loop: Ingest data streams, Detect with YOLO, Retrieve via Hybrid RAG, and Ship to web and mobile."
              >
                {/* Decorative Subtle Topographic Orbits */}
                <ellipse
                  cx="540"
                  cy="42"
                  rx="90"
                  ry="36"
                  transform="rotate(-14 540 42)"
                  fill="none"
                  stroke="#f5b841"
                  strokeOpacity="0.08"
                />
                <ellipse
                  cx="540"
                  cy="42"
                  rx="145"
                  ry="62"
                  transform="rotate(-14 540 42)"
                  fill="none"
                  stroke="#f5b841"
                  strokeOpacity="0.06"
                />

                {/* Animated Conduits between Cards */}
                <path
                  d="M310 84 H330 M310 242 H330 M162 162 V176 M478 162 V176"
                  fill="none"
                  stroke="#64748b"
                  strokeWidth="1.6"
                  className="conduit-dash"
                />
                {/* Feedback Loop Path */}
                <path
                  d="M478 318 V330 Q478 336 470 336 H170 Q162 336 162 330 V318"
                  fill="none"
                  stroke="#f5b841"
                  strokeOpacity={phase === 3 ? 0.78 : 0.3}
                  strokeWidth="1.5"
                  strokeDasharray="4 5"
                  style={{ transition: "stroke-opacity 0.4s ease" }}
                />

                {/* 01 · INGEST (Top-Left) */}
                <g
                  transform="translate(16 14)"
                  onClick={() => selectPhase(0)}
                  className="cursor-pointer"
                >
                  <rect
                    width="294"
                    height="146"
                    rx="18"
                    fill="#121520"
                    stroke={phase === 0 ? "#f4f1ea" : "#272a3d"}
                    strokeWidth={phase === 0 ? 1.8 : 1.2}
                    style={{ transition: "stroke 0.35s ease" }}
                  />
                  <text
                    x="16"
                    y="26"
                    fill={phase === 0 ? "#f4f1ea" : "#8f8c9b"}
                    fontSize="11.5"
                    fontWeight="600"
                    letterSpacing="1"
                    className="font-mono"
                  >
                    01 · INGEST
                  </text>
                  <circle
                    cx="274"
                    cy="22"
                    r="4"
                    fill={phase === 0 ? "#f5b841" : "#2c334a"}
                  />

                  <rect x="16" y="40" width="262" height="28" rx="8" fill="#191d2c" stroke="#2c334a" />
                  <circle cx="32" cy="54" r="4" fill="#f5b841" />
                  <text x="46" y="58" fill="#d8d4cb" fontSize="11.5" className="font-mono">
                    camera.frame · 30fps
                  </text>
                  <rect x="218" y="50" width="48" height="8" rx="4" fill="#272a3d" />
                  <rect
                    x="218"
                    y="50"
                    width={phase === 0 ? 40 : 28}
                    height="8"
                    rx="4"
                    fill="#f5b841"
                    style={{ transition: "width 0.5s ease" }}
                  />

                  <rect x="16" y="75" width="262" height="28" rx="8" fill="#191d2c" stroke="#2c334a" />
                  <circle cx="32" cy="89" r="4" fill="#c4b5fd" />
                  <text x="46" y="93" fill="#d8d4cb" fontSize="11.5" className="font-mono">
                    events.stream
                  </text>
                  <rect x="218" y="85" width="48" height="8" rx="4" fill="#272a3d" />
                  <rect
                    x="218"
                    y="85"
                    width={phase === 0 ? 44 : 34}
                    height="8"
                    rx="4"
                    fill="#c4b5fd"
                    style={{ transition: "width 0.5s ease" }}
                  />

                  <rect x="16" y="110" width="262" height="24" rx="8" fill="#191d2c" stroke="#2c334a" />
                  <circle cx="32" cy="122" r="3.5" fill="#34d399" />
                  <text x="46" y="126" fill="#d8d4cb" fontSize="11.5" className="font-mono">
                    gps.sqlite.wal · 5s atomic
                  </text>
                </g>

                {/* 02 · DETECT (Top-Right) */}
                <g
                  transform="translate(330 14)"
                  onClick={() => selectPhase(1)}
                  className="cursor-pointer"
                >
                  <rect
                    width="294"
                    height="146"
                    rx="18"
                    fill="#121520"
                    stroke={phase === 1 ? "#f5b841" : "#272a3d"}
                    strokeWidth={phase === 1 ? 1.8 : 1.2}
                    style={{ transition: "stroke 0.35s ease" }}
                  />
                  <text
                    x="16"
                    y="26"
                    fill="#f5b841"
                    fontSize="11.5"
                    fontWeight="600"
                    letterSpacing="1"
                    className="font-mono"
                  >
                    02 · DETECT
                  </text>
                  <text
                    x="278"
                    y="26"
                    textAnchor="end"
                    fill="#8f8c9b"
                    fontSize="11"
                    className="font-mono"
                  >
                    YOLO ≥ {confDecimal}
                  </text>

                  {/* Vision Viewport */}
                  <rect x="16" y="38" width="262" height="96" rx="11" fill="#0b0d14" stroke="#272a3d" />
                  <circle cx="102" cy="90" r="27" fill="#191d2c" stroke="#2c334a" strokeWidth="1.4" />
                  <circle cx="102" cy="90" r="16" fill="#23283d" />
                  <rect x="176" y="64" width="54" height="48" rx="9" fill="#191d2c" stroke="#2c334a" strokeWidth="1.4" />

                  {/* Active Laser Scan Line */}
                  <line
                    x1="20"
                    y1={phase === 1 ? 88 : 48}
                    x2="274"
                    y2={phase === 1 ? 88 : 48}
                    stroke="#f5b841"
                    strokeOpacity={phase === 1 ? 0.85 : 0.25}
                    strokeWidth="1.8"
                    style={{ transition: "all 0.65s cubic-bezier(0.22,1,0.36,1)" }}
                  />

                  {/* Primary Bounding Box */}
                  {showPrimaryBox && (
                    <g>
                      <rect
                        x="68"
                        y="58"
                        width="68"
                        height="64"
                        rx="6"
                        fill="#f5b841"
                        fillOpacity="0.14"
                        stroke="#f5b841"
                        strokeWidth="1.8"
                      />
                      <rect x="68" y="43" width="66" height="15" rx="4" fill="#f5b841" />
                      <text
                        x="101"
                        y="54"
                        textAnchor="middle"
                        fill="#171104"
                        fontSize="10"
                        fontWeight="700"
                        className="font-mono"
                      >
                        OBJ 0.98
                      </text>
                    </g>
                  )}

                  {/* Secondary Bounding Box */}
                  {showSecondaryBox && (
                    <g>
                      <rect
                        x="170"
                        y="58"
                        width="66"
                        height="58"
                        rx="6"
                        fill="#34d399"
                        fillOpacity="0.12"
                        stroke="#34d399"
                        strokeWidth="1.6"
                        strokeDasharray="4 3"
                      />
                      <rect x="170" y="43" width="56" height="15" rx="4" fill="#34d399" />
                      <text
                        x="198"
                        y="54"
                        textAnchor="middle"
                        fill="#08291d"
                        fontSize="10"
                        fontWeight="700"
                        className="font-mono"
                      >
                        OK 0.95
                      </text>
                    </g>
                  )}
                </g>

                {/* 03 · RETRIEVE (Bottom-Left) */}
                <g
                  transform="translate(16 174)"
                  onClick={() => selectPhase(2)}
                  className="cursor-pointer"
                >
                  <rect
                    width="294"
                    height="144"
                    rx="18"
                    fill="#121520"
                    stroke={phase === 2 ? "#c4b5fd" : "#272a3d"}
                    strokeWidth={phase === 2 ? 1.8 : 1.2}
                    style={{ transition: "stroke 0.35s ease" }}
                  />
                  <text
                    x="16"
                    y="26"
                    fill="#c4b5fd"
                    fontSize="11.5"
                    fontWeight="600"
                    letterSpacing="1"
                    className="font-mono"
                  >
                    03 · RETRIEVE
                  </text>
                  <text
                    x="278"
                    y="26"
                    textAnchor="end"
                    fill="#8f8c9b"
                    fontSize="11"
                    className="font-mono"
                  >
                    {hybridRag ? "pgvector + TF-IDF" : "pgvector only"}
                  </text>

                  {/* Embedding Space */}
                  <rect x="16" y="38" width="262" height="64" rx="10" fill="#0b0d14" stroke="#272a3d" />
                  <circle cx="48" cy="58" r="3" fill="#475569" />
                  <circle cx="74" cy="86" r="3" fill="#475569" />
                  <circle cx="242" cy="84" r="3" fill="#475569" />
                  <circle cx="152" cy="88" r="3" fill="#475569" />

                  {/* Retrieval Rays */}
                  <path
                    d="M112 70 L176 54 M112 70 L214 68"
                    stroke="#c4b5fd"
                    strokeWidth="1.6"
                    strokeDasharray="4 3"
                  />
                  {hybridRag && (
                    <path
                      d="M112 70 L182 86"
                      stroke="#f5b841"
                      strokeWidth="1.6"
                      strokeDasharray="4 3"
                    />
                  )}
                  <circle cx="176" cy="54" r="5" fill="#c4b5fd" />
                  <circle cx="214" cy="68" r="5.5" fill="#34d399" />
                  <circle
                    cx="182"
                    cy="86"
                    r="5"
                    fill={hybridRag ? "#f5b841" : "#475569"}
                  />

                  {/* Query Point */}
                  <circle
                    cx="112"
                    cy="70"
                    r="11"
                    fill="#c4b5fd"
                    fillOpacity="0.2"
                    stroke="#c4b5fd"
                    strokeWidth="1.4"
                  />
                  <circle cx="112" cy="70" r="4" fill="#f4f1ea" />

                  {/* Top-K Bar */}
                  <rect x="16" y="108" width="262" height="24" rx="7" fill="#191d2c" stroke="#2c334a" />
                  <text x="26" y="124" fill="#c4b5fd" fontSize="10.5" className="font-mono">
                    {hybridRag ? "hybrid top-3" : "dense top-2"}
                  </text>
                  <rect x="128" y="116" width="52" height="8" rx="4" fill="#c4b5fd" />
                  <rect
                    x="186"
                    y="116"
                    width={hybridRag ? 42 : 16}
                    height="8"
                    rx="4"
                    fill="#f5b841"
                    style={{ transition: "width 0.4s ease" }}
                  />
                  <rect x="234" y="116" width="34" height="8" rx="4" fill="#34d399" />
                </g>

                {/* 04 · SHIP (Bottom-Right) */}
                <g
                  transform="translate(330 174)"
                  onClick={() => selectPhase(3)}
                  className="cursor-pointer"
                >
                  <rect
                    width="294"
                    height="144"
                    rx="18"
                    fill="#121520"
                    stroke={phase === 3 ? "#34d399" : "#272a3d"}
                    strokeWidth={phase === 3 ? 1.8 : 1.2}
                    style={{ transition: "stroke 0.35s ease" }}
                  />
                  <text
                    x="16"
                    y="26"
                    fill="#34d399"
                    fontSize="11.5"
                    fontWeight="600"
                    letterSpacing="1"
                    className="font-mono"
                  >
                    04 · SHIP
                  </text>
                  <text
                    x="278"
                    y="26"
                    textAnchor="end"
                    fill="#8f8c9b"
                    fontSize="11"
                    className="font-mono"
                  >
                    ASGI · Web · Expo
                  </text>

                  {/* Mini Browser */}
                  <rect x="16" y="38" width="174" height="94" rx="10" fill="#0b0d14" stroke="#2c334a" />
                  <rect x="16" y="38" width="174" height="18" rx="10" fill="#181c2b" />
                  <circle cx="28" cy="47" r="2.7" fill="#fb7185" />
                  <circle cx="38" cy="47" r="2.7" fill="#f5b841" />
                  <circle cx="48" cy="47" r="2.7" fill="#34d399" />
                  <rect
                    x="26"
                    y="64"
                    width="154"
                    height="24"
                    rx="6"
                    fill="#16212c"
                    stroke="#34d399"
                    strokeOpacity={phase === 3 ? 0.85 : 0.4}
                  />
                  <text
                    x="103"
                    y="80"
                    textAnchor="middle"
                    fill="#34d399"
                    fontSize="11"
                    fontWeight="600"
                    className="font-mono"
                  >
                    {hybridRag ? "200 OK · 42ms" : "200 OK · 28ms"}
                  </text>
                  <rect x="26" y="96" width="96" height="8" rx="4" fill="#2c334a" />
                  <rect x="26" y="110" width="136" height="8" rx="4" fill="#22273a" />

                  {/* Mini Mobile */}
                  <rect
                    x="202"
                    y="44"
                    width="76"
                    height="88"
                    rx="12"
                    fill="#0b0d14"
                    stroke="#2c334a"
                    strokeWidth="1.4"
                  />
                  <rect x="230" y="50" width="20" height="3" rx="1.5" fill="#334155" />
                  <rect
                    x="212"
                    y="60"
                    width="56"
                    height="32"
                    rx="6"
                    fill="#171d2c"
                    stroke="#f5b841"
                    strokeOpacity="0.6"
                  />
                  <circle cx="240" cy="76" r="8" fill="#34d399" fillOpacity="0.2" stroke="#34d399" />
                  <path
                    d="M236.5 76 l2.5 2.5 4.5-5"
                    fill="none"
                    stroke="#34d399"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <rect x="212" y="100" width="56" height="7" rx="3" fill="#2c334a" />
                  <rect x="212" y="112" width="40" height="8" rx="3" fill="#34d399" fillOpacity="0.75" />
                </g>
              </svg>
            </div>

            {/* Control Bar */}
            <div className="grid gap-3.5 border-t border-[var(--border-subtle)] bg-[#0c0e16]/70 px-5 pt-4 pb-5">
              {/* Phase Selector Tabs */}
              <div
                role="tablist"
                aria-label="ML-to-production loop stages"
                className="grid grid-cols-4 gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-2)]/70 p-1"
              >
                {PHASES.map((p, idx) => {
                  const selected = idx === phase;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => selectPhase(idx)}
                      className={`inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-full px-2 text-[13px] font-medium transition-all duration-300 ${
                        selected
                          ? "bg-[var(--accent-amber)] font-semibold text-[var(--accent-amber-ink)] shadow-sm"
                          : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      <span className="hidden font-mono text-[11px] opacity-70 sm:inline">
                        {idx + 1}
                      </span>
                      <span>{p.short}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Phase Caption */}
              <div key={activePhase.id} className="panel-reveal min-h-[3.4rem]">
                <p className="font-display text-[17px] font-medium leading-[1.35] tracking-[-0.015em] text-[var(--text-primary)]">
                  {activePhase.headline}
                </p>
                <p className="mt-1 font-mono text-[12px] text-[var(--text-muted)]">
                  {activePhase.stack}
                </p>
              </div>

              {/* Interactive Knobs */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[12px] text-[var(--text-muted)]">
                <label className="flex items-center gap-2.5">
                  <span>Conf ≥ {confDecimal}</span>
                  <input
                    type="range"
                    min={50}
                    max={99}
                    value={confidence}
                    onChange={(e) => {
                      setAutoPlay(false);
                      setPhase(1);
                      setConfidence(Number(e.target.value));
                    }}
                    aria-label="Detection confidence threshold"
                    className="amber-range w-28 sm:w-36"
                  />
                </label>

                <label className="flex cursor-pointer items-center gap-2.5">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={hybridRag}
                    onClick={() => {
                      setAutoPlay(false);
                      setPhase(2);
                      setHybridRag((v) => !v);
                    }}
                    className={`relative h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors duration-300 ${
                      hybridRag ? "bg-[var(--accent-emerald)]" : "bg-[var(--border-strong)]"
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-[var(--text-primary)] transition-transform duration-300 ${
                        hybridRag ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                  <span>Hybrid RAG</span>
                </label>
              </div>

              {/* Legend */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11.5px] text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <i className="inline-block h-2.5 w-2.5 rounded-[3px] bg-[#94a3b8]" />
                  input stream
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <i className="inline-block h-2.5 w-2.5 rounded-[3px] bg-[var(--accent-amber)]" />
                  yolo / dl
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <i className="inline-block h-2.5 w-2.5 rounded-[3px] bg-[var(--accent-violet)]" />
                  hybrid rag
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <i className="inline-block h-2.5 w-2.5 rounded-[3px] bg-[var(--accent-emerald)]" />
                  prod deploy
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Capability Marquee */}
      <div className="marquee-strip mt-16" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <React.Fragment key={dup}>
              {MARQUEE_ITEMS.map((item) => (
                <span key={`${dup}-${item}`} className="inline-flex items-center gap-11">
                  <span>{item}</span>
                  <b className="font-normal text-[var(--accent-amber)]">✦</b>
                </span>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
