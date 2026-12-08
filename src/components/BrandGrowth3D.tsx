"use client";

import { useEffect, useRef } from "react";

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

interface PillarDef {
  x: number;
  z: number;
  width: number;
  depth: number;
  baseHeight: number;
  phase: number;
}

interface Particle {
  x: number;
  y: number;
  z: number;
  speedY: number;
  size: number;
  alpha: number;
}

interface NerveNode {
  baseX: number;
  baseY: number;
  baseZ: number;
  phase: number;
  radius: number;
}

const PILLARS: PillarDef[] = [
  { x: -165, z: 55, width: 32, depth: 32, baseHeight: 58, phase: 0.0 },
  { x: -112, z: 22, width: 34, depth: 34, baseHeight: 92, phase: 0.6 },
  { x: -58, z: -8, width: 36, depth: 36, baseHeight: 126, phase: 1.2 },
  { x: -2, z: -30, width: 38, depth: 38, baseHeight: 168, phase: 1.8 },
  { x: 56, z: -48, width: 40, depth: 40, baseHeight: 214, phase: 2.4 },
  { x: 116, z: -60, width: 42, depth: 42, baseHeight: 266, phase: 3.0 },
  { x: 178, z: -68, width: 44, depth: 44, baseHeight: 322, phase: 3.6 },
];

