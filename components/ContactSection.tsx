"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Mail,
  Github,
  Linkedin,
  BookOpen,
  Award,
  Copy,
  Check,
  ArrowUpRight,
  Send,
  ChevronDown,
} from "lucide-react";
import { toast } from "sonner";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [composerOpen, setComposerOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const emailAddress = "work.achmadraihan@gmail.com";

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    toast.success("Email copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  const getEmailContent = () => {
    const subjectText = formData.subject.trim()
      ? formData.subject.trim()
      : `Portfolio Inquiry from ${formData.name.trim() || "Visitor"}`;

    const bodyText = `Hi Raihan,\n\n${formData.message.trim()}\n\n---\nSender: ${formData.name.trim() || "Anonymous"}\nEmail: ${formData.email.trim() || "Not provided"}`;

    return { subjectText, bodyText };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }

    const { subjectText, bodyText } = getEmailContent();
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      emailAddress
    )}&su=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;

    window.open(gmailUrl, "_blank", "noopener,noreferrer");
    toast.success("Opening Gmail with your message...");
  };

  const handleMailto = () => {
    const { subjectText, bodyText } = getEmailContent();
    window.location.href = `mailto:${emailAddress}?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(bodyText)}`;
  };

  return (
    <section id="contact" className="pt-[clamp(88px,11vw,148px)]">
      <div className="editorial-wrap">
        <p className="editorial-eyebrow mb-5">05 · Contact</p>

        <div className="mb-9 flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-[clamp(36px,4.8vw,66px)] font-semibold leading-[1.02] tracking-[-0.035em] text-[var(--text-primary)]">
            Say <em className="editorial-em">hello</em>
          </h2>
          <p className="max-w-[34em] text-[15.5px] leading-relaxed text-[var(--text-muted)]">
            Open to machine learning internships, computer vision research, and full-stack
            engineering collaborations.
          </p>
        </div>

        {/* 12-Column Editorial Pastel + Obsidian Bento Contact Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-6 lg:grid-cols-12">
          {/* Primary Email Card (Electric Amber, span 6) */}
          <div className="bento-card bento-card-hover bento-amber group flex min-h-[215px] flex-col justify-between p-6 sm:col-span-6 lg:col-span-6">
            <div className="flex items-start justify-between gap-3">
              <span className="grid h-14 w-14 place-items-center rounded-[18px] bg-[#171104]/10 text-[#171104] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105">
                <Mail className="h-6 w-6" aria-hidden="true" />
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email"
                  className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[#171104]/20 bg-[#171104]/[0.07] px-3.5 font-mono text-[12px] font-semibold text-[#171104] transition-colors hover:bg-[#171104] hover:text-[#f5b841]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
                <a
                  href={`mailto:${emailAddress}`}
                  aria-label="Send email"
                  className="grid h-10 w-10 place-items-center rounded-full bg-[#171104] text-[#f5b841] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <a href={`mailto:${emailAddress}`} className="mt-6 block">
              <b className="block break-all font-display text-[clamp(22px,2.5vw,34px)] font-semibold leading-[1.1] tracking-[-0.03em] text-[#171104]">
                {emailAddress}
              </b>
              <code className="mt-1.5 block font-mono text-[13px] text-[#453112]">
                Internships, applied ML, or production systems
              </code>
            </a>
          </div>

          {/* GitHub Card (Midnight Obsidian, span 3) */}
          <a
            href="https://github.com/Achmad96"
            target="_blank"
            rel="noopener noreferrer"
            className="bento-card bento-card-hover group flex min-h-[215px] flex-col justify-between p-6 sm:col-span-3 lg:col-span-3"
          >
            <div className="flex items-start justify-between">
              <span className="grid h-14 w-14 place-items-center rounded-[18px] bg-[var(--bg-surface-2)] text-[var(--text-primary)] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105">
                <Github className="h-6 w-6" aria-hidden="true" />
              </span>
              <ArrowUpRight
                className="h-5 w-5 text-[var(--text-muted)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-amber)]"
                aria-hidden="true"
              />
            </div>

            <div className="mt-6">
              <b className="block font-display text-[26px] font-semibold leading-tight tracking-[-0.03em] text-[var(--text-primary)]">
                GitHub
              </b>
              <code className="mt-1 block font-mono text-[13px] text-[var(--text-muted)]">
                @Achmad96
              </code>
            </div>
          </a>

          {/* LinkedIn Card (Slate Violet pastel, span 3) */}
          <a
            href="https://www.linkedin.com/in/achmad-raihan-mamad"
            target="_blank"
            rel="noopener noreferrer"
            className="bento-card bento-card-hover bento-violet group flex min-h-[215px] flex-col justify-between p-6 sm:col-span-3 lg:col-span-3"
          >
            <div className="flex items-start justify-between">
              <span className="grid h-14 w-14 place-items-center rounded-[18px] bg-[#1b1636]/10 text-[#1b1636] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105">
                <Linkedin className="h-6 w-6" aria-hidden="true" />
              </span>
              <ArrowUpRight
                className="h-5 w-5 text-[#1b1636] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </div>

            <div className="mt-6">
              <b className="block font-display text-[26px] font-semibold leading-tight tracking-[-0.03em] text-[#1b1636]">
                LinkedIn
              </b>
              <code className="mt-1 block font-mono text-[13px] text-[#483f72]">
                in/achmad-raihan-mamad
              </code>
            </div>
          </a>

          {/* Kaggle Card (Emerald pastel, span 4) */}
          <a
            href="https://www.kaggle.com/achmadraihan96"
            target="_blank"
            rel="noopener noreferrer"
            className="bento-card bento-card-hover bento-emerald group flex min-h-[215px] flex-col justify-between p-6 sm:col-span-3 lg:col-span-4"
          >
            <div className="flex items-start justify-between">
              <span className="grid h-14 w-14 place-items-center rounded-[18px] bg-[#08291d]/10 text-[#08291d] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105">
                <Award className="h-6 w-6" aria-hidden="true" />
              </span>
              <ArrowUpRight
                className="h-5 w-5 text-[#08291d] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </div>

            <div className="mt-6">
              <b className="block font-display text-[26px] font-semibold leading-tight tracking-[-0.03em] text-[#08291d]">
                Kaggle
              </b>
              <code className="mt-1 block font-mono text-[13px] text-[#235c47]">
                Notebooks, datasets &amp; ML certs
              </code>
            </div>
          </a>

          {/* Articles Card (Coral pastel, span 4) */}
          <Link
            href="/articles"
            className="bento-card bento-card-hover bento-coral group flex min-h-[215px] flex-col justify-between p-6 sm:col-span-3 lg:col-span-4"
          >
            <div className="flex items-start justify-between">
              <span className="grid h-14 w-14 place-items-center rounded-[18px] bg-[#2d0b14]/10 text-[#2d0b14] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105">
                <BookOpen className="h-6 w-6" aria-hidden="true" />
              </span>
              <ArrowUpRight
                className="h-5 w-5 text-[#2d0b14] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </div>

            <div className="mt-6">
              <b className="block font-display text-[26px] font-semibold leading-tight tracking-[-0.03em] text-[#2d0b14]">
                Articles
              </b>
              <code className="mt-1 block font-mono text-[13px] text-[#6d2638]">
                Architecture notes &amp; ML deep dives
              </code>
            </div>
          </Link>

          {/* Portrait Photo Bento Tile (span 4) */}
          <div className="bento-card relative min-h-[240px] p-0 sm:col-span-6 lg:col-span-4">
            <Image
              src="/profile-avatar.png"
              alt="Achmad Raihan — Machine Learning & Software Engineer in Surabaya, Indonesia"
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover object-top"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#090a0f]/95 via-[#090a0f]/40 to-transparent p-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[#090a0f]/80 px-3 py-1 font-mono text-[11.5px] text-[var(--text-primary)] backdrop-blur-md">
                <i className="live-dot" aria-hidden="true" />
                <span>Surabaya, East Java · ID</span>
              </span>
            </div>
          </div>
        </div>

        {/* Collapsible Direct Message Composer (Obsidian Surface) */}
        <div className="bento-card mt-4 overflow-hidden">
          <button
            type="button"
            onClick={() => setComposerOpen((v) => !v)}
            aria-expanded={composerOpen}
            className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[var(--bg-surface-2)]/60 sm:px-7"
          >
            <div className="flex items-center gap-3.5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--bg-surface-2)] text-[var(--accent-amber)]">
                <Send className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-[19px] font-semibold text-[var(--text-primary)]">
                  Compose a quick message directly
                </h3>
                <p className="font-mono text-[12px] text-[var(--text-muted)]">
                  Prefills Gmail web or your default mail client
                </p>
              </div>
            </div>

            <ChevronDown
              className={`h-5 w-5 shrink-0 text-[var(--text-muted)] transition-transform duration-300 ${
                composerOpen ? "rotate-180 text-[var(--accent-amber)]" : ""
              }`}
              aria-hidden="true"
            />
          </button>

          {composerOpen && (
            <form
              onSubmit={handleSubmit}
              className="panel-reveal space-y-4 border-t border-[var(--border-subtle)] bg-[var(--bg-viewport)]/70 p-6 sm:p-7"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-[12px] text-[var(--text-secondary)]"
                  >
                    Your Name <span className="text-[var(--accent-amber)]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-colors focus:border-[var(--accent-amber)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-[12px] text-[var(--text-secondary)]"
                  >
                    Your Email <span className="text-[var(--accent-amber)]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-colors focus:border-[var(--accent-amber)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-[12px] text-[var(--text-secondary)]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. ML internship, computer vision collaboration"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-colors focus:border-[var(--accent-amber)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-[12px] text-[var(--text-secondary)]"
                >
                  Message <span className="text-[var(--accent-amber)]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Write your message here..."
                  className="w-full resize-y rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-colors focus:border-[var(--accent-amber)] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-[var(--accent-amber)] px-6 text-sm font-semibold text-[var(--accent-amber-ink)] transition-transform hover:-translate-y-0.5"
                >
                  <span>Send via Gmail</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={handleMailto}
                  className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] px-5 font-mono text-[13px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]"
                >
                  Open default mail app
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
