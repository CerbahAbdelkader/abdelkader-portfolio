import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';
import { InstagramIcon, LinkedinIcon } from './SocialIcons';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialForm: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function formatAlgerianWhatsAppUrl(digits: string, prefillText: string): string | null {
  const clean = digits.replace(/\D/g, '');
  if (!clean || clean.length < 10) return null;
  const normalized = clean.startsWith('213') ? clean : `213${clean.replace(/^0+/, '')}`;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(prefillText)}`;
}

export const Contact: React.FC = () => {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [noticeMsg, setNoticeMsg] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const whatsappUrl = formatAlgerianWhatsAppUrl(
    PROFILE.contact.whatsappNumber,
    'Hello Abdelkader, I would like to discuss a marketing or commercial development opportunity.'
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');
    setNoticeMsg('');

    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (!name || !email || !subject || !message) {
      setErrorMsg('Please fill in your name, email, subject, and message before continuing.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    // Optional real backend integration path (e.g. Formspree) when user adds formEndpoint
    if (PROFILE.contact.formEndpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(PROFILE.contact.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, subject, message }),
        });
        if (!res.ok) {
          throw new Error('Submission failed');
        }
        setForm(initialForm);
        setNoticeMsg('Your message has been delivered via the configured form endpoint.');
      } catch {
        setErrorMsg(
          `Could not submit via the form endpoint. Please email directly at ${PROFILE.contact.email}.`
        );
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Honest frontend-only mailto fallback — never fakes a successful backend submission
    const body = `Hi Abdelkader,\n\n${message}\n\n— ${name}\nReply to: ${email}`;
    const mailtoHref = `mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setNoticeMsg(
      'No form backend is connected yet — opening your email client with a pre-filled draft. You can also copy the email address directly.'
    );
    window.location.href = mailtoHref;
  };

  return (
    <section
      id="contact"
      className="relative overflow-x-clip bg-[#101521] py-24 md:py-32 hairline-t"
      aria-labelledby="contact-heading"
    >
      {/* Subtle bottom-left electric blue atmospheric glow */}
      <div
        aria-hidden="true"
        className="ambient-blue-orb pointer-events-none absolute -bottom-32 left-[-6%] h-[480px] w-[480px] rounded-full"
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Headline & Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-[12px] font-medium tracking-[0.18em] text-[#4DA3FF] uppercase">
              Contact
            </p>
            <h2
              id="contact-heading"
              className="mt-4 font-sans text-[clamp(2.25rem,4.6vw,3.8rem)] font-semibold leading-[1.06] tracking-[-0.036em] text-[#F5F7FA]"
            >
              Have a Project in Mind? Let&apos;s Make It Happen.
            </h2>
            <p className="mt-6 max-w-[440px] text-[16px] leading-[1.7] text-[#9BA8BA]">
              I&apos;m always interested in meaningful projects, new opportunities and collaborations.
            </p>

            {/* Primary Email CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <MagneticButton
                id="contact-email-cta"
                href={`mailto:${PROFILE.contact.email}`}
                strength={0.18}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#267BFF] px-6 py-3.5 text-[14px] font-medium text-[#F5F7FA] transition-colors hover:bg-[#3A89FF] shadow-[0_10px_28px_rgba(38,123,255,0.25)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send an Email</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>

              <button
                id="contact-copy-email"
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#080B12]/60 px-5 py-3.5 text-[13px] font-medium text-[#C8D3E1] transition-colors hover:border-[#4DA3FF]/45 hover:text-[#F5F7FA]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#4DA3FF]" aria-hidden="true" />
                    <span>Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>

            {/* Direct Contact Directory */}
            <div className="mt-12 border-t border-white/[0.08]">
              {/* Email Row */}
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="group flex items-center justify-between gap-4 border-b border-white/[0.08] py-4 transition-colors hover:border-[#4DA3FF]/35"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <Mail className="h-4 w-4 shrink-0 text-[#4DA3FF]" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium tracking-[0.14em] text-[#6E7D93] uppercase">
                      Email
                    </p>
                    <p className="truncate text-[14.5px] text-[#F5F7FA] group-hover:text-[#4DA3FF] transition-colors">
                      {PROFILE.contact.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#6E7D93] group-hover:text-[#4DA3FF] transition-colors" />
              </a>

              {/* Instagram Row */}
              <a
                id="contact-instagram-link"
                href={PROFILE.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 border-b border-white/[0.08] py-4 transition-colors hover:border-[#4DA3FF]/35"
              >
                <div className="flex items-center gap-3.5">
                  <InstagramIcon className="h-4 w-4 shrink-0 text-[#4DA3FF]" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.14em] text-[#6E7D93] uppercase">
                      Instagram
                    </p>
                    <p className="text-[14.5px] text-[#F5F7FA] group-hover:text-[#4DA3FF] transition-colors">
                      {PROFILE.contact.instagramHandle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#6E7D93] group-hover:text-[#4DA3FF] transition-colors" />
              </a>

              {/* WhatsApp (+213 Algeria) Row */}
              {whatsappUrl ? (
                <a
                  id="contact-whatsapp-link"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 border-b border-white/[0.08] py-4 transition-colors hover:border-[#4DA3FF]/35"
                >
                  <div className="flex items-center gap-3.5">
                    <MessageCircle className="h-4 w-4 shrink-0 text-[#4DA3FF]" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] font-medium tracking-[0.14em] text-[#6E7D93] uppercase">
                        WhatsApp (Algeria)
                      </p>
                      <p className="text-[14.5px] text-[#F5F7FA] group-hover:text-[#4DA3FF] transition-colors">
                        +{PROFILE.contact.whatsappNumber.replace(/\D/g, '')}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#6E7D93] group-hover:text-[#4DA3FF] transition-colors" />
                </a>
              ) : (
                <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] py-4">
                  <div className="flex items-center gap-3.5">
                    <MessageCircle className="h-4 w-4 shrink-0 text-[#6E7D93]" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] font-medium tracking-[0.14em] text-[#6E7D93] uppercase">
                        WhatsApp (Algeria +213)
                      </p>
                      <p className="text-[14px] text-[#9BA8BA]">
                        {PROFILE.contact.whatsappDisplayPlaceholder}{' '}
                        <span className="text-[12px] text-[#6E7D93]">· Available on request</span>
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* LinkedIn Row */}
              {PROFILE.contact.linkedinUrl ? (
                <a
                  id="contact-linkedin-link"
                  href={PROFILE.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 border-b border-white/[0.08] py-4 transition-colors hover:border-[#4DA3FF]/35"
                >
                  <div className="flex items-center gap-3.5">
                    <LinkedinIcon className="h-4 w-4 shrink-0 text-[#4DA3FF]" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] font-medium tracking-[0.14em] text-[#6E7D93] uppercase">
                        LinkedIn
                      </p>
                      <p className="text-[14.5px] text-[#F5F7FA] group-hover:text-[#4DA3FF] transition-colors">
                        View LinkedIn Profile
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#6E7D93] group-hover:text-[#4DA3FF] transition-colors" />
                </a>
              ) : (
                <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] py-4">
                  <div className="flex items-center gap-3.5">
                    <LinkedinIcon className="h-4 w-4 shrink-0 text-[#6E7D93]" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] font-medium tracking-[0.14em] text-[#6E7D93] uppercase">
                        LinkedIn
                      </p>
                      <p className="text-[14px] text-[#9BA8BA]">
                        Profile URL coming soon
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right Contact Form — honest mailto fallback */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <form
              id="contact-form"
              onSubmit={handleSubmit}
              noValidate
              className="editorial-card rounded-[24px] p-7 sm:p-10"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/[0.08] pb-5">
                <h3 className="font-sans text-[20px] font-medium text-[#F5F7FA]">
                  Start a Conversation
                </h3>
                <span className="text-[12px] text-[#9BA8BA]">
                  {PROFILE.contact.formEndpoint ? 'Direct message form' : 'Prepares email draft via mailto:'}
                </span>
              </div>

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-[12px] font-medium tracking-[0.06em] text-[#C8D3E1]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Your full name"
                    className="w-full rounded-[12px] border border-white/[0.1] bg-[#080B12]/75 px-4 py-3 text-[14.5px] text-[#F5F7FA] placeholder:text-[#5F6E85] transition-colors focus:border-[#267BFF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-[12px] font-medium tracking-[0.06em] text-[#C8D3E1]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="you@company.com"
                    className="w-full rounded-[12px] border border-white/[0.1] bg-[#080B12]/75 px-4 py-3 text-[14.5px] text-[#F5F7FA] placeholder:text-[#5F6E85] transition-colors focus:border-[#267BFF] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-[12px] font-medium tracking-[0.06em] text-[#C8D3E1]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
                  placeholder="Media buying collaboration, agency role, or project inquiry"
                  className="w-full rounded-[12px] border border-white/[0.1] bg-[#080B12]/75 px-4 py-3 text-[14.5px] text-[#F5F7FA] placeholder:text-[#5F6E85] transition-colors focus:border-[#267BFF] focus:outline-none"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-[12px] font-medium tracking-[0.06em] text-[#C8D3E1]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                  placeholder="Tell me about your business, objectives, timeline, or opportunity..."
                  className="w-full resize-y rounded-[12px] border border-white/[0.1] bg-[#080B12]/75 px-4 py-3 text-[14.5px] text-[#F5F7FA] placeholder:text-[#5F6E85] transition-colors focus:border-[#267BFF] focus:outline-none"
                />
              </div>

              {errorMsg && (
                <p
                  role="alert"
                  className="mt-4 rounded-[10px] border border-red-400/25 bg-red-500/10 px-4 py-2.5 text-[13px] text-red-200"
                >
                  {errorMsg}
                </p>
              )}

              {noticeMsg && (
                <p
                  role="status"
                  className="mt-4 rounded-[10px] border border-[#4DA3FF]/30 bg-[#267BFF]/10 px-4 py-2.5 text-[13px] text-[#D7E8FF]"
                >
                  {noticeMsg}
                </p>
              )}

              <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-[320px] text-[12px] leading-[1.55] text-[#6E7D93]">
                  {PROFILE.contact.formEndpoint
                    ? 'Messages are delivered directly via the configured endpoint.'
                    : 'Submitting opens your email client with a pre-filled draft.'}
                </p>

                <button
                  id="contact-submit-button"
                  type="submit"
                  disabled={submitting}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#267BFF] px-7 py-3.5 text-[14px] font-medium text-[#F5F7FA] transition-all hover:bg-[#3A89FF] disabled:opacity-60 shadow-[0_10px_28px_rgba(38,123,255,0.25)]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {submitting
                      ? 'Sending...'
                      : PROFILE.contact.formEndpoint
                      ? 'Send Message'
                      : 'Open Email Draft'}
                  </span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
