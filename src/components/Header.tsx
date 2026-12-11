import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import type { Lang, SiteDictionary } from '../data/siteContent';
import { StensorLogo } from './StensorLogo';

interface HeaderProps {
  lang: Lang;
  onToggleLang: (next: Lang) => void;
  t: SiteDictionary['nav'];
}

const SECTION_IDS = ['story', 'solutions', 'capabilities', 'news', 'offices', 'careers'];

export function Header({ lang, onToggleLang, t }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: 0.05 },
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navItems = [
    { id: 'story', href: '#story', label: t.story },
    { id: 'solutions', href: '#solutions', label: t.solutions },
    { id: 'capabilities', href: '#capabilities', label: t.capabilities },
    { id: 'news', href: '#news', label: t.news },
    { id: 'offices', href: '#offices', label: t.offices },
    { id: 'careers', href: '#careers', label: t.careers },
  ];

  const isOnDarkHero = !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-30 transition-colors duration-200 ease-out ${
        isOnDarkHero
          ? 'border-b border-white/8 bg-[#070B18]/75 backdrop-blur-md'
          : 'border-b border-[#DFDDD2] bg-[#F5F4EE]/92 shadow-[0_1px_3px_rgba(18,19,26,0.05)] backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#top"
          onClick={() => setActiveSection('')}
          className="inline-flex min-h-11 shrink-0 items-center rounded-lg pr-2"
          aria-label="Stensor AI trang chủ"
        >
          <StensorLogo variant={isOnDarkHero ? 'dark' : 'light'} />
        </a>

        <nav aria-label="Điều hướng chính" className="hidden lg:flex lg:items-center lg:gap-0.5">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative inline-flex min-h-10 items-center whitespace-nowrap rounded-lg px-3 text-sm font-medium transition-colors duration-150 ${
                  isOnDarkHero
                    ? isActive
                      ? 'text-white'
                      : 'text-[#B5BED4] hover:text-white'
                    : isActive
                      ? 'text-[#12131A]'
                      : 'text-[#464856] hover:text-[#12131A]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="header-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className={`absolute inset-0 -z-10 rounded-lg ${
                      isOnDarkHero ? 'bg-white/10' : 'bg-[#E7E4D8]'
                    }`}
                  />
                )}
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 sm:flex">
          <div
            role="group"
            aria-label="Chọn ngôn ngữ"
            className={`relative inline-flex h-10 items-center rounded-lg border p-1 ${
              isOnDarkHero
                ? 'border-white/14 bg-[#0E1428]'
                : 'border-[#DFDDD2] bg-white'
            }`}
          >
            {(['vi', 'en'] as const).map((code) => {
              const selected = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onToggleLang(code)}
                  aria-pressed={selected}
                  className={`relative z-10 h-8 min-w-10 rounded-md px-2.5 font-mono text-xs font-semibold transition-colors duration-150 ${
                    selected
                      ? isOnDarkHero
                        ? 'text-[#070B18]'
                        : 'text-[#F6F7FB]'
                      : isOnDarkHero
                        ? 'text-[#A7B0C6] hover:text-white'
                        : 'text-[#464856] hover:text-[#12131A]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="header-lang-pill"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className={`absolute inset-0 -z-10 rounded-md ${
                        isOnDarkHero ? 'bg-[#F8C630]' : 'bg-[#12131A]'
                      }`}
                    />
                  )}
                  {code.toUpperCase()}
                </button>
              );
            })}
          </div>

          <a
            href="#contact"
            className={`btn-tactile inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap rounded-xl px-4 text-sm font-semibold ${
              isOnDarkHero
                ? 'bg-[#F6F7FB] text-[#070B18] hover:bg-white'
                : 'bg-[#12131A] text-[#F6F7FB] hover:bg-[#252736]'
            }`}
          >
            <span>{t.contact}</span>
            <ArrowUpRight className="size-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          </a>
        </div>

        <div className="flex items-center gap-2 sm:hidden">
          <button
            type="button"
            onClick={() => onToggleLang(lang === 'vi' ? 'en' : 'vi')}
            aria-label={lang === 'vi' ? 'Switch to English' : 'Chuyển sang tiếng Việt'}
            className={`inline-flex size-11 items-center justify-center rounded-lg border font-mono text-xs font-semibold ${
              isOnDarkHero
                ? 'border-white/15 bg-[#0E1428] text-white'
                : 'border-[#DFDDD2] bg-white text-[#12131A]'
            }`}
          >
            {lang.toUpperCase()}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            className={`inline-flex size-11 items-center justify-center rounded-lg border ${
              isOnDarkHero
                ? 'border-white/15 bg-[#0E1428] text-white'
                : 'border-[#DFDDD2] bg-white text-[#12131A]'
            }`}
          >
            {mobileOpen ? (
              <X className="size-5" strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Menu className="size-5" strokeWidth={1.8} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="border-t border-[#DFDDD2] bg-[#F5F4EE] px-5 py-4 lg:hidden"
          >
            <nav aria-label="Điều hướng di động" className="flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-11 items-center rounded-lg px-3 text-base font-medium text-[#12131A] hover:bg-[#ECEAE1]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-4 border-t border-[#DFDDD2] pt-3">
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="btn-tactile inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl bg-[#12131A] px-4 text-sm font-semibold text-[#F6F7FB]"
              >
                <span>{t.contact}</span>
                <ArrowUpRight className="size-4" strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
