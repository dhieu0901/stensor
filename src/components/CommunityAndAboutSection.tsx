import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  Clock,
  Briefcase,
  Newspaper,
  X,
  CheckCircle2,
} from 'lucide-react';
import {
  STENSOR_CONTACT,
  type CareerRole,
  type Lang,
  type SiteDictionary,
} from '../data/siteContent';
import { Reveal } from './Reveal';

export function StorySection({ story }: { story: SiteDictionary['storySection'] }) {
  return (
    <section id="story" className="border-b border-[#DFDDD2] bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <figure className="rounded-2xl border border-[#12131A] bg-[#070B18] p-2.5 shadow-[4px_4px_0_0_#12131A]">
              <div className="overflow-hidden rounded-xl bg-[#080D1F]">
                <img
                  src="./assets/stensor-cover.jpg"
                  alt="Biểu trưng S-TENSOR chữ S Việt Nam của Stensor AI"
                  width={1200}
                  height={630}
                  className="aspect-[16/9] w-full object-cover transition-transform duration-300 ease-out hover:scale-[1.02]"
                />
              </div>
              <figcaption className="mt-2.5 px-2 pb-1 text-xs leading-relaxed text-[#B5BED4]">
                {story.caption}
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#4F35F0]">{story.eyebrow}</p>
            <h2 className="mt-2 text-balance text-3xl font-bold leading-[1.14] tracking-tight text-[#12131A] sm:text-4xl">
              {story.title}
            </h2>

            <blockquote className="mt-6 rounded-xl border-l-4 border-[#070B18] bg-[#F5F4EE] px-5 py-4 text-base font-semibold italic text-[#12131A]">
              {story.quote}
            </blockquote>

            <p className="mt-5 max-w-[64ch] text-pretty text-base leading-relaxed text-[#464856]">
              {story.paragraph1}
            </p>
            <p className="mt-3 max-w-[64ch] text-pretty text-base leading-relaxed text-[#464856]">
              {story.paragraph2}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

interface NewsOfficesCareersProps {
  lang: Lang;
  news: SiteDictionary['newsSection'];
  offices: SiteDictionary['officesSection'];
  careers: SiteDictionary['careersSection'];
}

export function NewsOfficesCareersSection({
  lang,
  news,
  offices,
  careers,
}: NewsOfficesCareersProps) {
  const [selectedRole, setSelectedRole] = useState<CareerRole | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedRole(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      {/* News Section */}
      <section id="news" className="border-b border-[#DFDDD2] bg-[#F5F4EE] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#4F35F0]">{news.eyebrow}</p>
              <h2 className="mt-2 text-balance text-3xl font-bold leading-[1.14] tracking-tight text-[#12131A] sm:text-4xl">
                {news.title}
              </h2>
              <p className="mt-3 text-pretty text-base leading-relaxed text-[#464856]">
                {news.subtitle}
              </p>
            </div>

            <a
              href={STENSOR_CONTACT.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-[#DFDDD2] bg-white px-4 text-sm font-semibold text-[#12131A] hover:border-[#12131A]"
            >
              <span>{news.fbLinkLabel}</span>
              <ArrowUpRight className="size-4" strokeWidth={2} aria-hidden="true" />
            </a>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {news.posts.map((post, idx) => (
              <Reveal key={post.title} delay={idx * 0.06}>
                <a
                  href={STENSOR_CONTACT.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col justify-between rounded-2xl border border-[#DFDDD2] bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#12131A] hover:shadow-[0_12px_28px_-12px_rgba(18,19,26,0.16)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#4F35F0]">
                        <Newspaper className="size-3.5" strokeWidth={1.8} aria-hidden="true" />
                        <span>{post.category}</span>
                      </span>
                      <span className="rounded-md bg-[#F5F4EE] px-2 py-0.5 font-mono text-[11px] text-[#464856]">
                        {post.format}
                      </span>
                    </div>

                    <h3 className="mt-3.5 text-balance text-lg font-bold leading-snug text-[#12131A] transition-colors group-hover:text-[#4F35F0]">
                      {post.title}
                    </h3>
                    <p className="mt-2.5 text-pretty text-sm leading-relaxed text-[#464856]">
                      {post.summary}
                    </p>
                  </div>

                  <div className="mt-6 inline-flex items-center gap-1 text-xs font-semibold text-[#12131A]">
                    <span>Facebook Stensor</span>
                    <ArrowUpRight
                      className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Offices Section */}
      <section id="offices" className="border-b border-[#DFDDD2] bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#DFDDD2] bg-[#F5F4EE] p-6 sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#DFDDD2] bg-white px-3 py-1 text-xs font-medium text-[#12131A]">
                  <span className="size-2 rounded-full bg-[#1CC8B6]" aria-hidden="true" />
                  <span>Hanoi, Vietnam · GMT+7</span>
                </div>
                <h2 className="mt-3 text-balance text-2xl font-bold tracking-tight text-[#12131A] sm:text-3xl">
                  {offices.title}
                </h2>
                <p className="mt-1.5 text-sm font-medium text-[#464856]">
                  {STENSOR_CONTACT.companyLegal}
                </p>
                <div className="mt-6">
                  <a
                    href={STENSOR_CONTACT.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-tactile inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#12131A] px-4 text-sm font-semibold text-[#F6F7FB] hover:bg-[#252736]"
                  >
                    <span>{offices.mapCta}</span>
                    <ArrowUpRight className="size-4" strokeWidth={2} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <dl className="grid grid-cols-1 gap-5 rounded-xl border border-[#DFDDD2] bg-white p-5 sm:grid-cols-2 sm:p-6 lg:col-span-7">
                <div className="flex items-start gap-3 sm:col-span-2">
                  <MapPin
                    className="mt-0.5 size-4 shrink-0 text-[#4F35F0]"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold text-[#66697A]">{offices.hqLabel}</dt>
                    <dd className="mt-0.5 text-sm font-medium leading-relaxed text-[#12131A]">
                      {offices.address}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 size-4 shrink-0 text-[#4F35F0]"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold text-[#66697A]">{offices.phoneLabel}</dt>
                    <dd className="mt-0.5">
                      <a
                        href={STENSOR_CONTACT.phoneHref}
                        className="font-mono text-sm font-bold text-[#12131A] underline decoration-[#DFDDD2] underline-offset-4 hover:decoration-[#12131A] tabular-nums"
                      >
                        {STENSOR_CONTACT.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 size-4 shrink-0 text-[#4F35F0]"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold text-[#66697A]">{offices.hoursLabel}</dt>
                    <dd className="mt-0.5 font-mono text-xs font-semibold text-[#12131A] tabular-nums">
                      {offices.hoursValue}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-[#ECEAE1] pt-4 sm:col-span-2">
                  <Mail
                    className="mt-0.5 size-4 shrink-0 text-[#4F35F0]"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold text-[#66697A]">{offices.emailLabel}</dt>
                    <dd className="mt-0.5">
                      <a
                        href={`mailto:${STENSOR_CONTACT.email}`}
                        className="font-mono text-sm font-semibold text-[#4F35F0] underline underline-offset-4"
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
      </section>

      {/* Careers Section with Interactive Role Detail Modal */}
      <section id="careers" className="border-b border-[#DFDDD2] bg-[#F5F4EE] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-semibold text-[#4F35F0]">{careers.eyebrow}</p>
            <h2 className="mt-2 text-balance text-3xl font-bold leading-[1.14] tracking-tight text-[#12131A] sm:text-4xl">
              {careers.title}
            </h2>
            <p className="mt-3 text-pretty text-base leading-relaxed text-[#464856]">
              {careers.subtitle}
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {careers.roles.map((role, idx) => (
              <Reveal key={role.title} delay={idx * 0.05}>
                <button
                  type="button"
                  onClick={() => setSelectedRole(role)}
                  className="btn-tactile group flex h-full w-full flex-col justify-between rounded-2xl border border-[#DFDDD2] bg-white p-6 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#12131A] hover:shadow-[0_12px_28px_-12px_rgba(18,19,26,0.16)]"
                >
                  <div>
                    <div className="inline-flex items-center gap-1.5 rounded-md bg-[#F5F4EE] px-2.5 py-1 font-mono text-[11px] font-medium text-[#464856]">
                      <Briefcase
                        className="size-3.5 text-[#4F35F0]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                      <span>{role.domain}</span>
                    </div>
                    <h3 className="mt-3.5 text-lg font-bold text-[#12131A] group-hover:text-[#4F35F0]">
                      {role.title}
                    </h3>
                    <p className="mt-2 text-pretty text-sm leading-relaxed text-[#464856]">
                      {role.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#ECEAE1] pt-4 text-xs font-semibold text-[#12131A]">
                    <span>{careers.applyCta}</span>
                    <ArrowUpRight
                      className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Accessible Role Modal with solid scrim */}
      <AnimatePresence>
        {selectedRole && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="role-modal-title"
            className="fixed inset-0 z-40 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setSelectedRole(null)}
              className="fixed inset-0 bg-[#070B18]/72 backdrop-blur-[2px]"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 4 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="relative z-10 w-full max-w-lg rounded-2xl border border-[#12131A] bg-white p-6 shadow-2xl sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex rounded-md bg-[#F5F4EE] px-2.5 py-1 font-mono text-xs font-semibold text-[#4F35F0]">
                    {selectedRole.domain}
                  </span>
                  <h3 id="role-modal-title" className="mt-2.5 text-2xl font-bold text-[#12131A]">
                    {selectedRole.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedRole(null)}
                  aria-label="Đóng cửa sổ"
                  className="inline-flex size-11 items-center justify-center rounded-xl border border-[#DFDDD2] bg-[#F5F4EE] text-[#12131A] hover:bg-[#ECEAE1]"
                >
                  <X className="size-5" strokeWidth={1.8} aria-hidden="true" />
                </button>
              </div>

              <p className="mt-4 text-pretty text-sm leading-relaxed text-[#464856]">
                {selectedRole.summary}
              </p>

              <ul className="mt-5 space-y-2.5 rounded-xl bg-[#F5F4EE] p-4 text-xs text-[#12131A]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 shrink-0 text-[#1CC8B6]" aria-hidden="true" />
                  <span>
                    {lang === 'vi'
                      ? 'Làm việc tại Tòa nhà CEO Tower, Phạm Hùng, Mễ Trì, Hà Nội'
                      : 'Location: CEO Tower, Pham Hung Street, Hanoi'}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 shrink-0 text-[#1CC8B6]" aria-hidden="true" />
                  <span>
                    {lang === 'vi'
                      ? 'Tham gia phát triển trực tiếp các dự án AI ứng dụng thực tế'
                      : 'Hands-on work on production AI systems for real customers'}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 shrink-0 text-[#1CC8B6]" aria-hidden="true" />
                  <span>
                    {lang === 'vi'
                      ? `Nhận hồ sơ trực tiếp qua ${STENSOR_CONTACT.email}`
                      : `Direct application via ${STENSOR_CONTACT.email}`}
                  </span>
                </li>
              </ul>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedRole(null)}
                  className="btn-tactile min-h-11 rounded-xl border border-[#DFDDD2] bg-white px-4 text-sm font-semibold text-[#464856] hover:text-[#12131A]"
                >
                  {lang === 'vi' ? 'Đóng' : 'Close'}
                </button>
                <a
                  href={`mailto:${STENSOR_CONTACT.email}?subject=${encodeURIComponent(
                    `[Ứng tuyển Stensor AI] ${selectedRole.title}`,
                  )}`}
                  className="btn-tactile inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#12131A] px-5 text-sm font-semibold text-[#F6F7FB] hover:bg-[#252736]"
                >
                  <Mail className="size-4" strokeWidth={1.8} aria-hidden="true" />
                  <span>
                    {lang === 'vi' ? 'Gửi CV qua Email' : 'Apply via Email'}
                  </span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
