import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { STENSOR_CONTACT, type SiteDictionary } from '../data/siteContent';
import { IconArrowUpRight, IconMinus, IconPlus } from './Icons';

interface StudioAndCareersSectionProps {
  t: SiteDictionary['studio'];
}

export function StudioAndCareersSection({ t }: StudioAndCareersSectionProps) {
  const [openRoleIdx, setOpenRoleIdx] = useState<number | null>(0);

  return (
    <section
      id="studio"
      className="border-b border-[var(--line-subtle)] bg-[var(--bg-alt)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        {/* Hanoi Headquarters */}
        <div id="offices" className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[var(--brand-gold)]">
              {t.lead}
            </p>
            <h2 className="mt-2.5 text-balance text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[var(--ink-primary)] sm:text-4xl">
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
                className="tactile-press inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--line-strong)] bg-[var(--bg-surface)] px-5 text-[13px] font-semibold text-[var(--ink-primary)] hover:border-[var(--brand-blue)] hover:text-[var(--brand-blue)]"
              >
                <span>{t.mapCta}</span>
                <IconArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[var(--line-strong)] bg-[var(--bg-surface)]">
              <div className="border-b border-[var(--line-subtle)] px-6 py-5 sm:px-8">
                <p className="text-xs font-semibold text-[var(--brand-gold)]">
                  {t.hqLabel}
                </p>
                <h3 className="mt-1 text-xl font-bold text-[var(--ink-primary)]">
                  {STENSOR_CONTACT.companyLegal}
                </h3>
              </div>

              <dl className="divide-y divide-[var(--line-subtle)] px-6 sm:px-8">
                <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4">
                  <dt className="text-xs font-medium text-[var(--ink-muted)] sm:col-span-4">
                    {t.addressLabel}
                  </dt>
                  <dd className="text-sm font-medium leading-relaxed text-[var(--ink-primary)] sm:col-span-8">
                    {t.address}
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4">
                  <dt className="text-xs font-medium text-[var(--ink-muted)] sm:col-span-4">
                    Hotline
                  </dt>
                  <dd className="sm:col-span-8">
                    <a
                      href={STENSOR_CONTACT.phoneHref}
                      className="text-sm font-bold text-[var(--ink-primary)] underline decoration-[var(--line-strong)] underline-offset-4 hover:text-[var(--brand-blue)] tabular-nums"
                    >
                      {STENSOR_CONTACT.phoneDisplay}
                    </a>
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4">
                  <dt className="text-xs font-medium text-[var(--ink-muted)] sm:col-span-4">
                    {t.hoursLabel}
                  </dt>
                  <dd className="text-sm font-medium text-[var(--ink-primary)] tabular-nums sm:col-span-8">
                    {t.hoursValue}
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4">
                  <dt className="text-xs font-medium text-[var(--ink-muted)] sm:col-span-4">
                    Email
                  </dt>
                  <dd className="sm:col-span-8">
                    <a
                      href={`mailto:${STENSOR_CONTACT.email}`}
                      className="text-sm font-semibold text-[var(--brand-blue)] underline underline-offset-4"
                    >
                      {STENSOR_CONTACT.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* 5 Open Roles from stensor.com.vn */}
        <div id="careers" className="mt-24 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold text-[var(--brand-gold)]">
              {t.careersLead}
            </p>
            <h3 className="mt-2 text-balance text-2xl font-bold leading-tight tracking-[-0.02em] text-[var(--ink-primary)] sm:text-3xl">
              {t.careersTitle}
            </h3>
            <p className="mt-3 text-pretty text-sm leading-relaxed text-[var(--ink-secondary)]">
              {t.careersSubtitle}
            </p>
          </div>

          <div className="border-t border-[var(--line-subtle)] lg:col-span-8">
            {t.roles.map((role, idx) => {
              const isOpen = openRoleIdx === idx;
              const subject = encodeURIComponent(`[Ứng tuyển Stensor] ${role.title}`);
              return (
                <div key={role.title} className="border-b border-[var(--line-subtle)]">
                  <button
                    type="button"
                    onClick={() => setOpenRoleIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[var(--brand-blue)]"
                  >
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-5">
                      <span className="text-lg font-bold text-[var(--ink-primary)]">
                        {role.title}
                      </span>
                      <span className="text-xs font-medium text-[var(--ink-muted)]">
                        {role.domain}
                      </span>
                    </div>
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-md border border-[var(--line-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)]">
                      {isOpen ? (
                        <IconMinus className="size-3.5" aria-hidden="true" />
                      ) : (
                        <IconPlus className="size-3.5" aria-hidden="true" />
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
                              className="tactile-press inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[var(--ink-primary)] px-4 py-2 text-xs font-semibold text-[var(--bg-canvas)] hover:opacity-90"
                            >
                              <span>{t.applyBtn}</span>
                              <IconArrowUpRight className="size-3.5" aria-hidden="true" />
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
