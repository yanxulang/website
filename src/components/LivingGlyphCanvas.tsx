import { useEffect, useRef } from "react";

const GLYPHS = [
  "类", "法", "引", "取", "公", "承", "定", "变", "若", "则", "终",
  "试", "救", "抛", "异", "候", "归", "言", "逐", "置", "为", "空"
];

interface Tile {
  glyph: string;
  bx: number;
  by: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
  speed: number;
  baseAlpha: number;
  heat: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

export function LivingGlyphCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    const pointer = { x: -9999, y: -9999, active: false };
    const ripples: Ripple[] = [];
    let tiles: Tile[] = [];

    function buildTiles(w: number, h: number) {
      const count = w < 640 ? 12 : 22;
      const cols = w < 640 ? 4 : 6;
      const rows = Math.ceil(count / cols);
      const cellW = w / cols;
      const cellH = h / rows;
      const next: Tile[] = [];

      for (let i = 0; i < count; i++) {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const jitterX = ((i * 53) % 100) / 100 - 0.5;
        const jitterY = ((i * 37) % 100) / 100 - 0.5;
        const bx = (col + 0.5 + jitterX * 0.45) * cellW;
        const by = (row + 0.5 + jitterY * 0.45) * cellH;
        next.push({
          glyph: GLYPHS[i % GLYPHS.length],
          bx,
          by,
          x: bx,
          y: by,
          vx: 0,
          vy: 0,
          size: w < 640 ? 28 + (i % 3) * 10 : 34 + (i % 4) * 14,
          phase: i * 0.72,
          speed: 0.00045 + (i % 5) * 0.00012,
          baseAlpha: 0.032 + (i % 3) * 0.013,
          heat: 0
        });
      }
      tiles = next;
    }

    function resize() {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      buildTiles(width, height);
    }

    function onMove(event: PointerEvent) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = pointer.x >= 0 && pointer.x <= rect.width && pointer.y >= 0 && pointer.y <= rect.height;
    }

    function onDown(event: PointerEvent) {
      if (!canvas || reducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        ripples.push({ x, y, radius: 12, alpha: 0.24 });
      }
    }

    function onLeave() {
      pointer.active = false;
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerleave", onLeave);

    function draw(now: number) {
      if (!ctx) return;
      const dark = document.documentElement.classList.contains("dark");
      const inkRgb = dark ? "242, 237, 226" : "20, 20, 17";
      const sealRgb = dark ? "232, 93, 74" : "198, 51, 34";

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += 5.2;
        r.alpha *= 0.955;
        if (r.alpha < 0.008) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${sealRgb}, ${r.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      for (const tile of tiles) {
        const driftX = reducedMotion ? 0 : Math.sin(now * tile.speed + tile.phase) * 11;
        const driftY = reducedMotion ? 0 : Math.cos(now * tile.speed * 0.85 + tile.phase) * 9;
        const targetX = tile.bx + driftX;
        const targetY = tile.by + driftY;

        let targetHeat = 0;
        if (pointer.active && !reducedMotion) {
          const dx = tile.x - pointer.x;
          const dy = tile.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          const radius = 190;
          if (dist < radius && dist > 0.1) {
            const force = (1 - dist / radius) * 2.1;
            tile.vx += (dx / dist) * force;
            tile.vy += (dy / dist) * force;
            targetHeat = 1 - dist / radius;
          }
        }

        for (const r of ripples) {
          const dx = tile.x - r.x;
          const dy = tile.y - r.y;
          const dist = Math.hypot(dx, dy);
          if (Math.abs(dist - r.radius) < 36 && dist > 1) {
            tile.vx += (dx / dist) * 1.4;
            tile.vy += (dy / dist) * 1.4;
            targetHeat = Math.max(targetHeat, r.alpha * 3.5);
          }
        }

        tile.vx += (targetX - tile.x) * 0.036;
        tile.vy += (targetY - tile.y) * 0.036;
        tile.vx *= 0.84;
        tile.vy *= 0.84;
        tile.x += tile.vx;
        tile.y += tile.vy;
        tile.heat += (targetHeat - tile.heat) * 0.12;

        const box = tile.size * 1.38;
        const inkAlpha = tile.baseAlpha * (1 - tile.heat * 0.4);
        const sealAlpha = tile.heat * (dark ? 0.38 : 0.28);

        ctx.save();
        ctx.translate(tile.x, tile.y);
        ctx.rotate((tile.vx - tile.vy) * 0.015);

        ctx.strokeStyle =
          sealAlpha > 0.03
            ? `rgba(${sealRgb}, ${(0.08 + sealAlpha * 0.7).toFixed(3)})`
            : `rgba(${inkRgb}, ${(inkAlpha * 0.85).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.strokeRect(-box / 2, -box / 2, box, box);

        ctx.font = `700 ${tile.size}px "Noto Serif CJK SC", "Source Han Serif SC", "Songti SC", serif`;
        ctx.fillStyle =
          sealAlpha > 0.04
            ? `rgba(${sealRgb}, ${(0.14 + sealAlpha).toFixed(3)})`
            : `rgba(${inkRgb}, ${(inkAlpha * 1.45).toFixed(3)})`;
        ctx.fillText(tile.glyph, 0, 1);
        ctx.restore();
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    }

    if (reducedMotion) {
      draw(0);
    } else {
      rafId = window.requestAnimationFrame(draw);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-glyph-canvas" aria-hidden="true" />;
}
