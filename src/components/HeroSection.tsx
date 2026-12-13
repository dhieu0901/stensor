import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Shuffle, ArrowDownRight } from 'lucide-react';
import type { PillarId, SiteDictionary, ThemeMode } from '../data/siteContent';

interface HeroSectionProps {
  lang: 'vi' | 'en';
  t: SiteDictionary['hero'];
  theme: ThemeMode;
  seed: number;
  onMutateSeed: () => void;
  activePillar: PillarId;
  onPickDomain: (id: PillarId, scrollToBench?: boolean) => void;
}

// Deterministic PRNG from generative seed so every "Biến tấu" produces a distinct constellation & orbit geometry
function mulberry32(a: number) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Stylized amplified S-shaped Vietnam coordinates on the 3D globe (centered near lat 16N, lon 107E, amplified slightly so the iconic S-curve reads unmistakably on Earth!)
const VN_S_POINTS = [
  { lat: 24.8, lon: 113.2, color: '#FFC933' }, // 1. Dong Bac tip
  { lat: 25.4, lon: 101.8, color: '#F5C433' }, // 2. Tay Bac bend (Domain 01 anchor)
  { lat: 19.6, lon: 104.2, color: '#8EE068' }, // 3. Bac Trung Bo
  { lat: 15.6, lon: 109.6, color: '#25D5C4' }, // 4. Trung Trung Bo (Domain 02 anchor)
  { lat: 10.6, lon: 112.4, color: '#29B6F6' }, // 5. Nam Trung Bo
  { lat: 7.4, lon: 106.4, color: '#3B82F6' },  // 6. Dong Nam Bo (Domain 03 anchor)
  { lat: 4.8, lon: 101.6, color: '#356AE6' },  // 7. Mui Ca Mau
];

const HANOI_STAR = { lat: 22.2, lon: 107.2 };
const HOANG_SA = [
  { lat: 17.2, lon: 116.2, r: 3.2 },
  { lat: 18.1, lon: 117.6, r: 1.8 },
  { lat: 16.3, lon: 117.5, r: 1.8 },
];
const TRUONG_SA = [
  { lat: 8.6, lon: 117.2, r: 3.2 },
  { lat: 7.8, lon: 118.8, r: 1.9 },
  { lat: 7.1, lon: 116.4, r: 1.8 },
  { lat: 6.9, lon: 118.0, r: 1.6 },
];

// Map 3 domain milestones (North / Central / South) to indices in VN_S_POINTS
const DOMAIN_NODE_INDEX: Record<PillarId, number> = {
  operations: 1,
  education: 3,
  commerce: 5,
};

