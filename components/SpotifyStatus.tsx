"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { SiSpotify } from "react-icons/si";
import { ArrowUpRight } from "lucide-react";
import type { SpotifyNowPlayingResponse } from "@/lib/spotify";

export default function SpotifyStatus({
  className = "",
}: {
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [data, setData] = useState<SpotifyNowPlayingResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "150px 0px 150px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const fetchSpotify = async () => {
    try {
      const res = await fetch("/api/spotify");
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } catch {
      // ignore network errors
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isVisible) return;

    fetchSpotify();

    const interval = setInterval(() => {
      if (typeof document !== "undefined" && document.visibilityState === "visible") {
        fetchSpotify();
      }
    }, 20000);

    return () => clearInterval(interval);
  }, [isVisible]);

  const isPlaying = data?.isPlaying;
  const hasTrack = Boolean(data?.title && data?.artist);

  return (
    <div
      ref={containerRef}
      className={`inline-flex max-w-xs items-center gap-3 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-1.5 pr-4 pl-2 transition-colors ${className}`}
    >
      {/* Album Art or Icon */}
      <div className="relative flex shrink-0 items-center justify-center">
        {hasTrack && data?.albumImageUrl ? (
          <div className="relative h-8 w-8 overflow-hidden rounded-full border border-[var(--border-strong)]">
            <Image
              src={data.albumImageUrl}
              alt={data.title || "Album Art"}
              fill
              sizes="32px"
              className={`object-cover ${isPlaying ? "animate-pulse" : "opacity-85"}`}
            />
          </div>
        ) : (
          <div className="grid h-8 w-8 place-items-center rounded-full border border-[var(--accent-emerald)]/25 bg-[var(--accent-emerald)]/10 text-[var(--accent-emerald)]">
            <SiSpotify className="h-4 w-4" aria-hidden="true" />
          </div>
        )}

        {isPlaying && (
          <span className="absolute -right-0.5 -bottom-0.5 flex h-2.5 w-2.5 items-center justify-center rounded-full bg-[var(--bg-canvas)]">
            <span className="h-2 w-2 rounded-full bg-[var(--accent-emerald)]" />
          </span>
        )}
      </div>

      {/* Track Details */}
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center gap-1.5 font-mono text-[10px] font-medium tracking-[0.08em] uppercase">
          {isPlaying ? (
            <span className="text-[var(--accent-emerald)]">Playing · Spotify</span>
          ) : (
            <span className="text-[var(--text-muted)]">
              {hasTrack ? "Recently Played" : "Spotify · Offline"}
            </span>
          )}
        </div>

        {hasTrack ? (
          <a
            href={data?.songUrl || "https://open.spotify.com"}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link mt-0.5 flex items-center gap-1 truncate text-xs"
            title={`${data?.title} by ${data?.artist}`}
          >
            <span className="truncate font-medium text-[var(--text-primary)] transition-colors group-hover/link:text-[var(--accent-amber)]">
              {data?.title}
            </span>
            <span className="shrink-0 truncate text-[11px] text-[var(--text-muted)]">
              · {data?.artist}
            </span>
            <ArrowUpRight className="h-3 w-3 shrink-0 text-[var(--text-muted)] opacity-0 transition-opacity group-hover/link:opacity-100" />
          </a>
        ) : (
          <span className="mt-0.5 truncate text-xs text-[var(--text-muted)]">
            {loading ? "Checking status..." : "Not playing right now"}
          </span>
        )}
      </div>
    </div>
  );
}
