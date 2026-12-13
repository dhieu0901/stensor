import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Lang, SiteDictionary, ThemeMode } from '../data/siteContent';
import { StensorLogo } from './StensorLogo';
import {
  IconArrowUpRight,
  IconChevronDown,
  IconClose,
  IconMenu,
  IconMoon,
  IconSun,
  IconTick,
} from './Icons';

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
    const onScroll = () => setScrolled(window.scrollY > 20);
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
    { href: '#news', label: t.news },
    { href: '#studio', label: t.studio },
  ];

  const languages: { code: Lang; label: string }[] = [
    { code: 'vi', label: 'Tiếng Việt' },
    { code: 'en', label: 'English' },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'border-b border-[var(--line-subtle)] bg-[var(--bg-canvas)]'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1360px] items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#top"
          className="inline-flex min-h-11 shrink-0 items-center"
          aria-label="Stensor trang chủ"
        >
          <StensorLogo size="sm" showSubline />
        </a>

        <nav aria-label="Điều hướng chính" className="hidden lg:flex lg:items-center lg:gap-1">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-10 items-center whitespace-nowrap rounded-md px-3.5 text-[14px] font-medium text-[var(--ink-secondary)] transition-colors duration-150 hover:bg-[var(--bg-surface)] hover:text-[var(--ink-primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2.5 sm:flex">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? t.themeLightLabel : t.themeDarkLabel}
            title={theme === 'dark' ? t.themeLightLabel : t.themeDarkLabel}
            className="tactile-press inline-flex size-10 items-center justify-center rounded-lg border border-[var(--line-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--line-strong)]"
          >
            {theme === 'dark' ? (
              <IconSun className="size-[17px] text-[#FFC933]" aria-hidden="true" />
            ) : (
              <IconMoon className="size-[17px] text-[var(--ink-primary)]" aria-hidden="true" />
            )}
          </button>

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              aria-expanded={langMenuOpen}
              aria-haspopup="listbox"
              aria-label="Chọn ngôn ngữ hiển thị"
              className="tactile-press inline-flex h-10 items-center gap-2 rounded-lg border border-[var(--line-subtle)] bg-[var(--bg-surface)] px-3.5 text-[13px] font-medium text-[var(--ink-primary)] hover:border-[var(--line-strong)]"
            >
              <span>{t.langName}</span>
              <IconChevronDown
                className={`size-3.5 text-[var(--ink-muted)] transition-transform duration-150 ${
                  langMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {langMenuOpen && (
                <motion.div
                  role="listbox"
                  aria-label="Ngôn ngữ"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.14, ease: 'easeOut' }}
                  className="absolute right-0 mt-2 w-40 overflow-hidden rounded-lg border border-[var(--line-strong)] bg-[var(--bg-surface)] p-1 shadow-lg"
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
                        className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-[13px] transition-colors ${
                          active
                            ? 'bg-[var(--bg-surface-2)] font-semibold text-[var(--ink-primary)]'
                            : 'font-medium text-[var(--ink-secondary)] hover:bg-[var(--bg-surface-2)] hover:text-[var(--ink-primary)]'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {active && (
                          <IconTick
                            className="size-3.5 text-[var(--brand-blue)]"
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
            className="tactile-press inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[var(--cta-bg)] px-4 text-[13px] font-semibold text-[var(--cta-ink)] hover:opacity-90"
          >
            <span>{t.contact}</span>
            <IconArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="flex items-center gap-2 sm:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? t.themeLightLabel : t.themeDarkLabel}
            className="inline-flex size-10 items-center justify-center rounded-lg border border-[var(--line-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)]"
          >
            {theme === 'dark' ? (
              <IconSun className="size-[17px] text-[#FFC933]" aria-hidden="true" />
            ) : (
              <IconMoon className="size-[17px]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
            className="inline-flex size-10 items-center justify-center rounded-lg border border-[var(--line-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)]"
          >
            {mobileOpen ? (
              <IconClose className="size-5" aria-hidden="true" />
            ) : (
              <IconMenu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="border-t border-[var(--line-subtle)] bg-[var(--bg-canvas)] px-5 py-5 lg:hidden"
          >
            <nav aria-label="Điều hướng di động" className="flex flex-col gap-1">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-3 py-2.5 text-base font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-surface)]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--line-subtle)] pt-4">
              <div className="relative">
                <label htmlFor="mobile-lang-select" className="sr-only">
                  Ngôn ngữ
                </label>
                <select
                  id="mobile-lang-select"
                  value={lang}
                  onChange={(e) => {
                    onChangeLang(e.target.value as Lang);
                    setMobileOpen(false);
                  }}
                  className="h-10 rounded-lg border border-[var(--line-strong)] bg-[var(--bg-surface)] px-3 text-xs font-semibold text-[var(--ink-primary)]"
                >
                  {languages.map((opt) => (
                    <option key={opt.code} value={opt.code}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[var(--cta-bg)] px-4 text-xs font-semibold text-[var(--cta-ink)]"
              >
                <span>{t.contact}</span>
                <IconArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
