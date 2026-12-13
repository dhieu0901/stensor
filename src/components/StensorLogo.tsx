interface StensorLogoProps {
  showSubline?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Pixel-faithful reproduction of the official STENSOR emblem:
 * - 7 hollow circuit nodes along the Vietnam S-curve
 * - Orthogonal tensor circuit traces + archipelago links (Hoang Sa & Truong Sa)
 * - Golden Star of Hanoi nestled inside the northern curve
 * - Adaptive wordmark: crisp white 'TENSOR' in Dark Mode, carbon ink 'TENSOR' in Light Mode
 */
export function StensorLogo({
  showSubline = true,
  size = 'md',
  className = '',
}: StensorLogoProps) {
  const iconHeight = size === 'lg' ? 'h-12' : size === 'sm' ? 'h-8' : 'h-9';
  const wordSize =
    size === 'lg' ? 'text-[26px]' : size === 'sm' ? 'text-[17px]' : 'text-[20px]';

  const sNodes = [
    { cx: 43, cy: 13.5, stroke: '#F7D348' },
    { cx: 14, cy: 11.5, stroke: '#F5C433' },
    { cx: 19, cy: 23.5, stroke: '#72DC7A' },
    { cx: 31, cy: 35.5, stroke: '#22D3EE' },
    { cx: 37.5, cy: 50, stroke: '#38BDF8' },
    { cx: 24, cy: 58, stroke: '#3B82F6' },
    { cx: 13.5, cy: 63, stroke: '#2563EB' },
  ];

  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap select-none ${className}`}>
      <svg
        viewBox="0 0 58 70"
        className={`${iconHeight} w-auto shrink-0`}
        fill="none"
        aria-hidden="true"
      >
        {[8, 17, 26, 35, 44, 52].map((x) =>
          [8, 17, 26, 35, 44, 53, 62].map((y) => (
            <circle
              key={`${x}-${y}`}
              cx={x}
              cy={y}
              r="0.85"
              fill="currentColor"
              opacity="0.16"
            />
          )),
        )}

        <path
          d="M14 11.5V6H26.5M19 23.5H8.5M31 35.5H23V46M37.5 50H29"
          stroke="currentColor"
          strokeOpacity="0.26"
          strokeWidth="1.15"
        />
        <circle cx="26.5" cy="6" r="1.4" fill="currentColor" fillOpacity="0.3" />
        <circle cx="8.5" cy="23.5" r="1.4" fill="currentColor" fillOpacity="0.3" />
        <circle cx="23" cy="46" r="1.4" fill="currentColor" fillOpacity="0.3" />
        <circle cx="29" cy="50" r="1.4" fill="currentColor" fillOpacity="0.3" />

        <path
          d="M31 35.5L46 28.5M37.5 50L47 56.5"
          stroke="currentColor"
          strokeOpacity="0.28"
          strokeWidth="1"
          strokeDasharray="1.6 2"
        />

        <path
          d="M43 13.5C35 7.5 15 7 12.8 13.8C10.5 20.8 25 26.5 31 35.5C37 44.5 40.5 51.5 33 55.5C26 59 17.5 59.5 13.5 63"
          stroke="url(#official_stensor_s)"
          strokeWidth="4.6"
          strokeLinecap="round"
        />

        <path
          d="M27.2 13.8L28.2 16L30.6 16.3L28.8 17.9L29.3 20.2L27.2 19L25.1 20.2L25.6 17.9L23.8 16.3L26.2 16L27.2 13.8Z"
          fill="#FFC933"
        />

        <circle cx="47.2" cy="28" r="2" fill="#22D3EE" />
        <circle cx="50.8" cy="26" r="1.1" fill="#22D3EE" />
        <circle cx="50.6" cy="30.2" r="1.1" fill="#22D3EE" />

        <circle cx="48.2" cy="56.5" r="2" fill="#3B82F6" />
        <circle cx="52" cy="58" r="1.15" fill="#3B82F6" />
        <circle cx="46.2" cy="60.2" r="1.1" fill="#3B82F6" />
        <circle cx="50.2" cy="61.2" r="1" fill="#3B82F6" />

        {sNodes.map((n, i) => (
          <circle
            key={i}
            cx={n.cx}
            cy={n.cy}
            r="2.35"
            fill="var(--bg-canvas)"
            stroke={n.stroke}
            strokeWidth="1.65"
          />
        ))}

        <defs>
          <linearGradient
            id="official_stensor_s"
            x1="28"
            y1="8"
            x2="28"
            y2="64"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#FFC933" />
            <stop offset="0.38" stopColor="#5BD882" />
            <stop offset="0.68" stopColor="#22D3EE" />
            <stop offset="1" stopColor="#2563EB" />
          </linearGradient>
        </defs>
      </svg>

      <span className="flex flex-col leading-none">
        <span className={`${wordSize} font-extrabold tracking-[0.04em]`}>
          <span className="text-[var(--brand-gold-fill)]">S</span>
          <span className="text-[var(--ink-primary)]">TENSOR</span>
        </span>
        {showSubline && (
          <span className="mt-1 flex items-center gap-2 text-[8.5px] font-semibold tracking-[0.18em] text-[var(--ink-muted)]">
            <span>VIETNAM</span>
            <span>AI</span>
            <span>TENSOR</span>
          </span>
        )}
      </span>
    </span>
  );
}
