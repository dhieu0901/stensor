import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { PillarId, SiteDictionary, ThemeMode } from '../data/siteContent';
import { IconArrowDown } from './Icons';

interface HeroSectionProps {
  lang: 'vi' | 'en';
  t: SiteDictionary['hero'];
  theme: ThemeMode;
  activePillar: PillarId;
  onPickStation: (id: PillarId, jumpToSolutions?: boolean) => void;
}

// Normalized 7-node Vietnam S-backbone matching the official STENSOR emblem
const SPINE_CTRL = [
  { x: 0.72, y: 0.13 },
  { x: 0.30, y: 0.12 }, // Milestone 1: Đầu chữ S
  { x: 0.35, y: 0.30 },
  { x: 0.56, y: 0.48 }, // Milestone 2: Giữa chữ S
  { x: 0.66, y: 0.68 },
  { x: 0.45, y: 0.80 }, // Milestone 3: Cuối chữ S
  { x: 0.28, y: 0.89 },
];

const HANOI_NORM = { x: 0.50, y: 0.19 };
const HOANG_SA_NORM = [
  { x: 0.82, y: 0.40, r: 3.4 },
  { x: 0.86, y: 0.37, r: 1.9 },
  { x: 0.85, y: 0.43, r: 1.9 },
];
const TRUONG_SA_NORM = [
  { x: 0.84, y: 0.75, r: 3.4 },
  { x: 0.88, y: 0.77, r: 2.0 },
  { x: 0.81, y: 0.79, r: 1.9 },
  { x: 0.86, y: 0.81, r: 1.7 },
];

