import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2,
  GraduationCap,
  ShoppingBag,
  Check,
  ArrowRight,
  Layers,
} from 'lucide-react';
import type { Lang, PillarId, SiteDictionary } from '../data/siteContent';
import { Reveal } from './Reveal';

interface PillarsSectionProps {
  lang: Lang;
  t: SiteDictionary['pillarsSection'];
  activePillar: PillarId;
  onSelectPillar: (id: PillarId) => void;
  onConsultPillar: (id: PillarId) => void;
}

const ICONS: Record<PillarId, typeof Building2> = {
  operations: Building2,
  education: GraduationCap,
  commerce: ShoppingBag,
};

const ACCENT_STRIP: Record<PillarId, string> = {
  operations: 'bg-[#F8C630]',
  education: 'bg-[#1CC8B6]',
  commerce: 'bg-[#4679F6]',
};

const ARCHITECTURE_FLOW: Record<
  Lang,
  Record<PillarId, { source: string; engine: string; output: string }>
> = {
  vi: {
    operations: {
      source: 'Hóa đơn PDF · Hợp đồng · Kho quy chế nội bộ',
      engine: 'Document AI + Internal Knowledge Agent',
      output: 'Bảng biểu ERP / Sheets & Báo cáo điều hành',
    },
    education: {
      source: 'Giáo trình chuẩn · Đề cương · Bài làm học viên',
      engine: 'Trợ giảng AI tiếng Việt + Speech AI',
      output: 'Góp ý bài học 24/7 & Ngân hàng bài tập',
    },
    commerce: {
      source: 'Danh mục SKU · Phiên Livestream · Hộp thư đa sàn',
      engine: 'Livestream Script Copilot + Omnichannel Bot',
      output: 'Kịch bản giữ chân & Chốt đơn Shopee / TikTok / FB',
    },
  },
  en: {
    operations: {
      source: 'PDF Invoices · Contracts · Internal SOPs',
      engine: 'Document AI + Internal Knowledge Agent',
      output: 'Clean ERP / Sheets rows & Ops dashboards',
    },
    education: {
      source: 'Approved syllabi · Courseware · Student work',
      engine: 'Vietnamese AI Tutor + Speech AI',
      output: '24/7 learner guidance & Tiered exercise sets',
    },
    commerce: {
      source: 'SKU catalog · Live stream · Multi-shop inbox',
      engine: 'Livestream Script Copilot + Omnichannel Bot',
      output: 'Structured live shows & Instant store replies',
    },
  },
};

