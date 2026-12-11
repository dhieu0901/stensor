import {
  Bot,
  ScanEye,
  FileText,
  BarChart3,
  AudioLines,
  Compass,
} from 'lucide-react';
import type { SiteDictionary } from '../data/siteContent';
import { Reveal, SpotlightCard } from './Reveal';

interface CapabilitiesSectionProps {
  t: SiteDictionary['capabilitiesSection'];
}

const CAPABILITY_ICONS: Record<string, typeof Bot> = {
  agent: Bot,
  vision: ScanEye,
  ocr: FileText,
  data: BarChart3,
  speech: AudioLines,
  consulting: Compass,
};

function CapabilityMicroVisual({ id }: { id: string }) {
  switch (id) {
    case 'agent':
      return (
        <div className="rounded-lg border border-white/8 bg-[#070B18] px-3 py-2 font-mono text-[10px] text-[#A7B0C6]">
          <div className="flex items-center justify-between">
            <span className="text-[#1CC8B6]">&gt; agent.retrieve(docs)</span>
            <span className="text-[#F8C630]">200 OK</span>
          </div>
          <div className="mt-1 truncate text-white/80">
            source: quy_trinh_noi_bo_v3.pdf · p.14
          </div>
        </div>
      );
    case 'vision':
      return (
        <div className="relative flex h-[50px] items-center justify-between rounded-lg border border-white/8 bg-[#070B18] px-3 font-mono text-[10px]">
          <div className="relative flex h-7 w-16 items-center justify-center rounded border border-dashed border-[#1CC8B6] bg-[#1CC8B6]/10 text-[9px] text-[#1CC8B6]">
            QC_PASS
          </div>
          <div className="text-right text-[#A7B0C6]">
            <div className="text-white/85">FPS: 60.0</div>
            <div className="text-[#1CC8B6]">Conf: 0.994</div>
          </div>
        </div>
      );
    case 'ocr':
      return (
        <div className="grid grid-cols-2 gap-1.5 rounded-lg border border-white/8 bg-[#070B18] p-2 font-mono text-[10px]">
          <div className="rounded bg-white/5 px-2 py-1">
            <span className="text-[#8E99B4]">MST: </span>
            <span className="text-white">011084xxxx</span>
          </div>
          <div className="rounded bg-white/5 px-2 py-1">
            <span className="text-[#8E99B4]">VAT: </span>
            <span className="text-[#F8C630]">8% · Khớp</span>
          </div>
        </div>
      );
    case 'data':
      return (
        <div className="flex h-[50px] items-center justify-between rounded-lg border border-white/8 bg-[#070B18] px-3">
          <svg viewBox="0 0 120 28" className="h-6 w-28" fill="none" aria-hidden="true">
            <path
              d="M2 23L24 19L46 21L68 11L92 13L118 4"
              stroke="#4679F6"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="118" cy="4" r="3" fill="#F8C630" />
          </svg>
          <span className="font-mono text-[10px] font-semibold text-[#1CC8B6] tabular-nums">
            +18.4%
          </span>
        </div>
      );
    case 'speech':
      return (
        <div className="flex h-[50px] items-center justify-between rounded-lg border border-white/8 bg-[#070B18] px-3">
          <div className="flex items-center gap-1" aria-hidden="true">
            {[10, 20, 14, 24, 16, 22, 11, 18, 25, 13, 17].map((h, i) => (
              <span
                key={i}
                style={{ height: `${h}px` }}
                className={`w-1 rounded-full ${
                  i % 3 === 0 ? 'bg-[#F8C630]' : 'bg-[#1CC8B6]'
                }`}
              />
            ))}
          </div>
          <span className="font-mono text-[10px] text-[#A7B0C6]">vi-VN · STT</span>
        </div>
      );
    default:
      return (
        <div className="flex h-[50px] items-center justify-between rounded-lg border border-white/8 bg-[#070B18] px-3 font-mono text-[10px] text-[#E5E9F5]">
          <span className="rounded bg-white/8 px-2 py-0.5">Audit</span>
          <span className="text-[#8E99B4]">→</span>
          <span className="rounded bg-white/8 px-2 py-0.5">Pilot</span>
          <span className="text-[#8E99B4]">→</span>
          <span className="rounded bg-[#1CC8B6]/20 px-2 py-0.5 text-[#1CC8B6]">Scale</span>
        </div>
      );
  }
}

export function CapabilitiesSection({ t }: CapabilitiesSectionProps) {
  return (
    <section
      id="capabilities"
      className="bg-hero-blueprint border-b border-[#1D2540] py-20 text-[#F6F7FB] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-3xl">
          <p className="text-sm font-semibold text-[#1CC8B6]">{t.eyebrow}</p>
          <h2 className="mt-2 text-balance text-3xl font-bold leading-[1.14] tracking-tight text-white sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-4 max-w-[64ch] text-pretty text-base leading-relaxed text-[#B5BED4]">
            {t.subtitle}
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((cap, idx) => {
            const Icon = CAPABILITY_ICONS[cap.id] ?? Bot;
            return (
              <Reveal key={cap.id} delay={idx * 0.05}>
                <SpotlightCard className="flex h-full flex-col justify-between rounded-2xl border border-white/12 bg-[#0E1428]/90 p-6 transition-transform duration-200 hover:-translate-y-0.5">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex size-10 items-center justify-center rounded-xl bg-white/8 text-[#1CC8B6] ring-1 ring-white/12">
                        <Icon className="size-5" strokeWidth={1.8} aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs text-[#8E99B4] tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>

                    <div className="mt-4">
                      <CapabilityMicroVisual id={cap.id} />
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-white">{cap.title}</h3>
                    <p className="mt-2 text-pretty text-sm leading-relaxed text-[#B5BED4]">
                      {cap.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-3.5">
                    <div className="text-[11px] font-medium text-[#8E99B4]">{t.appliedLabel}</div>
                    <div className="mt-0.5 text-xs font-semibold text-[#F8C630]">
                      {cap.appliedIn}
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
