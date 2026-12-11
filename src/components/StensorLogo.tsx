interface StensorLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export function StensorLogo({ variant = 'light', className = '' }: StensorLogoProps) {
  const isDarkSurface = variant === 'dark';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <img
        src="./assets/stensor-avatar.jpg"
        alt="Biểu trưng chữ S Việt Nam của Stensor AI"
        width={36}
        height={36}
        className={`size-9 shrink-0 aspect-square rounded-[10px] object-cover ${
          isDarkSurface
            ? 'ring-1 ring-white/15'
            : 'ring-1 ring-[#14131A]/12'
        }`}
      />
      <span className="flex items-center gap-1.5 whitespace-nowrap leading-none">
        <span
          className={`whitespace-nowrap text-[17px] font-bold tracking-tight ${
            isDarkSurface ? 'text-[#F7F6F2]' : 'text-[#14131A]'
          }`}
        >
          <span className={isDarkSurface ? 'text-[#F9C835]' : 'text-[#14131A]'}>S</span>
          <span className="text-[#16B8A6]">-</span>
          TENSOR
        </span>
        <span
          className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] font-semibold ${
            isDarkSurface
              ? 'bg-white/10 text-[#C6F135]'
              : 'bg-[#14131A] text-[#F7F6F2]'
          }`}
        >
          AI
        </span>
      </span>
    </span>
  );
}
