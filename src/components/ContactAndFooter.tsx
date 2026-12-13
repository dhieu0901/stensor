import { useState, type FormEvent } from 'react';
import {
  STENSOR_CONTACT,
  type Lang,
  type PillarId,
  type SiteDictionary,
} from '../data/siteContent';
import { StensorLogo } from './StensorLogo';
import { IconArrowUpRight, IconCopy, IconTick } from './Icons';

interface ContactAndFooterProps {
  lang: Lang;
  t: SiteDictionary['contact'];
  footer: SiteDictionary['footer'];
  nav: SiteDictionary['nav'];
  pillars: SiteDictionary['solutions']['items'];
  selectedPillar: PillarId | 'general';
  onChangePillar: (id: PillarId | 'general') => void;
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
    `[Stensor] ${company.trim() || name.trim()} - ${selectedBranchTitle}`,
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
    'mt-2 min-h-12 w-full rounded-lg border border-[var(--line-subtle)] bg-[var(--bg-surface)] px-4 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--brand-blue)]';

  return (
    <>
      <section id="contact" className="bg-[var(--bg-canvas)] py-24 sm:py-32">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-[var(--brand-gold)]">
                {t.lead}
              </p>
              <h2 className="mt-2.5 text-balance text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[var(--ink-primary)] sm:text-4xl lg:text-[42px]">
                {t.title}
              </h2>
              <p className="mt-4 max-w-[46ch] text-pretty text-base leading-relaxed text-[var(--ink-secondary)]">
                {t.subtitle}
              </p>

              <div className="mt-8">
                <p className="text-xs font-semibold text-[var(--ink-muted)]">
                  {t.quickChipsLabel}
                </p>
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
                      className="tactile-press rounded-lg border border-[var(--line-subtle)] bg-[var(--bg-alt)] px-3.5 py-2 text-left text-xs font-medium text-[var(--ink-secondary)] hover:border-[var(--line-strong)] hover:text-[var(--ink-primary)]"
                    >
                      {chip.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-10 space-y-2.5 border-t border-[var(--line-subtle)] pt-6 text-sm">
                <div>
                  <span className="text-[var(--ink-muted)]">Hotline: </span>
                  <a
                    href={STENSOR_CONTACT.phoneHref}
                    className="font-bold text-[var(--ink-primary)] underline decoration-[var(--line-strong)] underline-offset-4 hover:text-[var(--brand-blue)] tabular-nums"
                  >
                    {STENSOR_CONTACT.phoneDisplay}
                  </a>
                </div>
                <div>
                  <span className="text-[var(--ink-muted)]">Email: </span>
                  <a
                    href={`mailto:${STENSOR_CONTACT.email}`}
                    className="font-semibold text-[var(--brand-blue)] underline underline-offset-4"
                  >
                    {STENSOR_CONTACT.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              {!submitted ? (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5 rounded-xl border border-[var(--line-strong)] bg-[var(--bg-alt)] p-6 sm:p-8"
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
                        <p role="alert" className="mt-1.5 text-xs font-medium text-[var(--signal-danger)]">
                          {errors.name}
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
                        <p role="alert" className="mt-1.5 text-xs font-medium text-[var(--signal-danger)]">
                          {errors.email}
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
                      className="mt-2 w-full rounded-lg border border-[var(--line-subtle)] bg-[var(--bg-surface)] p-4 text-sm leading-relaxed text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--brand-blue)]"
                    />
                    {errors.message && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[var(--signal-danger)]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="tactile-press inline-flex min-h-12 items-center gap-2 rounded-lg bg-[var(--cta-bg)] px-7 py-3.5 text-sm font-bold text-[var(--cta-ink)] hover:opacity-90"
                  >
                    <span>{t.submitBtn}</span>
                    <IconArrowUpRight className="size-4" aria-hidden="true" />
                  </button>
                </form>
              ) : (
                <div className="space-y-5 rounded-xl border border-[var(--line-strong)] bg-[var(--bg-surface)] p-6 sm:p-8">
                  <p className="text-lg font-bold text-[var(--brand-blue)]">{t.readyTitle}</p>
                  <p className="text-pretty text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {t.readyBody}
                  </p>

                  <pre className="overflow-x-auto rounded-lg border border-[var(--line-subtle)] bg-[var(--bg-alt)] p-4 text-xs leading-relaxed whitespace-pre-wrap text-[var(--ink-primary)]">
                    {compiledBrief}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={mailtoHref}
                      className="tactile-press inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--cta-bg)] px-5 text-xs font-bold text-[var(--cta-ink)]"
                    >
                      <span>{t.openMailBtn}</span>
                      <IconArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="tactile-press inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--line-strong)] px-4 text-xs font-semibold text-[var(--ink-primary)]"
                    >
                      {copied ? (
                        <IconTick className="size-3.5 text-[var(--brand-blue)]" aria-hidden="true" />
                      ) : (
                        <IconCopy className="size-3.5" aria-hidden="true" />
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
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[var(--line-subtle)] bg-[var(--bg-alt)] pt-16 pb-10">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <StensorLogo size="md" showSubline />
              <p className="font-editorial mt-4 text-xl italic text-[var(--ink-primary)]">
                {footer.motto}
              </p>
              <p className="mt-2 max-w-sm text-xs leading-relaxed text-[var(--ink-muted)]">
                {lang === 'vi' ? STENSOR_CONTACT.addressVi : STENSOR_CONTACT.addressEn}
              </p>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-xs font-bold text-[var(--ink-primary)]">
                {footer.companyCol}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[var(--ink-secondary)]">
                <li>
                  <a href="#story" className="hover:text-[var(--ink-primary)]">
                    {nav.story}
                  </a>
                </li>
                <li>
                  <a href="#news" className="hover:text-[var(--ink-primary)]">
                    {nav.news}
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
              <h3 className="text-xs font-bold text-[var(--ink-primary)]">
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
              <h3 className="text-xs font-bold text-[var(--ink-primary)]">
                {footer.connectCol}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[var(--ink-secondary)]">
                <li>
                  <a
                    href={STENSOR_CONTACT.phoneHref}
                    className="font-medium hover:text-[var(--ink-primary)] tabular-nums"
                  >
                    {STENSOR_CONTACT.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${STENSOR_CONTACT.email}`}
                    className="text-xs font-medium hover:text-[var(--ink-primary)]"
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
                    <IconArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line-subtle)] pt-6 text-xs text-[var(--ink-muted)]">
            <span>{footer.copyright}</span>
            <span>{STENSOR_CONTACT.companyLegal}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
