import { useState, useEffect } from 'react';
import type { SNodeChapter } from '../data/siteContent';

interface SCurveRailProps {
  nodes: SNodeChapter[];
}

// 7 node coordinates matching the official STENSOR Vietnam S-curve
const RAIL_COORDS = [
  { cx: 34, cy: 18, color: '#FFC933' },
  { cx: 14, cy: 26, color: '#F5C433' },
  { cx: 20, cy: 58, color: '#8EE068' },
  { cx: 30, cy: 92, color: '#25D5C4' },
  { cx: 35, cy: 128, color: '#29B6F6' },
  { cx: 24, cy: 154, color: '#3B82F6' },
  { cx: 14, cy: 174, color: '#356AE6' },
];

export function SCurveRail({ nodes }: SCurveRailProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const triggerY = window.scrollY + window.innerHeight * 0.36;
      let current = 0;
      nodes.forEach((n, idx) => {
        const el = document.getElementById(n.id);
        if (el && el.offsetTop <= triggerY) {
          current = idx;
        }
      });
      setActiveIdx(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [nodes]);

  const scrollToChapter = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <aside
      aria-label="Điều hướng 7 điểm trên chữ S STENSOR"
      className="fixed top-1/2 right-2.5 z-30 hidden -translate-y-1/2 xl:flex xl:items-center"
    >
      <div className="relative rounded-full border border-[var(--line-subtle)] bg-[var(--bg-glass)] px-1.5 py-2.5 shadow-lg backdrop-blur-md">
        {hoveredIdx !== null && nodes[hoveredIdx] && (
          <div
            style={{ top: `${((RAIL_COORDS[hoveredIdx]?.cy ?? 20) / 192) * 152}px` }}
            className="pointer-events-none absolute right-full mr-2.5 -translate-y-1/2 whitespace-nowrap rounded-lg border border-[var(--line-strong)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--ink-primary)] shadow-md"
          >
            <span className="mr-1.5 font-mono text-[10px] text-[var(--brand-teal)]">
              {nodes[hoveredIdx].code}
            </span>
            {nodes[hoveredIdx].shortLabel}
          </div>
        )}

        <svg viewBox="0 0 48 192" className="h-38 w-8 overflow-visible" fill="none">
          {/* Base faint S-path */}
          <path
            d="M34 18C26 10 12 14 14 26C16 40 24 68 30 92C36 116 38 134 24 154C19 161 16 168 14 174"
            stroke="currentColor"
            strokeOpacity="0.2"
            strokeWidth="2.8"
            strokeLinecap="round"
          />

          {/* Active colored S-path */}
          <path
            d="M34 18C26 10 12 14 14 26C16 40 24 68 30 92C36 116 38 134 24 154C19 161 16 168 14 174"
            stroke="url(#rail_s_grad)"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.88"
          />

          {/* Tiny Hanoi Star nestled inside top curve */}
          <path
            d="M24 23L24.8 24.8L26.7 25L25.3 26.3L25.7 28.2L24 27.2L22.3 28.2L22.7 26.3L21.3 25L23.2 24.8L24 23Z"
            fill="#FFC933"
          />

          {/* Archipelago micro-dots */}
          <circle cx="42" cy="84" r="1.5" fill="#25D5C4" opacity="0.8" />
          <circle cx="43" cy="138" r="1.5" fill="#3B82F6" opacity="0.8" />

          {RAIL_COORDS.map((pt, idx) => {
            const node = nodes[idx];
            if (!node) return null;
            const isActive = idx === activeIdx;
            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`${node.code} ${node.shortLabel}`}
                onClick={() => scrollToChapter(node.id)}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                onFocus={() => setHoveredIdx(idx)}
                onBlur={() => setHoveredIdx(null)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    scrollToChapter(node.id);
                  }
                }}
                className="cursor-pointer"
              >
                {/* Invisible 18px hit area for easy clicking */}
                <circle cx={pt.cx} cy={pt.cy} r="9" fill="transparent" />
                {isActive && (
                  <circle
                    cx={pt.cx}
                    cy={pt.cy}
                    r="6.5"
                    fill="none"
                    stroke={pt.color}
                    strokeWidth="1.3"
                    opacity="0.75"
                  />
                )}
                <circle
                  cx={pt.cx}
                  cy={pt.cy}
                  r={isActive ? 3.8 : 2.8}
                  fill="var(--bg-canvas)"
                  stroke={pt.color}
                  strokeWidth={isActive ? 2.2 : 1.6}
                />
              </g>
            );
          })}

          <defs>
            <linearGradient id="rail_s_grad" x1="24" y1="14" x2="24" y2="176" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFC933" />
              <stop offset="0.4" stopColor="#8EE068" />
              <stop offset="0.7" stopColor="#25D5C4" />
              <stop offset="1" stopColor="#356AE6" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </aside>
  );
}
