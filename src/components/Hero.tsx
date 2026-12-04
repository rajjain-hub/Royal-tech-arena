import { useState } from 'react';
import { ArrowRight, Code2, Phone } from 'lucide-react';
import { CONTACT_INFO, HERO_IMAGE } from '../data/studioData';

const HERO_KPI_STRIP = [
  { value: '₹1,999+', label: 'Website Packages Start At' },
  { value: '4–10 Days', label: 'Typical Launch Window' },
  { value: '100%', label: 'Source & Domain Ownership' },
  { value: 'Direct Access', label: 'Call, WhatsApp & Email' },
];

export function Hero() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-[#070B1E] via-[#0F1C56] to-[#173694] text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(56,189,248,0.18),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(59,130,246,0.22),transparent_50%)]"
      />

      <div className="relative mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium tracking-wide text-sky-300">
              {CONTACT_INFO.founder} · Website &amp; App Development Studio
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.25rem,4.4vw,3.75rem)] font-extrabold leading-[1.06] tracking-tight text-balance">
              Websites &amp; Apps Built to{' '}
              <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-indigo-200 bg-clip-text text-transparent">
                Win Clients &amp; Grow Revenue
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              I design and engineer responsive business websites, online stores, and mobile or web
              apps starting around ₹2,000–₹3,000—delivered fast with clean code and direct support.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-sky-400 to-blue-500 px-6 py-3 min-h-[44px] text-sm font-semibold text-slate-950 transition-all duration-150 hover:brightness-110 whitespace-nowrap shrink-0"
              >
                <span>Request Website or App Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 px-6 py-3 min-h-[44px] text-sm font-semibold text-white transition-colors duration-150 hover:bg-white/10 whitespace-nowrap shrink-0"
              >
                <Phone className="h-4 w-4 text-sky-300" aria-hidden="true" />
                <span>Call {CONTACT_INFO.phoneDisplay}</span>
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-300">
              <a
                href={CONTACT_INFO.emailHref}
                className="font-medium text-slate-200 underline-offset-4 hover:text-white hover:underline"
              >
                {CONTACT_INFO.email}
              </a>
              <span aria-hidden="true" className="text-slate-500">
                ·
              </span>
              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-sky-300 underline-offset-4 hover:text-sky-200 hover:underline"
              >
                Message on WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-slate-900 to-indigo-950">
              {!imageFailed ? (
                <img
                  src={HERO_IMAGE}
                  alt="Royal Tech Arena web and app development studio desk"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="aspect-[16/9] h-full w-full object-cover lg:aspect-auto"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-gradient-to-br from-[#0D1A4A] via-[#132972] to-[#0A102B] p-8 text-center">
                  <Code2 className="h-12 w-12 text-sky-300" aria-hidden="true" />
                  <p className="mt-4 font-display text-xl font-bold text-white">
                    {CONTACT_INFO.brand}
                  </p>
                  <p className="mt-1 text-sm text-slate-300">
                    Responsive Web Design &amp; App Development
                  </p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B1E]/90 via-[#070B1E]/20 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-xs font-medium tracking-wide text-sky-300">
                  Websites · Android &amp; iOS Apps · E-Commerce · Full-Stack
                </p>
                <p className="mt-1 font-display text-base font-semibold text-white sm:text-lg">
                  Built from scratch around your business goals—no bloated templates.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-6 border-t border-white/15 pt-8 lg:grid-cols-4">
          {HERO_KPI_STRIP.map((item) => (
            <div key={item.label}>
              <p className="font-display text-2xl font-bold tracking-tight text-white tabular-nums sm:text-3xl">
                {item.value}
              </p>
              <p className="mt-1 text-sm text-slate-300">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