export function HeroSection({
  lang,
  t,
  theme,
  seed,
  onMutateSeed,
  activePillar,
  onPickDomain,
}: HeroSectionProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [projectedPins, setProjectedPins] = useState<
    Record<PillarId, { x: number; y: number }>
  >({
    operations: { x: 0, y: 0 },
    education: { x: 0, y: 0 },
    commerce: { x: 0, y: 0 },
  });
  const [starPos, setStarPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const dragRef = useRef({
    dragging: false,
    lastX: 0,
    lastY: 0,
    offsetLon: 0,
    offsetLat: 0,
    velLon: 0,
  });

  const activePinData =
    t.domainPins.find((p) => p.id === activePillar) ?? t.domainPins[0];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rng = mulberry32(seed);

    // Generate Fibonacci sphere lattice points for Earth + seed-based orbital dust
    const spherePoints: { lat: number; lon: number; size: number; accent: boolean }[] = [];
    const N = 460;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const lat = (Math.asin(y) * 180) / Math.PI;
      const theta = goldenAngle * i + rng() * 0.25;
      const lon = (((theta * 180) / Math.PI) % 360) - 180;
      spherePoints.push({
        lat,
        lon,
        size: 0.9 + rng() * 1.15,
        accent: rng() > 0.91,
      });
    }

    // Seed-driven orbital inclination rings (gives each random seed a visibly distinct creative signature!)
    const orbitTiltA = (rng() - 0.5) * 0.85;
    const orbitTiltB = (rng() - 0.5) * 0.95;
    const ambientStars = Array.from({ length: 34 }, () => ({
      nx: rng(),
      ny: rng(),
      r: 0.8 + rng() * 1.6,
      phase: rng() * Math.PI * 2,
    }));

    let w = 0;
    let h = 0;
    let rafId = 0;
    let visible = true;
    let time = 0;
    let lastNow = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const io = new IntersectionObserver((e) => {
      visible = e[0]?.isIntersecting ?? true;
    });
    io.observe(canvas);

    const project = (
      latDeg: number,
      lonDeg: number,
      centerLatDeg: number,
      centerLonDeg: number,
      radius: number,
      cx: number,
      cy: number,
    ) => {
      const lat = (latDeg * Math.PI) / 180;
      const lon = ((lonDeg - centerLonDeg) * Math.PI) / 180;
      const cLat = (centerLatDeg * Math.PI) / 180;

      const x3 = Math.cos(lat) * Math.sin(lon);
      const y3 =
        Math.cos(cLat) * Math.sin(lat) -
        Math.sin(cLat) * Math.cos(lat) * Math.cos(lon);
      const z3 =
        Math.sin(cLat) * Math.sin(lat) +
        Math.cos(cLat) * Math.cos(lat) * Math.cos(lon);

      return {
        x: cx + x3 * radius,
        y: cy - y3 * radius,
        z: z3,
      };
    };

    const drawStarShape = (cx: number, cy: number, outerR: number, innerR: number) => {
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? outerR : innerR;
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        const px = cx + Math.cos(a) * r;
        const py = cy + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    };

    let frameCounter = 0;

    const render = (now: number) => {
      const dt = Math.min(48, now - lastNow);
      lastNow = now;

      if (visible && w > 0 && h > 0) {
        if (!reducedMotion) {
          time += dt * 0.001;
          if (!dragRef.current.dragging) {
            // Gentle spring return toward Vietnam (lon 107E, lat 15N) + subtle breathing oscillation
            dragRef.current.offsetLon *= 0.965;
            dragRef.current.offsetLat *= 0.95;
          }
        }

        const isDark = theme === 'dark';
        const cx = w * 0.5;
        const cy = h * 0.5;
        const radius = Math.min(w, h) * 0.41;

        const breathLon = reducedMotion ? 0 : Math.sin(time * 0.55) * 6.5;
        const breathLat = reducedMotion ? 0 : Math.cos(time * 0.42) * 2.5;
        const centerLon = 107.5 + breathLon + dragRef.current.offsetLon;
        const centerLat = 15.2 + breathLat + dragRef.current.offsetLat;

        ctx.clearRect(0, 0, w, h);

        // 1. Seed-generated ambient field particles outside the globe
        for (const st of ambientStars) {
          const pulse = 0.35 + 0.45 * Math.sin(time * 1.4 + st.phase);
          ctx.fillStyle = isDark
            ? `rgba(255, 201, 51, ${pulse * 0.32})`
            : `rgba(13, 138, 123, ${pulse * 0.28})`;
          ctx.beginPath();
          ctx.arc(st.nx * w, st.ny * h, st.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // 2. Subtle atmospheric globe halo & outline
        const grad = ctx.createRadialGradient(
          cx - radius * 0.22,
          cy - radius * 0.22,
          radius * 0.1,
          cx,
          cy,
          radius * 1.06,
        );
        if (isDark) {
          grad.addColorStop(0, 'rgba(34, 201, 180, 0.09)');
          grad.addColorStop(0.7, 'rgba(19, 25, 35, 0.55)');
          grad.addColorStop(1, 'rgba(10, 13, 18, 0)');
        } else {
          grad.addColorStop(0, 'rgba(13, 138, 123, 0.08)');
          grad.addColorStop(0.75, 'rgba(225, 221, 209, 0.42)');
          grad.addColorStop(1, 'rgba(245, 243, 236, 0)');
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, radius * 1.05, 0, Math.PI * 2);
        ctx.fill();

        // Globe rim
        ctx.strokeStyle = isDark
          ? 'rgba(244, 243, 238, 0.13)'
          : 'rgba(18, 22, 31, 0.14)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.stroke();

        // Seed-driven tilted orbital rings around Earth
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(orbitTiltA);
        ctx.strokeStyle = isDark
          ? 'rgba(34, 201, 180, 0.16)'
          : 'rgba(13, 138, 123, 0.18)';
        ctx.setLineDash([4, 6]);
        ctx.beginPath();
        ctx.ellipse(0, 0, radius * 1.18, radius * 0.34, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(orbitTiltB);
        ctx.strokeStyle = isDark
          ? 'rgba(255, 201, 51, 0.13)'
          : 'rgba(216, 81, 43, 0.15)';
        ctx.setLineDash([2, 7]);
        ctx.beginPath();
        ctx.ellipse(0, 0, radius * 1.12, radius * 0.46, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        ctx.setLineDash([]);

        // 3. Latitude / Longitude graticule lines (front hemisphere)
        ctx.lineWidth = 0.65;
        ctx.strokeStyle = isDark
          ? 'rgba(244, 243, 238, 0.065)'
          : 'rgba(18, 22, 31, 0.065)';
        for (let lon = -150; lon <= 180; lon += 30) {
          ctx.beginPath();
          let started = false;
          for (let lat = -80; lat <= 80; lat += 8) {
            const p = project(lat, lon, centerLat, centerLon, radius, cx, cy);
            if (p.z > 0) {
              if (!started) {
                ctx.moveTo(p.x, p.y);
                started = true;
              } else {
                ctx.lineTo(p.x, p.y);
              }
            } else {
              started = false;
            }
          }
          ctx.stroke();
        }

        // 4. Fibonacci Earth surface dots (back + front depth cues)
        for (const sp of spherePoints) {
          const p = project(sp.lat, sp.lon, centerLat, centerLon, radius, cx, cy);
          if (p.z < -0.25) continue;
          const alpha = p.z > 0 ? 0.18 + p.z * 0.48 : 0.06;
          if (sp.accent && p.z > 0.2) {
            ctx.fillStyle = isDark
              ? `rgba(34, 201, 180, ${alpha})`
              : `rgba(13, 138, 123, ${alpha})`;
          } else {
            ctx.fillStyle = isDark
              ? `rgba(244, 243, 238, ${alpha * 0.72})`
              : `rgba(18, 22, 31, ${alpha * 0.65})`;
          }
          ctx.beginPath();
          ctx.arc(p.x, p.y, sp.size * (p.z > 0 ? 1 : 0.7), 0, Math.PI * 2);
          ctx.fill();
        }

        // 5. Project Vietnam S-Tensor 7-node backbone onto Earth!
        const vnProj = VN_S_POINTS.map((pt) => ({
          ...pt,
          ...project(pt.lat, pt.lon, centerLat, centerLon, radius, cx, cy),
        }));

        // Dotted links to Hoang Sa & Truong Sa
        const hsMain = project(HOANG_SA[0].lat, HOANG_SA[0].lon, centerLat, centerLon, radius, cx, cy);
        const tsMain = project(TRUONG_SA[0].lat, TRUONG_SA[0].lon, centerLat, centerLon, radius, cx, cy);

        ctx.save();
        ctx.setLineDash([2.5, 3.5]);
        ctx.lineWidth = 1.1;
        ctx.strokeStyle = isDark ? 'rgba(37, 213, 196, 0.5)' : 'rgba(13, 138, 123, 0.55)';
        ctx.beginPath();
        ctx.moveTo(vnProj[3].x, vnProj[3].y);
        ctx.lineTo(hsMain.x, hsMain.y);
        ctx.moveTo(vnProj[4].x, vnProj[4].y);
        ctx.lineTo(tsMain.x, tsMain.y);
        ctx.stroke();
        ctx.restore();

        // Smooth spline curve through the 7 Vietnam S-points
        const sGrad = ctx.createLinearGradient(
          vnProj[0].x,
          vnProj[0].y,
          vnProj[6].x,
          vnProj[6].y,
        );
        sGrad.addColorStop(0, '#FFC933');
        sGrad.addColorStop(0.36, '#8EE068');
        sGrad.addColorStop(0.68, '#25D5C4');
        sGrad.addColorStop(1, '#3B82F6');

        const traceSCurve = () => {
          ctx.beginPath();
          ctx.moveTo(vnProj[0].x, vnProj[0].y);
          for (let i = 0; i < vnProj.length - 1; i++) {
            const xc = (vnProj[i].x + vnProj[i + 1].x) / 2;
            const yc = (vnProj[i].y + vnProj[i + 1].y) / 2;
            ctx.quadraticCurveTo(vnProj[i].x, vnProj[i].y, xc, yc);
          }
          const last = vnProj[vnProj.length - 1];
          ctx.lineTo(last.x, last.y);
        };

        // Subtle soft halo behind the Vietnam S-curve on Earth
        ctx.save();
        traceSCurve();
        ctx.strokeStyle = isDark ? 'rgba(37, 213, 196, 0.24)' : 'rgba(13, 138, 123, 0.18)';
        ctx.lineWidth = 14;
        ctx.lineCap = 'round';
        ctx.stroke();
        ctx.restore();

        // Crisp main Vietnam S-curve
        ctx.save();
        traceSCurve();
        ctx.strokeStyle = sGrad;
        ctx.lineWidth = 6.5;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Flowing signal pulse along the S-curve
        if (!reducedMotion) {
          ctx.setLineDash([16, 140]);
          ctx.lineDashOffset = -(time * 52);
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 2.4;
          ctx.stroke();
        }
        ctx.restore();

        // Hoang Sa & Truong Sa island clusters
        for (const isl of HOANG_SA) {
          const p = project(isl.lat, isl.lon, centerLat, centerLon, radius, cx, cy);
          if (p.z > 0) {
            ctx.fillStyle = '#25D5C4';
            ctx.beginPath();
            ctx.arc(p.x, p.y, isl.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        for (const isl of TRUONG_SA) {
          const p = project(isl.lat, isl.lon, centerLat, centerLon, radius, cx, cy);
          if (p.z > 0) {
            ctx.fillStyle = '#3B82F6';
            ctx.beginPath();
            ctx.arc(p.x, p.y, isl.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Hanoi Golden Star nestled inside the northern curve!
        const hn = project(HANOI_STAR.lat, HANOI_STAR.lon, centerLat, centerLon, radius, cx, cy);
        if (hn.z > 0) {
          ctx.fillStyle = '#FFC933';
          drawStarShape(hn.x, hn.y, 7.2, 3.2);
          ctx.fill();
        }

        // 7 Hollow Circuit Nodes on the S-curve (with larger rings on the 3 clickable Domain Milestones!)
        const activeNodeIdx = DOMAIN_NODE_INDEX[activePillar];
        vnProj.forEach((pt, idx) => {
          const isDomainPin = idx === 1 || idx === 3 || idx === 5;
          const isSelected = idx === activeNodeIdx;

          if (isSelected) {
            const pulseR = 11 + Math.sin(time * 3.5) * 2.2;
            ctx.strokeStyle = pt.color;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, pulseR, 0, Math.PI * 2);
            ctx.stroke();
          }

          ctx.fillStyle = isDark ? '#0A0D12' : '#F5F3EC';
          ctx.strokeStyle = pt.color;
          ctx.lineWidth = isDomainPin ? 2.6 : 1.9;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, isDomainPin ? 5.2 : 3.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        });

        // Sync interactive hit-button coordinates every few frames
        frameCounter++;
        if (frameCounter % 3 === 1) {
          setProjectedPins({
            operations: { x: vnProj[1].x, y: vnProj[1].y },
            education: { x: vnProj[3].x, y: vnProj[3].y },
            commerce: { x: vnProj[5].x, y: vnProj[5].y },
          });
          setStarPos({ x: hn.x, y: hn.y });
        }
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      io.disconnect();
    };
  }, [seed, theme, activePillar]);

  return (
    <section
      id="top"
      className="bg-dot-field relative min-h-dvh overflow-hidden border-b border-[var(--line-subtle)] pt-24 pb-16 sm:pt-28 lg:pt-28 lg:pb-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 xl:pr-20 2xl:pr-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Editorial & Domain Milestone Stage */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs font-semibold tracking-[0.26em] text-[var(--brand-teal)]">
                {t.kicker}
              </span>
              <span className="text-[var(--ink-muted)]">·</span>
              <button
                type="button"
                onClick={onMutateSeed}
                className="tactile-press inline-flex items-center gap-1.5 rounded-full border border-[var(--line-subtle)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] text-[var(--ink-secondary)] hover:border-[var(--line-strong)] hover:text-[var(--ink-primary)]"
              >
                <Shuffle className="size-3 text-[var(--brand-gold)]" aria-hidden="true" />
                <span>
                  {t.seedLabel} #{seed}
                </span>
              </button>
            </div>

            <h1 className="mt-5 text-[clamp(44px,6.4vw,82px)] font-extrabold leading-[1.03] tracking-[-0.025em] text-[var(--ink-primary)]">
              {t.titleLine1}
              <br />
              Work for{' '}
              <span className="relative inline-block">
                <span className="font-serif-editorial font-normal italic stensor-s-gradient-text">
                  People.
                </span>
                {/* Hand-drawn organic marker stroke underneath People */}
                <svg
                  viewBox="0 0 210 14"
                  className="pointer-events-none absolute -bottom-1.5 left-0 w-full"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 10.5C58 4.2 142 3.8 207 9.2"
                    stroke="#FFC933"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-7 max-w-[56ch] text-pretty text-base leading-[1.72] text-[var(--ink-secondary)] sm:text-[17.5px]">
              {t.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#solutions"
                className="tactile-press inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[var(--cta-bg)] px-7 py-3.5 text-sm font-bold text-[var(--cta-ink)] hover:opacity-92"
              >
                <span>{t.primaryCta}</span>
                <ArrowRight className="size-4" strokeWidth={2.1} aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="tactile-press inline-flex min-h-12 items-center rounded-full border border-[var(--line-strong)] bg-transparent px-6 py-3.5 text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-surface)]"
              >
                <span>{t.secondaryCta}</span>
              </a>
            </div>

            {/* 3 Domain Selector Milestones (North / Central / South of the S) */}
            <div className="mt-10 border-t border-[var(--line-subtle)] pt-6">
              <p className="flex items-center gap-1.5 text-base text-[var(--note-ink)]">
                <span className="font-mono text-xs" aria-hidden="true">-&gt;</span>
                <span className="font-hand">{t.clickNodeHint}</span>
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {t.domainPins.map((pin, idx) => {
                  const selected = pin.id === activePillar;
                  const dotColors = ['bg-[#FFC933]', 'bg-[#25D5C4]', 'bg-[#3B82F6]'];
                  return (
                    <button
                      key={pin.id}
                      type="button"
                      onClick={() => onPickDomain(pin.id, false)}
                      aria-pressed={selected}
                      className={`tactile-press inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                        selected
                          ? 'border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-canvas)]'
                          : 'border-[var(--line-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--line-strong)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      <span
                        className={`size-2 rounded-full ${dotColors[idx]}`}
                        aria-hidden="true"
                      />
                      <span>{pin.label}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activePinData.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="mt-3.5 flex flex-col justify-between gap-3 rounded-2xl border border-[var(--line-subtle)] bg-[var(--bg-surface)] px-4 py-3.5 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="font-mono text-[11px] font-semibold text-[var(--brand-teal)]">
                      {activePinData.region}
                    </div>
                    <p className="mt-0.5 text-sm text-[var(--ink-primary)]">
                      {activePinData.hook}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onPickDomain(activePinData.id, true)}
                    className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-bold text-[var(--brand-teal)] underline underline-offset-4 hover:opacity-80"
                  >
                    <span>{lang === 'vi' ? 'Mở bàn thử' : 'Open sandbox'}</span>
                    <ArrowDownRight className="size-3.5" aria-hidden="true" />
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Interactive 3D Earth Globe + Clickable Vietnam S-Curve Stage */}
          <div className="relative lg:col-span-6">
            <div
              onPointerDown={(e) => {
                dragRef.current.dragging = true;
                dragRef.current.lastX = e.clientX;
                dragRef.current.lastY = e.clientY;
              }}
              onPointerMove={(e) => {
                if (!dragRef.current.dragging) return;
                const dx = e.clientX - dragRef.current.lastX;
                const dy = e.clientY - dragRef.current.lastY;
                dragRef.current.lastX = e.clientX;
                dragRef.current.lastY = e.clientY;
                dragRef.current.offsetLon = Math.max(
                  -55,
                  Math.min(55, dragRef.current.offsetLon - dx * 0.35),
                );
                dragRef.current.offsetLat = Math.max(
                  -32,
                  Math.min(32, dragRef.current.offsetLat + dy * 0.25),
                );
              }}
              onPointerUp={() => {
                dragRef.current.dragging = false;
              }}
              onPointerCancel={() => {
                dragRef.current.dragging = false;
              }}
              onPointerLeave={() => {
                dragRef.current.dragging = false;
              }}
              className="relative mx-auto aspect-square w-full max-w-[540px] cursor-grab touch-none select-none active:cursor-grabbing"
            >
              <canvas
                ref={canvasRef}
                aria-label="Quả cầu Trái Đất 3D với dải chữ S Việt Nam tương tác"
                className="block h-full w-full"
              />

              {/* Hand-written Hanoi Star callout positioned cleanly above-right of the northern bowl */}
              {starPos.x > 0 && (
                <div
                  style={{
                    left: `${Math.min(starPos.x + 22, 340)}px`,
                    top: `${Math.max(starPos.y - 38, 12)}px`,
                  }}
                  className="pointer-events-none absolute hidden sm:block"
                >
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md bg-[var(--bg-glass)] px-2 py-0.5 text-[15px] text-[var(--note-ink)] backdrop-blur-xs">
                    <span className="font-mono text-xs" aria-hidden="true">&lt;-</span>
                    <span className="font-hand">{t.hanoiStarNote}</span>
                  </span>
                </div>
              )}

              {/* 3 Accessible Interactive Hit Targets tracking the 3 Vietnam S-Nodes on the 3D Globe */}
              {t.domainPins.map((pin, idx) => {
                const pos = projectedPins[pin.id];
                if (!pos || pos.x === 0) return null;
                const isSelected = activePillar === pin.id;
                const placeLeft = idx === 0;
                return (
                  <button
                    key={pin.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onPickDomain(pin.id, false);
                    }}
                    style={{
                      left: `${pos.x}px`,
                      top: `${pos.y}px`,
                    }}
                    aria-label={pin.label}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 flex size-11 items-center justify-center rounded-full focus-visible:outline-2"
                  >
                    <span
                      className={`pointer-events-none absolute ${
                        placeLeft ? 'right-8' : 'left-8'
                      } whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold transition-opacity ${
                        isSelected
                          ? 'border-[var(--line-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] opacity-100 shadow-sm'
                          : 'border-[var(--line-subtle)] bg-[var(--bg-glass)] text-[var(--ink-secondary)] opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      0{idx + 1} · {pin.label.replace(/^AI\s+(for\s+)?/i, '')}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="mt-2 text-center font-mono text-[11px] text-[var(--ink-muted)]">
              {t.globeCaption}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
