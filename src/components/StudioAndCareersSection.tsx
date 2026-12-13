import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Plus, Minus, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { STENSOR_CONTACT, type Lang, type SiteDictionary } from '../data/siteContent';
import { Reveal } from './Reveal';

interface StudioAndCareersSectionProps {
  lang: Lang;
  t: SiteDictionary['studio'];
}

export function StudioAndCareersSection({ lang, t }: StudioAndCareersSectionProps) {
  const [openRoleIdx, setOpenRoleIdx] = useState<number | null>(0);
  const [hanoiTime, setHanoiTime] = useState('');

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
        {/* Hanoi Headquarters Section */}
        <div id="offices" className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs font-semibold tracking-[0.24em] uppercase text-[var(--brand-teal)]">
                {t.eyebrow}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line-subtle)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] text-[var(--ink-primary)] tabular-nums">
                <span className="size-1.5 rounded-full bg-[#22C9B4]" aria-hidden="true" />
                <span>HANOI · {hanoiTime || 'GMT+7'}</span>
              </span>
            </div>

            <h2 className="mt-3 text-balance text-3xl font-bold leading-[1.12] tracking-tight text-[var(--ink-primary)] sm:text-4xl">
              {t.title}
            </h2>
            <p className="mt-3 text-pretty text-base leading-relaxed text-[var(--ink-secondary)]">
              {t.subtitle}
            </p>

            <div className="mt-7">
              <a
                href={STENSOR_CONTACT.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-press inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[var(--bg-surface)] px-6 text-xs font-bold text-[var(--ink-primary)] hover:border-[var(--brand-teal)] hover:text-[var(--brand-teal)]"
              >
                <span>{t.mapCta}</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-7">
            <div className="rounded-3xl border border-[var(--line-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line-subtle)] pb-5">
                <div>
                  <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--brand-teal)]">
                    {t.hqLabel}
                  </div>
                  <h3 className="mt-1 text-xl font-bold text-[var(--ink-primary)]">
                    {STENSOR_CONTACT.companyLegal}
                  </h3>
                </div>
                <span className="font-mono text-xs text-[var(--ink-muted)]">
                  21.0168° N · 105.7818° E
                </span>
              </div>

              <dl className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="flex items-start gap-3 sm:col-span-2">
                  <MapPin
                    className="mt-0.5 size-4 shrink-0 text-[var(--brand-gold)]"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                      {lang === 'vi' ? 'Địa chỉ' : 'Address'}
                    </dt>
                    <dd className="mt-1 text-sm font-medium leading-relaxed text-[var(--ink-primary)]">
                      {t.address}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 size-4 shrink-0 text-[var(--brand-teal)]"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                      Hotline
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={STENSOR_CONTACT.phoneHref}
                        className="font-mono text-sm font-bold text-[var(--ink-primary)] underline decoration-[var(--line-strong)] underline-offset-4 hover:text-[var(--brand-teal)] tabular-nums"
                      >
                        {STENSOR_CONTACT.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 size-4 shrink-0 text-[var(--brand-teal)]"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                      {t.hoursLabel}
                    </dt>
                    <dd className="mt-1 font-mono text-xs font-medium text-[var(--ink-primary)] tabular-nums">
                      {t.hoursValue}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-[var(--line-subtle)] pt-5 sm:col-span-2">
                  <Mail
                    className="mt-0.5 size-4 shrink-0 text-[var(--brand-teal)]"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                      Email
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={`mailto:${STENSOR_CONTACT.email}`}
                        className="font-mono text-sm font-semibold text-[var(--brand-teal)] underline underline-offset-4"
                      >
                        {STENSOR_CONTACT.email}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </Reveal>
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