export function BrandGrowth3D() {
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
    let animationId = 0;

    // Camera mouse & scroll targets (damped for silky motion)
    let targetYaw = -0.36;
    let currentYaw = -0.36;
    let targetPitch = 0.28;
    let currentPitch = 0.28;
    let scrollFactor = 0;

    // Seeded deterministic particles & neural nodes
    const particles: Particle[] = Array.from({ length: 48 }, (_, i) => {
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 39.425) * 43758.5453;
      const r1 = s1 - Math.floor(s1);
      const r2 = s2 - Math.floor(s2);
      const r3 = s3 - Math.floor(s3);
      return {
        x: (r1 - 0.5) * 520,
        y: (r2 - 0.5) * 420,
        z: (r3 - 0.5) * 320,
        speedY: 8 + r1 * 16,
        size: 1.1 + r2 * 2.1,
        alpha: 0.22 + r3 * 0.55,
      };
    });

    const nerveNodes: NerveNode[] = [
      { baseX: -195, baseY: -40, baseZ: 90, phase: 0.2, radius: 3.2 },
      { baseX: -135, baseY: 35, baseZ: -60, phase: 1.1, radius: 3.6 },
      { baseX: -70, baseY: 110, baseZ: 70, phase: 2.0, radius: 3.4 },
      { baseX: 15, baseY: 155, baseZ: 55, phase: 2.8, radius: 4.0 },
      { baseX: 90, baseY: 205, baseZ: 45, phase: 3.5, radius: 3.8 },
      { baseX: 145, baseY: 265, baseZ: -120, phase: 4.3, radius: 4.2 },
      { baseX: 215, baseY: 225, baseZ: 25, phase: 5.1, radius: 3.5 },
      { baseX: 40, baseY: 45, baseZ: -135, phase: 0.8, radius: 3.0 },
    ];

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
      const nx = e.clientX / Math.max(1, window.innerWidth) - 0.5;
      const ny = e.clientY / Math.max(1, window.innerHeight) - 0.5;
      targetYaw = -0.36 + nx * 0.28;
      targetPitch = 0.28 + ny * 0.16;
    };

    const onScroll = () => {
      scrollFactor = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    const rotatePoint = (p: Vec3, yaw: number, pitch: number): Vec3 => {
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.x * sinY + p.z * cosY;

      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);
      const y2 = p.y * cosP - z1 * sinP;
      const z2 = p.y * sinP + z1 * cosP;

      return { x: x1, y: y2, z: z2 };
    };

    const project = (
      p: Vec3,
      yaw: number,
      pitch: number,
      originX: number,
      originY: number,
      fov: number
    ): Projected => {
      const r = rotatePoint(p, yaw, pitch);
      const camZ = 690;
      const depth = camZ + r.z;
      const scale = fov / Math.max(160, depth);
      return {
        x: originX + r.x * scale,
        y: originY - r.y * scale,
        scale,
        z: r.z,
      };
    };

    const startTime = performance.now();

    const drawFrame = (now: number) => {
      const elapsed = prefersReducedMotion ? 2.4 : (now - startTime) / 1000;
      const introProgress = prefersReducedMotion
        ? 1
        : Math.min(1, 1 - Math.pow(1 - Math.min(elapsed / 1.4, 1), 3));

      // Smoothly damp camera angles
      const activeYaw = targetYaw + scrollFactor * 0.22 + Math.sin(elapsed * 0.28) * 0.05;
      const activePitch = targetPitch - scrollFactor * 0.12 + Math.cos(elapsed * 0.22) * 0.03;
      currentYaw += (activeYaw - currentYaw) * 0.05;
      currentPitch += (activePitch - currentPitch) * 0.05;

      ctx.clearRect(0, 0, width, height);

      const isDesktop = width >= 1024;
      const originX = isDesktop ? width * 0.72 : width * 0.58;
      const originY = isDesktop ? height * 0.64 : height * 0.62;
      const fov = isDesktop
        ? Math.min(width, height) * 0.92
        : Math.min(width, height) * 0.72;

      const baseY = -145;

      // Ambient radial gold aura behind the 3D growth monument
      const auraX = originX + (isDesktop ? 40 : 0);
      const auraY = originY - (isDesktop ? 75 : 40);
      const auraRadius = isDesktop ? 360 : 240;
      const aura = ctx.createRadialGradient(auraX, auraY, 10, auraX, auraY, auraRadius);
      aura.addColorStop(0, "rgba(212, 175, 55, 0.16)");
      aura.addColorStop(0.45, "rgba(212, 175, 55, 0.05)");
      aura.addColorStop(1, "rgba(10, 10, 10, 0)");
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, width, height);

      // 1. Subtle 3D architectural perspective floor grid
      ctx.lineWidth = 1;
      const gridHalf = 260;
      const gridStep = 52;
      for (let g = -gridHalf; g <= gridHalf; g += gridStep) {
        const a1 = project({ x: g, y: baseY, z: -gridHalf }, currentYaw, currentPitch, originX, originY, fov);
        const a2 = project({ x: g, y: baseY, z: gridHalf }, currentYaw, currentPitch, originX, originY, fov);
        ctx.strokeStyle = "rgba(212, 175, 55, 0.07)";
        ctx.beginPath();
        ctx.moveTo(a1.x, a1.y);
        ctx.lineTo(a2.x, a2.y);
        ctx.stroke();

        const b1 = project({ x: -gridHalf, y: baseY, z: g }, currentYaw, currentPitch, originX, originY, fov);
        const b2 = project({ x: gridHalf, y: baseY, z: g }, currentYaw, currentPitch, originX, originY, fov);
        ctx.beginPath();
        ctx.moveTo(b1.x, b1.y);
        ctx.lineTo(b2.x, b2.y);
        ctx.stroke();
      }

      // 2. Tilted 3D Orbital Rings around the growth trajectory
      const drawOrbitRing = (
        rx: number,
        rz: number,
        centerY: number,
        tiltX: number,
        tiltZ: number,
        spin: number,
        opacity: number
      ) => {
        const segments = 72;
        ctx.beginPath();
        for (let i = 0; i <= segments; i++) {
          const theta = (i / segments) * Math.PI * 2 + spin;
          const lx = Math.cos(theta) * rx;
          const lz = Math.sin(theta) * rz;
          const ly = Math.sin(theta) * tiltX + Math.cos(theta) * tiltZ;
          const pt = project(
            { x: lx + 25, y: centerY + ly, z: lz - 25 },
            currentYaw,
            currentPitch,
            originX,
            originY,
            fov
          );
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = `rgba(212, 175, 55, ${opacity})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      };

      drawOrbitRing(235, 165, 35, 58, -32, elapsed * 0.16, 0.22);
      drawOrbitRing(185, 125, 85, -45, 42, -elapsed * 0.12, 0.14);

      // 3. Depth-sorted 3D Rising Growth Prism Pillars
      const pillarObjects = PILLARS.map((pillar, idx) => {
        const breath = prefersReducedMotion
          ? 0
          : Math.sin(elapsed * 1.15 + pillar.phase) * 7;
        const h = Math.max(12, pillar.baseHeight * introProgress + breath);
        const center = rotatePoint(
          { x: pillar.x, y: baseY + h * 0.5, z: pillar.z },
          currentYaw,
          currentPitch
        );
        return { pillar, idx, h, sortZ: center.z };
      }).sort((a, b) => b.sortZ - a.sortZ);

      const curveAnchorPoints: Vec3[] = [];

      for (const { pillar, idx, h } of pillarObjects) {
        const hw = pillar.width / 2;
        const hd = pillar.depth / 2;
        const y0 = baseY;
        const y1 = baseY + h;

        const corners: Vec3[] = [
          { x: pillar.x - hw, y: y0, z: pillar.z - hd }, // 0: back-left bottom
          { x: pillar.x + hw, y: y0, z: pillar.z - hd }, // 1: back-right bottom
          { x: pillar.x + hw, y: y0, z: pillar.z + hd }, // 2: front-right bottom
          { x: pillar.x - hw, y: y0, z: pillar.z + hd }, // 3: front-left bottom
          { x: pillar.x - hw, y: y1, z: pillar.z - hd }, // 4: back-left top
          { x: pillar.x + hw, y: y1, z: pillar.z - hd }, // 5: back-right top
          { x: pillar.x + hw, y: y1, z: pillar.z + hd }, // 6: front-right top
          { x: pillar.x - hw, y: y1, z: pillar.z + hd }, // 7: front-left top
        ];

        const proj = corners.map((c) =>
          project(c, currentYaw, currentPitch, originX, originY, fov)
        );

        const faces: { indices: number[]; fill: string; stroke: string; isTop?: boolean }[] = [
          {
            indices: [0, 1, 5, 4],
            fill: "rgba(18, 17, 13, 0.72)",
            stroke: "rgba(212, 175, 55, 0.22)",
          },
          {
            indices: [1, 2, 6, 5],
            fill: "rgba(26, 23, 16, 0.84)",
            stroke: "rgba(212, 175, 55, 0.32)",
          },
          {
            indices: [2, 3, 7, 6],
            fill: "rgba(16, 15, 12, 0.88)",
            stroke: "rgba(212, 175, 55, 0.28)",
          },
          {
            indices: [3, 0, 4, 7],
            fill: "rgba(32, 27, 16, 0.78)",
            stroke: "rgba(212, 175, 55, 0.34)",
          },
          {
            indices: [4, 5, 6, 7],
            fill: idx === PILLARS.length - 1 ? "rgba(244, 220, 139, 0.92)" : "rgba(212, 175, 55, 0.78)",
            stroke: "rgba(255, 240, 185, 0.85)",
            isTop: true,
          },
        ];

        // Sort faces back-to-front per prism
        const sortedFaces = faces
          .map((face) => {
            const avgZ =
              face.indices.reduce((sum, i) => sum + proj[i].z, 0) /
              face.indices.length;
            return { ...face, avgZ };
          })
          .sort((a, b) => b.avgZ - a.avgZ);

        for (const face of sortedFaces) {
          ctx.beginPath();
          face.indices.forEach((cornerIndex, i) => {
            const pt = proj[cornerIndex];
            if (i === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          });
          ctx.closePath();

          if (face.isTop) {
            const pA = proj[face.indices[0]];
            const pC = proj[face.indices[2]];
            const topGrad = ctx.createLinearGradient(pA.x, pA.y, pC.x, pC.y);
            topGrad.addColorStop(0, "rgba(246, 224, 148, 0.92)");
            topGrad.addColorStop(1, "rgba(184, 144, 34, 0.82)");
            ctx.fillStyle = topGrad;
          } else {
            ctx.fillStyle = face.fill;
          }
          ctx.fill();
          ctx.strokeStyle = face.stroke;
          ctx.lineWidth = face.isTop ? 1.25 : 0.85;
          ctx.stroke();
        }
      }

      // Build ordered ascending growth trajectory points floating above each pillar
      for (let i = 0; i < PILLARS.length; i++) {
        const p = PILLARS[i];
        const breath = prefersReducedMotion
          ? 0
          : Math.sin(elapsed * 1.15 + p.phase) * 7;
        const h = Math.max(12, p.baseHeight * introProgress + breath);
        curveAnchorPoints.push({
          x: p.x,
          y: baseY + h + 32 + i * 3.5,
          z: p.z,
        });
      }

      // 4. Neural "Brand Nerve" satellite nodes & delicate connections to growth milestones
      const projectedNodes = nerveNodes.map((n) => {
        const floatY = prefersReducedMotion ? 0 : Math.sin(elapsed * 0.9 + n.phase) * 10;
        const floatX = prefersReducedMotion ? 0 : Math.cos(elapsed * 0.7 + n.phase) * 6;
        const vec: Vec3 = {
          x: n.baseX + floatX,
          y: n.baseY + floatY,
          z: n.baseZ,
        };
        return {
          vec,
          proj: project(vec, currentYaw, currentPitch, originX, originY, fov),
          radius: n.radius,
        };
      });

      const projectedAnchors = curveAnchorPoints.map((pt) =>
        project(pt, currentYaw, currentPitch, originX, originY, fov)
      );

      // Connect nearby neural nodes to growth curve milestones
      ctx.lineWidth = 0.85;
      projectedNodes.forEach((node, ni) => {
        const targetAnchor = projectedAnchors[ni % projectedAnchors.length];
        if (targetAnchor) {
          ctx.strokeStyle = "rgba(212, 175, 55, 0.22)";
          ctx.beginPath();
          ctx.moveTo(node.proj.x, node.proj.y);
          ctx.lineTo(targetAnchor.x, targetAnchor.y);
          ctx.stroke();
        }

        // Draw glowing gold neural node
        const r = Math.max(1.5, node.radius * node.proj.scale);
        const glow = ctx.createRadialGradient(
          node.proj.x,
          node.proj.y,
          0,
          node.proj.x,
          node.proj.y,
          r * 4.5
        );
        glow.addColorStop(0, "rgba(248, 230, 160, 0.95)");
        glow.addColorStop(0.35, "rgba(212, 175, 55, 0.45)");
        glow.addColorStop(1, "rgba(212, 175, 55, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(node.proj.x, node.proj.y, r * 4.5, 0, Math.PI * 2);
        ctx.fill();
      });

      // 5. Luminous Ascending 3D Growth Curve Ribbon + Peak Arrow
      if (projectedAnchors.length > 1) {
        // Outer golden glow stroke
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(projectedAnchors[0].x, projectedAnchors[0].y);
        for (let i = 0; i < projectedAnchors.length - 1; i++) {
          const curr = projectedAnchors[i];
          const next = projectedAnchors[i + 1];
          const midX = (curr.x + next.x) / 2;
          const midY = (curr.y + next.y) / 2;
          ctx.quadraticCurveTo(curr.x, curr.y, midX, midY);
        }
        const last = projectedAnchors[projectedAnchors.length - 1];
        const prev = projectedAnchors[projectedAnchors.length - 2];
        ctx.lineTo(last.x, last.y);

        ctx.strokeStyle = "rgba(212, 175, 55, 0.28)";
        ctx.lineWidth = 8;
        ctx.lineCap = "round";
        ctx.stroke();

        // Crisp metallic gold core line
        const lineGrad = ctx.createLinearGradient(
          projectedAnchors[0].x,
          projectedAnchors[0].y,
          last.x,
          last.y
        );
        lineGrad.addColorStop(0, "rgba(212, 175, 55, 0.35)");
        lineGrad.addColorStop(0.55, "#D4AF37");
        lineGrad.addColorStop(1, "#FFF0B3");
        ctx.strokeStyle = lineGrad;
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Directional growth arrowhead at the peak
        const angle = Math.atan2(last.y - prev.y, last.x - prev.x);
        const headLen = 15;
        ctx.beginPath();
        ctx.moveTo(last.x, last.y);
        ctx.lineTo(
          last.x - headLen * Math.cos(angle - Math.PI / 6),
          last.y - headLen * Math.sin(angle - Math.PI / 6)
        );
        ctx.moveTo(last.x, last.y);
        ctx.lineTo(
          last.x - headLen * Math.cos(angle + Math.PI / 6),
          last.y - headLen * Math.sin(angle + Math.PI / 6)
        );
        ctx.strokeStyle = "#FFF0B3";
        ctx.lineWidth = 2.6;
        ctx.stroke();

        // Luminous burst at growth apex
        const apexGlow = ctx.createRadialGradient(last.x, last.y, 1, last.x, last.y, 34);
        apexGlow.addColorStop(0, "rgba(255, 245, 200, 0.95)");
        apexGlow.addColorStop(0.35, "rgba(212, 175, 55, 0.45)");
        apexGlow.addColorStop(1, "rgba(212, 175, 55, 0)");
        ctx.fillStyle = apexGlow;
        ctx.beginPath();
        ctx.arc(last.x, last.y, 34, 0, Math.PI * 2);
        ctx.fill();

        // Milestone nodes along the growth curve
        projectedAnchors.forEach((pt, idx) => {
          const r = idx === projectedAnchors.length - 1 ? 4.5 : 3;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
          ctx.fillStyle = idx === projectedAnchors.length - 1 ? "#FFF4C2" : "#D4AF37";
          ctx.fill();
        });
        ctx.restore();
      }

      // 6. Floating Ambient Gold Momentum Particles
      for (const p of particles) {
        const yOffset = prefersReducedMotion
          ? p.y
          : (((p.y + elapsed * p.speedY + 210) % 420) - 210);
        const pt = project(
          { x: p.x, y: yOffset, z: p.z },
          currentYaw,
          currentPitch,
          originX,
          originY,
          fov
        );
        const radius = Math.max(0.7, p.size * pt.scale);
        ctx.fillStyle = `rgba(235, 202, 102, ${p.alpha * Math.min(1, pt.scale)})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationId = window.requestAnimationFrame(drawFrame);
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(animationId);
      } else if (!prefersReducedMotion) {
        animationId = window.requestAnimationFrame(drawFrame);
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    animationId = window.requestAnimationFrame(drawFrame);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
