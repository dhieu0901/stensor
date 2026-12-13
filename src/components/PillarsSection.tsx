import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { PillarId, SiteDictionary } from '../data/siteContent';
import { IconArrowUpRight, IconSplitDrag } from './Icons';

interface PillarsSectionProps {
  t: SiteDictionary['solutions'];
  activePillar: PillarId;
  onSelectPillar: (id: PillarId) => void;
  onConsultPillar: (id: PillarId) => void;
}

export function PillarsSection({
  t,
  activePillar,
  onSelectPillar,
  onConsultPillar,
}: PillarsSectionProps) {
  const [splitPct, setSplitPct] = useState(44);
  const stageRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const current = t.items.find((i) => i.id === activePillar) ?? t.items[0];

  const updateFromClientX = (clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.max(6, Math.min(94, Math.round(raw))));
  };

  return (
    <section
      id="solutions"
      className="border-b border-[var(--line-subtle)] bg-[var(--bg-canvas)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[var(--brand-gold)]">
              {t.lead}
            </p>
            <h2 className="mt-2.5 text-balance text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[var(--ink-primary)] sm:text-4xl lg:text-[44px]">
              {t.title}
            </h2>
            <p className="mt-4 text-pretty text-base leading-relaxed text-[var(--ink-secondary)]">
              {t.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.lead}
            className="inline-flex shrink-0 flex-wrap gap-1 rounded-xl border border-[var(--line-subtle)] bg-[var(--bg-alt)] p-1 sm:flex-nowrap"
          >
            {t.items.map((item) => {
              const selected = item.id === current.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onSelectPillar(item.id)}
                  className={`relative z-10 min-h-10 whitespace-nowrap rounded-lg px-4 py-2 text-[13px] font-semibold transition-colors ${
                    selected
                      ? 'text-[var(--bg-canvas)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="branch-tab-indicator"
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 -z-10 rounded-lg bg-[var(--ink-primary)]"
                    />
                  )}
                  <span>{item.shortTab}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="mt-12"
          >
            {/* Clean Split-Lens Toolbar */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3 text-xs">
              <button
                type="button"
                onClick={() => setSplitPct(88)}
                className="font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink-primary)]"
              >
                {t.beforeColLabel}
              </button>

              <div className="flex items-center gap-2.5">
                <label
                  htmlFor="workflow-split-range"
                  className="text-xs text-[var(--ink-muted)]"
                >
                  {t.sliderLabel}
                </label>
                <input
                  id="workflow-split-range"
                  type="range"
                  min={6}
                  max={94}
                  value={splitPct}
                  onChange={(e) => setSplitPct(Number(e.target.value))}
                  aria-label={t.sliderLabel}
                  className="h-1.5 w-28 accent-[var(--brand-blue)] sm:w-36"
                />
              </div>

              <button
                type="button"
                onClick={() => setSplitPct(12)}
                className="font-semibold text-[var(--brand-blue)] transition-opacity hover:opacity-80"
              >
                {t.afterColLabel}
              </button>
            </div>

            {/* Synchronized 1-Level Split-Reality Workbench (Zero nested box-in-box clutter) */}
            <div
              ref={stageRef}
              onPointerDown={(e) => {
                draggingRef.current = true;
                (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
                updateFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (!draggingRef.current) return;
                updateFromClientX(e.clientX);
              }}
              onPointerUp={() => {
                draggingRef.current = false;
              }}
              onPointerCancel={() => {
                draggingRef.current = false;
              }}
              className="relative cursor-ew-resize overflow-hidden rounded-xl border border-[var(--line-strong)] select-none touch-pan-y"
            >
              {/* BASE LAYER: BEFORE (Manual Workload) */}
              <div className="bg-[var(--bg-alt)]">
                <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[var(--line-subtle)] px-6 py-5 sm:px-8">
                  <h3 className="text-base font-bold text-[var(--ink-secondary)] sm:text-lg">
                    {current.beforeHeading}
                  </h3>
                  <span className="text-xs font-medium text-[var(--ink-muted)]">
                    {t.beforeColLabel}
                  </span>
                </div>

                <div className="grid grid-cols-1 divide-y divide-[var(--line-subtle)] md:grid-cols-3 md:divide-x md:divide-y-0">
                  {current.rows.map((row) => (
                    <div
                      key={row.context}
                      className="flex min-h-[212px] flex-col justify-between p-6 sm:p-8"
                    >
                      <div>
                        <div className="text-xs font-semibold text-[var(--ink-muted)]">
                          {row.context}
                        </div>
                        <p className="mt-3 text-pretty text-[14.5px] leading-relaxed text-[var(--ink-secondary)]">
                          {row.beforeText}
                        </p>
                      </div>
                      <div className="mt-5 border-t border-dashed border-[var(--line-subtle)] pt-3 text-xs font-medium text-[var(--ink-muted)]">
                        {row.beforeCost}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* OVERLAY LAYER: AFTER (Stensor AI Flow), clipped cleanly at splitPct% */}
              <div
                style={{ clipPath: `inset(0 0 0 ${splitPct}%)` }}
                className="pointer-events-none absolute inset-0 bg-[var(--bg-surface)]"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[var(--line-subtle)] px-6 py-5 sm:px-8">
                  <h3 className="text-base font-bold text-[var(--ink-primary)] sm:text-lg">
                    {current.afterHeading}
                  </h3>
                  <span className="text-xs font-semibold text-[var(--brand-blue)]">
                    {t.afterColLabel}
                  </span>
                </div>

                <div className="grid grid-cols-1 divide-y divide-[var(--line-subtle)] md:grid-cols-3 md:divide-x md:divide-y-0">
                  {current.rows.map((row) => (
                    <div
                      key={row.afterSystem}
                      className="flex min-h-[212px] flex-col justify-between p-6 sm:p-8"
                    >
                      <div>
                        <div className="text-xs font-semibold text-[var(--brand-blue)]">
                          {row.afterSystem}
                        </div>
                        <p className="mt-3 text-pretty text-[14.5px] font-medium leading-relaxed text-[var(--ink-primary)]">
                          {row.afterText}
                        </p>
                      </div>
                      <div className="mt-5 border-t border-[var(--line-subtle)] pt-3 text-xs font-bold text-[var(--brand-gold)]">
                        {row.afterGain}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Optical Divider Line & Handle */}
              <div
                style={{ left: `${splitPct}%` }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2"
              >
                <div className="h-full w-[2px] bg-gradient-to-b from-[#FFC933] via-[#22D3EE] to-[#3B82F6]" />
                <div className="absolute top-1/2 left-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--line-strong)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] shadow-md">
                  <IconSplitDrag className="size-4 text-[var(--brand-blue)]" />
                </div>
              </div>
            </div>

            {/* Architectural Branch Details */}
            <div className="mt-12 grid grid-cols-1 items-start gap-10 border-t border-[var(--line-subtle)] pt-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold text-[var(--brand-gold)]">
                  {current.regionLabel}
                </p>
                <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
                  {current.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-[var(--ink-primary)]">
                  <span className="text-[var(--ink-muted)]">{t.audienceLabel}: </span>
                  {current.audience}
                </p>
                <p className="mt-4 text-pretty text-[15.5px] leading-[1.72] text-[var(--ink-secondary)]">
                  {current.summary}
                </p>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => onConsultPillar(current.id)}
                    className="tactile-press inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--cta-bg)] px-5 py-2.5 text-[13px] font-bold text-[var(--cta-ink)] hover:opacity-90"
                  >
                    <span>{t.consultBtn}</span>
                    <IconArrowUpRight className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="text-xs font-semibold text-[var(--ink-muted)]">
                  {t.useCasesLabel}
                </p>
                <ul className="mt-3 divide-y divide-[var(--line-subtle)] border-t border-b border-[var(--line-subtle)]">
                  {current.useCases.map((uc) => (
                    <li
                      key={uc}
                      className="py-3.5 text-pretty text-[15px] leading-relaxed text-[var(--ink-primary)]"
                    >
                      {uc}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {current.techTags.map((tag) => (
                    <a
                      key={tag}
                      href="#capabilities"
                      className="rounded-md border border-[var(--line-subtle)] bg-[var(--bg-alt)] px-3 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--ink-primary)]"
                    >
                      {tag}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
