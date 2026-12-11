"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG, UI_COPY } from "@/data/content";

type SubmitStatus = "idle" | "loading" | "success" | "error";

interface FormFields {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const { locale } = useLanguage();
  const copy = UI_COPY[locale];

  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const [fields, setFields] = useState<FormFields>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2200);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  };

  const validate = (values: FormFields): FieldErrors => {
    const nextErrors: FieldErrors = {};
    const v = copy.contact.form.validation;

    if (values.name.trim().length < 2) {
      nextErrors.name = v.nameRequired;
    }
    if (!values.email.trim()) {
      nextErrors.email = v.emailRequired;
    } else if (!EMAIL_REGEX.test(values.email.trim())) {
      nextErrors.email = v.emailInvalid;
    }
    if (values.message.trim().length < 10) {
      nextErrors.message = v.messageTooShort;
    }

    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError(null);

    const validationErrors = validate(fields);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: fields.name.trim(),
          email: fields.email.trim(),
          subject: fields.subject.trim() || undefined,
          message: fields.message.trim(),
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setServerError(data.error ?? copy.contact.form.errorFallback);
        return;
      }

      setStatus("success");
      setFields({ name: "", email: "", subject: "", message: "" });
      setErrors({});
    } catch {
      setStatus("error");
      setServerError(copy.contact.form.errorFallback);
    }
  };

  const updateField = (key: keyof FormFields, value: string) => {
    setFields((prev) => ({ ...prev, [key]: value }));
    if (key in errors) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (status === "error") {
      setStatus("idle");
      setServerError(null);
    }
  };

  return (
    <section
      id="contacto"
      className="scroll-mt-20 border-b border-[#1E1E22] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            index={copy.contact.index}
            title={copy.contact.title}
            description={copy.contact.description}
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Direct Contact & Links */}
          <Reveal className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="space-y-6 rounded-xl border border-[#1E1E22] bg-[#0A0A0C] p-6 sm:p-7">
              <div>
                <h3
                  className="text-lg font-bold text-white"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {copy.contact.directTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  {copy.contact.directSubtitle}
                </p>
              </div>

              {/* Email block with smooth Copy -> Check icon + floating feedback tooltip */}
              <div className="rounded-lg border border-[#1E1E22] bg-black p-4">
                <p className="font-mono text-[11px] tracking-[0.16em] text-[#71717A] uppercase">
                  {copy.contact.emailLabel}
                </p>
                <div className="mt-2 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="inline-flex min-w-0 items-center gap-2 truncate font-mono text-xs text-white transition-colors duration-150 hover:text-[#C6F432] sm:text-sm"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#C6F432]" />
                    <span className="truncate">{SITE_CONFIG.email}</span>
                  </a>

                  <div className="relative shrink-0">
                    <span
                      role="status"
                      aria-live="polite"
                      className={`pointer-events-none absolute -top-9 right-0 whitespace-nowrap rounded-md bg-[#C6F432] px-2.5 py-1 font-mono text-[10px] font-bold tracking-wide text-black shadow-md transition-[opacity,transform] duration-200 ease-out ${
                        copied
                          ? "translate-y-0 opacity-100"
                          : "translate-y-1 opacity-0"
                      }`}
                    >
                      {copy.contact.copied}
                    </span>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label={copy.contact.copyEmail}
                      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-mono text-[11px] font-medium transition-colors duration-150 ${
                        copied
                          ? "border-[#C6F432]/70 bg-[#C6F432]/10 text-[#C6F432]"
                          : "border-[#27272A] bg-[#0A0A0C] text-[#A1A1AA] hover:border-[#C6F432]/60 hover:text-white"
                      }`}
                    >
                      <span className="relative inline-flex h-3.5 w-3.5 items-center justify-center">
                        <Copy
                          className={`absolute h-3.5 w-3.5 transition-[opacity,transform] duration-200 ease-out ${
                            copied
                              ? "scale-75 opacity-0"
                              : "scale-100 opacity-100"
                          }`}
                        />
                        <Check
                          className={`absolute h-3.5 w-3.5 text-[#C6F432] transition-[opacity,transform] duration-200 ease-out ${
                            copied
                              ? "scale-100 opacity-100"
                              : "scale-75 opacity-0"
                          }`}
                        />
                      </span>
                      <span>
                        {copied ? copy.contact.copied : copy.contact.copyEmail}
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3 rounded-lg border border-[#1E1E22] bg-black px-4 py-3.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#C6F432]" />
                <div>
                  <p className="font-mono text-[10px] tracking-[0.16em] text-[#71717A] uppercase">
                    {copy.contact.locationLabel}
                  </p>
                  <p className="text-sm font-medium text-white">
                    {SITE_CONFIG.location.full}
                  </p>
                </div>
              </div>

              {/* Profiles */}
              <div>
                <p className="mb-3 font-mono text-[11px] tracking-[0.16em] text-[#71717A] uppercase">
                  {copy.contact.linksLabel}
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={SITE_CONFIG.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-lg border border-[#1E1E22] bg-black px-4 py-3 text-sm font-medium text-white transition-colors duration-150 hover:border-[#C6F432]/60"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Linkedin className="h-4 w-4 text-[#A1A1AA] transition-colors duration-150 group-hover:text-[#C6F432]" />
                      LinkedIn
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#71717A] transition-[color,transform] duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C6F432]" />
                  </a>

                  <a
                    href={SITE_CONFIG.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-lg border border-[#1E1E22] bg-black px-4 py-3 text-sm font-medium text-white transition-colors duration-150 hover:border-[#C6F432]/60"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Github className="h-4 w-4 text-[#A1A1AA] transition-colors duration-150 group-hover:text-[#C6F432]" />
                      GitHub
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#71717A] transition-[color,transform] duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C6F432]" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Functional Contact Form */}
          <Reveal className="lg:col-span-7" delayMs={80}>
            <div className="rounded-xl border border-[#1E1E22] bg-[#0A0A0C] p-6 sm:p-8">
              <h3
                className="text-lg font-bold text-white"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {copy.contact.form.title}
              </h3>

              {status === "success" ? (
                <div
                  role="status"
                  className="mt-6 rounded-xl border border-[#C6F432]/40 bg-[#C6F432]/10 p-6"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#C6F432]" />
                    <div>
                      <p className="text-base font-semibold text-white">
                        {copy.contact.form.successTitle}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#E4E4E7]">
                        {copy.contact.form.successMessage}
                      </p>
                      <button
                        type="button"
                        onClick={() => setStatus("idle")}
                        className="mt-5 inline-flex items-center rounded-lg bg-[#C6F432] px-4 py-2 text-xs font-semibold text-black transition-colors duration-150 hover:bg-[#d4fa58]"
                      >
                        {copy.contact.form.sendAnother}
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-6 space-y-5"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block font-mono text-xs text-[#A1A1AA]"
                      >
                        {copy.contact.form.nameLabel}{" "}
                        <span className="text-[#C6F432]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={fields.name}
                        onChange={(e) => updateField("name", e.target.value)}
                        placeholder={copy.contact.form.namePlaceholder}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? "contact-name-error" : undefined
                        }
                        className={`w-full rounded-lg border bg-black px-3.5 py-2.5 text-sm text-white placeholder-[#52525B] transition-colors duration-150 focus:outline-none ${
                          errors.name
                            ? "border-red-500/80 focus:border-red-400"
                            : "border-[#1E1E22] focus:border-[#C6F432]"
                        }`}
                      />
                      {errors.name ? (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 text-xs text-red-400"
                        >
                          {errors.name}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block font-mono text-xs text-[#A1A1AA]"
                      >
                        {copy.contact.form.emailLabel}{" "}
                        <span className="text-[#C6F432]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={fields.email}
                        onChange={(e) => updateField("email", e.target.value)}
                        placeholder={copy.contact.form.emailPlaceholder}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? "contact-email-error" : undefined
                        }
                        className={`w-full rounded-lg border bg-black px-3.5 py-2.5 text-sm text-white placeholder-[#52525B] transition-colors duration-150 focus:outline-none ${
                          errors.email
                            ? "border-red-500/80 focus:border-red-400"
                            : "border-[#1E1E22] focus:border-[#C6F432]"
                        }`}
                      />
                      {errors.email ? (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 text-xs text-red-400"
                        >
                          {errors.email}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-2 block font-mono text-xs text-[#A1A1AA]"
                    >
                      {copy.contact.form.subjectLabel}
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={fields.subject}
                      onChange={(e) => updateField("subject", e.target.value)}
                      placeholder={copy.contact.form.subjectPlaceholder}
                      className="w-full rounded-lg border border-[#1E1E22] bg-black px-3.5 py-2.5 text-sm text-white placeholder-[#52525B] transition-colors duration-150 focus:border-[#C6F432] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block font-mono text-xs text-[#A1A1AA]"
                    >
                      {copy.contact.form.messageLabel}{" "}
                      <span className="text-[#C6F432]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={fields.message}
                      onChange={(e) => updateField("message", e.target.value)}
                      placeholder={copy.contact.form.messagePlaceholder}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? "contact-message-error" : undefined
                      }
                      className={`w-full resize-y rounded-lg border bg-black px-3.5 py-2.5 text-sm text-white placeholder-[#52525B] transition-colors duration-150 focus:outline-none ${
                        errors.message
                          ? "border-red-500/80 focus:border-red-400"
                          : "border-[#1E1E22] focus:border-[#C6F432]"
                      }`}
                    />
                    {errors.message ? (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 text-xs text-red-400"
                      >
                        {errors.message}
                      </p>
                    ) : null}
                  </div>

                  {status === "error" && serverError ? (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-lg border border-red-500/40 bg-red-950/30 px-4 py-3 text-xs text-red-300"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                      <span>{serverError}</span>
                    </div>
                  ) : null}

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#C6F432] px-6 py-3 text-sm font-semibold text-black transition-colors duration-150 hover:bg-[#d4fa58] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>{copy.contact.form.sending}</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        <span>{copy.contact.form.submit}</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
