import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Plus, Minus, RotateCcw } from 'lucide-react';
import { STENSOR_CONTACT, type Lang, type SiteDictionary } from '../data/siteContent';
import { Reveal } from './Reveal';

interface StudioAndCareersSectionProps {
  lang: Lang;
  t: SiteDictionary['studio'];
}

export function StudioAndCareersSection({ lang, t }: StudioAndCareersSectionProps) {
  const [openRoleIdx, setOpenRoleIdx] = useState<number | null>(0);
  const [deskKey, setDeskKey] = useState(0);
  const [hanoiTime, setHanoiTime] = useState('');
  const deskRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateClock = () => {
      try {
        const fmt = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Ho_Chi_Minh',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }).format(new Date());
        setHanoiTime(fmt);
      } catch {
        setHanoiTime('GMT+7');
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="studio"
      className="border-b border-[var(--line-subtle)] bg-[var(--bg-alt)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 xl:pr-20 2xl:pr-8">
        <Reveal className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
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

          <div className="inline-flex items-center gap-2.5 self-start rounded-full border border-[var(--line-subtle)] bg-[var(--bg-surface)] px-4 py-2 font-mono text-xs text-[var(--ink-primary)] tabular-nums">
            <span className="size-2 rounded-full bg-[#22C9B4]" aria-hidden="true" />
            <span>HANOI · {hanoiTime || 'GMT+7'}</span>
          </div>
        </Reveal>

        {/* Interactive Draggable Hanoi Engineer Desk + CEO Tower HQ Card */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Playful Draggable Desk Mat */}
          <div className="lg:col-span-7">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-hand text-lg text-[var(--note-ink)]">
                * {t.deskHint}
              </span>
              <button
                type="button"
                onClick={() => setDeskKey((k) => k + 1)}
                className="inline-flex items-center gap-1 font-mono text-xs text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                <span>{t.deskReset}</span>
              </button>
            </div>

            <div
              ref={deskRef}
              key={deskKey}
              className="bg-dot-field relative h-[320px] w-full overflow-hidden rounded-2xl border border-[var(--line-strong)] bg-[var(--bg-surface)] p-4 select-none sm:h-[340px]"
            >
              {/* Item 1: Yellow Sticky Note */}
              <motion.div
                drag
                dragConstraints={deskRef}
                dragElastic={0.08}
                whileDrag={{ scale: 1.05, zIndex: 20 }}
                initial={{ rotate: -4 }}
                className="absolute top-6 left-6 w-44 cursor-grab rounded-md bg-[#FFE066] p-3.5 text-[#171717] shadow-md active:cursor-grabbing sm:w-48"
              >
                <div className="font-mono text-[9px] font-bold uppercase tracking-wider text-[#6B5900]">
                  NOTE · TEAM STENSOR
                </div>
                <p className="font-hand mt-1 text-base leading-snug">
                  {lang === 'vi'
                    ? 'Chiều thứ 5 demo luồng đọc hóa đơn cho khách SME — nhớ giữ nút kế toán duyệt cuối!'
                    : 'Thu 3pm: Demo VAT invoice flow for SME client — keep chief accountant final sign-off!'}
                </p>
              </motion.div>

              {/* Item 2: Vietnamese Phin Coffee Cup */}
              <motion.div
                drag
                dragConstraints={deskRef}
                dragElastic={0.08}
                whileDrag={{ scale: 1.06, zIndex: 20 }}
                className="absolute top-7 right-8 flex cursor-grab flex-col items-center rounded-2xl border border-[var(--line-subtle)] bg-[var(--bg-alt)] px-4 py-3 shadow-sm active:cursor-grabbing"
              >
                <svg viewBox="0 0 64 68" className="h-14 w-14" fill="none" aria-hidden="true">
                  <path
                    d="M26 10C26 6 30 6 30 2M36 11C36 7 40 7 40 3"
                    stroke="#FFC933"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  {/* Phin filter */}
                  <rect x="18" y="15" width="28" height="16" rx="2" fill="#8A94A6" />
                  <rect x="13" y="31" width="38" height="3.5" rx="1.5" fill="#AEB7C6" />
                  {/* Glass cup with condensed milk + dark coffee */}
                  <path d="M19 35H45L42 62H22L19 35Z" fill="#3B2314" stroke="#CBD5E1" strokeWidth="1.6" />
                  <path d="M21.5 55H42.5L42 61.5H22L21.5 55Z" fill="#F5EFE6" />
                </svg>
                <span className="mt-1 font-mono text-[10px] text-[var(--ink-secondary)]">
                  Cà phê phin HN
                </span>
              </motion.div>

              {/* Item 3: Red Approval Stamp */}
              <motion.div
                drag
                dragConstraints={deskRef}
                dragElastic={0.08}
                whileDrag={{ scale: 1.06, zIndex: 20 }}
                initial={{ rotate: 7 }}
                className="absolute bottom-7 left-10 cursor-grab rounded-lg border-2 border-[#E04F33] bg-[#E04F33]/10 px-3.5 py-2 font-mono text-[11px] font-extrabold tracking-widest text-[#E04F33] active:cursor-grabbing"
              >
                ĐÃ DUYỆT · STENSOR
              </motion.div>

              {/* Item 4: S-Tensor Sketch Card */}
              <motion.div
                drag
                dragConstraints={deskRef}
                dragElastic={0.08}
                whileDrag={{ scale: 1.05, zIndex: 20 }}
                initial={{ rotate: -2 }}
                className="absolute right-7 bottom-6 w-52 cursor-grab rounded-xl border border-[var(--line-strong)] bg-[var(--bg-canvas)] p-3.5 shadow-md active:cursor-grabbing sm:w-56"
              >
                <div className="flex items-center justify-between font-mono text-[10px] text-[var(--brand-teal)]">
                  <span>S-TENSOR SKETCH</span>
                  <span>★ HN</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-primary)]">
                  {lang === 'vi'
                    ? '01 Vận hành · 02 Giáo dục · 03 Thương mại điện tử'
                    : '01 Operations · 02 Education · 03 E-Commerce'}
                </p>
              </motion.div>
            </div>
          </div>

          {/* Hanoi Headquarters Info */}
          <div id="offices" className="flex flex-col justify-between rounded-2xl border border-[var(--line-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--brand-teal)]">
                {t.hqLabel}
              </div>
              <h3 className="mt-2 text-xl font-bold text-[var(--ink-primary)]">
                {STENSOR_CONTACT.companyLegal}
              </h3>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-[var(--ink-secondary)]">
                {t.address}
              </p>

              <dl className="mt-6 space-y-3.5 border-t border-[var(--line-subtle)] pt-5 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[var(--ink-muted)]">Hotline</dt>
                  <dd>
                    <a
                      href={STENSOR_CONTACT.phoneHref}
                      className="font-mono font-bold text-[var(--ink-primary)] underline decoration-[var(--line-strong)] underline-offset-4 hover:text-[var(--brand-teal)] tabular-nums"
                    >
                      {STENSOR_CONTACT.phoneDisplay}
                    </a>
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[var(--ink-muted)]">Email</dt>
                  <dd>
                    <a
                      href={`mailto:${STENSOR_CONTACT.email}`}
                      className="font-mono text-xs font-semibold text-[var(--brand-teal)] underline underline-offset-4"
                    >
                      {STENSOR_CONTACT.email}
                    </a>
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[var(--ink-muted)]">{t.hoursLabel}</dt>
                  <dd className="font-mono text-xs text-[var(--ink-primary)] tabular-nums">
                    {t.hoursValue}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-7">
              <a
                href={STENSOR_CONTACT.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-press inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-[var(--line-strong)] px-5 text-xs font-bold text-[var(--ink-primary)] hover:bg-[var(--bg-alt)]"
              >
                <span>{t.mapCta}</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Careers Roster (5 Roles from stensor.com.vn) */}
        <div id="careers" className="mt-24 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="font-mono text-xs font-semibold tracking-[0.24em] uppercase text-[var(--brand-teal)]">
              {t.careersEyebrow}
            </p>
            <h3 className="mt-3 text-balance text-2xl font-bold leading-tight tracking-tight text-[var(--ink-primary)] sm:text-3xl">
              {t.careersTitle}
            </h3>
            <p className="mt-3 text-pretty text-sm leading-relaxed text-[var(--ink-secondary)]">
              {t.careersSubtitle}
            </p>
          </Reveal>

          <div className="border-t border-[var(--line-subtle)] lg:col-span-8">
            {t.roles.map((role, idx) => {
              const isOpen = openRoleIdx === idx;
              const subject = encodeURIComponent(`[Ứng tuyển STENSOR] ${role.title}`);
              return (
                <div key={role.title} className="border-b border-[var(--line-subtle)]">
                  <button
                    type="button"
                    onClick={() => setOpenRoleIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[var(--brand-teal)]"
                  >
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-5">
                      <span className="text-lg font-bold text-[var(--ink-primary)]">
                        {role.title}
                      </span>
                      <span className="font-mono text-xs text-[var(--ink-muted)]">
                        {role.domain}
                      </span>
                    </div>
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-[var(--line-subtle)] text-[var(--ink-primary)]">
                      {isOpen ? (
                        <Minus className="size-3.5" aria-hidden="true" />
                      ) : (
                        <Plus className="size-3.5" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6">
                          <p className="max-w-[60ch] text-pretty text-sm leading-relaxed text-[var(--ink-secondary)]">
                            {role.summary}
                          </p>
                          <div className="mt-4">
                            <a
                              href={`mailto:${STENSOR_CONTACT.email}?subject=${subject}`}
                              className="tactile-press inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[var(--ink-primary)] px-5 py-2 text-xs font-bold text-[var(--bg-canvas)] hover:opacity-90"
                            >
                              <span>{t.applyBtn}</span>
                              <ArrowUpRight className="size-3.5" aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