function sampleVietnamSpine(t: number) {
  const n = SPINE_CTRL.length - 1;
  const scaled = Math.max(0, Math.min(n - 0.0001, t * n));
  const i = Math.floor(scaled);
  const f = scaled - i;

  const p0 = SPINE_CTRL[Math.max(0, i - 1)];
  const p1 = SPINE_CTRL[i];
  const p2 = SPINE_CTRL[Math.min(n, i + 1)];
  const p3 = SPINE_CTRL[Math.min(n, i + 2)];

  const f2 = f * f;
  const f3 = f2 * f;

  const x =
    0.5 *
    (2 * p1.x +
      (-p0.x + p2.x) * f +
      (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * f2 +
      (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * f3);

  const y =
    0.5 *
    (2 * p1.y +
      (-p0.y + p2.y) * f +
      (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * f2 +
      (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * f3);

  return { x, y };
}

const STATION_T: Record<PillarId, number> = {
  operations: 1 / 6,
  education: 3 / 6,
  commerce: 5 / 6,
};

export function HeroSection({
  lang,
  t,
  theme,
  activePillar,
  onPickStation,
}: HeroSectionProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Subtle organic per-visit strand geometry without any visible seed counter or gimmick button
  const organicOffsetRef = useRef<number>(Math.random() * 600 + 17);
  const pointerRef = useRef({
    x: -999,
    y: -999,
    vx: 0,
    vy: 0,
    active: false,
    rippleAt: -10,
    rippleX: 0,
    rippleY: 0,
    clock: 0,
  });

  const activeStation =
    t.stations.find((s) => s.id === activePillar) ?? t.stations[0];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const seed = organicOffsetRef.current;

    const STRANDS = 40;
    const SAMPLES = 58;
    const strands = Array.from({ length: STRANDS }, (_, idx) => {
      const ratio = idx / (STRANDS - 1) - 0.5;
      const r1 = Math.sin(seed + idx * 12.9898) * 43758.5453;
      const randA = r1 - Math.floor(r1);
      const r2 = Math.sin(seed * 1.7 + idx * 78.233) * 29143.123;
      const randB = r2 - Math.floor(r2);

      return {
        spread: ratio * 52 + (randA - 0.5) * 16,
        freq: 2.1 + randA * 3.5,
        phase: randB * Math.PI * 2,
        speed: 0.65 + randB * 1.05,
        width: idx % 7 === 0 ? 1.8 : 0.92,
        alpha: 0.2 + (1 - Math.abs(ratio) * 1.4) * 0.52,
      };
    });

    const baseSpine = Array.from({ length: SAMPLES }, (_, s) => {
      const u = s / (SAMPLES - 1);
      const p = sampleVietnamSpine(u);
      const pNext = sampleVietnamSpine(Math.min(1, u + 0.015));
      const dx = pNext.x - p.x;
      const dy = pNext.y - p.y;
      const len = Math.hypot(dx, dy) || 1;
      return {
        u,
        nx: -dy / len,
        ny: dx / len,
        x: p.x,
        y: p.y,
      };
    });

    const dispX = new Float32Array(SAMPLES);
    const dispY = new Float32Array(SAMPLES);
    const velX = new Float32Array(SAMPLES);
    const velY = new Float32Array(SAMPLES);

    let w = 0;
    let h = 0;
    let rafId = 0;
    let visible = true;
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

    const drawStar = (cx: number, cy: number, outerR: number, innerR: number) => {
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

    const render = (now: number) => {
      const dt = Math.min(0.045, (now - lastNow) * 0.001);
      lastNow = now;

      if (visible && w > 0 && h > 0) {
        const ptr = pointerRef.current;
        if (!reducedMotion) {
          ptr.clock += dt;
        }
        const time = ptr.clock;

        const isDark = theme === 'dark';
        const focusU = STATION_T[activePillar];
        ctx.clearRect(0, 0, w, h);

        for (let s = 0; s < SAMPLES; s++) {
          const bp = baseSpine[s];
          const sx = bp.x * w;
          const sy = bp.y * h;

          let targetDx = 0;
          let targetDy = 0;

          if (ptr.active) {
            const dist = Math.hypot(sx - ptr.x, sy - ptr.y);
            const influenceRadius = 132;
            if (dist < influenceRadius && dist > 0.1) {
              const force = Math.pow(1 - dist / influenceRadius, 2) * 32;
              targetDx += ((sx - ptr.x) / dist) * force + ptr.vx * 0.16;
              targetDy += ((sy - ptr.y) / dist) * force + ptr.vy * 0.16;
            }
          }

          const rippleAge = time - ptr.rippleAt;
          if (rippleAge >= 0 && rippleAge < 1.5) {
            const rDist = Math.hypot(sx - ptr.rippleX, sy - ptr.rippleY);
            const waveFront = rippleAge * 330;
            const band = Math.abs(rDist - waveFront);
            if (band < 46 && rDist > 0.1) {
              const amp = (1 - band / 46) * (1 - rippleAge / 1.5) * 22;
              targetDx += ((sx - ptr.rippleX) / rDist) * amp;
              targetDy += ((sy - ptr.rippleY) / rDist) * amp;
            }
          }

          const ax = (targetDx - dispX[s]) * 18 - velX[s] * 6.5;
          const ay = (targetDy - dispY[s]) * 18 - velY[s] * 6.5;
          velX[s] += ax * dt;
          velY[s] += ay * dt;
          dispX[s] += velX[s] * dt * 60 * 0.018;
          dispY[s] += velY[s] * dt * 60 * 0.018;
        }
        ptr.vx *= 0.88;
        ptr.vy *= 0.88;

        // Subtle directional illumination around the active milestone on the S-curve
        const focusPt = sampleVietnamSpine(focusU);
        const fx = focusPt.x * w;
        const fy = focusPt.y * h;
        const glowColor =
          activePillar === 'operations'
            ? isDark
              ? 'rgba(255, 201, 51, 0.14)'
              : 'rgba(245, 184, 0, 0.14)'
            : activePillar === 'education'
              ? isDark
                ? 'rgba(34, 211, 238, 0.14)'
                : 'rgba(14, 116, 144, 0.11)'
              : isDark
                ? 'rgba(59, 130, 246, 0.16)'
                : 'rgba(29, 78, 216, 0.12)';

        const halo = ctx.createRadialGradient(fx, fy, 6, fx, fy, Math.min(w, h) * 0.42);
        halo.addColorStop(0, glowColor);
        halo.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = halo;
        ctx.fillRect(0, 0, w, h);

        // Authentic North-to-South spectrum from the official STENSOR emblem (Gold -> Cyan -> Cobalt)
        const ribbonGrad = ctx.createLinearGradient(w * 0.34, h * 0.08, w * 0.38, h * 0.92);
        if (isDark) {
          ribbonGrad.addColorStop(0, '#FFC933');
          ribbonGrad.addColorStop(0.46, '#22D3EE');
          ribbonGrad.addColorStop(1, '#3B82F6');
        } else {
          ribbonGrad.addColorStop(0, '#D49000');
          ribbonGrad.addColorStop(0.46, '#0E7490');
          ribbonGrad.addColorStop(1, '#1D4ED8');
        }

        for (let i = 0; i < STRANDS; i++) {
          const st = strands[i];
          ctx.beginPath();

          for (let s = 0; s < SAMPLES; s++) {
            const bp = baseSpine[s];
            const envelope = Math.sin(bp.u * Math.PI) * 0.84 + 0.16;
            const distToFocus = Math.abs(bp.u - focusU);
            const resonance = 1 + Math.exp(-distToFocus * distToFocus * 26) * 0.36;

            const wave =
              Math.sin(bp.u * st.freq * Math.PI + time * st.speed + st.phase) *
              st.spread *
              envelope *
              resonance;

            const px = bp.x * w + bp.nx * wave + dispX[s];
            const py = bp.y * h + bp.ny * wave + dispY[s];

            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }

          ctx.strokeStyle = ribbonGrad;
          ctx.globalAlpha = Math.max(0.09, Math.min(0.88, st.alpha));
          ctx.lineWidth = st.width;
          ctx.stroke();
        }
        ctx.globalAlpha = 1;

        // Dotted tensor bridges to Hoang Sa & Truong Sa (matching official logo architecture)
        const midNode = baseSpine[Math.round(0.48 * (SAMPLES - 1))];
        const southNode = baseSpine[Math.round(0.68 * (SAMPLES - 1))];
        ctx.save();
        ctx.setLineDash([2.5, 3.5]);
        ctx.lineWidth = 1;
        ctx.strokeStyle = isDark ? 'rgba(244, 245, 247, 0.22)' : 'rgba(17, 19, 23, 0.22)';
        ctx.beginPath();
        ctx.moveTo(midNode.x * w, midNode.y * h);
        ctx.lineTo(HOANG_SA_NORM[0].x * w, HOANG_SA_NORM[0].y * h);
        ctx.moveTo(southNode.x * w, southNode.y * h);
        ctx.lineTo(TRUONG_SA_NORM[0].x * w, TRUONG_SA_NORM[0].y * h);
        ctx.stroke();
        ctx.restore();

        const sonarR = 7 + ((time * 11) % 15);
        const sonarAlpha = Math.max(0, 1 - ((time * 11) % 15) / 15) * 0.4;

        ctx.strokeStyle = isDark
          ? `rgba(34, 211, 238, ${sonarAlpha})`
          : `rgba(14, 116, 144, ${sonarAlpha})`;
        ctx.lineWidth = 1.15;
        ctx.beginPath();
        ctx.arc(HOANG_SA_NORM[0].x * w, HOANG_SA_NORM[0].y * h, sonarR, 0, Math.PI * 2);
        ctx.stroke();

        for (const isl of HOANG_SA_NORM) {
          ctx.fillStyle = isDark ? '#22D3EE' : '#0E7490';
          ctx.beginPath();
          ctx.arc(isl.x * w, isl.y * h, isl.r, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.strokeStyle = isDark
          ? `rgba(59, 130, 246, ${sonarAlpha})`
          : `rgba(29, 78, 216, ${sonarAlpha})`;
        ctx.beginPath();
        ctx.arc(TRUONG_SA_NORM[0].x * w, TRUONG_SA_NORM[0].y * h, sonarR, 0, Math.PI * 2);
        ctx.stroke();

        for (const isl of TRUONG_SA_NORM) {
          ctx.fillStyle = isDark ? '#3B82F6' : '#1D4ED8';
          ctx.beginPath();
          ctx.arc(isl.x * w, isl.y * h, isl.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Hanoi Golden Star nestled inside the northern bowl
        const hnx = HANOI_NORM.x * w + dispX[9] * 0.35;
        const hny = HANOI_NORM.y * h + dispY[9] * 0.35;
        ctx.fillStyle = isDark ? '#FFC933' : '#E09F00';
        drawStar(hnx, hny, 8.8, 3.9);
        ctx.fill();

        // 3 Interactive Milestone Nodes along Vietnam's S-backbone (Đầu / Giữa / Cuối)
        const stationMeta: { id: PillarId; idxInSamples: number; color: string }[] = [
          {
            id: 'operations',
            idxInSamples: Math.round((1 / 6) * (SAMPLES - 1)),
            color: isDark ? '#FFC933' : '#D49000',
          },
          {
            id: 'education',
            idxInSamples: Math.round((3 / 6) * (SAMPLES - 1)),
            color: isDark ? '#22D3EE' : '#0E7490',
          },
          {
            id: 'commerce',
            idxInSamples: Math.round((5 / 6) * (SAMPLES - 1)),
            color: isDark ? '#3B82F6' : '#1D4ED8',
          },
        ];

        for (const sm of stationMeta) {
          const bp = baseSpine[sm.idxInSamples];
          const nx = bp.x * w + dispX[sm.idxInSamples];
          const ny = bp.y * h + dispY[sm.idxInSamples];
          const isSelected = sm.id === activePillar;

          if (isSelected) {
            ctx.strokeStyle = sm.color;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(nx, ny, 14 + Math.sin(time * 3.2) * 2.2, 0, Math.PI * 2);
            ctx.stroke();
          }

          ctx.fillStyle = isDark ? '#101113' : '#FAFAFB';
          ctx.strokeStyle = sm.color;
          ctx.lineWidth = isSelected ? 3.2 : 2.2;
          ctx.beginPath();
          ctx.arc(nx, ny, isSelected ? 6.5 : 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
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
  }, [theme, activePillar]);

  return (
    <section
      id="top"
      className="relative flex min-h-dvh items-center overflow-hidden border-b border-[var(--line-subtle)] pt-24 pb-16 sm:pt-28 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="relative z-10 lg:col-span-7">
            <p className="text-sm font-semibold text-[var(--brand-gold)]">
              {t.lead}
            </p>

            <h1 className="mt-4 text-[clamp(48px,6.6vw,86px)] font-extrabold leading-[0.99] tracking-[-0.035em] text-[var(--ink-primary)]">
              {t.titleLine1}
              <br />
              {t.titleLine2}
            </h1>

            <p className="mt-6 max-w-[54ch] text-pretty text-base leading-[1.7] text-[var(--ink-secondary)] sm:text-[17.5px]">
              {t.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#solutions"
                className="tactile-press inline-flex min-h-12 items-center gap-2 rounded-lg bg-[var(--cta-bg)] px-6 py-3.5 text-sm font-bold text-[var(--cta-ink)] hover:opacity-90"
              >
                <span>{t.primaryCta}</span>
                <IconArrowDown className="size-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="tactile-press inline-flex min-h-12 items-center rounded-lg border border-[var(--line-strong)] bg-[var(--bg-surface)] px-6 py-3.5 text-sm font-semibold text-[var(--ink-primary)] hover:border-[var(--ink-primary)]"
              >
                <span>{t.secondaryCta}</span>
              </a>
            </div>

            {/* 3-Milestone Architectural Selector synced directly to Vietnam's S-curve */}
            <div className="mt-12 border-t border-[var(--line-subtle)] pt-6">
              <p className="text-xs font-medium text-[var(--ink-muted)]">
                {t.stationsHeading}
              </p>

              <div className="mt-3 grid grid-cols-1 gap-2 border-b border-[var(--line-subtle)] pb-4 sm:grid-cols-3 sm:gap-4">
                {t.stations.map((st) => {
                  const active = st.id === activePillar;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => {
                        pointerRef.current.rippleAt = pointerRef.current.clock;
                        onPickStation(st.id, false);
                      }}
                      aria-pressed={active}
                      className={`rounded-lg px-3.5 py-2.5 text-left transition-colors ${
                        active
                          ? 'bg-[var(--bg-surface)] ring-1 ring-[var(--line-strong)]'
                          : 'opacity-70 hover:bg-[var(--bg-alt)] hover:opacity-100'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-medium text-[var(--ink-muted)]">
                        <span>{st.positionLabel}</span>
                        {active && (
                          <span
                            className="size-1.5 rounded-full bg-[var(--brand-gold-fill)]"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <div className="mt-1 text-[13.5px] font-bold text-[var(--ink-primary)]">
                        {st.title}
                      </div>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${lang}-${activeStation.id}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center"
                >
                  <p className="max-w-[50ch] text-pretty text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {activeStation.brief}
                  </p>
                  <button
                    type="button"
                    onClick={() => onPickStation(activeStation.id, true)}
                    className="inline-flex shrink-0 items-center gap-1.5 self-start whitespace-nowrap text-[13px] font-semibold text-[var(--brand-blue)] underline underline-offset-4 hover:opacity-80 sm:self-center"
                  >
                    <span>{t.inspectBranchCta}</span>
                    <IconArrowDown className="size-3.5" aria-hidden="true" />
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Interactive Optical S-Tensor Sculpture */}
          <div className="relative lg:col-span-5">
            <div
              onPointerMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const nx = e.clientX - rect.left;
                const ny = e.clientY - rect.top;
                const ptr = pointerRef.current;
                if (ptr.active) {
                  ptr.vx = nx - ptr.x;
                  ptr.vy = ny - ptr.y;
                }
                ptr.x = nx;
                ptr.y = ny;
                ptr.active = true;
              }}
              onPointerLeave={() => {
                pointerRef.current.active = false;
              }}
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                pointerRef.current.rippleX = e.clientX - rect.left;
                pointerRef.current.rippleY = e.clientY - rect.top;
                pointerRef.current.rippleAt = pointerRef.current.clock;
              }}
              className="relative mx-auto aspect-[5/6] w-full max-w-[490px] select-none"
            >
              <canvas
                ref={canvasRef}
                aria-label="Mô hình dải sợi quang chữ S Việt Nam với ngôi sao Hà Nội và ba mốc giải pháp"
                className="block h-full w-full cursor-crosshair"
              />

              {(
                [
                  { id: 'operations' as PillarId, left: '30%', top: '12%', idx: 0 },
                  { id: 'education' as PillarId, left: '56%', top: '48%', idx: 1 },
                  { id: 'commerce' as PillarId, left: '45%', top: '80%', idx: 2 },
                ] as const
              ).map((spot) => {
                const st = t.stations[spot.idx];
                const isSelected = activePillar === spot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      const rect =
                        e.currentTarget.parentElement?.getBoundingClientRect();
                      if (rect) {
                        pointerRef.current.rippleX = e.clientX - rect.left;
                        pointerRef.current.rippleY = e.clientY - rect.top;
                        pointerRef.current.rippleAt = pointerRef.current.clock;
                      }
                      onPickStation(spot.id, false);
                    }}
                    style={{ left: spot.left, top: spot.top }}
                    aria-label={st?.title}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 flex size-12 items-center justify-center rounded-full"
                  >
                    <span
                      className={`pointer-events-none absolute ${
                        spot.idx === 0 ? 'left-9' : spot.idx === 1 ? 'right-9' : 'left-9'
                      } whitespace-nowrap rounded-md border px-2.5 py-1 text-[11px] font-semibold transition-opacity ${
                        isSelected
                          ? 'border-[var(--line-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] opacity-100 shadow-sm'
                          : 'border-[var(--line-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      {st?.positionLabel}: {st?.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="mt-1 text-center text-xs text-[var(--ink-muted)]">
              {t.canvasCaption}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
