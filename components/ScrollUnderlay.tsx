"use client";

import { useEffect, useRef } from "react";

export default function ScrollUnderlay() {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const docEl = document.documentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rv1: SVGPathElement | null = null;
    let drop: SVGCircleElement | null = null;
    let rlen = 0;
    let rp = reducedMotion ? 1 : 0;
    let rt = reducedMotion ? 1 : 0;
    let ry0 = 0;
    let rH = 1;
    let raf = 0;

    const lenAtY = (targetY: number) => {
      if (!rv1 || !rlen) return 0;
      let lo = 0;
      let hi = rlen;
      for (let i = 0; i < 18; i++) {
        const mid = (lo + hi) / 2;
        if (rv1.getPointAtLength(mid).y < targetY) lo = mid;
        else hi = mid;
      }
      return lo;
    };

    const draw = () => {
      if (!rv1 || !drop || !rlen) return;
      const len = rp >= 1 ? rlen : lenAtY(ry0 + rH * rp);
      const pt = rv1.getPointAtLength(len);
      rv1.style.strokeDashoffset = String(rlen - len);
      drop.setAttribute("cx", String(pt.x));
      drop.setAttribute("cy", String(pt.y));
    };

    const computeTarget = () => {
      const maxScroll = Math.max(0, docEl.scrollHeight - window.innerHeight);
      if (maxScroll <= 0) return 1;
      const scrollProgress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      if (window.scrollY >= maxScroll - 2) return 1;
      const viewportAnchor = window.innerHeight * (0.72 + 0.28 * scrollProgress);
      return Math.max(0, Math.min(1, (window.scrollY + viewportAnchor - ry0) / rH));
    };

    const loop = () => {
      rp += (rt - rp) * 0.1;
      if (Math.abs(rt - rp) > 0.0004) {
        draw();
        raf = window.requestAnimationFrame(loop);
      } else {
        rp = rt;
        draw();
        raf = 0;
      }
    };

    const updateTargetFromScroll = () => {
      if (reducedMotion || !rlen) return;
      rt = computeTarget();
      if (!raf) {
        raf = window.requestAnimationFrame(loop);
      }
    };

    const buildPath = () => {
      const W = docEl.clientWidth;
      const H = Math.max(docEl.scrollHeight, window.innerHeight);
      const gut = Math.max(18, (W - Math.min(1240, W - 48)) / 2);
      const gx = gut / 2;
      const wig = Math.min(34, gut * 0.45);

      svg.setAttribute("width", String(W));
      svg.setAttribute("height", String(H));
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);

      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("main section[id]")
      );

      let side = 1;
      let px = W * 0.5;
      let py = Math.min(window.innerHeight * 0.78, 760);
      ry0 = py;

      let d = `M${px} ${py}`;
      let rings = "";

      sections.forEach((sec, idx) => {
        const T = sec.offsetTop;
        const P = parseFloat(window.getComputedStyle(sec).paddingTop) || 96;
        const B = T + sec.offsetHeight;
        const x = side > 0 ? W - gx : gx;
        const y1 = T + P * 0.85;
        const my = (py + y1) / 2;
        const h = Math.max(40, B - y1);

        d += `C${px} ${my} ${x} ${my} ${x} ${y1}C${x - wig * side} ${y1 + h / 3} ${x + wig * side} ${y1 + (2 * h) / 3} ${x} ${B}`;

        const cy = y1 + h / 2;
        const angle = idx % 2 ? 16 : -16;
        for (let k = 0; k < 5; k++) {
          const rx = 110 + k * 78;
          const ry = 58 + k * 44;
          rings += `<ellipse class="underlay-contour" cx="${x}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${angle} ${x} ${cy})"/>`;
        }

        px = x;
        py = B;
        side = -side;
      });

      d += `C${px} ${py + 70} ${W * 0.5} ${H - 110} ${W * 0.5} ${H - 24}`;

      svg.innerHTML =
        rings +
        `<path class="underlay-bank" d="${d}"/>` +
        `<path class="underlay-guide" d="${d}"/>` +
        `<path class="underlay-signal" d="${d}"/>` +
        `<circle class="underlay-packet" r="5"/>`;

      rv1 = svg.querySelector<SVGPathElement>(".underlay-signal");
      drop = svg.querySelector<SVGCircleElement>(".underlay-packet");

      if (!rv1) return;
      rlen = rv1.getTotalLength();
      rv1.style.strokeDasharray = `${rlen} ${rlen}`;
      rH = Math.max(1, H - 24 - ry0);

      if (reducedMotion) {
        rp = 1;
        rt = 1;
        draw();
      } else {
        rt = computeTarget();
        rp = rt;
        draw();
      }
    };

    let relayoutTimer: number | undefined;
    const scheduleBuild = () => {
      window.clearTimeout(relayoutTimer);
      relayoutTimer = window.setTimeout(buildPath, 60);
    };

    buildPath();

    window.addEventListener("scroll", updateTargetFromScroll, { passive: true });
    window.addEventListener("resize", scheduleBuild);
    window.addEventListener("load", scheduleBuild);

    const resizeObserver = new ResizeObserver(() => {
      scheduleBuild();
    });
    resizeObserver.observe(document.body);

    if (document.fonts?.ready) {
      document.fonts.ready.then(scheduleBuild).catch(() => {});
    }

    return () => {
      window.removeEventListener("scroll", updateTargetFromScroll);
      window.removeEventListener("resize", scheduleBuild);
      window.removeEventListener("load", scheduleBuild);
      resizeObserver.disconnect();
      window.clearTimeout(relayoutTimer);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      id="under"
      aria-hidden="true"
      className="scroll-underlay"
    />
  );
}
