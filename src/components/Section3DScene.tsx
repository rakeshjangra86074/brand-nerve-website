"use client";

import { useEffect, useRef } from "react";

export type Section3DVariant =
  | "intro"
  | "marquee"
  | "approach"
  | "why"
  | "cta";

interface Section3DSceneProps {
  variant: Section3DVariant;
  className?: string;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Projected {
  x: number;
  y: number;
  scale: number;
  z: number;
}

function rotate3D(p: Vec3, yaw: number, pitch: number, roll = 0): Vec3 {
  // Yaw (Y axis)
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const x1 = p.x * cy - p.z * sy;
  const z1 = p.x * sy + p.z * cy;

  // Pitch (X axis)
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);
  const y2 = p.y * cp - z1 * sp;
  const z2 = p.y * sp + z1 * cp;

  if (roll === 0) return { x: x1, y: y2, z: z2 };

  // Roll (Z axis)
  const cr = Math.cos(roll);
  const sr = Math.sin(roll);
  return {
    x: x1 * cr - y2 * sr,
    y: x1 * sr + y2 * cr,
    z: z2,
  };
}

function project3D(
  p: Vec3,
  originX: number,
  originY: number,
  fov: number,
  camZ = 620
): Projected {
  const depth = Math.max(120, camZ + p.z);
  const scale = fov / depth;
  return {
    x: originX + p.x * scale,
    y: originY - p.y * scale,
    scale,
    z: p.z,
  };
}

// Precompute icosahedron geometry for the "intro" 3D brand core
const PHI = (1 + Math.sqrt(5)) / 2;
const ICO_VERTS: Vec3[] = [
  { x: -1, y: PHI, z: 0 },
  { x: 1, y: PHI, z: 0 },
  { x: -1, y: -PHI, z: 0 },
  { x: 1, y: -PHI, z: 0 },
  { x: 0, y: -1, z: PHI },
  { x: 0, y: 1, z: PHI },
  { x: 0, y: -1, z: -PHI },
  { x: 0, y: 1, z: -PHI },
  { x: PHI, y: 0, z: -1 },
  { x: PHI, y: 0, z: 1 },
  { x: -PHI, y: 0, z: -1 },
  { x: -PHI, y: 0, z: 1 },
].map((v) => {
  const len = Math.hypot(v.x, v.y, v.z);
  return { x: (v.x / len) * 112, y: (v.y / len) * 112, z: (v.z / len) * 112 };
});

const ICO_EDGES: [number, number][] = [];
for (let i = 0; i < ICO_VERTS.length; i++) {
  for (let j = i + 1; j < ICO_VERTS.length; j++) {
    const d = Math.hypot(
      ICO_VERTS[i].x - ICO_VERTS[j].x,
      ICO_VERTS[i].y - ICO_VERTS[j].y,
      ICO_VERTS[i].z - ICO_VERTS[j].z
    );
    if (d < 130) ICO_EDGES.push([i, j]);
  }
}

const CUBE_VERTS: Vec3[] = [
  { x: -1, y: -1, z: -1 },
  { x: 1, y: -1, z: -1 },
  { x: 1, y: 1, z: -1 },
  { x: -1, y: 1, z: -1 },
  { x: -1, y: -1, z: 1 },
  { x: 1, y: -1, z: 1 },
  { x: 1, y: 1, z: 1 },
  { x: -1, y: 1, z: 1 },
];

const CUBE_EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 0],
  [4, 5], [5, 6], [6, 7], [7, 4],
  [0, 4], [1, 5], [2, 6], [3, 7],
];

