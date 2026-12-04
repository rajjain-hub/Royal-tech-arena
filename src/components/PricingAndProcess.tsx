import { Check } from 'lucide-react';
import {
  CurrencyCode,
  EXTRA_CHARGES,
  PRICING_TIERS,
  PROCESS_STEPS,
} from '../data/studioData';

interface PricingAndProcessProps {
  currency: CurrencyCode;
  onSelectTier: (tierName: string, priceLabel: string) => void;
}

export function PricingAndProcess({ currency, onSelectTier }: PricingAndProcessProps) {
  return (
    <>
      <section id="pricing" className="bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-700">Transparent Packages</p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-slate-900 text-balance">
              Affordable Website &amp; App Pricing with Zero Hidden Fees
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Start with a responsive website around ₹1,999–₹2,999, or choose custom Android, iOS,
              and web app development.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PRICING_TIERS.map((tier) => {
              const priceLabel = currency === 'INR' ? tier.inrPrice : tier.usdPrice;
              return (
                <div
                  key={tier.id}
                  className={`flex flex-col justify-between rounded-2xl border p-6 sm:p-8 ${
                    tier.featured
                      ? 'border-blue-800 bg-gradient-to-br from-[#070B1E] via-[#0F1E5A] to-[#173694] text-white'
                      : 'border-slate-200 bg-white text-slate-900'
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-xl font-bold">{tier.name}</h3>
                      <span
                        className={`text-xs font-medium tabular-nums ${
                          tier.featured ? 'text-sky-300' : 'text-blue-700'
                        }`}
                      >
                        {tier.delivery}
                      </span>
                    </div>

                    <p
                      className={`mt-2 text-sm ${
                        tier.featured ? 'text-slate-200' : 'text-slate-600'
                      }`}
                    >
                      {tier.tagline}
                    </p>

                    <div className="mt-6 flex items-baseline gap-2 border-b border-current/15 pb-6">
                      <span className="font-display text-4xl font-extrabold tracking-tight tabular-nums">
                        {priceLabel}
                      </span>
                      <span
                        className={`text-xs ${
                          tier.featured ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        one-time project fee
                      </span>
                    </div>

                    <ul className="mt-6 space-y-3">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5 text-sm">
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              tier.featured ? 'text-sky-300' : 'text-blue-700'
                            }`}
                            aria-hidden="true"
                          />
                          <span className={tier.featured ? 'text-slate-100' : 'text-slate-700'}>
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectTier(tier.name, priceLabel)}
                    className={`mt-8 inline-flex w-full items-center justify-center rounded-lg px-5 py-3 min-h-[44px] text-sm font-semibold transition-all duration-150 ${
                      tier.featured
                        ? 'bg-gradient-to-r from-sky-400 to-blue-400 text-slate-950 hover:brightness-110'
                        : 'bg-gradient-to-r from-[#0F1E5A] to-[#1D4ED8] text-white hover:brightness-110'
                    }`}
                  >
                    {tier.ctaLabel}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="mt-10 rounded-2xl border border-slate-200 bg-gradient-to-br from-white via-white to-sky-50/70 p-6 sm:p-8">
            <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-semibold tracking-wide text-blue-700">
                  Infrastructure &amp; Management Add-Ons
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl">
                  Domain, Hosting, Admin Panel &amp; Cloud Storage Charges
                </h3>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600">
                  Domain registration and cloud hosting carry separate annual charges, while a
                  Website Management Admin Panel and Cloud Storage Facility are available whenever
                  you need self-service editing and media backups.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onSelectTier(
                    'Business Website + Domain, Hosting, Admin Panel & Cloud Storage',
                    currency === 'INR' ? '₹2,999 + Add-Ons' : '$45 + Add-Ons',
                  )
                }
                className="inline-flex w-fit items-center justify-center rounded-lg bg-gradient-to-r from-[#0F1E5A] to-[#1D4ED8] px-4 py-2.5 min-h-[44px] text-sm font-semibold text-white transition-all hover:brightness-110 whitespace-nowrap shrink-0"
              >
                Bundle With Your Project
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {EXTRA_CHARGES.map((item) => {
                const chargePrice = currency === 'INR' ? item.inrPrice : item.usdPrice;
                return (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
                  >
                    <div>
                      <h4 className="font-display text-base font-bold text-slate-900">
                        {item.title}
                      </h4>
                      <div className="mt-2 flex items-baseline gap-1.5">
                        <span className="font-display text-2xl font-extrabold text-blue-800 tabular-nums">
                          {chargePrice}
                        </span>
                        <span className="text-xs font-medium text-slate-500">
                          {item.billingCycle}
                        </span>
                      </div>
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="process" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-700">How We Work</p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-slate-900 text-balance">
              From Initial Call to Live Revenue-Ready Launch
            </h2>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <li key={item.step} className="border-t-2 border-slate-900 pt-5">
                <p className="font-mono text-lg font-bold text-blue-700 tabular-nums">
                  {item.step}
                </p>
                <h3 className="mt-2 font-display text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
