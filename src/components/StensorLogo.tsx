interface StensorLogoProps {
  showSubline?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Pixel-faithful reproduction of the official STENSOR (VIETNAM · AI · TENSOR) logo:
 * - 7 hollow circuit nodes along the Vietnam S-curve
 * - Orthogonal tensor circuit traces + dotted archipelago links (Hoang Sa & Truong Sa)
 * - Golden Star of Hanoi nestled inside the northern curve (never on the endpoint)
 * - Adaptive wordmark: crisp white 'TENSOR' in Dark Mode, deep ink 'TENSOR' in Light Mode
 */
export function StensorLogo({
  showSubline = true,
  size = 'md',
  className = '',
}: StensorLogoProps) {
  const iconHeight = size === 'lg' ? 'h-12' : size === 'sm' ? 'h-8' : 'h-9';
  const wordSize =
    size === 'lg' ? 'text-[26px]' : size === 'sm' ? 'text-[17px]' : 'text-[20px]';

  // Exact 7 node coordinates along the Vietnam S-backbone
  const sNodes = [
    { cx: 43, cy: 13.5, stroke: '#F7D348' }, // 1. Dong Bac tip
    { cx: 14, cy: 11.5, stroke: '#F5C433' }, // 2. Tay Bac bend
    { cx: 19, cy: 23.5, stroke: '#9BE15D' }, // 3. Bac Trung Bo
    { cx: 31, cy: 35.5, stroke: '#2CE0B8' }, // 4. Trung Trung Bo
    { cx: 37.5, cy: 50, stroke: '#29B6F6' }, // 5. Nam Trung Bo
    { cx: 24, cy: 58, stroke: '#3B82F6' },   // 6. Dong Nam Bo
    { cx: 13.5, cy: 63, stroke: '#356AE6' }, // 7. Mui Ca Mau
  ];

  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap select-none ${className}`}>
      <svg
        viewBox="0 0 58 70"
        className={`${iconHeight} w-auto shrink-0`}
        fill="none"
        aria-hidden="true"
      >
        {/* Subtle tensor dot grid from official logo */}
        {[8, 17, 26, 35, 44, 52].map((x) =>
          [8, 17, 26, 35, 44, 53, 62].map((y) => (
            <circle
              key={`${x}-${y}`}
              cx={x}
              cy={y}
              r="0.85"
              fill="currentColor"
              opacity="0.18"
            />
          )),
        )}

        {/* Orthogonal circuit branches from official logo */}
        <path
          d="M14 11.5V6H26.5M19 23.5H8.5M31 35.5H23V46M37.5 50H29"
          stroke="currentColor"
          strokeOpacity="0.28"
          strokeWidth="1.15"
        />
        <circle cx="26.5" cy="6" r="1.4" fill="currentColor" fillOpacity="0.32" />
        <circle cx="8.5" cy="23.5" r="1.4" fill="currentColor" fillOpacity="0.32" />
        <circle cx="23" cy="46" r="1.4" fill="currentColor" fillOpacity="0.32" />
        <circle cx="29" cy="50" r="1.4" fill="currentColor" fillOpacity="0.32" />

        {/* Dotted connectors to Hoang Sa & Truong Sa */}
        <path
          d="M31 35.5L46 28.5M37.5 50L47 56.5"
          stroke="currentColor"
          strokeOpacity="0.3"
          strokeWidth="1"
          strokeDasharray="1.6 2"
        />

        {/* Main Vietnam S-Tensor Backbone */}
        <path
          d="M43 13.5C35 7.5 15 7 12.8 13.8C10.5 20.8 25 26.5 31 35.5C37 44.5 40.5 51.5 33 55.5C26 59 17.5 59.5 13.5 63"
          stroke="url(#official_stensor_s)"
          strokeWidth="4.6"
          strokeLinecap="round"
        />

        {/* Hanoi Golden Star inside the northern bowl */}
        <path
          d="M27.2 13.8L28.2 16L30.6 16.3L28.8 17.9L29.3 20.2L27.2 19L25.1 20.2L25.6 17.9L23.8 16.3L26.2 16L27.2 13.8Z"
          fill="#FFC933"
        />

        {/* Hoang Sa (3 cyan dots) */}
        <circle cx="47.2" cy="28" r="2" fill="#25E0C4" />
        <circle cx="50.8" cy="26" r="1.1" fill="#25E0C4" />
        <circle cx="50.6" cy="30.2" r="1.1" fill="#25E0C4" />

        {/* Truong Sa (4 blue dots) */}
        <circle cx="48.2" cy="56.5" r="2" fill="#3B82F6" />
        <circle cx="52" cy="58" r="1.15" fill="#3B82F6" />
        <circle cx="46.2" cy="60.2" r="1.1" fill="#3B82F6" />
        <circle cx="50.2" cy="61.2" r="1" fill="#3B82F6" />

        {/* 7 Hollow Circuit Nodes on the S-curve */}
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
            <stop offset="0.36" stopColor="#8EE068" />
            <stop offset="0.66" stopColor="#25D5C4" />
            <stop offset="1" stopColor="#356AE6" />
          </linearGradient>
        </defs>
      </svg>

      <span className="flex flex-col leading-none">
        <span className={`${wordSize} font-extrabold tracking-[0.04em]`}>
          <span className="text-[#FFC933]">S</span>
          <span className="text-[var(--ink-primary)]">TENSOR</span>
        </span>
        {showSubline && (
          <span className="mt-1 font-mono text-[8.5px] font-medium tracking-[0.3em] text-[var(--ink-muted)]">
            VIETNAM · AI · TENSOR
          </span>
        )}
      </span>
    </span>
  );
}
