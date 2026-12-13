import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { STENSOR_CONTACT, type SiteDictionary } from '../data/siteContent';
import { Reveal } from './Reveal';

interface WorkflowAndNewsSectionProps {
  t: SiteDictionary['workflow'];
}

export function WorkflowAndNewsSection({ t }: WorkflowAndNewsSectionProps) {
  return (
    <section
      id="workflow"
      className="border-b border-[var(--line-subtle)] bg-[var(--bg-canvas)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 xl:pr-20 2xl:pr-8">
        {/* Part 1: 3-Step Human-in-the-Loop Rollout */}
        <Reveal className="max-w-3xl">
          <p className="font-mono text-xs font-semibold tracking-[0.24em] uppercase text-[var(--brand-teal)]">
            {t.eyebrow}
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold leading-[1.12] tracking-tight text-[var(--ink-primary)] sm:text-4xl lg:text-[44px]">
            {t.title}
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-[var(--ink-secondary)]">
            {t.subtitle}
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.steps.map((st, idx) => (
            <Reveal
              key={st.num}
              delay={idx * 0.05}
              className="border-t-2 border-[var(--line-strong)] pt-5"
            >
              <span className="font-serif-editorial text-3xl italic text-[#FFC933]">
                {st.num}
              </span>
              <h3 className="mt-2 text-lg font-bold text-[var(--ink-primary)]">{st.title}</h3>
              <p className="mt-2 text-pretty text-sm leading-relaxed text-[var(--ink-secondary)]">
                {st.detail}
              </p>
            </Reveal>
          ))}
        </div>

        {/* Part 2: 3 Complete Data Deployment Options (zero empty cards!) */}
        <div className="mt-20 rounded-3xl border border-[var(--line-subtle)] bg-[var(--bg-alt)] p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--brand-teal)]">
                <ShieldCheck className="size-4" aria-hidden="true" />
                <span>DATA SOVEREIGNTY</span>
              </div>
              <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
                {t.deployTitle}
              </h3>
              <p className="mt-1 text-sm text-[var(--ink-secondary)]">{t.deploySubtitle}</p>
            </div>
            <span className="font-hand text-base text-[var(--note-ink)]">
              * {t.handNote}
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {t.deployOptions.map((opt) => (
              <div
                key={opt.code}
                className="flex flex-col justify-between rounded-2xl border border-[var(--line-subtle)] bg-[var(--bg-surface)] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-[var(--brand-gold)]">
                      {opt.code}
                    </span>
                    <span className="rounded-full border border-[var(--line-subtle)] bg-[var(--bg-alt)] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--brand-teal)]">
                      {opt.tag}
                    </span>
                  </div>
                  <h4 className="mt-4 text-lg font-bold leading-snug text-[var(--ink-primary)]">
                    {opt.title}
                  </h4>
                  <p className="mt-2.5 text-pretty text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {opt.description}
                  </p>
                </div>

                <p className="mt-5 border-t border-[var(--line-subtle)] pt-3.5 text-xs font-medium text-[var(--ink-muted)]">
                  {opt.fitFor}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Part 3: Real Stories & Field Notes from Stensor Facebook */}
        <div id="news" className="mt-24">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h3 className="text-balance text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
              {t.newsTitle}
            </h3>
            <a
              href={STENSOR_CONTACT.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap border-b border-[var(--ink-primary)] pb-1 text-xs font-bold text-[var(--ink-primary)] hover:border-[var(--brand-teal)] hover:text-[var(--brand-teal)]"
            >
              <span>{t.newsFbLink}</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {t.news.map((post, idx) => (
              <Reveal key={post.title} delay={idx * 0.05}>
                <a
                  href={STENSOR_CONTACT.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col justify-between border-t border-[var(--line-subtle)] pt-5"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="font-semibold text-[#F26A44]">{post.category}</span>
                      <span className="text-[var(--ink-muted)]">{post.format}</span>
                    </div>
                    <h4 className="mt-3 text-balance text-lg font-bold leading-snug text-[var(--ink-primary)] transition-colors group-hover:text-[var(--brand-teal)]">
                      {post.title}
                    </h4>
                    <p className="mt-2.5 text-pretty text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {post.summary}
                    </p>
                  </div>

                  <div className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink-primary)] group-hover:text-[var(--brand-teal)]">
                    <span>Facebook Stensor</span>
                    <ArrowUpRight
                      className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
