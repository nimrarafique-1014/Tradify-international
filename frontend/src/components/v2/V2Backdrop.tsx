"use client";

import { useEffect, useRef } from "react";

interface SquareParticle {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  size: number;
  angle: number;
  speed: number;
  phase: number;
  color: string;
}

export const V2_MOBILE_ANCHORS: ReadonlyArray<readonly [number, number, number]> = [
  [0.08, 0.14, 34],
  [0.86, 0.18, 38],
  [0.14, 0.48, 28],
  [0.84, 0.54, 34],
  [0.12, 0.82, 36],
  [0.86, 0.84, 32],
];

export const V2_DESKTOP_ANCHORS: ReadonlyArray<readonly [number, number, number]> = [
  [0.06, 0.16, 56],
  [0.24, 0.12, 32],
  [0.76, 0.14, 36],
  [0.92, 0.2, 62],
  [0.09, 0.46, 44],
  [0.34, 0.42, 28],
  [0.68, 0.48, 32],
  [0.9, 0.54, 52],
  [0.07, 0.8, 54],
  [0.28, 0.84, 30],
  [0.72, 0.82, 34],
  [0.91, 0.82, 58],
];

export const V2_SQUARE_COLORS = ["#1649b8", "#5b1fa0", "#c9157f"] as const;
const COLORS = V2_SQUARE_COLORS;

/**
 * Interactive, refined Version 2 (/v2) fixed background.
 * Uses a single lightweight 60fps canvas for:
 *  - Subtle architectural dot grid that softly illuminates around the cursor
 *  - Balanced floating Tradify-colored squares (visible, tasteful, not cluttered)
 *    that gently drift AND smoothly react to mouse/touch movement.
 */
export function V2Backdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;

    const pointer = { x: -9999, y: -9999, active: false };

    const createSquares = (): SquareParticle[] => {
      const isMobile = width < 768;
      // Balanced count: clearly visible, never overcrowded
      const anchors = isMobile ? V2_MOBILE_ANCHORS : V2_DESKTOP_ANCHORS;

      return anchors.map(([ax, ay, size], i) => {
        const bx = (ax ?? 0.5) * width;
        const by = (ay ?? 0.5) * height;
        return {
          baseX: bx,
          baseY: by,
          x: bx,
          y: by,
          size: size ?? 40,
          angle: (i % 2 === 0 ? 1 : -1) * 0.08,
          speed: 0.45 + (i % 4) * 0.12,
          phase: i * 1.15,
          color: COLORS[i % COLORS.length] ?? "#5b1fa0",
        };
      });
    };

    let squares = createSquares();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      squares = createSquares();
    };

    const drawRoundedRect = (
      x: number,
      y: number,
      s: number,
      r: number
    ) => {
      const half = s / 2;
      ctx.beginPath();
      ctx.moveTo(x - half + r, y - half);
      ctx.lineTo(x + half - r, y - half);
      ctx.quadraticCurveTo(x + half, y - half, x + half, y - half + r);
      ctx.lineTo(x + half, y + half - r);
      ctx.quadraticCurveTo(x + half, y + half, x + half - r, y + half);
      ctx.lineTo(x - half + r, y + half);
      ctx.quadraticCurveTo(x - half, y + half, x - half, y + half - r);
      ctx.lineTo(x - half, y - half + r);
      ctx.quadraticCurveTo(x - half, y - half, x - half + r, y - half);
      ctx.closePath();
    };

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onLeave = () => {
      pointer.active = false;
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    let t = 0;
    const render = () => {
      t += reducedMotion ? 0 : 0.012;
      ctx.clearRect(0, 0, width, height);

      // Visible, refined, interactive rounded squares (dot grid removed as requested)
      for (const sq of squares) {
        const driftX = Math.sin(t * sq.speed + sq.phase) * 10;
        const driftY = Math.cos(t * sq.speed * 0.85 + sq.phase) * 12;

        let targetX = sq.baseX + driftX;
        let targetY = sq.baseY + driftY;
        let highlight = 0;

        if (pointer.active) {
          const dx = sq.x - pointer.x;
          const dy = sq.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          const interactRadius = 210;
          if (dist < interactRadius && dist > 0.1) {
            const pull = 1 - dist / interactRadius;
            const push = pull * 28;
            targetX += (dx / dist) * push;
            targetY += (dy / dist) * push;
            highlight = pull;
          }
        }

        sq.x += (targetX - sq.x) * 0.08;
        sq.y += (targetY - sq.y) * 0.08;

        const rot = sq.angle + Math.sin(t * 0.6 + sq.phase) * 0.08 + highlight * 0.18;
        const scaledSize = sq.size * (1 + highlight * 0.12);

        ctx.save();
        ctx.translate(sq.x, sq.y);
        ctx.rotate(rot);

        drawRoundedRect(0, 0, scaledSize, Math.max(8, scaledSize * 0.22));
        ctx.fillStyle = sq.color;
        ctx.globalAlpha = 0.065 + highlight * 0.1;
        ctx.fill();

        ctx.lineWidth = 1.2 + highlight * 0.7;
        ctx.strokeStyle = sq.color;
        ctx.globalAlpha = 0.22 + highlight * 0.3;
        ctx.stroke();

        ctx.restore();
      }

      ctx.globalAlpha = 1;
      if (!reducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-white"
    >
      {/* Subtle sunlit Tradify corner wash */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 46% 56% at 0% 28%, rgba(22,73,184,0.065) 0%, transparent 72%), radial-gradient(ellipse 44% 54% at 100% 68%, rgba(201,21,127,0.055) 0%, transparent 72%)",
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />
    </div>
  );
}
