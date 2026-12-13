import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, Stamp, RotateCcw } from 'lucide-react';
import type { PillarId, SiteDictionary } from '../data/siteContent';
import { Reveal } from './Reveal';

interface PillarsSectionProps {
  lang: 'vi' | 'en';
  t: SiteDictionary['solutions'];
  activePillar: PillarId;
  onSelectPillar: (id: PillarId) => void;
  onConsultPillar: (id: PillarId) => void;
}

const SHORT_TAB: Record<'vi' | 'en', Record<PillarId, string>> = {
  vi: {
    operations: 'Vận hành',
    education: 'Giáo dục',
    commerce: 'Thương mại điện tử',
  },
  en: {
    operations: 'Operations',
    education: 'Education',
    commerce: 'E-Commerce',
  },
};

export function PillarsSection({
  lang,
  t,
  activePillar,
  onSelectPillar,
  onConsultPillar,
}: PillarsSectionProps) {
  const [invoiceStamped, setInvoiceStamped] = useState(false);
  const [approvedRubric, setApprovedRubric] = useState<boolean[]>([true, true, false]);
  const [streamStep, setStreamStep] = useState(1);

  const current = t.items.find((i) => i.id === activePillar) ?? t.items[0];
  const wb = t.workbench;
  const activeStreamMoment = wb.comMoments[streamStep] ?? wb.comMoments[0];

  const toggleRubricLine = (idx: number) => {
    setApprovedRubric((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  return (
    <section
      id="solutions"
      className="border-b border-[var(--line-subtle)] bg-[var(--bg-canvas)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 xl:pr-20 2xl:pr-8">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.24em] uppercase text-[var(--brand-teal)]">
              {t.eyebrow}
            </p>
            <h2 className="mt-3 text-balance text-3xl font-bold leading-[1.12] tracking-tight text-[var(--ink-primary)] sm:text-4xl lg:text-[44px]">
              {t.title}
            </h2>
            <p className="mt-3 text-pretty text-base leading-relaxed text-[var(--ink-secondary)]">
              {t.subtitle}
            </p>
          </div>

          {/* 3-Branch Selector Tabs with shared layoutId pill */}
          <div
            role="tablist"
            aria-label={t.eyebrow}
            className="inline-flex shrink-0 flex-wrap gap-1 rounded-2xl border border-[var(--line-subtle)] bg-[var(--bg-surface)] p-1.5 sm:flex-nowrap"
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
                  className={`relative z-10 min-h-10 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-bold transition-colors sm:text-[13px] ${
                    selected
                      ? 'text-[var(--bg-canvas)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="solutions-branch-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-[var(--ink-primary)]"
                    />
                  )}
                  <span className="mr-1.5 font-mono opacity-70">{item.code}</span>
                  <span>{SHORT_TAB[lang][item.id]}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Active Branch Split: Editorial Narrative Left + Playable Human-in-the-Loop Workbench Right */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="mt-12 grid grid-cols-1 items-start gap-10 border-t border-[var(--line-subtle)] pt-12 lg:grid-cols-12 lg:gap-12"
          >
            {/* Left Editorial Column */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="font-serif-editorial text-4xl italic text-[#FFC933]">
                  {current.code}
                </span>
                <span className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
                  {current.regionHint}
                </span>
              </div>

              <h3 className="mt-3 text-balance text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
                {current.title}
              </h3>

              <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[var(--brand-teal)]">
                {t.audienceLabel}: {current.audience}
              </p>

              <p className="mt-4 text-pretty text-[15.5px] leading-[1.72] text-[var(--ink-secondary)]">
                {current.summary}
              </p>

              <div className="mt-7">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  {t.useCasesLabel}
                </div>
                <ul className="mt-3 divide-y divide-[var(--line-subtle)] border-t border-b border-[var(--line-subtle)]">
                  {current.useCases.map((uc) => (
                    <li
                      key={uc}
                      className="py-3 text-pretty text-sm leading-relaxed text-[var(--ink-primary)]"
                    >
                      {uc}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {current.techTags.map((tag) => (
                  <a
                    key={tag}
                    href="#capabilities"
                    className="rounded-full border border-[var(--line-subtle)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] text-[var(--ink-secondary)] hover:border-[var(--line-strong)] hover:text-[var(--ink-primary)]"
                  >
                    {tag}
                  </a>
                ))}
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onConsultPillar(current.id)}
                  className="tactile-press inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--cta-bg)] px-6 py-2.5 text-xs font-bold text-[var(--cta-ink)] hover:opacity-92"
                >
                  <span>{t.consultBtn}</span>
                  <ArrowUpRight className="size-4" strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right Playable Interactive Workbench */}
            <div className="lg:col-span-7">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="font-hand text-lg text-[var(--note-ink)]">
                  * {current.handNote}
                </span>
              </div>

              {/* WORKBENCH 01: SME VAT INVOICE + HUMAN STAMP */}
              {current.id === 'operations' && (
                <div className="relative overflow-hidden rounded-2xl border border-[var(--line-strong)] bg-[var(--bg-surface)] p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line-subtle)] pb-4">
                    <div>
                      <div className="text-sm font-bold text-[var(--ink-primary)]">
                        {wb.opsTitle}
                      </div>
                      <div className="mt-0.5 font-mono text-xs text-[var(--ink-muted)]">
                        {wb.opsDocName}
                      </div>
                    </div>
                    {invoiceStamped && (
                      <button
                        type="button"
                        onClick={() => setInvoiceStamped(false)}
                        className="inline-flex items-center gap-1 font-mono text-xs text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                      >
                        <RotateCcw className="size-3.5" aria-hidden="true" />
                        <span>{lang === 'vi' ? 'Thử lại' : 'Reset'}</span>
                      </button>
                    )}
                  </div>

                  <div className="mt-5 space-y-3">
                    {wb.opsFields.map((f, idx) => (
                      <div
                        key={f.k}
                        className="flex flex-col justify-between gap-1 rounded-xl border border-[var(--line-subtle)] bg-[var(--bg-alt)] px-4 py-3 sm:flex-row sm:items-center"
                      >
                        <div>
                          <div className="text-xs text-[var(--ink-muted)]">{f.k}</div>
                          <div className="mt-0.5 font-mono text-sm font-semibold text-[var(--ink-primary)] tabular-nums">
                            {f.v}
                          </div>
                        </div>
                        <span
                          className={`inline-flex w-fit items-center rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                            idx === 2 && !invoiceStamped
                              ? 'bg-[#FFC933]/20 text-[var(--brand-gold)]'
                              : 'bg-[#22C9B4]/18 text-[var(--brand-teal)]'
                          }`}
                        >
                          {idx === 2 && invoiceStamped
                            ? lang === 'vi'
                              ? 'Đã ký duyệt ✓'
                              : 'Signed off ✓'
                            : f.status}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Interactive Red Approval Seal */}
                  <AnimatePresence>
                    {invoiceStamped && (
                      <motion.div
                        initial={{ scale: 1.5, opacity: 0, rotate: -18 }}
                        animate={{ scale: 1, opacity: 1, rotate: -10 }}
                        exit={{ opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                        className="pointer-events-none absolute right-7 bottom-20 rounded-lg border-2 border-[#E04F33] bg-[#E04F33]/10 px-4 py-1.5 font-mono text-xs font-extrabold tracking-widest text-[#E04F33]"
                      >
                        {wb.opsStampedLabel}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line-subtle)] pt-5">
                    <button
                      type="button"
                      onClick={() => setInvoiceStamped(true)}
                      disabled={invoiceStamped}
                      className="tactile-press inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--ink-primary)] px-5 py-2.5 text-xs font-bold text-[var(--bg-canvas)] disabled:opacity-50"
                    >
                      <Stamp className="size-4" aria-hidden="true" />
                      <span>{invoiceStamped ? wb.opsStampedLabel : wb.opsStampBtn}</span>
                    </button>

                    <span className="font-hand text-base text-[var(--note-ink)]">
                      &lt;- {wb.opsHandNote}
                    </span>
                  </div>
                </div>
              )}

              {/* WORKBENCH 02: VIETNAMESE RUBRIC TEACHER APPROVAL */}
              {current.id === 'education' && (
                <div className="rounded-2xl border border-[var(--line-strong)] bg-[var(--bg-surface)] p-6 sm:p-7">
                  <div className="border-b border-[var(--line-subtle)] pb-4">
                    <div className="text-sm font-bold text-[var(--ink-primary)]">
                      {wb.eduTitle}
                    </div>
                    <p className="mt-2 rounded-xl bg-[var(--bg-alt)] p-3.5 text-xs italic leading-relaxed text-[var(--ink-secondary)]">
                      {wb.eduEssaySnippet}
                    </p>
                  </div>

                  <p className="mt-4 text-xs font-semibold text-[var(--ink-muted)]">
                    {wb.eduApproveHint}
                  </p>

                  <div className="mt-3 space-y-2.5">
                    {wb.eduRubricItems.map((item, idx) => {
                      const on = approvedRubric[idx];
                      return (
                        <button
                          key={item.criterion}
                          type="button"
                          onClick={() => toggleRubricLine(idx)}
                          aria-pressed={on}
                          className={`flex w-full items-start justify-between gap-4 rounded-xl border p-3.5 text-left transition-colors ${
                            on
                              ? 'border-[var(--brand-teal)] bg-[var(--bg-alt)]'
                              : 'border-[var(--line-subtle)] opacity-60 hover:opacity-90'
                          }`}
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-[var(--ink-primary)]">
                                {item.criterion}
                              </span>
                              <span className="rounded bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--brand-teal)] tabular-nums">
                                {item.score}
                              </span>
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                              {item.note}
                            </p>
                          </div>

                          <span
                            className={`mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-md border ${
                              on
                                ? 'border-[var(--brand-teal)] bg-[var(--brand-teal)] text-[#0A0D12]'
                                : 'border-[var(--line-strong)]'
                            }`}
                          >
                            {on && <Check className="size-3.5" strokeWidth={2.6} aria-hidden="true" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[var(--line-subtle)] pt-4 font-mono text-xs text-[var(--ink-secondary)]">
                    <span>
                      {lang === 'vi' ? 'Đã duyệt gửi:' : 'Approved notes:'}{' '}
                      <strong className="text-[var(--ink-primary)]">
                        {approvedRubric.filter(Boolean).length} / {wb.eduRubricItems.length}
                      </strong>
                    </span>
                    <span className="text-[var(--brand-teal)]">
                      {lang === 'vi' ? 'Rubric Chuẩn Việt ✓' : 'Rubric Verified ✓'}
                    </span>
                  </div>
                </div>
              )}

              {/* WORKBENCH 03: LIVESTREAM TIMELINE SCRUBBER */}
              {current.id === 'commerce' && (
                <div className="rounded-2xl border border-[var(--line-strong)] bg-[var(--bg-surface)] p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line-subtle)] pb-4">
                    <div className="text-sm font-bold text-[var(--ink-primary)]">
                      {wb.comTitle}
                    </div>
                    <span className="rounded-full bg-[#F26A44]/15 px-3 py-0.5 font-mono text-xs font-bold text-[#F26A44] tabular-nums">
                      ● LIVE · {activeStreamMoment.time}
                    </span>
                  </div>

                  <div className="mt-5">
                    <div className="flex items-center justify-between text-xs">
                      <label
                        htmlFor="livestream-scrubber"
                        className="font-semibold text-[var(--ink-secondary)]"
                      >
                        {wb.comSliderLabel}
                      </label>
                      <span className="font-mono text-xs font-semibold text-[var(--brand-teal)]">
                        {activeStreamMoment.phase}
                      </span>
                    </div>

                    <input
                      id="livestream-scrubber"
                      type="range"
                      min={0}
                      max={wb.comMoments.length - 1}
                      step={1}
                      value={streamStep}
                      onChange={(e) => setStreamStep(Number(e.target.value))}
                      className="mt-3 h-2 w-full accent-[#FFC933]"
                    />

                    <div className="mt-1.5 flex justify-between font-mono text-[10px] text-[var(--ink-muted)] tabular-nums">
                      {wb.comMoments.map((m, idx) => (
                        <button
                          key={m.time}
                          type="button"
                          onClick={() => setStreamStep(idx)}
                          className={
                            idx === streamStep
                              ? 'font-bold text-[var(--ink-primary)] underline underline-offset-4'
                              : 'hover:text-[var(--ink-primary)]'
                          }
                        >
                          {m.time}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 space-y-3">
                    <div className="rounded-xl border border-[var(--line-subtle)] bg-[var(--bg-alt)] p-4">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--brand-gold)]">
                        {lang === 'vi' ? 'Gợi ý kịch bản thời gian thực' : 'Real-time host script cue'}
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--ink-primary)]">
                        {activeStreamMoment.cue}
                      </p>
                    </div>

                    <div className="rounded-xl border border-[var(--line-subtle)] bg-[var(--bg-alt)] p-4">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--brand-teal)]">
                        {lang === 'vi'
                          ? 'Đồng bộ hộp thư Shopee · TikTok Shop · Facebook'
                          : 'Synced inbox: Shopee · TikTok Shop · Facebook'}
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--ink-primary)]">
                        {activeStreamMoment.autoReply}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-[var(--line-subtle)] pt-4 font-mono text-xs font-semibold text-[var(--ink-primary)] tabular-nums">
                    {activeStreamMoment.orders}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
