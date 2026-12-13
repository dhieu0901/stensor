import type { CapabilityItem, SiteDictionary } from '../data/siteContent';
import { Reveal } from './Reveal';

interface CapabilitiesSectionProps {
  t: SiteDictionary['capabilities'];
}

/**
 * Custom editorial vector schematics for the 6 core technologies —
 * ZERO generic robot icons or cookie-cutter icon-in-a-box squares!
 */
function CapabilitySchematic({ id }: { id: CapabilityItem['id'] }) {
  switch (id) {
    case 'agent':
      return (
        <svg viewBox="0 0 180 54" className="h-12 w-40" fill="none" aria-hidden="true">
          <circle cx="20" cy="27" r="7" stroke="#FFC933" strokeWidth="1.8" />
          <path d="M27 27H72M92 27H138" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.4" />
          <rect x="72" y="16" width="22" height="22" rx="5" stroke="#22C9B4" strokeWidth="1.8" />
          <circle cx="148" cy="17" r="5" stroke="#3B82F6" strokeWidth="1.6" />
          <circle cx="148" cy="37" r="5" stroke="#22C9B4" strokeWidth="1.6" />
          <path d="M94 23L143 17M94 31L143 37" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.2" strokeDasharray="2 3" />
        </svg>
      );
    case 'vision':
      return (
        <svg viewBox="0 0 180 54" className="h-12 w-40" fill="none" aria-hidden="true">
          <path d="M16 18V10H24M76 10H84V18M84 36V44H76M24 44H16V36" stroke="#22C9B4" strokeWidth="1.8" />
          <rect x="28" y="18" width="44" height="18" rx="3" stroke="#FFC933" strokeWidth="1.4" strokeDasharray="3 3" />
          <circle cx="50" cy="27" r="3" fill="#22C9B4" />
          <text x="98" y="25" fill="currentColor" opacity="0.65" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            QC · 99.4%
          </text>
          <text x="98" y="38" fill="#22C9B4" fontSize="9" fontFamily="JetBrains Mono, monospace">
            REAL-TIME
          </text>
        </svg>
      );
    case 'ocr':
      return (
        <svg viewBox="0 0 180 54" className="h-12 w-40" fill="none" aria-hidden="true">
          <rect x="14" y="8" width="32" height="38" rx="3" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.5" />
          <path d="M20 17H40M20 24H36M20 31H40" stroke="#FFC933" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M54 27H76" stroke="#22C9B4" strokeWidth="1.5" strokeDasharray="2 2" />
          <rect x="82" y="12" width="76" height="12" rx="3" stroke="#22C9B4" strokeWidth="1.4" />
          <rect x="82" y="30" width="58" height="12" rx="3" stroke="#3B82F6" strokeWidth="1.4" />
        </svg>
      );
    case 'data':
      return (
        <svg viewBox="0 0 180 54" className="h-12 w-40" fill="none" aria-hidden="true">
          <path d="M14 42H164" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.2" />
          <path
            d="M18 36L48 30L78 33L110 18L138 21L160 10"
            stroke="#3B82F6"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="110" cy="18" r="3" fill="#22C9B4" />
          <circle cx="160" cy="10" r="3.5" fill="#FFC933" />
          <text x="18" y="51" fill="currentColor" opacity="0.5" fontSize="8" fontFamily="JetBrains Mono, monospace">
            T09     T10     T11     T12
          </text>
        </svg>
      );
    case 'speech':
      return (
        <svg viewBox="0 0 180 54" className="h-12 w-40" fill="none" aria-hidden="true">
          {[12, 22, 16, 32, 24, 38, 18, 28, 36, 14, 26, 30, 16, 20].map((h, idx) => (
            <rect
              key={idx}
              x={16 + idx * 10}
              y={27 - h / 2}
              width="3.4"
              height={h}
              rx="1.7"
              fill={idx % 4 === 0 ? '#FFC933' : idx % 2 === 0 ? '#22C9B4' : '#3B82F6'}
            />
          ))}
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 180 54" className="h-12 w-40" fill="none" aria-hidden="true">
          <circle cx="26" cy="27" r="7" stroke="#FFC933" strokeWidth="1.8" />
          <circle cx="86" cy="27" r="7" stroke="#22C9B4" strokeWidth="1.8" />
          <circle cx="146" cy="27" r="7" stroke="#3B82F6" strokeWidth="1.8" />
          <path d="M33 27H79M93 27H139" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" />
        </svg>
      );
  }
}

export function CapabilitiesSection({ t }: CapabilitiesSectionProps) {
  return (
    <section
      id="capabilities"
      className="border-b border-[var(--line-subtle)] bg-[var(--bg-alt)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 xl:pr-20 2xl:pr-8">
        <Reveal className="max-w-2xl">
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

        {/* Seamless Architectural Hairline Grid */}
        <div className="mt-14 grid grid-cols-1 border-t border-l border-[var(--line-subtle)] sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((cap, idx) => (
            <Reveal
              key={cap.id}
              delay={idx * 0.04}
              className="group flex flex-col justify-between border-r border-b border-[var(--line-subtle)] bg-[var(--bg-surface)]/55 p-8 transition-colors duration-200 hover:bg-[var(--bg-surface)] sm:p-9"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <CapabilitySchematic id={cap.id} />
                  <span className="font-serif-editorial text-xl italic text-[var(--ink-muted)]">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold tracking-tight text-[var(--ink-primary)]">
                  {cap.title}
                </h3>
                <p className="mt-2.5 text-pretty text-[15px] leading-[1.68] text-[var(--ink-secondary)]">
                  {cap.description}
                </p>
              </div>

              <div className="mt-7 border-t border-[var(--line-subtle)] pt-3.5 font-mono text-[11px] text-[var(--brand-teal)]">
                {cap.domains}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
