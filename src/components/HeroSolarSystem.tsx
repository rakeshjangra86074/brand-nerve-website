"use client";

import { useEffect, useRef } from "react";
import {
  Film,
  Globe,
  Palette,
  PenTool,
  Search,
  Share2,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { useTheme } from "./ThemeProvider";

interface MarketingToolOrbit {
  id: string;
  label: string;
  orbitRadius: number;
  tiltX: number;
  tiltZ: number;
  speed: number;
  startAngle: number;
  Icon: typeof Search;
}

interface PlanetDef {
  orbitRadius: number;
  tiltX: number;
  tiltZ: number;
  speed: number;
  startAngle: number;
  radius: number;
  lightColor: string;
  midColor: string;
  darkColor: string;
  hasRing?: boolean;
}

const MARKETING_TOOLS: MarketingToolOrbit[] = [
  {
    id: "web",
    label: "Website Design",
    orbitRadius: 168,
    tiltX: 0.42,
    tiltZ: -0.18,
    speed: 0.32,
    startAngle: 0.35,
    Icon: Globe,
  },
  {
    id: "seo",
    label: "SEO",
    orbitRadius: 168,
    tiltX: 0.42,
    tiltZ: -0.18,
    speed: 0.32,
    startAngle: 3.48,
    Icon: Search,
  },
  {
    id: "social",
    label: "Social Media Marketing",
    orbitRadius: 208,
    tiltX: -0.34,
    tiltZ: 0.24,
    speed: -0.24,
    startAngle: 0.85,
    Icon: Share2,
  },
  {
    id: "performance",
    label: "Performance Marketing",
    orbitRadius: 208,
    tiltX: -0.34,
    tiltZ: 0.24,
    speed: -0.24,
    startAngle: 2.95,
    Icon: TrendingUp,
  },
  {
    id: "content",
    label: "Content & Creative",
    orbitRadius: 208,
    tiltX: -0.34,
    tiltZ: 0.24,
    speed: -0.24,
    startAngle: 5.05,
    Icon: PenTool,
  },
  {
    id: "graphic-design",
    label: "Graphic Design",
    orbitRadius: 244,
    tiltX: 0.28,
    tiltZ: 0.16,
    speed: 0.18,
    startAngle: 1.15,
    Icon: Palette,
  },
  {
    id: "video",
    label: "Video Editing",
    orbitRadius: 244,
    tiltX: 0.28,
    tiltZ: 0.16,
    speed: 0.18,
    startAngle: 3.25,
    Icon: Film,
  },
  {
    id: "ai-videos",
    label: "AI Videos",
    orbitRadius: 244,
    tiltX: 0.28,
    tiltZ: 0.16,
    speed: 0.18,
    startAngle: 5.35,
    Icon: Sparkles,
  },
];

const PLANETS: PlanetDef[] = [
  {
    orbitRadius: 130,
    tiltX: 0.36,
    tiltZ: -0.12,
    speed: 0.52,
    startAngle: 1.4,
    radius: 9.5,
    lightColor: "#FFF2BC",
    midColor: "#D4AF37",
    darkColor: "#3A2A08",
  },
  {
    orbitRadius: 168,
    tiltX: 0.42,
    tiltZ: -0.18,
    speed: 0.32,
    startAngle: 1.9,
    radius: 12,
    lightColor: "#F5D98E",
    midColor: "#A67C2E",
    darkColor: "#1D160B",
  },
  {
    orbitRadius: 208,
    tiltX: -0.34,
    tiltZ: 0.24,
    speed: -0.24,
    startAngle: 2.75,
    radius: 14.5,
    lightColor: "#E8D29B",
    midColor: "#5C523D",
    darkColor: "#12110E",
    hasRing: true,
  },
  {
    orbitRadius: 244,
    tiltX: 0.28,
    tiltZ: 0.16,
    speed: 0.18,
    startAngle: 0.45,
    radius: 10.5,
    lightColor: "#E6C775",
    midColor: "#786232",
    darkColor: "#14120E",
  },
];

const ORBIT_RINGS = [
  { radius: 130, tiltX: 0.36, tiltZ: -0.12, alpha: 0.28 },
  { radius: 168, tiltX: 0.42, tiltZ: -0.18, alpha: 0.24 },
  { radius: 208, tiltX: -0.34, tiltZ: 0.24, alpha: 0.22 },
  { radius: 244, tiltX: 0.28, tiltZ: 0.16, alpha: 0.18 },
];

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

function getOrbitPoint(
  radius: number,
  angle: number,
  tiltX: number,
  tiltZ: number,
  camYaw: number,
  camPitch: number
): Vec3 {
  let x = Math.cos(angle) * radius;
  let y = 0;
  let z = Math.sin(angle) * radius;

  const cx = Math.cos(tiltX);
  const sx = Math.sin(tiltX);
  const y1 = y * cx - z * sx;
  const z1 = y * sx + z * cx;
  y = y1;
  z = z1;

  const cz = Math.cos(tiltZ);
  const sz = Math.sin(tiltZ);
  const x2 = x * cz - y * sz;
  const y2 = x * sz + y * cz;
  x = x2;
  y = y2;

  const cy = Math.cos(camYaw);
  const sy = Math.sin(camYaw);
  const x3 = x * cy - z * sy;
  const z3 = x * sy + z * cy;

  const cp = Math.cos(camPitch);
  const sp = Math.sin(camPitch);
  const y4 = y * cp - z3 * sp;
  const z4 = y * sp + z3 * cp;

  return { x: x3, y: y4, z: z4 };
}

export function HeroSolarSystem() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const toolRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const hoveredIndexRef = useRef<number | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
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
    let targetYaw = 0;
    let currentYaw = 0;
    let targetPitch = 0.16;
    let currentPitch = 0.16;

    // Smooth time accumulator so orbits slow down gracefully when hovering a tool icon
    let orbitTime = prefersReducedMotion ? 1.5 : 0;
    let sunSpinTime = prefersReducedMotion ? 1.5 : 0;
    let speedMultiplier = 1;
    let lastFrameTime = performance.now();

    const stars = Array.from({ length: 44 }, (_, i) => {
      const s1 = Math.sin(i * 19.31) * 43758.5453;
      const s2 = Math.sin(i * 73.17) * 43758.5453;
      const s3 = Math.sin(i * 41.93) * 43758.5453;
      return {
        rx: s1 - Math.floor(s1) - 0.5,
        ry: s2 - Math.floor(s2) - 0.5,
        size: 0.8 + (s3 - Math.floor(s3)) * 1.4,
        phase: i * 0.7,
      };
    });

    // Deterministic 3D surface solar hotspots / flares on the Sun sphere
    const solarSpots = Array.from({ length: 14 }, (_, i) => ({
      lat: ((i * 37) % 120 - 60) * (Math.PI / 180),
      lon: (i * 1.35) % (Math.PI * 2),
      size: 0.12 + ((i * 17) % 10) * 0.015,
      bright: i % 2 === 0,
    }));

    const resize = () => {
      const rect = container.getBoundingClientRect();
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
      targetYaw = nx * 0.34;
      targetPitch = 0.16 + ny * 0.24;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const drawOrbitHalf = (
      ring: (typeof ORBIT_RINGS)[number],
      cx: number,
      cy: number,
      unitScale: number,
      fov: number,
      camZ: number,
      drawBack: boolean
    ) => {
      const segs = 96;
      const r = ring.radius * unitScale;
      ctx.lineWidth = 1.1;

      for (let i = 0; i < segs; i++) {
        const a1 = (i / segs) * Math.PI * 2;
        const a2 = ((i + 1) / segs) * Math.PI * 2;
        const p1 = getOrbitPoint(r, a1, ring.tiltX, ring.tiltZ, currentYaw, currentPitch);
        const p2 = getOrbitPoint(r, a2, ring.tiltX, ring.tiltZ, currentYaw, currentPitch);
        const avgZ = (p1.z + p2.z) * 0.5;

        if (drawBack ? avgZ <= 0 : avgZ > 0) continue;

        const s1 = fov / Math.max(120, camZ + p1.z);
        const s2 = fov / Math.max(120, camZ + p2.z);
        const depthFade = drawBack ? 0.5 : 1.0;
        const lightMode = document.documentElement.dataset.theme === "light";

        ctx.strokeStyle = lightMode
          ? `rgba(156, 112, 14, ${Math.min(0.65, ring.alpha * 1.65 * depthFade)})`
          : `rgba(212, 175, 55, ${ring.alpha * depthFade})`;
        ctx.beginPath();
        ctx.moveTo(cx + p1.x * s1, cy + p1.y * s1);
        ctx.lineTo(cx + p2.x * s2, cy + p2.y * s2);
        ctx.stroke();
      }
    };

    const drawPlanet = (
      planet: PlanetDef,
      p: Vec3,
      cx: number,
      cy: number,
      unitScale: number,
      fov: number,
      camZ: number
    ) => {
      const scale = fov / Math.max(120, camZ + p.z);
      const px = cx + p.x * scale;
      const py = cy + p.y * scale;
      const pr = Math.max(3.5, planet.radius * unitScale * scale);

      const dx = cx - px;
      const dy = cy - py;
      const dist = Math.max(1, Math.hypot(dx, dy));
      const lx = px + (dx / dist) * pr * 0.5;
      const ly = py + (dy / dist) * pr * 0.5;

      if (planet.hasRing) {
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(-0.35);
        ctx.beginPath();
        ctx.ellipse(0, 0, pr * 2.0, pr * 0.54, 0, Math.PI, Math.PI * 2);
        ctx.strokeStyle = "rgba(212, 175, 55, 0.55)";
        ctx.lineWidth = Math.max(1.5, pr * 0.16);
        ctx.stroke();
        ctx.restore();
      }

      const aura = ctx.createRadialGradient(px, py, pr * 0.5, px, py, pr * 2.2);
      aura.addColorStop(0, "rgba(212, 175, 55, 0.22)");
      aura.addColorStop(1, "rgba(212, 175, 55, 0)");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(px, py, pr * 2.2, 0, Math.PI * 2);
      ctx.fill();

      const grad = ctx.createRadialGradient(lx, ly, pr * 0.08, px, py, pr);
      grad.addColorStop(0, planet.lightColor);
      grad.addColorStop(0.55, planet.midColor);
      grad.addColorStop(1, planet.darkColor);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(px, py, pr, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(255, 240, 185, 0.28)";
      ctx.lineWidth = 0.85;
      ctx.stroke();

      if (planet.hasRing) {
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(-0.35);
        ctx.beginPath();
        ctx.ellipse(0, 0, pr * 2.0, pr * 0.54, 0, 0, Math.PI);
        ctx.strokeStyle = "rgba(246, 224, 148, 0.85)";
        ctx.lineWidth = Math.max(1.6, pr * 0.17);
        ctx.stroke();
        ctx.restore();
      }
    };

    const draw3DSun = (cx: number, cy: number, sunR: number, t: number) => {
      const pulse = prefersReducedMotion ? 1 : 1 + Math.sin(t * 1.6) * 0.03;

      // 1. Multi-layered volumetric solar corona halo
      const coronaOuter = ctx.createRadialGradient(
        cx,
        cy,
        sunR * 0.72,
        cx,
        cy,
        sunR * 2.6 * pulse
      );
      coronaOuter.addColorStop(0, "rgba(255, 232, 145, 0.45)");
      coronaOuter.addColorStop(0.28, "rgba(212, 175, 55, 0.24)");
      coronaOuter.addColorStop(0.62, "rgba(165, 112, 18, 0.07)");
      coronaOuter.addColorStop(1, "rgba(10, 10, 10, 0)");
      ctx.fillStyle = coronaOuter;
      ctx.beginPath();
      ctx.arc(cx, cy, sunR * 2.6 * pulse, 0, Math.PI * 2);
      ctx.fill();

      // Subtle glowing solar flare arcs along the rim
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.14);
      for (let a = 0; a < 3; a++) {
        const startA = a * ((Math.PI * 2) / 3);
        ctx.beginPath();
        ctx.arc(0, 0, sunR * 1.11 * pulse, startA, startA + 0.85);
        ctx.strokeStyle = "rgba(255, 236, 168, 0.34)";
        ctx.lineWidth = 1.6;
        ctx.lineCap = "round";
        ctx.stroke();
      }
      ctx.restore();

      // 2. Sculpted 3D spherical Sun body (volumetric lighting + deep amber limb darkening)
      const sunGrad = ctx.createRadialGradient(
        cx - sunR * 0.32,
        cy - sunR * 0.32,
        sunR * 0.05,
        cx,
        cy,
        sunR
      );
      sunGrad.addColorStop(0, "#FFFDF0");
      sunGrad.addColorStop(0.22, "#FFE594");
      sunGrad.addColorStop(0.52, "#E0B33B");
      sunGrad.addColorStop(0.78, "#A57214");
      sunGrad.addColorStop(0.94, "#613C06");
      sunGrad.addColorStop(1, "#3A2103");

      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, sunR, 0, Math.PI * 2);
      ctx.fill();

      // 3. True 3D spherical surface rotation clipped inside the Sun globe
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, sunR - 0.5, 0, Math.PI * 2);
      ctx.clip();

      const spinYaw = t * 0.42 + currentYaw * 0.6;
      const tiltPitch = 0.28 + currentPitch * 0.5;

      // Rotating 3D solar plasma patches / depth cells
      for (const spot of solarSpots) {
        const lon = spot.lon + spinYaw;
        const sx = Math.cos(spot.lat) * Math.sin(lon);
        const sy = Math.sin(spot.lat);
        const sz = Math.cos(spot.lat) * Math.cos(lon);

        // Apply pitch tilt
        const py = sy * Math.cos(tiltPitch) - sz * Math.sin(tiltPitch);
        const pz = sy * Math.sin(tiltPitch) + sz * Math.cos(tiltPitch);

        // Only draw front hemisphere
        if (pz <= 0.05) continue;

        const screenX = cx + sx * sunR;
        const screenY = cy - py * sunR;
        const spotR = sunR * spot.size * (0.45 + pz * 0.65);

        const patchGrad = ctx.createRadialGradient(
          screenX,
          screenY,
          0,
          screenX,
          screenY,
          spotR
        );
        if (spot.bright) {
          patchGrad.addColorStop(0, `rgba(255, 250, 215, ${0.42 * pz})`);
          patchGrad.addColorStop(1, "rgba(255, 224, 130, 0)");
        } else {
          patchGrad.addColorStop(0, `rgba(120, 68, 8, ${0.38 * pz})`);
          patchGrad.addColorStop(1, "rgba(120, 68, 8, 0)");
        }
        ctx.fillStyle = patchGrad;
        ctx.beginPath();
        ctx.ellipse(
          screenX,
          screenY,
          spotR * Math.max(0.35, pz),
          spotR,
          0,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }

      // True 3D rotating longitude meridians curving across the front hemisphere
      const meridianCount = 8;
      for (let m = 0; m < meridianCount; m++) {
        const lon = (m / meridianCount) * Math.PI * 2 + spinYaw;
        ctx.beginPath();
        let started = false;
        for (let step = 0; step <= 32; step++) {
          const lat = (step / 32 - 0.5) * Math.PI;
          const sx = Math.cos(lat) * Math.sin(lon);
          const sy = Math.sin(lat);
          const sz = Math.cos(lat) * Math.cos(lon);
          const py = sy * Math.cos(tiltPitch) - sz * Math.sin(tiltPitch);
          const pz = sy * Math.sin(tiltPitch) + sz * Math.cos(tiltPitch);
          if (pz > 0) {
            const px = cx + sx * sunR;
            const screenY = cy - py * sunR;
            if (!started) {
              ctx.moveTo(px, screenY);
              started = true;
            } else {
              ctx.lineTo(px, screenY);
            }
          } else {
            started = false;
          }
        }
        ctx.strokeStyle = "rgba(255, 244, 198, 0.2)";
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }

      // True 3D latitude bands curving across the front hemisphere
      for (const latDeg of [-45, -18, 18, 45]) {
        const lat = (latDeg * Math.PI) / 180;
        ctx.beginPath();
        let started = false;
        for (let step = 0; step <= 48; step++) {
          const lon = (step / 48) * Math.PI * 2;
          const sx = Math.cos(lat) * Math.sin(lon);
          const sy = Math.sin(lat);
          const sz = Math.cos(lat) * Math.cos(lon);
          const py = sy * Math.cos(tiltPitch) - sz * Math.sin(tiltPitch);
          const pz = sy * Math.sin(tiltPitch) + sz * Math.cos(tiltPitch);
          if (pz > 0) {
            const px = cx + sx * sunR;
            const screenY = cy - py * sunR;
            if (!started) {
              ctx.moveTo(px, screenY);
              started = true;
            } else {
              ctx.lineTo(px, screenY);
            }
          } else {
            started = false;
          }
        }
        ctx.strokeStyle = "rgba(255, 240, 182, 0.18)";
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }

      // 3D Fresnel atmospheric inner rim & specular highlight
      const specular = ctx.createRadialGradient(
        cx - sunR * 0.34,
        cy - sunR * 0.34,
        2,
        cx - sunR * 0.26,
        cy - sunR * 0.26,
        sunR * 0.72
      );
      specular.addColorStop(0, "rgba(255, 255, 248, 0.78)");
      specular.addColorStop(0.45, "rgba(255, 238, 175, 0.22)");
      specular.addColorStop(1, "rgba(255, 220, 120, 0)");
      ctx.fillStyle = specular;
      ctx.fillRect(cx - sunR, cy - sunR, sunR * 2, sunR * 2);

      // Subtle dark inner limb shading for strong 3D spherical volume
      const limbShadow = ctx.createRadialGradient(
        cx - sunR * 0.14,
        cy - sunR * 0.14,
        sunR * 0.55,
        cx,
        cy,
        sunR
      );
      limbShadow.addColorStop(0, "rgba(0, 0, 0, 0)");
      limbShadow.addColorStop(0.78, "rgba(62, 34, 2, 0.18)");
      limbShadow.addColorStop(1, "rgba(32, 16, 0, 0.55)");
      ctx.fillStyle = limbShadow;
      ctx.fillRect(cx - sunR, cy - sunR, sunR * 2, sunR * 2);

      ctx.restore();

      // Crisp golden Fresnel edge ring
      ctx.beginPath();
      ctx.arc(cx, cy, sunR, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255, 238, 176, 0.55)";
      ctx.lineWidth = 1.3;
      ctx.stroke();
    };

    // Precompute exact worst-case projected orbit extents once (for zero-clipping dynamic scaling)
    const FOV = 920;
    const CAM_Z = 920;
    let maxNormX = 1;
    let maxNormY = 1;
    for (const ring of ORBIT_RINGS) {
      for (let s = 0; s < 36; s++) {
        const a = (s / 36) * Math.PI * 2;
        for (const yawSample of [-0.2, 0.2]) {
          for (const pitchSample of [0.02, 0.3]) {
            const p = getOrbitPoint(
              ring.radius,
              a,
              ring.tiltX,
              ring.tiltZ,
              yawSample,
              pitchSample
            );
            const pScale = FOV / Math.max(240, CAM_Z + p.z * 1.15);
            const px = Math.abs(p.x * pScale);
            const py = Math.abs(p.y * pScale);
            if (px > maxNormX) maxNormX = px;
            if (py > maxNormY) maxNormY = py;
          }
        }
      }
    }

    const render = (now: number) => {
      if (!isVisible && !prefersReducedMotion) {
        animId = 0;
        return;
      }

      const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
      lastFrameTime = now;

      // Gently slow down orbit rotation while hovering an icon so tooltip stays steady under cursor
      const targetSpeed = hoveredIndexRef.current !== null ? 0.08 : 1;
      speedMultiplier += (targetSpeed - speedMultiplier) * 0.1;

      if (!prefersReducedMotion) {
        orbitTime += dt * speedMultiplier;
        sunSpinTime += dt;
      }

      currentYaw += (targetYaw - currentYaw) * 0.05;
      currentPitch += (targetPitch - currentPitch) * 0.05;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const fov = FOV;
      const camZ = CAM_Z;

      // Reserve exact margin for icon orbs (28px half-width + hover scale/glow) and top tooltip (56px)
      const safeHalfX = Math.max(80, width * 0.5 - 48);
      const safeHalfY = Math.max(80, height * 0.5 - 56);
      const unitScale = Math.min(safeHalfX / maxNormX, safeHalfY / maxNormY);

      // Commanding 3D Sun sphere filling the heart of the unclipped right-side space
      const sunR = Math.max(46, 86 * unitScale);

      // Twinkling ambient stars / gold dust
      const lightMode = document.documentElement.dataset.theme === "light";
      for (const s of stars) {
        const sx = cx + s.rx * width * 0.94;
        const sy = cy + s.ry * height * 0.94;
        const twinkle = prefersReducedMotion
          ? 0.45
          : 0.2 + (Math.sin(sunSpinTime * 1.4 + s.phase) * 0.5 + 0.5) * 0.45;
        ctx.fillStyle = lightMode
          ? `rgba(176, 130, 22, ${twinkle * 0.65})`
          : `rgba(246, 224, 148, ${twinkle})`;
        ctx.beginPath();
        ctx.arc(sx, sy, s.size, 0, Math.PI * 2);
        ctx.fill();
      }

      const planetStates = PLANETS.map((planet) => {
        const angle = planet.startAngle + orbitTime * planet.speed;
        const pos = getOrbitPoint(
          planet.orbitRadius * unitScale,
          angle,
          planet.tiltX,
          planet.tiltZ,
          currentYaw,
          currentPitch
        );
        return { planet, pos };
      });

      // 1. Back halves of 3D orbits
      for (const ring of ORBIT_RINGS) {
        drawOrbitHalf(ring, cx, cy, unitScale, fov, camZ, true);
      }

      // 2. Planets behind the 3D Sun
      planetStates
        .filter((item) => item.pos.z > 0)
        .sort((a, b) => b.pos.z - a.pos.z)
        .forEach(({ planet, pos }) =>
          drawPlanet(planet, pos, cx, cy, unitScale, fov, camZ)
        );

      // 3. Large 3D Sculpted Sun at center
      draw3DSun(cx, cy, sunR, sunSpinTime);

      // 4. Front halves of 3D orbits
      for (const ring of ORBIT_RINGS) {
        drawOrbitHalf(ring, cx, cy, unitScale, fov, camZ, false);
      }

      // 5. Planets in front of the 3D Sun
      planetStates
        .filter((item) => item.pos.z <= 0)
        .sort((a, b) => b.pos.z - a.pos.z)
        .forEach(({ planet, pos }) =>
          drawPlanet(planet, pos, cx, cy, unitScale, fov, camZ)
        );

      // 6. Sync orbiting icon-only marketing tool orbs in true 3D front/back depth
      MARKETING_TOOLS.forEach((tool, idx) => {
        const el = toolRefs.current[idx];
        if (!el) return;
        const angle = tool.startAngle + orbitTime * tool.speed;
        const pos = getOrbitPoint(
          tool.orbitRadius * unitScale,
          angle,
          tool.tiltX,
          tool.tiltZ,
          currentYaw,
          currentPitch
        );
        const scale = fov / Math.max(150, camZ + pos.z);
        const x = cx + pos.x * scale;
        const y = cy + pos.y * scale;
        const isFront = pos.z <= 0;
        const isHovered = hoveredIndexRef.current === idx;
        const orbScale = isHovered
          ? 1.18
          : Math.max(0.76, Math.min(1.14, scale * 0.98));
        const opacity = isHovered
          ? 1
          : isFront
          ? Math.min(1, 0.9 + (-pos.z / 300) * 0.1)
          : Math.max(0.48, 0.84 - (pos.z / 320) * 0.36);

        el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${orbScale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = isHovered ? "50" : isFront ? "25" : "5";
      });

      if (!prefersReducedMotion) {
        animId = window.requestAnimationFrame(render);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible && animId === 0) {
          lastFrameTime = performance.now();
          animId = window.requestAnimationFrame(render);
        }
      },
      { rootMargin: "100px" }
    );
    observer.observe(container);

    const onVisibilityChange = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(animId);
        animId = 0;
      } else if (isVisible && !prefersReducedMotion && animId === 0) {
        lastFrameTime = performance.now();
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
  }, []);

  return (
    <div
      ref={containerRef}
      aria-label="3D solar orbit with planets and digital marketing tool icons rotating around the sun"
      className="relative h-[400px] w-full select-none sm:h-[480px] lg:h-[calc(100vh-150px)] lg:min-h-[540px] lg:max-h-[760px]"
    >
      {/* 3D Sun, Planets & Tilted Orbital Rings Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      />

      {/* Orbiting Icon-Only Marketing Tool Orbs (name appears cleanly on hover/focus) */}
      {MARKETING_TOOLS.map((tool, idx) => {
        const Icon = tool.Icon;
        return (
          <button
            key={tool.id}
            type="button"
            ref={(el) => {
              toolRefs.current[idx] = el;
            }}
            aria-label={tool.label}
            onMouseEnter={() => {
              hoveredIndexRef.current = idx;
            }}
            onMouseLeave={() => {
              if (hoveredIndexRef.current === idx) {
                hoveredIndexRef.current = null;
              }
            }}
            onFocus={() => {
              hoveredIndexRef.current = idx;
            }}
            onBlur={() => {
              if (hoveredIndexRef.current === idx) {
                hoveredIndexRef.current = null;
              }
            }}
            className={`group pointer-events-auto absolute top-0 left-0 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] sm:h-13 sm:w-13 lg:h-[56px] lg:w-[56px] ${
              isLight
                ? "border-[#B88918]/50 bg-[radial-gradient(circle_at_30%_30%,#FFFFFF_0%,#F8F3E8_70%,#ECE2CC_100%)] text-[#9B6F0E] shadow-[0_10px_24px_rgba(20,19,16,0.14),0_0_16px_rgba(184,137,24,0.18),inset_0_1px_2px_rgba(255,255,255,0.9)] hover:border-[#141310] hover:bg-[#141310] hover:text-[#F4DC8B]"
                : "border-[#D4AF37]/50 bg-[radial-gradient(circle_at_30%_30%,#2A2519_0%,#12110E_70%,#090908_100%)] text-[#F0CC64] shadow-[0_10px_24px_rgba(0,0,0,0.68),0_0_18px_rgba(212,175,55,0.22),inset_0_1px_2px_rgba(255,244,195,0.35)] hover:border-[#FFF0B3] hover:text-[#FFF4C2]"
            }`}
            style={{ willChange: "transform, opacity" }}
          >
            <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />

            {/* Tool name tooltip revealed on cursor hover / keyboard focus */}
            <span
              role="tooltip"
              className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 translate-y-1.5 whitespace-nowrap rounded-full border border-[#D4AF37]/60 bg-[#141310]/95 px-3 py-1 text-xs font-semibold tracking-[0.03em] text-[#FFF2BC] opacity-0 shadow-[0_8px_22px_rgba(0,0,0,0.45)] transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
            >
              {tool.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
