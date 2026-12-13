import { STENSOR_CONTACT, type SiteDictionary } from '../data/siteContent';
import { IconArrowUpRight } from './Icons';

export function StorySection({ t }: { t: SiteDictionary['story'] }) {
  return (
    <section
      id="story"
      className="border-b border-[var(--line-subtle)] bg-[var(--bg-alt)] py-24 sm:py-32"
    >
      {/* Intimate Editorial Monograph Container (Varied width vs Hero & Workbench) */}
      <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[var(--brand-gold)]">
              {t.lead}
            </p>
            <h2 className="mt-2.5 text-balance text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-[var(--ink-primary)] sm:text-4xl lg:text-[42px]">
              {t.title}
            </h2>

            <blockquote className="font-editorial mt-8 text-[25px] font-normal italic leading-[1.36] text-[var(--ink-primary)] sm:text-[28px]">
              {t.quote}
            </blockquote>
          </div>

          <div className="lg:col-span-7 lg:pt-7">
            <p className="max-w-[60ch] text-pretty text-base leading-[1.78] text-[var(--ink-secondary)] sm:text-[17px]">
              {t.p1}
            </p>
            <p className="mt-4 max-w-[60ch] text-pretty text-base leading-[1.78] text-[var(--ink-secondary)] sm:text-[17px]">
              {t.p2}
            </p>

            <dl className="mt-12 grid grid-cols-1 gap-8 border-t border-[var(--line-subtle)] pt-8 sm:grid-cols-3">
              {t.principles.map((pr) => (
                <div key={pr.title}>
                  <dt className="text-sm font-bold text-[var(--ink-primary)]">
                    {pr.title}
                  </dt>
                  <dd className="mt-2 text-pretty text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                    {pr.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

export function NewsSection({ t }: { t: SiteDictionary['news'] }) {
  return (
    <section
      id="news"
      className="border-b border-[var(--line-subtle)] bg-[var(--bg-canvas)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[var(--brand-gold)]">
              {t.lead}
            </p>
            <h2 className="mt-2.5 text-balance text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[var(--ink-primary)] sm:text-4xl">
              {t.title}
            </h2>
            <p className="mt-3 text-pretty text-base leading-relaxed text-[var(--ink-secondary)]">
              {t.subtitle}
            </p>
          </div>

          <a
            href={STENSOR_CONTACT.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 self-start whitespace-nowrap border-b border-[var(--ink-primary)] pb-1 text-[13px] font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--brand-blue)] hover:text-[var(--brand-blue)] sm:self-auto"
          >
            <span>{t.fbLink}</span>
            <IconArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3">
          {t.items.map((post) => (
            <a
              key={post.title}
              href={STENSOR_CONTACT.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col justify-between border-t border-[var(--line-strong)] pt-6"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[var(--brand-gold)]">
                    {post.category}
                  </span>
                  <span className="text-[var(--ink-muted)]">{post.format}</span>
                </div>

                <h3 className="mt-4 text-balance text-xl font-bold leading-snug text-[var(--ink-primary)] transition-colors group-hover:text-[var(--brand-blue)]">
                  {post.title}
                </h3>
                <p className="mt-3 text-pretty text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {post.summary}
                </p>
              </div>

              <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-primary)] group-hover:text-[var(--brand-blue)]">
                <span>{t.readPostLabel}</span>
                <IconArrowUpRight
                  className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
