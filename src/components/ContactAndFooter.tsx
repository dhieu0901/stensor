import { useState, type FormEvent } from 'react';
import {
  Phone,
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  AlertCircle,
} from 'lucide-react';
import {
  STENSOR_CONTACT,
  type Lang,
  type PillarId,
  type SiteDictionary,
} from '../data/siteContent';
import { StensorLogo } from './StensorLogo';

interface ContactAndFooterProps {
  lang: Lang;
  t: SiteDictionary['contactSection'];
  footer: SiteDictionary['footer'];
  nav: SiteDictionary['nav'];
  pillars: SiteDictionary['pillarsSection']['items'];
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
    `[Stensor AI] ${company.trim() || name.trim()} - ${selectedBranchTitle}`,
  )}&body=${encodeURIComponent(compiledBrief)}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FieldErrors = {};
    if (!name.trim()) nextErrors.name = t.validationRequired;
    if (!email.trim()) nextErrors.email = t.validationRequired;
    if (!message.trim()) nextErrors.message = t.validationRequired;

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

  return (
    <>
      <section id="contact" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#5733EC]">{t.eyebrow}</p>
              <h2 className="mt-2 text-balance text-3xl font-bold leading-[1.15] tracking-tight text-[#14131A] sm:text-4xl">
                {t.title}
              </h2>
              <p className="mt-4 text-pretty text-base leading-relaxed text-[#484654]">
                {t.subtitle}
              </p>

              <div className="mt-8 space-y-3 rounded-2xl border border-[#DFDDD3] bg-[#F6F5F0] p-5">
                <a
                  href={STENSOR_CONTACT.phoneHref}
                  className="flex min-h-11 items-center gap-2.5 rounded-xl border border-[#DFDDD3] bg-white px-4 font-mono text-sm font-bold text-[#14131A] hover:border-[#14131A] tabular-nums"
                >
                  <Phone className="size-4 text-[#5733EC]" strokeWidth={1.8} aria-hidden="true" />
                  <span>{STENSOR_CONTACT.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${STENSOR_CONTACT.email}`}
                  className="flex min-h-11 items-center gap-2.5 rounded-xl border border-[#DFDDD3] bg-white px-4 font-mono text-xs font-semibold text-[#14131A] hover:border-[#14131A]"
                >
                  <Mail className="size-4 text-[#5733EC]" strokeWidth={1.8} aria-hidden="true" />
                  <span>{STENSOR_CONTACT.email}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#14131A] bg-[#F6F5F0] p-2 shadow-[4px_4px_0_0_#14131A]">
                <div className="rounded-xl bg-white p-5 sm:p-7">
                  {!submitted ? (
                    <form onSubmit={handleSubmit} noValidate className="space-y-5">
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div className="flex flex-col">
                          <label
                            htmlFor="contact-name"
                            className="mb-1.5 block text-sm font-semibold text-[#14131A]"
                          >
                            {t.nameLabel} <span className="text-[#B91C1C]">*</span>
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
                            aria-describedby={errors.name ? 'err-contact-name' : undefined}
                            className="mt-auto min-h-11 w-full rounded-xl border border-[#DFDDD3] bg-[#FAF9F5] px-3.5 text-sm text-[#14131A] placeholder:text-[#686576] focus:border-[#5733EC] focus:bg-white"
                          />
                          {errors.name && (
                            <p
                              id="err-contact-name"
                              role="alert"
                              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]"
                            >
                              <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                              <span>{errors.name}</span>
                            </p>
                          )}
                        </div>

                        <div className="flex flex-col">
                          <label
                            htmlFor="contact-email"
                            className="mb-1.5 block text-sm font-semibold text-[#14131A]"
                          >
                            {t.emailLabel} <span className="text-[#B91C1C]">*</span>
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
                            aria-describedby={errors.email ? 'err-contact-email' : undefined}
                            className="mt-auto min-h-11 w-full rounded-xl border border-[#DFDDD3] bg-[#FAF9F5] px-3.5 text-sm text-[#14131A] placeholder:text-[#686576] focus:border-[#5733EC] focus:bg-white"
                          />
                          {errors.email && (
                            <p
                              id="err-contact-email"
                              role="alert"
                              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]"
                            >
                              <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                              <span>{errors.email}</span>
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div className="flex flex-col">
                          <label
                            htmlFor="contact-company"
                            className="mb-1.5 block text-sm font-semibold text-[#14131A]"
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
                            className="mt-auto min-h-11 w-full rounded-xl border border-[#DFDDD3] bg-[#FAF9F5] px-3.5 text-sm text-[#14131A] placeholder:text-[#686576] focus:border-[#5733EC] focus:bg-white"
                          />
                        </div>

                        <div className="flex flex-col">
                          <label
                            htmlFor="contact-phone"
                            className="mb-1.5 block text-sm font-semibold text-[#14131A]"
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
                            className="mt-auto min-h-11 w-full rounded-xl border border-[#DFDDD3] bg-[#FAF9F5] px-3.5 text-sm text-[#14131A] placeholder:text-[#686576] focus:border-[#5733EC] focus:bg-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-branch"
                          className="mb-1.5 block text-sm font-semibold text-[#14131A]"
                        >
                          {t.branchLabel}
                        </label>
                        <select
                          id="contact-branch"
                          value={selectedPillar}
                          onChange={(e) =>
                            onChangePillar(e.target.value as PillarId | 'general')
                          }
                          className="min-h-11 w-full rounded-xl border border-[#DFDDD3] bg-[#FAF9F5] px-3.5 text-sm font-medium text-[#14131A] focus:border-[#5733EC] focus:bg-white"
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
                          className="mb-1.5 block text-sm font-semibold text-[#14131A]"
                        >
                          {t.messageLabel} <span className="text-[#B91C1C]">*</span>
                        </label>
                        <textarea
                          id="contact-message"
                          rows={4}
                          value={message}
                          onChange={(e) => {
                            setMessage(e.target.value);
                            if (errors.message)
                              setErrors((prev) => ({ ...prev, message: undefined }));
                          }}
                          placeholder={t.messagePlaceholder}
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={errors.message ? 'err-contact-message' : undefined}
                          className="w-full rounded-xl border border-[#DFDDD3] bg-[#FAF9F5] p-3.5 text-sm leading-relaxed text-[#14131A] placeholder:text-[#686576] focus:border-[#5733EC] focus:bg-white"
                        />
                        {errors.message && (
                          <p
                            id="err-contact-message"
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]"
                          >
                            <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.message}</span>
                          </p>
                        )}
                      </div>

                      <button
                        type="submit"
                        className="btn-tactile inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#14131A] px-5 text-sm font-semibold text-[#F7F6F2] hover:bg-[#272433]"
                      >
                        <span>{t.submitCta}</span>
                      </button>
                    </form>
                  ) : (
                    <div className="space-y-4">
                      <div className="inline-flex items-center gap-2 rounded-lg bg-[#C6F135] px-3 py-1 text-xs font-bold text-[#14131A]">
                        <Check className="size-4" strokeWidth={2.2} aria-hidden="true" />
                        <span>{t.readyTitle}</span>
                      </div>
                      <p className="text-pretty text-sm leading-relaxed text-[#484654]">
                        {t.readyBody}
                      </p>

                      <pre className="overflow-x-auto rounded-xl border border-[#DFDDD3] bg-[#F6F5F0] p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-[#14131A]">
                        {compiledBrief}
                      </pre>

                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <a
                          href={mailtoHref}
                          className="btn-tactile inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#14131A] px-4 text-sm font-semibold text-[#F7F6F2] hover:bg-[#272433]"
                        >
                          <Mail className="size-4" strokeWidth={1.8} aria-hidden="true" />
                          <span>{t.openMailBtn}</span>
                        </a>

                        <button
                          type="button"
                          onClick={handleCopy}
                          className="btn-tactile inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#DFDDD3] bg-white px-4 text-sm font-semibold text-[#14131A] hover:bg-[#EEECE4]"
                        >
                          {copied ? (
                            <Check className="size-4 text-[#16B8A6]" strokeWidth={2} aria-hidden="true" />
                          ) : (
                            <Copy className="size-4" strokeWidth={1.8} aria-hidden="true" />
                          )}
                          <span>{copied ? t.copiedBtn : t.copyBtn}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setSubmitted(false)}
                          className="inline-flex min-h-11 items-center px-3 text-xs font-semibold text-[#484654] underline underline-offset-4 hover:text-[#14131A]"
                        >
                          {t.editBtn}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#25283D] bg-[#0B1021] py-14 text-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <StensorLogo variant="dark" />
              <p className="mt-4 text-sm font-medium text-[#F7F6F2]">{footer.motto}</p>
              <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#9BA2BC]">
                {lang === 'vi' ? STENSOR_CONTACT.addressVi : STENSOR_CONTACT.addressEn}
              </p>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-xs font-semibold text-[#F9C835]">{footer.companyCol}</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#D3D7E6]">
                <li>
                  <a href="#story" className="hover:text-white">
                    {nav.story}
                  </a>
                </li>
                <li>
                  <a href="#offices" className="hover:text-white">
                    {nav.offices}
                  </a>
                </li>
                <li>
                  <a href="#news" className="hover:text-white">
                    {nav.news}
                  </a>
                </li>
                <li>
                  <a href="#careers" className="hover:text-white">
                    {nav.careers}
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold text-[#F9C835]">{footer.solutionsCol}</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#D3D7E6]">
                {pillars.map((p) => (
                  <li key={p.id}>
                    <a
                      href="#solutions"
                      onClick={() => onChangePillar(p.id)}
                      className="hover:text-white"
                    >
                      {p.title}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#capabilities" className="hover:text-white">
                    {nav.capabilities}
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-xs font-semibold text-[#F9C835]">{footer.connectCol}</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#D3D7E6]">
                <li>
                  <a
                    href={STENSOR_CONTACT.phoneHref}
                    className="font-mono hover:text-white tabular-nums"
                  >
                    {STENSOR_CONTACT.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${STENSOR_CONTACT.email}`}
                    className="font-mono text-xs hover:text-white"
                  >
                    {STENSOR_CONTACT.email}
                  </a>
                </li>
                <li>
                  <a
                    href={STENSOR_CONTACT.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 whitespace-nowrap hover:text-white"
                  >
                    <span>Facebook Stensor</span>
                    <ArrowUpRight className="size-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-white/10 pt-6 text-xs text-[#9BA2BC]">
            {footer.copyright}
          </div>
        </div>
      </footer>
    </>
  );
}
