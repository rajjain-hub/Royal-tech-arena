import { FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Mail,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/studioData';

interface ContactSectionProps {
  prefillPackage: string;
  prefillBudget: string;
  prefillNotes: string;
}

interface SubmissionSuccess {
  referenceId: string;
  summaryText: string;
}

export function ContactSection({
  prefillPackage,
  prefillBudget,
  prefillNotes,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [packageName, setPackageName] = useState(prefillPackage || 'Growth Business');
  const [estimatedBudget, setEstimatedBudget] = useState(prefillBudget || '');
  const [message, setMessage] = useState(prefillNotes || '');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmissionSuccess | null>(null);
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

  useEffect(() => {
    if (prefillPackage) setPackageName(prefillPackage);
  }, [prefillPackage]);

  useEffect(() => {
    if (prefillBudget) setEstimatedBudget(prefillBudget);
  }, [prefillBudget]);

  useEffect(() => {
    if (prefillNotes) setMessage(prefillNotes);
  }, [prefillNotes]);

  const handleCopy = async (value: string, field: 'phone' | 'email') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    if (phone.replace(/\D/g, '').length < 7) {
      setError('Please enter a valid phone or WhatsApp number.');
      return;
    }

    if (message.trim().length < 10) {
      setError('Please share a brief description of the website you want to build.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          packageName,
          estimatedBudget,
          message: message.trim(),
        }),
      });

      const data = (await response.json()) as {
        referenceId?: string;
        error?: string;
      };

      if (!response.ok) {
        setError(data.error || 'Unable to submit inquiry. Please use WhatsApp or email below.');
        return;
      }

      const summaryText = `Hi Raj, I submitted a website inquiry (${data.referenceId ?? 'New'}).\nName: ${name.trim()}\nPackage: ${packageName}${estimatedBudget ? ` (${estimatedBudget})` : ''}\nPhone: ${phone.trim()}\nEmail: ${email.trim()}\nDetails: ${message.trim()}`;

      setSubmitted({
        referenceId: data.referenceId ?? 'CONFIRMED',
        summaryText,
      });
    } catch {
      setError('Network error while sending. You can contact Raj directly via WhatsApp or phone.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-white pb-16 pt-4 sm:pb-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#070B1E] via-[#0F1E5A] to-[#1D4ED8] p-6 text-white sm:p-10 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(56,189,248,0.16),transparent_55%)]"
          />

          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-sm font-semibold text-sky-300">Direct Contact Details</p>
                <h2 className="mt-2 font-display text-[clamp(1.75rem,3.2vw,2.6rem)] font-extrabold leading-tight tracking-tight text-balance">
                  Let’s Build a Website or App That Earns for You
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
                  Speak directly with {CONTACT_INFO.founder}—no middlemen or account managers. Share
                  your goals by form, call, WhatsApp, or email.
                </p>

                <div className="mt-8 space-y-4">
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/5 px-4 py-3.5">
                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="flex items-center gap-3 text-sm font-medium text-white hover:text-sky-200"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                      <div>
                        <span className="block text-xs text-slate-300">Phone &amp; WhatsApp</span>
                        <span className="font-mono text-sm font-semibold tabular-nums">
                          {CONTACT_INFO.phoneDisplay}
                        </span>
                      </div>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(CONTACT_INFO.phoneDisplay, 'phone')}
                      aria-label="Copy phone number"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 min-h-[36px] text-xs font-medium text-white hover:bg-white/20"
                    >
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{copiedField === 'phone' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/5 px-4 py-3.5">
                    <a
                      href={CONTACT_INFO.emailHref}
                      className="flex min-w-0 items-center gap-3 text-sm font-medium text-white hover:text-sky-200"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                      <div className="min-w-0">
                        <span className="block text-xs text-slate-300">Direct Email</span>
                        <span className="block truncate font-mono text-sm font-semibold">
                          {CONTACT_INFO.email}
                        </span>
                      </div>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(CONTACT_INFO.email, 'email')}
                      aria-label="Copy email address"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 min-h-[36px] text-xs font-medium text-white hover:bg-white/20"
                    >
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{copiedField === 'email' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={CONTACT_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-sky-400 to-blue-400 px-5 py-3 min-h-[44px] text-sm font-semibold text-slate-950 transition-all hover:brightness-110 whitespace-nowrap shrink-0"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp Raj Jain</span>
                  </a>
                  <a
                    href={CONTACT_INFO.linkedinHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-lg border border-white/25 bg-white/5 px-4 py-3 min-h-[44px] text-sm font-medium text-white hover:bg-white/10 whitespace-nowrap shrink-0"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={CONTACT_INFO.githubHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-lg border border-white/25 bg-white/5 px-4 py-3 min-h-[44px] text-sm font-medium text-white hover:bg-white/10 whitespace-nowrap shrink-0"
                  >
                    GitHub
                  </a>
                </div>
              </div>

              <p className="mt-8 border-t border-white/15 pt-5 text-xs text-slate-300">
                {CONTACT_INFO.responseSla}
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 text-slate-900 sm:p-8 lg:col-span-7">
              {submitted ? (
                <div className="flex h-full flex-col justify-center py-6">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-slate-900">
                    Project Inquiry Received
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    Reference <span className="font-mono font-semibold text-slate-900">{submitted.referenceId}</span>{' '}
                    has been logged for {CONTACT_INFO.founder}. You can also send this brief
                    immediately on WhatsApp or email for faster scheduling.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={`https://wa.me/919479723120?text=${encodeURIComponent(submitted.summaryText)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#0F1E5A] to-[#1D4ED8] px-5 py-3 min-h-[44px] text-sm font-semibold text-white hover:brightness-110"
                    >
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      <span>Send Summary on WhatsApp</span>
                    </a>
                    <a
                      href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(`Website Project Inquiry (${submitted.referenceId})`)}&body=${encodeURIComponent(submitted.summaryText)}`}
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-5 py-3 min-h-[44px] text-sm font-semibold text-slate-800 hover:bg-slate-50"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open in Email</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="mt-6 w-fit text-sm font-medium text-blue-700 hover:underline"
                  >
                    Submit another project inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      Request a Website or App Quote
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Share your details and receive a fixed scope &amp; timeline within 24 hours.
                    </p>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="inq-name" className="block text-sm font-medium text-slate-800">
                        Full Name
                      </label>
                      <input
                        id="inq-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 min-h-[44px] text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="inq-phone" className="block text-sm font-medium text-slate-800">
                        Phone / WhatsApp
                      </label>
                      <input
                        id="inq-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 min-h-[44px] text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="inq-email" className="block text-sm font-medium text-slate-800">
                        Email Address
                      </label>
                      <input
                        id="inq-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 min-h-[44px] text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="inq-package" className="block text-sm font-medium text-slate-800">
                        Website or App Package
                      </label>
                      <select
                        id="inq-package"
                        value={packageName}
                        onChange={(e) => setPackageName(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 min-h-[44px] text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
                      >
                        <option value="Starter Website">Starter Website</option>
                        <option value="Business Website">Business Website</option>
                        <option value="Mobile & Web App">Mobile &amp; Web App</option>
                        {!['Starter Website', 'Business Website', 'Mobile & Web App'].includes(
                          packageName,
                        ) && <option value={packageName}>{packageName}</option>}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="inq-budget" className="block text-sm font-medium text-slate-800">
                      Target Budget / Timeline (Optional)
                    </label>
                    <input
                      id="inq-budget"
                      type="text"
                      value={estimatedBudget}
                      onChange={(e) => setEstimatedBudget(e.target.value)}
                      placeholder="e.g. ₹2,000 – ₹3,500 · Launch in 1 week"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 min-h-[44px] text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="inq-message" className="block text-sm font-medium text-slate-800">
                      Project Brief
                    </label>
                    <textarea
                      id="inq-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your business, website pages or mobile app screens needed, and any reference links."
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#0F1E5A] to-[#1D4ED8] px-6 py-3.5 min-h-[48px] text-sm font-semibold text-white transition-all duration-150 hover:brightness-110 disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{submitting ? 'Sending Inquiry...' : 'Submit Project Inquiry'}</span>
                  </button>
                  <p className="text-xs text-slate-500">
                    Development rates exclude domain registration (from ₹799/yr) &amp; hosting
                    (from ₹1,499/yr). Website management admin panel &amp; cloud storage facility
                    are available as optional add-ons.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
