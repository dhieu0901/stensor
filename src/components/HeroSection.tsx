import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Pause,
  Play,
  Building2,
  GraduationCap,
  ShoppingBag,
  FileCheck2,
  Sparkles,
  Radio,
} from 'lucide-react';
import type { BranchPreview, Lang, PillarId, SiteDictionary } from '../data/siteContent';

interface HeroSectionProps {
  lang: Lang;
  t: SiteDictionary['hero'];
  previews: BranchPreview[];
  onSelectPillar: (pillar: PillarId) => void;
}

const PILLAR_ICONS: Record<PillarId, typeof Building2> = {
  operations: Building2,
  education: GraduationCap,
  commerce: ShoppingBag,
};

const NODE_COLORS: Record<PillarId, string> = {
  operations: '#F8C630',
  education: '#1CC8B6',
  commerce: '#4679F6',
};

function VietnamSTensorGraphic({
  activeId,
  onPick,
}: {
  activeId: PillarId;
  onPick: (idx: number) => void;
}) {
  const nodes: { id: PillarId; cx: number; cy: number; idx: number; code: string }[] = [
    { id: 'operations', cx: 112, cy: 52, idx: 0, code: '01' },
    { id: 'education', cx: 92, cy: 132, idx: 1, code: '02' },
    { id: 'commerce', cx: 56, cy: 214, idx: 2, code: '03' },
  ];

  return (
    <div className="relative flex items-center justify-center rounded-xl border border-white/10 bg-[#070B18] p-3">
      <svg
        viewBox="0 0 180 256"
        className="h-56 w-auto select-none sm:h-64"
        fill="none"
        role="img"
        aria-label="Đồ họa mạng dữ liệu hình chữ S Việt Nam của Stensor AI"
      >
        {/* Subtle tensor dot matrix matching official S-TENSOR cover */}
        {Array.from({ length: 7 }).map((_, col) =>
          Array.from({ length: 10 }).map((__, row) => (
            <circle
              key={`${col}-${row}`}
              cx={22 + col * 22}
              cy={20 + row * 24}
              r={1.15}
              fill="rgba(167, 176, 198, 0.22)"
            />
          )),
        )}

        {/* Circuit branches off the S-backbone */}
        <path
          d="M112 52H148M92 132L136 112M96 174H138"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />

        {/* Base Vietnam S-curve */}
        <path
          d="M112 52C92 32 48 36 45 62C42 88 79 102 92 132C106 164 103 190 78 202C66 208 60 211 56 214"
          stroke="url(#hero_vn_grad)"
          strokeWidth="12"
          strokeLinecap="round"
          opacity="0.92"
        />

        {/* Animated energy pulse flowing down the S-tensor path */}
        <motion.path
          d="M112 52C92 32 48 36 45 62C42 88 79 102 92 132C106 164 103 190 78 202C66 208 60 211 56 214"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="18 190"
          animate={{ strokeDashoffset: [208, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }}
          opacity="0.75"
        />

        {/* Golden Star in the North (Hanoi) */}
        <path
          d="M77 56L80.1 62.5L87.2 63.4L82 68.3L83.3 75.3L77 71.9L70.7 75.3L72 68.3L66.8 63.4L73.9 62.5L77 56Z"
          fill="#F8C630"
        />

        {/* Eastern archipelagos (Hoang Sa & Truong Sa) */}
        <g className="animate-tensor-pulse">
          <circle cx="138" cy="110" r="4.5" fill="#1CC8B6" />
          <circle cx="147" cy="105" r="2" fill="#1CC8B6" />
          <circle cx="146" cy="116" r="2" fill="#1CC8B6" />
        </g>
        <g className="animate-tensor-pulse">
          <circle cx="140" cy="186" r="4.5" fill="#4679F6" />
          <circle cx="150" cy="192" r="2.2" fill="#4679F6" />
          <circle cx="133" cy="195" r="1.8" fill="#4679F6" />
        </g>

        {/* 3 Interactive Branch Nodes along the S-backbone */}
        {nodes.map((node) => {
          const isSelected = activeId === node.id;
          const color = NODE_COLORS[node.id];
          return (
            <g
              key={node.id}
              onClick={() => onPick(node.idx)}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label={`Chọn nhánh ${node.code}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onPick(node.idx);
                }
              }}
            >
              {isSelected && (
                <circle
                  cx={node.cx}
                  cy={node.cy}
                  r="14"
                  fill="none"
                  stroke={color}
                  strokeWidth="1.6"
                  opacity="0.7"
                />
              )}
              <circle
                cx={node.cx}
                cy={node.cy}
                r={isSelected ? 8 : 6.5}
                fill="#070B18"
                stroke={color}
                strokeWidth="3"
              />
            </g>
          );
        })}

        <defs>
          <linearGradient id="hero_vn_grad" x1="78" y1="36" x2="78" y2="218" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F8C630" />
            <stop offset="0.5" stopColor="#1CC8B6" />
            <stop offset="1" stopColor="#4679F6" />
          </linearGradient>
        </defs>
      </svg>

      <div className="pointer-events-none absolute right-3 bottom-2.5 left-3 flex items-center justify-between font-mono text-[10px] text-[#8E99B4]">
        <span>S-TENSOR CORE</span>
        <span className="text-[#1CC8B6]">● LIVE</span>
      </div>
    </div>
  );
}

function LiveVisualTelemetry({ id, lang }: { id: PillarId; lang: Lang }) {
  if (id === 'operations') {
    return (
      <div className="rounded-lg border border-white/10 bg-[#070B18] p-3 font-mono text-[11px]">
        <div className="flex items-center justify-between text-[#A7B0C6]">
          <span className="inline-flex items-center gap-1.5 text-[#F8C630]">
            <FileCheck2 className="size-3.5" aria-hidden="true" />
            <span>Document AI + Internal Agent</span>
          </span>
          <span className="rounded bg-[#1CC8B6]/15 px-1.5 py-0.5 text-[10px] text-[#1CC8B6]">
            OCR 99.2%
          </span>
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-2 text-[#E5E9F5]">
          <div className="rounded bg-white/5 px-2.5 py-1.5">
            <div className="text-[10px] text-[#8E99B4]">
              {lang === 'vi' ? 'Chứng từ đầu vào' : 'Document batch'}
            </div>
            <div className="mt-0.5 font-semibold tabular-nums">HD_VAT_1226.pdf</div>
          </div>
          <div className="rounded bg-white/5 px-2.5 py-1.5">
            <div className="text-[10px] text-[#8E99B4]">
              {lang === 'vi' ? 'Đối soát PO & SOP' : 'PO & SOP match'}
            </div>
            <div className="mt-0.5 font-semibold text-[#1CC8B6] tabular-nums">
              {lang === 'vi' ? 'Khớp tự động · 1.4s' : 'Verified · 1.4s'}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'education') {
    return (
      <div className="rounded-lg border border-white/10 bg-[#070B18] p-3 font-mono text-[11px]">
        <div className="flex items-center justify-between text-[#A7B0C6]">
          <span className="inline-flex items-center gap-1.5 text-[#1CC8B6]">
            <Sparkles className="size-3.5" aria-hidden="true" />
            <span>Vietnamese Syllabus & Speech AI</span>
          </span>
          <span className="rounded bg-[#F8C630]/15 px-1.5 py-0.5 text-[10px] text-[#F8C630]">
            24/7 Tutor
          </span>
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-2 text-[#E5E9F5]">
          <div className="rounded bg-white/5 px-2.5 py-1.5">
            <div className="text-[10px] text-[#8E99B4]">
              {lang === 'vi' ? 'Giáo trình chuẩn hóa' : 'Syllabus alignment'}
            </div>
            <div className="mt-0.5 font-semibold">
              {lang === 'vi' ? 'Tiếng Việt tự nhiên' : 'Native Vietnamese'}
            </div>
          </div>
          <div className="rounded bg-white/5 px-2.5 py-1.5">
            <div className="text-[10px] text-[#8E99B4]">
              {lang === 'vi' ? 'Phản hồi bài học' : 'Feedback latency'}
            </div>
            <div className="mt-0.5 font-semibold text-[#1CC8B6] tabular-nums">&lt; 30s / bài</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-white/10 bg-[#070B18] p-3 font-mono text-[11px]">
      <div className="flex items-center justify-between text-[#A7B0C6]">
        <span className="inline-flex items-center gap-1.5 text-[#4679F6]">
          <Radio className="size-3.5" aria-hidden="true" />
          <span>Livestream & Multi-Shop Hub</span>
        </span>
        <span className="rounded bg-[#4679F6]/20 px-1.5 py-0.5 text-[10px] text-[#7DA2FF]">
          Omnichannel
        </span>
      </div>
      <div className="mt-2.5 grid grid-cols-2 gap-2 text-[#E5E9F5]">
        <div className="rounded bg-white/5 px-2.5 py-1.5">
          <div className="text-[10px] text-[#8E99B4]">
            {lang === 'vi' ? 'Kịch bản & Tồn kho' : 'Show script & SKU'}
          </div>
          <div className="mt-0.5 font-semibold">
            {lang === 'vi' ? 'Đồng bộ thời gian thực' : 'Real-time SKU sync'}
          </div>
        </div>
        <div className="rounded bg-white/5 px-2.5 py-1.5">
          <div className="text-[10px] text-[#8E99B4]">
            {lang === 'vi' ? 'Trực chat đa sàn' : 'Auto-reply coverage'}
          </div>
          <div className="mt-0.5 font-semibold text-[#1CC8B6] tabular-nums">Shopee · TikTok · FB</div>
        </div>
      </div>
    </div>
  );
}

export function HeroSection({ lang, t, previews, onSelectPillar }: HeroSectionProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);
  const [isPausedByHover, setIsPausedByHover] = useState(false);

  const current = previews[selectedIdx] ?? previews[0];

  useEffect(() => {
    if (!autoCycle || isPausedByHover) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    const timer = window.setInterval(() => {
      setSelectedIdx((prev) => {
        const next = (prev + 1) % previews.length;
        const item = previews[next];
        if (item) onSelectPillar(item.id);
        return next;
      });
    }, 5200);
    return () => window.clearInterval(timer);
  }, [autoCycle, isPausedByHover, previews, onSelectPillar]);

  const handleTabChange = (idx: number) => {
    setSelectedIdx(idx);
    const item = previews[idx];
    if (item) onSelectPillar(item.id);
  };

  return (
    <section
      id="top"
      className="bg-hero-blueprint relative overflow-hidden border-b border-[#1D2540] pt-24 pb-16 text-[#F6F7FB] sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Hero Column */}
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/14 bg-white/6 px-3.5 py-1.5 text-xs font-medium text-[#E5E9F5]">
              <span className="size-2 rounded-full bg-[#1CC8B6]" aria-hidden="true" />
              <span>{t.eyebrow}</span>
            </div>

            <h1 className="mt-6 text-balance text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[56px]">
              Make AI Work
              <span className="mt-1 block">
                for{' '}
                <span className="relative inline-block">
                  People.
                  <span
                    className="stensor-brand-line absolute right-0 -bottom-1.5 left-0 h-1.5 rounded-full"
                    aria-hidden="true"
                  />
                </span>
              </span>
            </h1>

            <p className="mt-7 max-w-[54ch] text-pretty text-base leading-relaxed text-[#B8C1D8] sm:text-lg">
              {t.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#solutions"
                className="btn-tactile inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#F8C630] px-5 text-sm font-bold text-[#070B18] hover:bg-[#FFD44D]"
              >
                <span>{t.primaryCta}</span>
                <ArrowRight className="size-4" strokeWidth={2.2} aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="btn-tactile inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/18 bg-white/6 px-5 text-sm font-semibold text-white hover:bg-white/12"
              >
                <span>{t.secondaryCta}</span>
              </a>
            </div>

            {/* Clean architectural stats bar */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
              <div>
                <div className="font-mono text-xl font-bold text-[#F8C630] tabular-nums">03</div>
                <div className="mt-0.5 text-xs text-[#A7B0C6]">
                  {lang === 'vi' ? 'Nhánh giải pháp chính' : 'Solution branches'}
                </div>
              </div>
              <div>
                <div className="font-mono text-xl font-bold text-[#1CC8B6] tabular-nums">06</div>
                <div className="mt-0.5 text-xs text-[#A7B0C6]">
                  {lang === 'vi' ? 'Năng lực công nghệ lõi' : 'Core AI capabilities'}
                </div>
              </div>
              <div>
                <div className="font-mono text-xl font-bold text-white tabular-nums">24h</div>
                <div className="mt-0.5 text-xs text-[#A7B0C6]">
                  {lang === 'vi' ? 'Phản hồi tư vấn dự án' : 'Consultation response'}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Interactive S-Tensor Vietnam Stage + 3-Branch Product Console */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setIsPausedByHover(true)}
            onMouseLeave={() => setIsPausedByHover(false)}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-white/14 bg-[#0E1428]/95 p-2 shadow-2xl">
              <div className="rounded-xl border border-white/8 bg-[#111931] p-4 sm:p-5">
                {/* Console Top Bar */}
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h2 className="text-sm font-semibold text-white sm:text-base">
                      {t.widgetTitle}
                    </h2>
                    <p className="mt-0.5 text-xs text-[#A7B0C6]">{t.widgetSubtitle}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setAutoCycle((prev) => !prev)}
                    aria-pressed={!autoCycle}
                    aria-label={
                      autoCycle
                        ? lang === 'vi'
                          ? 'Tạm dừng chuyển tự động'
                          : 'Pause auto-rotation'
                        : lang === 'vi'
                          ? 'Tiếp tục chuyển tự động'
                          : 'Resume auto-rotation'
                    }
                    className="btn-tactile inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg border border-white/14 bg-white/6 px-3 font-mono text-[11px] font-medium text-[#E5E9F5] hover:bg-white/12"
                  >
                    {autoCycle ? (
                      <>
                        <Pause className="size-3.5 text-[#F8C630]" aria-hidden="true" />
                        <span>{lang === 'vi' ? 'Tự động' : 'Auto'}</span>
                      </>
                    ) : (
                      <>
                        <Play className="size-3.5 text-[#1CC8B6]" aria-hidden="true" />
                        <span>{lang === 'vi' ? 'Đã dừng' : 'Paused'}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* 3 Branch Tabs with shared layoutId indicator */}
                <div
                  role="tablist"
                  aria-label={t.widgetTitle}
                  className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-[#070B18] p-1.5"
                >
                  {previews.map((item, idx) => {
                    const Icon = PILLAR_ICONS[item.id];
                    const selected = idx === selectedIdx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => handleTabChange(idx)}
                        className={`relative z-10 flex min-h-10 items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors duration-150 ${
                          selected ? 'text-[#070B18]' : 'text-[#A7B0C6] hover:text-white'
                        }`}
                      >
                        {selected && (
                          <motion.span
                            layoutId="hero-branch-tab"
                            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                            className="absolute inset-0 -z-10 rounded-lg bg-[#F6F7FB]"
                          />
                        )}
                        <Icon className="size-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                        <span className="truncate">{item.tabLabel}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Split: Left S-Tensor Vietnam Map + Right Live Branch Console */}
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-12">
                  <div className="sm:col-span-4">
                    <VietnamSTensorGraphic activeId={current.id} onPick={handleTabChange} />
                  </div>

                  <div className="sm:col-span-8">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`${lang}-${current.id}`}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                        className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[#0B1124] p-4"
                      >
                        <div>
                          <div className="text-[11px] font-semibold text-[#1CC8B6]">
                            {current.customerGroup}
                          </div>
                          <h3 className="mt-1 text-sm font-bold text-white sm:text-base">
                            {current.headline}
                          </h3>

                          <div className="mt-3">
                            <LiveVisualTelemetry id={current.id} lang={lang} />
                          </div>

                          <ul className="mt-3 space-y-2">
                            {current.steps.map((step) => (
                              <li
                                key={step}
                                className="flex items-start gap-2 text-xs leading-relaxed text-[#D3DAEC]"
                              >
                                <CheckCircle2
                                  className="mt-0.5 size-3.5 shrink-0 text-[#1CC8B6]"
                                  strokeWidth={2}
                                  aria-hidden="true"
                                />
                                <span>{step}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/10 pt-3">
                          {current.results.map((res) => (
                            <div
                              key={res.label}
                              className="rounded-lg bg-white/5 px-2.5 py-1.5"
                            >
                              <div className="text-[10px] text-[#9BA5BF]">{res.label}</div>
                              <div className="mt-0.5 font-mono text-[11px] font-semibold text-white">
                                {res.value}
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