export function Section3DScene({ variant, className = "" }: Section3DSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let animId = 0;
    let isVisible = true;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPX = 0;
    let smoothPY = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const onPointerMove = (e: PointerEvent) => {
      pointerX = e.clientX / Math.max(1, window.innerWidth) - 0.5;
      pointerY = e.clientY / Math.max(1, window.innerHeight) - 0.5;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const startTime = performance.now();

    const drawIntro = (t: number) => {
      const ox = width >= 1024 ? width * 0.84 : width * 0.78;
      const oy = height * 0.52;
      const fov = Math.min(width, height) * 1.15;

      // Subtle warm golden aura
      const aura = ctx.createRadialGradient(ox, oy, 10, ox, oy, 220);
      aura.addColorStop(0, "rgba(212, 175, 55, 0.14)");
      aura.addColorStop(0.55, "rgba(212, 175, 55, 0.03)");
      aura.addColorStop(1, "rgba(10, 10, 10, 0)");
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, width, height);

      const yaw = t * 0.28 + smoothPX * 0.5;
      const pitch = 0.35 + Math.sin(t * 0.25) * 0.15 + smoothPY * 0.35;

      // Two tilted 3D gyroscopic orbital rings
      const drawRing = (r: number, ry: number, rp: number, opacity: number) => {
        ctx.beginPath();
        const segs = 64;
        for (let i = 0; i <= segs; i++) {
          const a = (i / segs) * Math.PI * 2;
          const v = rotate3D({ x: Math.cos(a) * r, y: 0, z: Math.sin(a) * r }, ry, rp);
          const pt = project3D(v, ox, oy, fov);
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = `rgba(212, 175, 55, ${opacity})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      };

      drawRing(168, yaw * 0.7, pitch + 0.65, 0.28);
      drawRing(142, -yaw * 0.5, pitch - 0.55, 0.18);

      // Rotating 3D Brand Diamond Icosahedron
      const projected = ICO_VERTS.map((v) =>
        project3D(rotate3D(v, yaw, pitch), ox, oy, fov)
      );

      for (const [i, j] of ICO_EDGES) {
        const a = projected[i];
        const b = projected[j];
        const avgZ = (a.z + b.z) * 0.5;
        const depthAlpha = Math.max(0.1, Math.min(0.52, 0.36 - avgZ / 420));
        ctx.strokeStyle = `rgba(212, 175, 55, ${depthAlpha})`;
        ctx.lineWidth = avgZ < 0 ? 1.25 : 0.75;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Luminous gold vertices
      for (const pt of projected) {
        const alpha = Math.max(0.18, Math.min(0.85, 0.55 - pt.z / 300));
        ctx.fillStyle = `rgba(246, 224, 148, ${alpha})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, Math.max(1.4, 2.3 * pt.scale), 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawMarquee = (t: number) => {
      const ox = width * 0.5;
      const oy = height * 0.55;
      const fov = Math.max(width * 0.58, 520);
      const rows = 5;
      const cols = 22;

      for (let r = 0; r < rows; r++) {
        const z = -110 + r * 58;
        ctx.beginPath();
        for (let c = 0; c <= cols; c++) {
          const nx = c / cols - 0.5;
          const x = nx * 980;
          const y =
            Math.sin(nx * 7 + t * 0.9 + r * 0.65) * 26 +
            Math.cos(nx * 4 - t * 0.5) * 14 -
            10;
          const v = rotate3D({ x, y, z }, smoothPX * 0.14, 0.32 + smoothPY * 0.12);
          const pt = project3D(v, ox, oy, fov, 660);
          if (c === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        const alpha = 0.08 + (rows - r) * 0.032;
        ctx.strokeStyle = `rgba(212, 175, 55, ${alpha})`;
        ctx.lineWidth = r === 0 ? 1.35 : 0.9;
        ctx.stroke();
      }
    };

    const drawApproach = (t: number) => {
      const ox = width * 0.52;
      const oy = height * 0.52;
      const fov = Math.min(width, height) * 0.92;
      const yaw = -0.22 + Math.sin(t * 0.22) * 0.1 + smoothPX * 0.32;
      const pitch = 0.26 + smoothPY * 0.2;

      // 4 ascending 3D wireframe monolith cubes representing steps 01 -> 04
      const nodes: Vec3[] = [
        { x: -340, y: -95, z: 60 },
        { x: -115, y: -25, z: -20 },
        { x: 115, y: 40, z: -40 },
        { x: 340, y: 108, z: 25 },
      ];

      const projectedCenters = nodes.map((n, idx) => {
        const floatY = Math.sin(t * 0.9 + idx * 1.1) * 12;
        return project3D(
          rotate3D({ x: n.x, y: n.y + floatY, z: n.z }, yaw, pitch),
          ox,
          oy,
          fov,
          720
        );
      });

      // Connecting golden pathway line between the 4 3D cubes
      ctx.beginPath();
      projectedCenters.forEach((pt, idx) => {
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.strokeStyle = "rgba(212, 175, 55, 0.22)";
      ctx.setLineDash([5, 7]);
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw each rotating 3D cube
      nodes.forEach((center, idx) => {
        const floatY = Math.sin(t * 0.9 + idx * 1.1) * 12;
        const size = 34 + idx * 7;
        const localYaw = t * (0.35 + idx * 0.08) + idx;
        const localPitch = t * 0.22 + idx * 0.5;

        const verts = CUBE_VERTS.map((cv) => {
          const spun = rotate3D(
            { x: cv.x * size, y: cv.y * size, z: cv.z * size },
            localYaw,
            localPitch
          );
          const world: Vec3 = {
            x: center.x + spun.x,
            y: center.y + floatY + spun.y,
            z: center.z + spun.z,
          };
          return project3D(rotate3D(world, yaw, pitch), ox, oy, fov, 720);
        });

        for (const [a, b] of CUBE_EDGES) {
          ctx.strokeStyle =
            idx === 3
              ? "rgba(235, 200, 96, 0.34)"
              : "rgba(212, 175, 55, 0.22)";
          ctx.lineWidth = 1.05;
          ctx.beginPath();
          ctx.moveTo(verts[a].x, verts[a].y);
          ctx.lineTo(verts[b].x, verts[b].y);
          ctx.stroke();
        }

        // Center golden node glow
        const cPt = projectedCenters[idx];
        const glow = ctx.createRadialGradient(cPt.x, cPt.y, 1, cPt.x, cPt.y, 26);
        glow.addColorStop(0, "rgba(248, 226, 152, 0.55)");
        glow.addColorStop(1, "rgba(212, 175, 55, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(cPt.x, cPt.y, 26, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const drawWhy = (t: number) => {
      const ox = width >= 1024 ? width * 0.16 : width * 0.5;
      const oy = height * 0.52;
      const fov = Math.min(width, height) * 1.05;
      const yaw = t * 0.24 + smoothPX * 0.45;
      const pitch = 0.52 + Math.cos(t * 0.2) * 0.14 + smoothPY * 0.3;

      // Sculpted 3D Torus wireframe lattice
      const R = 135;
      const r = 46;
      const uSteps = 22;
      const vSteps = 12;

      for (let i = 0; i < uSteps; i++) {
        const u = (i / uSteps) * Math.PI * 2;
        ctx.beginPath();
        for (let j = 0; j <= vSteps; j++) {
          const v = (j / vSteps) * Math.PI * 2;
          const x = (R + r * Math.cos(v)) * Math.cos(u);
          const y = r * Math.sin(v);
          const z = (R + r * Math.cos(v)) * Math.sin(u);
          const pt = project3D(rotate3D({ x, y, z }, yaw, pitch, 0.35), ox, oy, fov);
          if (j === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = "rgba(212, 175, 55, 0.16)";
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }

      for (let j = 0; j < vSteps; j += 2) {
        const v = (j / vSteps) * Math.PI * 2;
        ctx.beginPath();
        for (let i = 0; i <= uSteps; i++) {
          const u = (i / uSteps) * Math.PI * 2;
          const x = (R + r * Math.cos(v)) * Math.cos(u);
          const y = r * Math.sin(v);
          const z = (R + r * Math.cos(v)) * Math.sin(u);
          const pt = project3D(rotate3D({ x, y, z }, yaw, pitch, 0.35), ox, oy, fov);
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = "rgba(244, 220, 139, 0.2)";
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }
    };

    const drawCta = (t: number) => {
      const ox = width >= 1024 ? width * 0.78 : width * 0.55;
      const oy = height * 0.52;
      const fov = Math.min(width, height) * 1.15;
      const yaw = t * 0.35 + smoothPX * 0.5;
      const pitch = 0.22 + smoothPY * 0.25;

      // Ascending 3D Double-Helix Growth Constellation ("Brand Nerve" neural energy)
      const count = 26;
      const strandA: Projected[] = [];
      const strandB: Projected[] = [];

      for (let i = 0; i < count; i++) {
        const p = i / (count - 1);
        const angle = p * Math.PI * 3.4 + t * 0.65;
        const radius = 58 + p * 68;
        const y = (p - 0.5) * 320;

        const ptA = project3D(
          rotate3D({ x: Math.cos(angle) * radius, y, z: Math.sin(angle) * radius }, yaw, pitch, -0.35),
          ox,
          oy,
          fov
        );
        const ptB = project3D(
          rotate3D(
            {
              x: Math.cos(angle + Math.PI) * radius,
              y,
              z: Math.sin(angle + Math.PI) * radius,
            },
            yaw,
            pitch,
            -0.35
          ),
          ox,
          oy,
          fov
        );

        strandA.push(ptA);
        strandB.push(ptB);
      }

      // Draw strands
      const strokeStrand = (pts: Projected[], color: string) => {
        ctx.beginPath();
        pts.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      };

      strokeStrand(strandA, "rgba(212, 175, 55, 0.42)");
      strokeStrand(strandB, "rgba(246, 224, 148, 0.28)");

      // Draw cross-synapse rungs & glowing nodes
      for (let i = 0; i < count; i++) {
        if (i % 2 === 0) {
          ctx.strokeStyle = "rgba(212, 175, 55, 0.16)";
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.moveTo(strandA[i].x, strandA[i].y);
          ctx.lineTo(strandB[i].x, strandB[i].y);
          ctx.stroke();
        }

        for (const pt of [strandA[i], strandB[i]]) {
          const r = Math.max(1.5, 2.6 * pt.scale);
          ctx.fillStyle = "rgba(248, 228, 158, 0.72)";
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const render = (now: number) => {
      if (!isVisible && !prefersReducedMotion) {
        animId = 0;
        return;
      }

      const t = prefersReducedMotion ? 1.8 : (now - startTime) / 1000;
      smoothPX += (pointerX - smoothPX) * 0.05;
      smoothPY += (pointerY - smoothPY) * 0.05;

      ctx.clearRect(0, 0, width, height);

      switch (variant) {
        case "intro":
          drawIntro(t);
          break;
        case "marquee":
          drawMarquee(t);
          break;
        case "approach":
          drawApproach(t);
          break;
        case "why":
          drawWhy(t);
          break;
        case "cta":
          drawCta(t);
          break;
      }

      if (!prefersReducedMotion) {
        animId = window.requestAnimationFrame(render);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible && animId === 0) {
          animId = window.requestAnimationFrame(render);
        }
      },
      { rootMargin: "120px" }
    );
    observer.observe(canvas);

    const onVisibilityChange = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(animId);
        animId = 0;
      } else if (isVisible && !prefersReducedMotion && animId === 0) {
        animId = window.requestAnimationFrame(render);
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 h-full w-full ${className}`}
    />
  );
}
