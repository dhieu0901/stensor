import type { SiteDictionary } from '../data/siteContent';
import { Reveal } from './Reveal';

interface StorySectionProps {
  t: SiteDictionary['story'];
  sNodes: SiteDictionary['sNodes'];
}

const POSTER_NODES = [
  { x: 256, y: 74, c: '#FFC933' },
  { x: 108, y: 66, c: '#F5C433' },
  { x: 132, y: 138, c: '#8EE068' },
  { x: 204, y: 214, c: '#25D5C4' },
  { x: 238, y: 298, c: '#29B6F6' },
  { x: 164, y: 348, c: '#3B82F6' },
  { x: 104, y: 382, c: '#356AE6' },
];

export function StorySection({ t, sNodes }: StorySectionProps) {
  return (
    <section
      id="story"
      className="border-b border-[var(--line-subtle)] bg-[var(--bg-alt)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 xl:pr-20 2xl:pr-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Crafted 7-Node Vietnam S-Tensor Anatomy Poster */}
          <Reveal className="lg:col-span-5">
            <figure className="relative overflow-hidden rounded-2xl border border-[var(--line-subtle)] bg-[var(--bg-surface)] p-6">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--ink-muted)]">
                <span>STENSOR · ANATOMY</span>
                <span>21.0285° N · HANOI</span>
              </div>

              <svg
                viewBox="0 0 360 430"
                className="mx-auto mt-2 h-80 w-auto sm:h-96"
                fill="none"
                role="img"
                aria-label="Cấu trúc 7 nút mạch trên dải chữ S Việt Nam của STENSOR"
              >
                {/* Tensor coordinate dot matrix */}
                {Array.from({ length: 8 }).map((_, col) =>
                  Array.from({ length: 10 }).map((__, row) => (
                    <circle
                      key={`${col}-${row}`}
                      cx={38 + col * 40}
                      cy={32 + row * 40}
                      r="1.15"
                      fill="currentColor"
                      opacity="0.14"
                    />
                  )),
                )}

                {/* Orthogonal circuit traces matching official logo */}
                <path
                  d="M108 66V34H178M132 138H68M204 214H152V272M238 298H184"
                  stroke="currentColor"
                  strokeOpacity="0.22"
                  strokeWidth="1.3"
                />
                <circle cx="178" cy="34" r="2.5" fill="currentColor" fillOpacity="0.28" />
                <circle cx="68" cy="138" r="2.5" fill="currentColor" fillOpacity="0.28" />
                <circle cx="152" cy="272" r="2.5" fill="currentColor" fillOpacity="0.28" />
                <circle cx="184" cy="298" r="2.5" fill="currentColor" fillOpacity="0.28" />

                {/* Dotted links to Hoang Sa & Truong Sa */}
                <path
                  d="M204 214L292 174M238 298L298 338"
                  stroke="currentColor"
                  strokeOpacity="0.28"
                  strokeWidth="1.2"
                  strokeDasharray="3 4"
                />

                {/* Vietnam S-Curve */}
                <path
                  d="M256 74C212 38 112 40 99 80C86 120 168 160 204 214C240 268 256 308 214 332C176 353 128 358 104 382"
                  stroke="url(#story_s_grad)"
                  strokeWidth="14"
                  strokeLinecap="round"
                />

                {/* Hanoi Golden Star inside northern curve */}
                <path
                  d="M174 80L178.5 90L189.4 91.3L181.3 98.8L183.4 109.6L174 104.3L164.6 109.6L166.7 98.8L158.6 91.3L169.5 90L174 80Z"
                  fill="#FFC933"
                />

                {/* Hoang Sa */}
                <circle cx="298" cy="171" r="5" fill="#25D5C4" />
                <circle cx="312" cy="163" r="2.5" fill="#25D5C4" />
                <circle cx="311" cy="180" r="2.5" fill="#25D5C4" />

                {/* Truong Sa */}
                <circle cx="304" cy="340" r="5" fill="#3B82F6" />
                <circle cx="320" cy="348" r="2.8" fill="#3B82F6" />
                <circle cx="295" cy="355" r="2.5" fill="#3B82F6" />
                <circle cx="312" cy="360" r="2.2" fill="#3B82F6" />

                {/* 7 Interactive Chapter Nodes labeled 01..07 */}
                {POSTER_NODES.map((pt, idx) => {
                  const ch = sNodes[idx];
                  return (
                    <g key={idx}>
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="6.5"
                        fill="var(--bg-surface)"
                        stroke={pt.c}
                        strokeWidth="3.2"
                      />
                      {ch && (
                        <text
                          x={idx % 2 === 0 ? pt.x + 15 : pt.x - 15}
                          y={pt.y + 4}
                          textAnchor={idx % 2 === 0 ? 'start' : 'end'}
                          fill="currentColor"
                          opacity="0.62"
                          fontSize="10"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {ch.code}
                        </text>
                      )}
                    </g>
                  );
                })}

                <defs>
                  <linearGradient id="story_s_grad" x1="180" y1="44" x2="180" y2="386" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#FFC933" />
                    <stop offset="0.38" stopColor="#8EE068" />
                    <stop offset="0.68" stopColor="#25D5C4" />
                    <stop offset="1" stopColor="#356AE6" />
                  </linearGradient>
                </defs>
              </svg>

              <figcaption className="font-hand mt-2 text-center text-base text-[var(--note-ink)]">
                * {t.mapNote}
              </figcaption>
            </figure>
          </Reveal>

          {/* Right: Editorial Story & Principles */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold tracking-[0.24em] uppercase text-[var(--brand-teal)]">
              {t.eyebrow}
            </p>
            <h2 className="mt-3 text-balance text-3xl font-bold leading-[1.12] tracking-tight text-[var(--ink-primary)] sm:text-4xl lg:text-[44px]">
              {t.title}
            </h2>

            <blockquote className="font-serif-editorial mt-7 border-l-2 border-[#FFC933] pl-6 text-2xl font-normal italic leading-[1.42] text-[var(--ink-primary)] sm:text-[28px]">
              {t.quote}
            </blockquote>

            <p className="mt-7 max-w-[62ch] text-pretty text-base leading-[1.75] text-[var(--ink-secondary)]">
              {t.p1}
            </p>
            <p className="mt-4 max-w-[62ch] text-pretty text-base leading-[1.75] text-[var(--ink-secondary)]">
              {t.p2}
            </p>

            <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-[var(--line-subtle)] pt-8 sm:grid-cols-3">
              {t.pillarsMini.map((m) => (
                <div key={m.num}>
                  <span className="font-serif-editorial text-2xl italic text-[var(--brand-gold)]">
                    {m.num}
                  </span>
                  <dt className="mt-1 text-sm font-bold text-[var(--ink-primary)]">{m.label}</dt>
                  <dd className="mt-1 text-pretty text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {m.text}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
