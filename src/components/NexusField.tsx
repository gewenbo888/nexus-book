"use client";

import { useEffect, useRef } from "react";

// Seeded deterministic RNG (mulberry32) — no Math.random in module scope
function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const NODE_COLORS = ["#e8c466", "#5ddcff", "#9986ff", "#34dba8"];
const TEXT_FRAGMENTS = [
  "信息", "story", "myth", "data", "信", "言",
  "code", "algorithm", "bias", "self-correct", "故事", "I", "II", "III",
];

const VOID_BG = "#070b14";
const PULSE_COLOR = "#f3d77c";
const EDGE_COLOR = "#e8c466";

interface Node {
  x: number;
  y: number;
  r: number;
  color: string;
  ox: number; // origin x
  oy: number; // origin y
  phase: number;
  speed: number;
  amplitude: number;
}

interface Pulse {
  fromIdx: number;
  toIdx: number;
  progress: number; // 0 → 1
  speed: number; // progress per ms
  trail: Array<{ x: number; y: number; alpha: number }>;
}

interface TextFragment {
  text: string;
  x: number;
  y: number;
  baseAlpha: number;
  phase: number;
  driftSpeed: number;
}

export default function NexusField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rng = mulberry32(0xdeadbeef);

    let width = 0;
    let height = 0;
    let rafId = 0;

    // Build nodes
    const NODE_COUNT = 35;
    const nodes: Node[] = [];
    const pulses: Pulse[] = [];
    const textFrags: TextFragment[] = [];

    let lastPulseTime = 0;

    function buildScene(w: number, h: number) {
      nodes.length = 0;
      textFrags.length = 0;
      pulses.length = 0;

      for (let i = 0; i < NODE_COUNT; i++) {
        const ox = rng() * w;
        const oy = rng() * h;
        nodes.push({
          x: ox,
          y: oy,
          r: 3 + rng() * 3,
          color: NODE_COLORS[i % NODE_COLORS.length],
          ox,
          oy,
          phase: rng() * Math.PI * 2,
          speed: 0.00025 + rng() * 0.0003,
          amplitude: 18 + rng() * 28,
        });
      }

      for (let i = 0; i < TEXT_FRAGMENTS.length; i++) {
        textFrags.push({
          text: TEXT_FRAGMENTS[i % TEXT_FRAGMENTS.length],
          x: rng() * w,
          y: rng() * h,
          baseAlpha: 0.04 + rng() * 0.07,
          phase: rng() * Math.PI * 2,
          driftSpeed: 0.008 + rng() * 0.012,
        });
      }
    }

    // Precomputed neighbor list (2-4 nearest per node)
    function buildEdges(): Array<[number, number]> {
      const edges: Array<[number, number]> = [];
      const seen = new Set<string>();
      for (let i = 0; i < nodes.length; i++) {
        const dists: Array<[number, number]> = [];
        for (let j = 0; j < nodes.length; j++) {
          if (i === j) continue;
          const dx = nodes[i].ox - nodes[j].ox;
          const dy = nodes[i].oy - nodes[j].oy;
          dists.push([Math.sqrt(dx * dx + dy * dy), j]);
        }
        dists.sort((a, b) => a[0] - b[0]);
        const k = 2 + Math.floor(rng() * 3); // 2-4 neighbors
        for (let n = 0; n < k; n++) {
          const j = dists[n][1];
          const key = i < j ? `${i}-${j}` : `${j}-${i}`;
          if (!seen.has(key)) {
            seen.add(key);
            edges.push([i, j]);
          }
        }
      }
      return edges;
    }

    let edges: Array<[number, number]> = [];

    function resize() {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas!.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildScene(width, height);
      edges = buildEdges();
    }

    const ro = new ResizeObserver(() => resize());
    ro.observe(canvas);
    resize();

    function spawnPulse(now: number) {
      if (pulses.length >= 6) return;
      if (edges.length === 0) return;
      const edgeIdx = Math.floor(rng() * edges.length);
      const [from, to] = edges[edgeIdx];
      pulses.push({
        fromIdx: from,
        toIdx: to,
        progress: 0,
        speed: 1 / 600, // progress per ms → 600ms total
        trail: [],
      });
      lastPulseTime = now;
    }

    function lerp(a: number, b: number, t: number) {
      return a + (b - a) * t;
    }

    let prevTime = 0;

    function draw(now: number) {
      const dt = prevTime === 0 ? 16 : Math.min(now - prevTime, 50);
      prevTime = now;

      // Spawn pulses
      if (now - lastPulseTime > 1500) {
        spawnPulse(now);
      }

      ctx!.clearRect(0, 0, width, height);

      // Background
      ctx!.fillStyle = VOID_BG;
      ctx!.fillRect(0, 0, width, height);

      // Update node positions (slow sine drift)
      for (const n of nodes) {
        const t = now * n.speed;
        n.x = n.ox + Math.sin(t + n.phase) * n.amplitude;
        n.y = n.oy + Math.cos(t * 0.7 + n.phase) * n.amplitude * 0.6;
      }

      // Drifting text fragments
      for (const frag of textFrags) {
        frag.y -= frag.driftSpeed * dt;
        if (frag.y < -40) frag.y = height + 20;
        const alpha =
          frag.baseAlpha *
          (0.5 + 0.5 * Math.sin(now * 0.0007 + frag.phase));
        ctx!.save();
        ctx!.globalAlpha = alpha;
        ctx!.font = "italic 13px Georgia, serif";
        ctx!.fillStyle = "#e8c466";
        ctx!.fillText(frag.text, frag.x, frag.y);
        ctx!.restore();
      }

      // Faint book-spine lines on the right edge
      const spineX = [width - 12, width - 20, width - 30];
      for (const sx of spineX) {
        ctx!.save();
        ctx!.globalAlpha = 0.06;
        ctx!.strokeStyle = "#e8c466";
        ctx!.lineWidth = 0.8;
        ctx!.beginPath();
        ctx!.moveTo(sx, 0);
        ctx!.lineTo(sx, height);
        ctx!.stroke();
        ctx!.restore();
      }

      // Edges
      for (const [i, j] of edges) {
        const ni = nodes[i];
        const nj = nodes[j];
        const dx = ni.x - nj.x;
        const dy = ni.y - nj.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 280;
        if (dist > maxDist) continue;
        const alpha = (1 - dist / maxDist) * 0.18;
        ctx!.save();
        ctx!.globalAlpha = alpha;
        ctx!.strokeStyle = EDGE_COLOR;
        ctx!.lineWidth = 0.7;
        ctx!.beginPath();
        ctx!.moveTo(ni.x, ni.y);
        ctx!.lineTo(nj.x, nj.y);
        ctx!.stroke();
        ctx!.restore();
      }

      // Update & draw pulses
      for (let p = pulses.length - 1; p >= 0; p--) {
        const pulse = pulses[p];
        pulse.progress += pulse.speed * dt;

        const from = nodes[pulse.fromIdx];
        const to = nodes[pulse.toIdx];
        const px = lerp(from.x, to.x, pulse.progress);
        const py = lerp(from.y, to.y, pulse.progress);

        // Record trail point
        pulse.trail.push({ x: px, y: py, alpha: 1 });

        // Fade trail
        for (const tp of pulse.trail) {
          tp.alpha -= 0.04;
        }
        pulse.trail = pulse.trail.filter((tp) => tp.alpha > 0);

        // Draw trail
        for (const tp of pulse.trail) {
          ctx!.save();
          ctx!.globalAlpha = tp.alpha * 0.55;
          ctx!.fillStyle = PULSE_COLOR;
          ctx!.beginPath();
          ctx!.arc(tp.x, tp.y, 1.5, 0, Math.PI * 2);
          ctx!.fill();
          ctx!.restore();
        }

        // Draw head
        if (pulse.progress <= 1) {
          ctx!.save();
          ctx!.globalAlpha = 0.9;
          ctx!.fillStyle = PULSE_COLOR;
          ctx!.shadowColor = PULSE_COLOR;
          ctx!.shadowBlur = 8;
          ctx!.beginPath();
          ctx!.arc(px, py, 3, 0, Math.PI * 2);
          ctx!.fill();
          ctx!.restore();
        }

        if (pulse.progress >= 1) {
          pulses.splice(p, 1);
        }
      }

      // Nodes
      for (const n of nodes) {
        ctx!.save();
        ctx!.globalAlpha = 0.75;
        ctx!.fillStyle = n.color;
        ctx!.shadowColor = n.color;
        ctx!.shadowBlur = 6;
        ctx!.beginPath();
        ctx!.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx!.fill();
        ctx!.restore();
      }

      // Radial vignette — darkens center-left where hero text sits
      const grad = ctx!.createRadialGradient(
        width * 0.32,
        height * 0.5,
        width * 0.05,
        width * 0.32,
        height * 0.5,
        width * 0.75
      );
      grad.addColorStop(0, "rgba(7,11,20,0.55)");
      grad.addColorStop(0.5, "rgba(7,11,20,0.15)");
      grad.addColorStop(1, "rgba(7,11,20,0.0)");
      ctx!.save();
      ctx!.fillStyle = grad;
      ctx!.fillRect(0, 0, width, height);
      ctx!.restore();

      rafId = requestAnimationFrame(draw);
    }

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-0 w-full h-full"
      aria-hidden="true"
    />
  );
}
