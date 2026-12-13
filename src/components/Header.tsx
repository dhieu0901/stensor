import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Globe,
  ChevronDown,
  Check,
  Sun,
  Moon,
  Menu,
  X,
  ArrowUpRight,
} from 'lucide-react';
import type { Lang, SiteDictionary, ThemeMode } from '../data/siteContent';
import { StensorLogo } from './StensorLogo';

interface HeaderProps {
  lang: Lang;
  onChangeLang: (next: Lang) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  t: SiteDictionary['nav'];
}

export function Header({
  lang,
  onChangeLang,
  theme,
  onToggleTheme,
  t,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setLangMenuOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const navLinks = [
    { href: '#story', label: t.story },
    { href: '#solutions', label: t.solutions },
    { href: '#capabilities', label: t.capabilities },
    { href: '#workflow', label: t.workflow },
    { href: '#studio', label: t.studio },
  ];

  const languages: { code: Lang; label: string; tag: string }[] = [
    { code: 'vi', label: 'Tiếng Việt', tag: 'VN' },
    { code: 'en', label: 'English', tag: 'EN' },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-250 ${
        scrolled || mobileOpen
          ? 'border-b border-[var(--line-subtle)] bg-[var(--bg-glass)] backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#top"
          className="inline-flex min-h-11 shrink-0 items-center"
          aria-label="STENSOR trang chủ"
        >
          <StensorLogo size="sm" showSubline />
        </a>

        <nav aria-label="Điều hướng chính" className="hidden lg:flex lg:items-center lg:gap-1">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-10 items-center whitespace-nowrap rounded-lg px-3.5 text-[13.5px] font-medium text-[var(--ink-secondary)] transition-colors duration-150 hover:bg-[var(--bg-surface)] hover:text-[var(--ink-primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Enterprise Controls: Theme Toggle + Globe Dropdown Language Selector + CTA */}
        <div className="hidden shrink-0 items-center gap-2.5 sm:flex">
          {/* Dark / Light Mode Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? t.themeLightLabel : t.themeDarkLabel}
            title={theme === 'dark' ? t.themeLightLabel : t.themeDarkLabel}
            className="tactile-press inline-flex size-10 items-center justify-center rounded-full border border-[var(--line-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--line-strong)]"
          >
            {theme === 'dark' ? (
              <Sun className="size-4 text-[#FFC933]" strokeWidth={1.9} aria-hidden="true" />
            ) : (
              <Moon className="size-4 text-[#12161F]" strokeWidth={1.9} aria-hidden="true" />
            )}
          </button>

          {/* Enterprise Globe Language Dropdown (FSoft / Viettel / NVIDIA pattern) */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              aria-expanded={langMenuOpen}
              aria-haspopup="listbox"
              aria-label="Chọn ngôn ngữ hiển thị"
              className="tactile-press inline-flex h-10 items-center gap-2 rounded-full border border-[var(--line-subtle)] bg-[var(--bg-surface)] px-3.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--line-strong)]"
            >
              <Globe className="size-3.5 text-[var(--brand-teal)]" strokeWidth={1.9} aria-hidden="true" />
              <span>{t.langName}</span>
              <ChevronDown
                className={`size-3.5 text-[var(--ink-muted)] transition-transform duration-150 ${
                  langMenuOpen ? 'rotate-180' : ''
                }`}
                strokeWidth={2}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {langMenuOpen && (
                <motion.div
                  role="listbox"
                  aria-label="Ngôn ngữ"
                  initial={{ opacity: 0, scale: 0.96, y: -4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -4 }}
                  transition={{ duration: 0.14, ease: 'easeOut' }}
                  style={{ transformOrigin: 'top right' }}
                  className="absolute right-0 mt-2 w-44 overflow-hidden rounded-xl border border-[var(--line-strong)] bg-[var(--bg-surface)] p-1.5 shadow-xl"
                >
                  {languages.map((opt) => {
                    const active = lang === opt.code;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        role="option"
                        aria-selected={active}
                        onClick={() => {
                          onChangeLang(opt.code);
                          setLangMenuOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${
                          active
                            ? 'bg-[var(--bg-surface-2)] font-semibold text-[var(--ink-primary)]'
                            : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-surface-2)] hover:text-[var(--ink-primary)]'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="font-mono text-[10px] text-[var(--ink-muted)]">
                            {opt.tag}
                          </span>
                          <span>{opt.label}</span>
                        </span>
                        {active && (
                          <Check
                            className="size-3.5 text-[var(--brand-teal)]"
                            strokeWidth={2.2}
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a
            href="#contact"
            className="tactile-press inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--cta-bg)] px-4 text-xs font-bold text-[var(--cta-ink)] hover:opacity-90"
          >
            <span>{t.contact}</span>
            <ArrowUpRight className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 sm:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? t.themeLightLabel : t.themeDarkLabel}
            className="inline-flex size-10 items-center justify-center rounded-full border border-[var(--line-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)]"
          >
            {theme === 'dark' ? (
              <Sun className="size-4 text-[#FFC933]" aria-hidden="true" />
            ) : (
              <Moon className="size-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
            className="inline-flex size-10 items-center justify-center rounded-full border border-[var(--line-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)]"
          >
            {mobileOpen ? (
              <X className="size-5" strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Menu className="size-5" strokeWidth={1.8} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="border-t border-[var(--line-subtle)] bg-[var(--bg-canvas)] px-5 py-5 lg:hidden"
          >
            <nav aria-label="Điều hướng di động" className="flex flex-col gap-1">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-base font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-surface)]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--line-subtle)] pt-4">
              <div className="flex items-center gap-2">
                {languages.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => {
                      onChangeLang(opt.code);
                      setMobileOpen(false);
                    }}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                      lang === opt.code
                        ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)]'
                        : 'border border-[var(--line-subtle)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-10 items-center gap-1 rounded-full bg-[var(--cta-bg)] px-4 text-xs font-bold text-[var(--cta-ink)]"
              >
                <span>{t.contact}</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
