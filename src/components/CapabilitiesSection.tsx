import { useState } from 'react';
import type { SiteDictionary } from '../data/siteContent';

interface CapabilitiesSectionProps {
  t: SiteDictionary['capabilities'];
}

export function CapabilitiesSection({ t }: CapabilitiesSectionProps) {
  const [ocrIdx, setOcrIdx] = useState(0);
  const [reticle, setReticle] = useState({ x: 58, y: 46 });
  const [hoverBar, setHoverBar] = useState<number | null>(9);
  const [speechIdx, setSpeechIdx] = useState(0);
  const [agentStep, setAgentStep] = useState(1);
  const [forecastIdx, setForecastIdx] = useState(3);

  const byId = (id: SiteDictionary['capabilities']['items'][number]['id']) =>
    t.items.find((x) => x.id === id)!;

  const ocrItem = byId('ocr');
  const visionItem = byId('vision');
  const speechItem = byId('speech');
  const agentItem = byId('agent');
  const dataItem = byId('data');
  const consultingItem = byId('consulting');

  const activeOcr = t.ocrLines[ocrIdx] ?? t.ocrLines[0];
  const activeSpeech = t.speechSamples[speechIdx] ?? t.speechSamples[0];
  const activeForecast = t.forecastPoints[forecastIdx] ?? t.forecastPoints[0];

  const baseBars = [
    14, 24, 18, 34, 28, 42, 20, 32, 46, 26, 38, 18, 30, 44, 22, 36, 28, 16, 34, 40, 22, 16,
  ];

  return (
    <section
      id="capabilities"
      className="border-b border-[var(--line-subtle)] bg-[var(--bg-alt)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[var(--brand-gold)]">
            {t.lead}
          </p>
          <h2 className="mt-2.5 text-balance text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[var(--ink-primary)] sm:text-4xl lg:text-[44px]">
            {t.title}
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-[var(--ink-secondary)]">
            {t.subtitle}
          </p>
        </div>

        {/* Architectural Hairline Grid — Flat precision panels, zero floating card clichés */}
        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[var(--line-strong)] bg-[var(--line-subtle)] lg:grid-cols-12">
          {/* 1. Document AI / OCR (7 cols) */}
          <div className="flex flex-col justify-between bg-[var(--bg-surface)] p-6 sm:p-8 lg:col-span-7">
            <div>
              <h3 className="text-xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-2xl">
                {ocrItem.title}
              </h3>
              <p className="mt-2 max-w-[56ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
                {ocrItem.description}
              </p>

              <div className="mt-6 divide-y divide-[var(--line-subtle)] border border-[var(--line-subtle)] bg-[var(--bg-canvas)]">
                {t.ocrLines.map((line, idx) => {
                  const active = idx === ocrIdx;
                  return (
                    <button
                      key={line.field}
                      type="button"
                      onMouseEnter={() => setOcrIdx(idx)}
                      onFocus={() => setOcrIdx(idx)}
                      onClick={() => setOcrIdx(idx)}
                      className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-xs transition-colors ${
                        active
                          ? 'bg-[var(--bg-surface-2)] font-semibold text-[var(--ink-primary)]'
                          : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-surface)]'
                      }`}
                    >
                      <span className="truncate">{line.raw}</span>
                      <span
                        className={`shrink-0 text-[11px] font-semibold ${
                          active ? 'text-[var(--brand-blue)]' : 'text-[var(--ink-muted)]'
                        }`}
                      >
                        {t.ocrActionLabel}
                      </span>
                    </button>
                  );
                })}

                <div className="bg-[var(--bg-alt)] px-4 py-3 text-[13px]">
                  <code className="text-[var(--ink-primary)]">
                    {'{ '}
                    <span className="text-[var(--brand-gold)]">"{activeOcr.field}"</span>
                    {': '}
                    <span className="text-[var(--brand-blue)]">{activeOcr.val}</span>
                    {' }'}
                  </code>
                </div>
              </div>
            </div>

            <p className="mt-5 text-xs font-medium text-[var(--ink-muted)]">
              {ocrItem.domains}
            </p>
          </div>

          {/* 2. Computer Vision (5 cols) */}
          <div className="flex flex-col justify-between bg-[var(--bg-surface)] p-6 sm:p-8 lg:col-span-5">
            <div>
              <h3 className="text-xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-2xl">
                {visionItem.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {visionItem.description}
              </p>

              <div
                onPointerMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = Math.max(16, Math.min(84, ((e.clientX - rect.left) / rect.width) * 100));
                  const y = Math.max(22, Math.min(78, ((e.clientY - rect.top) / rect.height) * 100));
                  setReticle({ x: Math.round(x), y: Math.round(y) });
                }}
                className="relative mt-6 h-40 w-full cursor-crosshair overflow-hidden border border-[var(--line-subtle)] bg-[var(--bg-canvas)]"
              >
                <div
                  style={{ left: `${reticle.x}%` }}
                  className="pointer-events-none absolute inset-y-0 w-px bg-[var(--brand-blue)]/30"
                />
                <div
                  style={{ top: `${reticle.y}%` }}
                  className="pointer-events-none absolute inset-x-0 h-px bg-[var(--brand-blue)]/30"
                />

                <div
                  style={{ left: `${reticle.x}%`, top: `${reticle.y}%` }}
                  className="pointer-events-none absolute h-14 w-20 -translate-x-1/2 -translate-y-1/2 border border-[var(--brand-blue)] bg-[var(--brand-blue)]/10 transition-[left,top] duration-75 ease-out"
                >
                  <span className="absolute -top-5 left-0 whitespace-nowrap text-[11px] font-semibold text-[var(--brand-blue)]">
                    0.994
                  </span>
                </div>

                <div className="pointer-events-none absolute right-3 bottom-2.5 left-3 flex justify-between text-[11px] font-medium text-[var(--ink-muted)] tabular-nums">
                  <span>{t.visionStatusLabel}</span>
                  <span>
                    ({reticle.x}%, {reticle.y}%)
                  </span>
                </div>
              </div>
            </div>

            <p className="mt-5 text-xs font-medium text-[var(--ink-muted)]">
              {visionItem.domains}
            </p>
          </div>

          {/* 3. Speech AI (4 cols) */}
          <div className="flex flex-col justify-between bg-[var(--bg-surface)] p-6 sm:p-7 lg:col-span-4">
            <div>
              <h3 className="text-xl font-bold tracking-tight text-[var(--ink-primary)]">
                {speechItem.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {speechItem.description}
              </p>

              <div
                onMouseLeave={() => setHoverBar(9)}
                className="mt-6 border border-[var(--line-subtle)] bg-[var(--bg-canvas)] p-4"
              >
                <div className="flex h-14 items-center justify-between gap-1">
                  {baseBars.map((h, i) => {
                    const dist = hoverBar === null ? 99 : Math.abs(i - hoverBar);
                    const boost = dist === 0 ? 16 : dist === 1 ? 10 : dist === 2 ? 5 : 0;
                    const finalH = Math.min(50, h + boost);
                    return (
                      <span
                        key={i}
                        onMouseEnter={() => setHoverBar(i)}
                        style={{ height: `${finalH}px` }}
                        className="w-1.5 rounded-sm bg-gradient-to-t from-[#3B82F6] via-[#22D3EE] to-[#FFC933] transition-[height] duration-150 ease-out"
                      />
                    );
                  })}
                </div>

                <p className="font-editorial mt-3 text-sm italic leading-snug text-[var(--ink-primary)]">
                  {activeSpeech.quote}
                </p>

                <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--line-subtle)] pt-2.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setSpeechIdx((i) => (i + 1) % t.speechSamples.length)}
                    className="font-semibold text-[var(--brand-blue)] underline underline-offset-4 hover:opacity-80"
                  >
                    {activeSpeech.dialect}
                  </button>
                  <span className="font-medium text-[var(--ink-muted)] tabular-nums">
                    {activeSpeech.score}
                  </span>
                </div>
              </div>
            </div>

            <p className="mt-5 text-xs font-medium text-[var(--ink-muted)]">
              {speechItem.domains}
            </p>
          </div>

          {/* 4. AI Agent & Chatbot (4 cols) */}
          <div className="flex flex-col justify-between bg-[var(--bg-surface)] p-6 sm:p-7 lg:col-span-4">
            <div>
              <h3 className="text-xl font-bold tracking-tight text-[var(--ink-primary)]">
                {agentItem.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {agentItem.description}
              </p>

              <div className="mt-6 divide-y divide-[var(--line-subtle)] border border-[var(--line-subtle)] bg-[var(--bg-canvas)]">
                {t.agentNodes.map((node, idx) => {
                  const active = idx === agentStep;
                  return (
                    <button
                      key={node.stage}
                      type="button"
                      onClick={() => setAgentStep(idx)}
                      onMouseEnter={() => setAgentStep(idx)}
                      className={`w-full px-3.5 py-2.5 text-left transition-colors ${
                        active
                          ? 'bg-[var(--bg-surface-2)]'
                          : 'opacity-70 hover:bg-[var(--bg-surface)] hover:opacity-100'
                      }`}
                    >
                      <div className="text-xs font-bold text-[var(--brand-gold)]">
                        {node.stage}
                      </div>
                      <div className="mt-0.5 text-xs leading-relaxed text-[var(--ink-primary)]">
                        {node.detail}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="mt-5 text-xs font-medium text-[var(--ink-muted)]">
              {agentItem.domains}
            </p>
          </div>

          {/* 5. Data & Analytics (4 cols) */}
          <div className="flex flex-col justify-between bg-[var(--bg-surface)] p-6 sm:p-7 lg:col-span-4">
            <div>
              <h3 className="text-xl font-bold tracking-tight text-[var(--ink-primary)]">
                {dataItem.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {dataItem.description}
              </p>

              <div className="mt-6 border border-[var(--line-subtle)] bg-[var(--bg-canvas)] p-4">
                <div className="flex items-baseline justify-between gap-2 text-xs tabular-nums">
                  <span className="font-bold text-[var(--ink-primary)]">
                    {activeForecast.month}: {activeForecast.demand}
                  </span>
                  <span className="font-medium text-[var(--brand-blue)]">
                    {activeForecast.note}
                  </span>
                </div>

                <svg viewBox="0 0 220 74" className="mt-3 h-16 w-full overflow-visible" fill="none">
                  <path
                    d="M16 58 C 52 52, 76 46, 110 34 C 144 22, 172 18, 204 12"
                    stroke="url(#stensor_curve_grad)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  {[
                    { x: 16, y: 58 },
                    { x: 63, y: 47 },
                    { x: 110, y: 34 },
                    { x: 157, y: 20 },
                    { x: 204, y: 12 },
                  ].map((pt, idx) => {
                    const active = idx === forecastIdx;
                    return (
                      <g
                        key={idx}
                        onMouseEnter={() => setForecastIdx(idx)}
                        onClick={() => setForecastIdx(idx)}
                        className="cursor-pointer"
                      >
                        <circle cx={pt.x} cy={pt.y} r="13" fill="transparent" />
                        {active && (
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r="8.5"
                            stroke="#FFC933"
                            strokeWidth="1.5"
                          />
                        )}
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={active ? 4.5 : 3.2}
                          fill={active ? '#FFC933' : '#3B82F6'}
                        />
                      </g>
                    );
                  })}
                  <defs>
                    <linearGradient
                      id="stensor_curve_grad"
                      x1="16"
                      y1="58"
                      x2="204"
                      y2="12"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#3B82F6" />
                      <stop offset="0.55" stopColor="#22D3EE" />
                      <stop offset="1" stopColor="#FFC933" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>

            <p className="mt-5 text-xs font-medium text-[var(--ink-muted)]">
              {dataItem.domains}
            </p>
          </div>

          {/* 6. AI Consulting (12 cols full-width timeline) */}
          <div className="bg-[var(--bg-surface)] p-6 sm:p-8 lg:col-span-12">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h3 className="text-xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-2xl">
                  {consultingItem.title}
                </h3>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {consultingItem.description}
                </p>
                <p className="mt-4 text-xs font-medium text-[var(--ink-muted)]">
                  {consultingItem.domains}
                </p>
              </div>

              <div className="grid grid-cols-1 divide-y divide-[var(--line-subtle)] border border-[var(--line-subtle)] bg-[var(--bg-canvas)] sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:col-span-8">
                {t.consultingPhases.map((cp) => (
                  <div key={cp.phase} className="p-5">
                    <div className="text-xs font-bold text-[var(--brand-gold)]">
                      {cp.time}
                    </div>
                    <div className="mt-1 text-sm font-bold text-[var(--ink-primary)]">
                      {cp.phase}
                    </div>
                    <p className="mt-2 text-pretty text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {cp.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