export function PillarsSection({
  lang,
  t,
  activePillar,
  onSelectPillar,
  onConsultPillar,
}: PillarsSectionProps) {
  const selectedItem = t.items.find((item) => item.id === activePillar) ?? t.items[0];
  const arch = ARCHITECTURE_FLOW[lang][selectedItem.id];

  return (
    <section id="solutions" className="bg-ledger-grid border-b border-[#DFDDD2] bg-[#F5F4EE] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-3xl">
          <p className="text-sm font-semibold text-[#4F35F0]">{t.eyebrow}</p>
          <h2 className="mt-2 text-balance text-3xl font-bold leading-[1.14] tracking-tight text-[#12131A] sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-4 max-w-[64ch] text-pretty text-base leading-relaxed text-[#464856]">
            {t.subtitle}
          </p>
        </Reveal>

        {/* 3 Core Branches Interactive Cards */}
        <div
          role="tablist"
          aria-label={t.eyebrow}
          className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          {t.items.map((pillar, idx) => {
            const Icon = ICONS[pillar.id];
            const isActive = pillar.id === selectedItem.id;
            return (
              <Reveal key={pillar.id} delay={idx * 0.06}>
                <button
                  type="button"
                  role="tab"
                  id={`tab-${pillar.id}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${pillar.id}`}
                  onClick={() => onSelectPillar(pillar.id)}
                  className={`btn-tactile relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border p-6 text-left transition-all duration-200 ${
                    isActive
                      ? 'border-[#12131A] bg-white shadow-[0_12px_30px_-10px_rgba(18,19,26,0.14)] ring-1 ring-[#12131A]'
                      : 'border-[#DFDDD2] bg-white/80 hover:-translate-y-0.5 hover:border-[#12131A]/40 hover:bg-white'
                  }`}
                >
                  <span
                    className={`absolute top-0 right-0 left-0 h-1 transition-opacity duration-200 ${
                      ACCENT_STRIP[pillar.id]
                    } ${isActive ? 'opacity-100' : 'opacity-0'}`}
                    aria-hidden="true"
                  />

                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex size-11 items-center justify-center rounded-xl border transition-colors duration-200 ${
                          isActive
                            ? 'border-[#070B18] bg-[#070B18] text-[#F8C630]'
                            : 'border-[#DFDDD2] bg-[#F5F4EE] text-[#12131A]'
                        }`}
                      >
                        <Icon className="size-5" strokeWidth={1.8} aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-semibold text-[#66697A] tabular-nums">
                        {pillar.index} / 03
                      </span>
                    </div>

                    <h3 className="mt-5 text-balance text-xl font-bold leading-snug text-[#12131A]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-pretty text-sm leading-relaxed text-[#464856]">
                      {pillar.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#ECEAE1] pt-4">
                    <div className="text-[11px] font-semibold text-[#66697A]">{t.audienceLabel}</div>
                    <div className="mt-0.5 text-xs font-semibold text-[#12131A]">
                      {pillar.audience}
                    </div>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>

        {/* Selected Branch Architectural Blueprint Panel */}
        <div
          role="tabpanel"
          id={`panel-${selectedItem.id}`}
          aria-labelledby={`tab-${selectedItem.id}`}
          className="mt-7 rounded-2xl border border-[#DFDDD2] bg-white p-2 shadow-sm"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`${lang}-${selectedItem.id}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="rounded-xl bg-[#FAF9F5] p-5 sm:p-8"
            >
              {/* Visual Flow Pipeline Strip */}
              <div className="mb-7 rounded-xl border border-[#DFDDD2] bg-white p-4">
                <div className="mb-3 flex items-center gap-2 font-mono text-[11px] font-semibold text-[#4F35F0]">
                  <Layers className="size-3.5" aria-hidden="true" />
                  <span>
                    {lang === 'vi' ? 'LUỒNG TRIỂN KHAI THỰC TẾ' : 'OPERATIONAL DATA PIPELINE'} ·{' '}
                    {selectedItem.index}
                  </span>
                </div>
                <div className="grid grid-cols-1 items-center gap-3 md:grid-cols-3">
                  <div className="rounded-lg border border-[#ECEAE1] bg-[#F5F4EE] px-3.5 py-2.5">
                    <div className="font-mono text-[10px] font-semibold text-[#66697A]">
                      01 · {lang === 'vi' ? 'ĐẦU VÀO' : 'INPUT'}
                    </div>
                    <div className="mt-0.5 text-xs font-semibold text-[#12131A]">{arch.source}</div>
                  </div>
                  <div className="rounded-lg border border-[#070B18] bg-[#070B18] px-3.5 py-2.5 text-white">
                    <div className="font-mono text-[10px] font-semibold text-[#1CC8B6]">
                      02 · STENSOR ENGINE
                    </div>
                    <div className="mt-0.5 text-xs font-semibold">{arch.engine}</div>
                  </div>
                  <div className="rounded-lg border border-[#ECEAE1] bg-[#F5F4EE] px-3.5 py-2.5">
                    <div className="font-mono text-[10px] font-semibold text-[#66697A]">
                      03 · {lang === 'vi' ? 'ĐẦU RA VẬN HÀNH' : 'OUTPUT'}
                    </div>
                    <div className="mt-0.5 text-xs font-semibold text-[#12131A]">{arch.output}</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <h4 className="text-sm font-semibold text-[#12131A]">{t.useCasesLabel}</h4>
                  <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {selectedItem.useCases.map((uc) => (
                      <li
                        key={uc}
                        className="flex items-start gap-2.5 rounded-xl border border-[#DFDDD2] bg-white p-4 text-sm text-[#12131A]"
                      >
                        <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-[#070B18] text-[#F8C630]">
                          <Check className="size-3" strokeWidth={2.5} aria-hidden="true" />
                        </span>
                        <span className="text-pretty leading-relaxed">{uc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-[#DFDDD2] bg-white p-5 sm:p-6 lg:col-span-4">
                  <div>
                    <div className="text-xs font-semibold text-[#66697A]">{t.audienceLabel}</div>
                    <p className="mt-1 text-sm font-bold text-[#12131A]">
                      {selectedItem.audience}
                    </p>

                    <div className="mt-6 border-t border-[#ECEAE1] pt-5">
                      <div className="text-xs font-semibold text-[#66697A]">{t.techUsedLabel}</div>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {selectedItem.techUsed.map((tech) => (
                          <a
                            key={tech}
                            href="#capabilities"
                            className="rounded-lg border border-[#DFDDD2] bg-[#F5F4EE] px-2.5 py-1 font-mono text-xs font-medium text-[#12131A] transition-colors hover:border-[#12131A] hover:bg-white"
                          >
                            {tech}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 border-t border-[#ECEAE1] pt-5">
                    <button
                      type="button"
                      onClick={() => onConsultPillar(selectedItem.id)}
                      className="btn-tactile inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#12131A] px-4 text-sm font-semibold text-[#F6F7FB] hover:bg-[#252736]"
                    >
                      <span>{t.consultCta}</span>
                      <ArrowRight className="size-4" strokeWidth={2} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
