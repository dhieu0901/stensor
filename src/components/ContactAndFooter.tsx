import { useState, type FormEvent } from 'react';
import {
  Copy,
  Check,
  ArrowRight,
  ArrowUpRight,
  AlertCircle,
  Shuffle,
} from 'lucide-react';
import {
  STENSOR_CONTACT,
  type Lang,
  type PillarId,
  type SiteDictionary,
} from '../data/siteContent';
import { StensorLogo } from './StensorLogo';
import { Reveal } from './Reveal';

interface ContactAndFooterProps {
  lang: Lang;
  t: SiteDictionary['contact'];
  footer: SiteDictionary['footer'];
  nav: SiteDictionary['nav'];
  pillars: SiteDictionary['solutions']['items'];
  selectedPillar: PillarId | 'general';
  onChangePillar: (id: PillarId | 'general') => void;
  seed: number;
  onMutateSeed: () => void;
}

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactAndFooter({
  lang,
  t,
  footer,
  nav,
  pillars,
  selectedPillar,
  onChangePillar,
  seed,
  onMutateSeed,
}: ContactAndFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const selectedBranchTitle =
    selectedPillar === 'general'
      ? t.generalOption
      : pillars.find((p) => p.id === selectedPillar)?.title ?? t.generalOption;

  const compiledBrief = [
    `${t.nameLabel}: ${name.trim()}`,
    `${t.emailLabel}: ${email.trim()}`,
    company.trim() ? `${t.companyLabel}: ${company.trim()}` : null,
    phone.trim() ? `${t.phoneLabel}: ${phone.trim()}` : null,
    `${t.branchLabel}: ${selectedBranchTitle}`,
    `${t.messageLabel}\n${message.trim()}`,
  ]
    .filter(Boolean)
    .join('\n');

  const mailtoHref = `mailto:${STENSOR_CONTACT.email}?subject=${encodeURIComponent(
    `[STENSOR] ${company.trim() || name.trim()} - ${selectedBranchTitle}`,
  )}&body=${encodeURIComponent(compiledBrief)}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FieldErrors = {};
    if (!name.trim()) nextErrors.name = t.validationMsg;
    if (!email.trim()) nextErrors.email = t.validationMsg;
    if (!message.trim()) nextErrors.message = t.validationMsg;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(compiledBrief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const inputClass =
    'mt-2 min-h-12 w-full rounded-xl border border-[var(--line-subtle)] bg-[var(--bg-surface)] px-4 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--brand-teal)]';

  return (
    <>
      <section id="contact" className="bg-[var(--bg-canvas)] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 xl:pr-20 2xl:pr-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="font-mono text-xs font-semibold tracking-[0.24em] uppercase text-[var(--brand-teal)]">
                {t.eyebrow}
              </p>
              <h2 className="mt-3 text-balance text-3xl font-bold leading-[1.12] tracking-tight text-[var(--ink-primary)] sm:text-4xl lg:text-[44px]">
                {t.title}
              </h2>
              <p className="mt-4 max-w-[46ch] text-pretty text-base leading-relaxed text-[var(--ink-secondary)]">
                {t.subtitle}
              </p>

              {/* Quick-fill scenario chips */}
              <div className="mt-8">
                <div className="font-hand text-base text-[var(--note-ink)]">
                  * {t.quickChipsLabel}
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {t.quickChips.map((chip) => (
                    <button
                      key={chip.label}
                      type="button"
                      onClick={() => {
                        onChangePillar(chip.branch);
                        setMessage(chip.text);
                        setSubmitted(false);
                        if (errors.message) {
                          setErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      className="tactile-press rounded-full border border-[var(--line-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-left text-xs font-medium text-[var(--ink-secondary)] hover:border-[var(--line-strong)] hover:text-[var(--ink-primary)]"
                    >
                      + {chip.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-10 space-y-2.5 border-t border-[var(--line-subtle)] pt-6 text-sm">
                <div>
                  <span className="text-[var(--ink-muted)]">Hotline: </span>
                  <a
                    href={STENSOR_CONTACT.phoneHref}
                    className="font-mono font-bold text-[var(--ink-primary)] underline decoration-[var(--line-strong)] underline-offset-4 hover:text-[var(--brand-teal)] tabular-nums"
                  >
                    {STENSOR_CONTACT.phoneDisplay}
                  </a>
                </div>
                <div>
                  <span className="text-[var(--ink-muted)]">Email: </span>
                  <a
                    href={`mailto:${STENSOR_CONTACT.email}`}
                    className="font-mono font-semibold text-[var(--brand-teal)] underline underline-offset-4"
                  >
                    {STENSOR_CONTACT.email}
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.06} className="lg:col-span-7">
              {!submitted ? (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5 rounded-3xl border border-[var(--line-subtle)] bg-[var(--bg-alt)] p-6 sm:p-8"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[var(--ink-primary)]"
                      >
                        {t.nameLabel} *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder={t.namePlaceholder}
                        aria-invalid={Boolean(errors.name)}
                        className={inputClass}
                      />
                      {errors.name && (
                        <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E04F33]">
                          <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[var(--ink-primary)]"
                      >
                        {t.emailLabel} *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder={t.emailPlaceholder}
                        aria-invalid={Boolean(errors.email)}
                        className={inputClass}
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E04F33]">
                          <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-xs font-semibold text-[var(--ink-primary)]"
                      >
                        {t.companyLabel}
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        autoComplete="organization"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder={t.companyPlaceholder}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold text-[var(--ink-primary)]"
                      >
                        {t.phoneLabel}
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.phonePlaceholder}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-branch"
                      className="block text-xs font-semibold text-[var(--ink-primary)]"
                    >
                      {t.branchLabel}
                    </label>
                    <select
                      id="contact-branch"
                      value={selectedPillar}
                      onChange={(e) =>
                        onChangePillar(e.target.value as PillarId | 'general')
                      }
                      className={inputClass}
                    >
                      {pillars.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.title}
                        </option>
                      ))}
                      <option value="general">{t.generalOption}</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[var(--ink-primary)]"
                    >
                      {t.messageLabel} *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder={t.messagePlaceholder}
                      aria-invalid={Boolean(errors.message)}
                      className="mt-2 w-full rounded-xl border border-[var(--line-subtle)] bg-[var(--bg-surface)] p-4 text-sm leading-relaxed text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--brand-teal)]"
                    />
                    {errors.message && (
                      <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E04F33]">
                        <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="tactile-press inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[var(--cta-bg)] px-8 py-3.5 text-sm font-bold text-[var(--cta-ink)] hover:opacity-92"
                  >
                    <span>{t.submitBtn}</span>
                    <ArrowRight className="size-4" strokeWidth={2} aria-hidden="true" />
                  </button>
                </form>
              ) : (
                <div className="space-y-5 rounded-3xl border border-[var(--line-strong)] bg-[var(--bg-surface)] p-6 sm:p-8">
                  <p className="text-lg font-bold text-[var(--brand-teal)]">{t.readyTitle}</p>
                  <p className="text-pretty text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {t.readyBody}
                  </p>

                  <pre className="overflow-x-auto rounded-xl border border-[var(--line-subtle)] bg-[var(--bg-alt)] p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-[var(--ink-primary)]">
                    {compiledBrief}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={mailtoHref}
                      className="tactile-press inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--cta-bg)] px-6 text-xs font-bold text-[var(--cta-ink)]"
                    >
                      <span>{t.openMailBtn}</span>
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="tactile-press inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--line-strong)] px-5 text-xs font-semibold text-[var(--ink-primary)]"
                    >
                      {copied ? (
                        <Check className="size-4 text-[var(--brand-teal)]" aria-hidden="true" />
                      ) : (
                        <Copy className="size-4" aria-hidden="true" />
                      )}
                      <span>{copied ? t.copiedBtn : t.copyBtn}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-3 text-xs font-semibold text-[var(--ink-muted)] underline underline-offset-4 hover:text-[var(--ink-primary)]"
                    >
                      {t.editBtn}
                    </button>
                  </div>
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Footer with Generative Sketch Counter & Oversized STENSOR Wordmark */}
      <footer className="overflow-hidden border-t border-[var(--line-subtle)] bg-[var(--bg-alt)] pt-16 pb-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 xl:pr-20 2xl:pr-8">
          <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <StensorLogo size="md" showSubline />
              <p className="font-serif-editorial mt-4 text-xl italic text-[var(--ink-primary)]">
                {footer.motto}
              </p>
              <p className="mt-2 max-w-sm text-xs leading-relaxed text-[var(--ink-muted)]">
                {lang === 'vi' ? STENSOR_CONTACT.addressVi : STENSOR_CONTACT.addressEn}
              </p>

              <div className="mt-5 flex items-center gap-3">
                <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                  {footer.seedPrefix} #{seed}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onMutateSeed();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="tactile-press inline-flex items-center gap-1.5 rounded-full border border-[var(--line-subtle)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--ink-primary)] hover:border-[var(--line-strong)]"
                >
                  <Shuffle className="size-3 text-[var(--brand-gold)]" aria-hidden="true" />
                  <span>{footer.redrawBtn}</span>
                </button>
              </div>
            </div>

            <div className="md:col-span-2">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--ink-primary)]">
                {footer.companyCol}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[var(--ink-secondary)]">
                <li>
                  <a href="#story" className="hover:text-[var(--ink-primary)]">
                    {nav.story}
                  </a>
                </li>
                <li>
                  <a href="#workflow" className="hover:text-[var(--ink-primary)]">
                    {nav.workflow}
                  </a>
                </li>
                <li>
                  <a href="#studio" className="hover:text-[var(--ink-primary)]">
                    {nav.studio}
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--ink-primary)]">
                {footer.solutionsCol}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[var(--ink-secondary)]">
                {pillars.map((p) => (
                  <li key={p.id}>
                    <a
                      href="#solutions"
                      onClick={() => onChangePillar(p.id)}
                      className="hover:text-[var(--ink-primary)]"
                    >
                      {p.title}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#capabilities" className="hover:text-[var(--ink-primary)]">
                    {nav.capabilities}
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--ink-primary)]">
                {footer.connectCol}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[var(--ink-secondary)]">
                <li>
                  <a
                    href={STENSOR_CONTACT.phoneHref}
                    className="font-mono hover:text-[var(--ink-primary)] tabular-nums"
                  >
                    {STENSOR_CONTACT.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${STENSOR_CONTACT.email}`}
                    className="font-mono text-xs hover:text-[var(--ink-primary)]"
                  >
                    {STENSOR_CONTACT.email}
                  </a>
                </li>
                <li>
                  <a
                    href={STENSOR_CONTACT.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 whitespace-nowrap hover:text-[var(--ink-primary)]"
                  >
                    <span>Facebook Stensor</span>
                    <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Monumental Studio Wordmark Strip */}
          <div
            aria-hidden="true"
            className="select-none border-t border-[var(--line-subtle)] pt-6 text-center text-[clamp(48px,11vw,148px)] font-extrabold leading-[0.88] tracking-[0.06em] opacity-90"
          >
            <span className="stensor-s-gradient-text">STENSOR</span>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
            <span>{footer.copyright}</span>
            <span className="font-mono tracking-widest">VIETNAM · AI · TENSOR</span>
          </div>
        </div>
      </footer>
    </>
  );
}
