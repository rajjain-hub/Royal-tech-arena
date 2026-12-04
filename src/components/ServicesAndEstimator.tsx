import { useMemo, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  CAPABILITIES,
  CurrencyCode,
  ESTIMATOR_ADDONS,
  ESTIMATOR_SCALES,
  ESTIMATOR_TYPES,
} from '../data/studioData';

interface ServicesAndEstimatorProps {
  currency: CurrencyCode;
  onCurrencyChange: (currency: CurrencyCode) => void;
  onApplyEstimate: (summary: {
    packageName: string;
    estimatedBudget: string;
    notes: string;
  }) => void;
}

export function ServicesAndEstimator({
  currency,
  onCurrencyChange,
  onApplyEstimate,
}: ServicesAndEstimatorProps) {
  const [selectedTypeId, setSelectedTypeId] = useState<string>('company');
  const [selectedScaleId, setSelectedScaleId] = useState<string>('medium');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['seo']);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const estimate = useMemo(() => {
    const type =
      ESTIMATOR_TYPES.find((t) => t.id === selectedTypeId) ?? ESTIMATOR_TYPES[0];
    const scale =
      ESTIMATOR_SCALES.find((s) => s.id === selectedScaleId) ?? ESTIMATOR_SCALES[0];
    const addons = ESTIMATOR_ADDONS.filter((a) => selectedAddons.includes(a.id));

    const totalInr =
      type.baseInr +
      scale.addInr +
      addons.reduce((sum, item) => sum + item.inr, 0);
    const totalUsd =
      type.baseUsd +
      scale.addUsd +
      addons.reduce((sum, item) => sum + item.usd, 0);
    const totalDays = Math.max(
      4,
      type.days + scale.addDays + addons.reduce((sum, item) => sum + item.days, 0),
    );

    const formattedPrice =
      currency === 'INR'
        ? `₹${totalInr.toLocaleString('en-IN')}`
        : `$${totalUsd.toLocaleString('en-US')}`;

    return {
      type,
      scale,
      addons,
      formattedPrice,
      totalDays,
    };
  }, [selectedTypeId, selectedScaleId, selectedAddons, currency]);

  const handleLockEstimate = () => {
    const addonNames =
      estimate.addons.length > 0
        ? estimate.addons.map((a) => a.label).join(', ')
        : 'Standard inclusions';
    onApplyEstimate({
      packageName: `${estimate.type.label} (${estimate.scale.label})`,
      estimatedBudget: `${estimate.formattedPrice} · ~${estimate.totalDays} days`,
      notes: `Estimated scope: ${estimate.type.label}, ${estimate.scale.label}, Add-ons: ${addonNames}.`,
    });
  };

  return (
    <section id="services" className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-700">Services &amp; Capabilities</p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-slate-900 text-balance">
              Everything Required to Build and Monetize Your Website or App
            </h2>
          </div>

          <div
            role="group"
            aria-label="Pricing currency"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-slate-200 bg-white p-1"
          >
            <button
              type="button"
              onClick={() => onCurrencyChange('INR')}
              className={`rounded-md px-3.5 py-2 min-h-[38px] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                currency === 'INR'
                  ? 'bg-gradient-to-r from-[#0F1E5A] to-[#1D4ED8] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              INR (₹)
            </button>
            <button
              type="button"
              onClick={() => onCurrencyChange('USD')}
              className={`rounded-md px-3.5 py-2 min-h-[38px] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                currency === 'USD'
                  ? 'bg-gradient-to-r from-[#0F1E5A] to-[#1D4ED8] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              USD ($)
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CAPABILITIES.map((cap) => (
            <div
              key={cap.number}
              className={`rounded-2xl border border-slate-200 p-6 sm:p-8 ${
                cap.spanTwo
                  ? 'md:col-span-2 bg-gradient-to-br from-white via-white to-sky-50/80'
                  : 'md:col-span-1 bg-white'
              }`}
            >
              <h3 className="font-display text-xl font-bold text-slate-900">
                <span className="mr-2 font-mono text-base font-semibold text-blue-700">
                  {cap.number}
                </span>
                {cap.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {cap.summary}
              </p>
              <ul className="mt-5 space-y-2.5">
                {cap.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="bg-gradient-to-r from-[#070B1E] via-[#0F1E5A] to-[#1D4ED8] px-6 py-6 text-white sm:px-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display text-xl font-bold sm:text-2xl">
                  Interactive Website &amp; App Cost Estimator
                </h3>
                <p className="mt-1 text-sm text-slate-200">
                  Configure your website or app scope to preview transparent pricing before messaging Raj.
                </p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-xs font-medium text-sky-200">Estimated Investment</p>
                <p className="font-display text-3xl font-extrabold text-white tabular-nums">
                  {estimate.formattedPrice}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <div>
                <p className="text-sm font-semibold text-slate-900">1. Choose Project Type</p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                  {ESTIMATOR_TYPES.map((type) => {
                    const active = type.id === selectedTypeId;
                    return (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setSelectedTypeId(type.id)}
                        className={`rounded-xl border px-3.5 py-3 min-h-[44px] text-left text-sm font-medium transition-all duration-150 ${
                          active
                            ? 'border-blue-700 bg-gradient-to-br from-blue-50 to-sky-50 text-blue-950'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {type.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-900">2. Pages / App Screens</p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {ESTIMATOR_SCALES.map((scale) => {
                    const active = scale.id === selectedScaleId;
                    return (
                      <button
                        key={scale.id}
                        type="button"
                        onClick={() => setSelectedScaleId(scale.id)}
                        className={`rounded-xl border px-3.5 py-3 min-h-[44px] text-left text-sm font-medium transition-all duration-150 ${
                          active
                            ? 'border-blue-700 bg-gradient-to-br from-blue-50 to-sky-50 text-blue-950'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {scale.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-900">3. Optional Capabilities</p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {ESTIMATOR_ADDONS.map((addon) => {
                    const checked = selectedAddons.includes(addon.id);
                    const addonPrice =
                      currency === 'INR'
                        ? `+₹${addon.inr.toLocaleString('en-IN')}`
                        : `+$${addon.usd}`;
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        aria-pressed={checked}
                        className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-3 min-h-[44px] text-left text-sm transition-colors duration-150 ${
                          checked
                            ? 'border-blue-700 bg-blue-50/70 text-slate-900'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <span className="font-medium">{addon.label}</span>
                        <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums shrink-0">
                          {addonPrice}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-gradient-to-br from-slate-50 to-sky-50/60 p-6 lg:col-span-4">
              <div>
                <p className="text-xs font-semibold tracking-wide text-blue-700">
                  Scope Summary
                </p>
                <p className="mt-2 font-display text-2xl font-bold text-slate-900">
                  {estimate.type.label}
                </p>
                <p className="mt-1 text-sm text-slate-600">{estimate.scale.label}</p>

                <dl className="mt-6 space-y-3 border-t border-slate-200 pt-5 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-slate-600">Estimated Cost</dt>
                    <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                      {estimate.formattedPrice}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-slate-600">Estimated Delivery</dt>
                    <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                      ~{estimate.totalDays} Days
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-slate-600">Code Ownership</dt>
                    <dd className="font-semibold text-slate-900">100% Yours</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-slate-600">Domain &amp; Hosting</dt>
                    <dd
                      className={`font-semibold tabular-nums ${
                        selectedAddons.includes('domain-hosting')
                          ? 'text-emerald-700'
                          : 'text-amber-800'
                      }`}
                    >
                      {selectedAddons.includes('domain-hosting')
                        ? 'Included (1st Year)'
                        : currency === 'INR'
                          ? 'Extra (from ₹2,299/yr)'
                          : 'Extra (from $32/yr)'}
                    </dd>
                  </div>
                </dl>
              </div>

              <div>
                <button
                  type="button"
                  onClick={handleLockEstimate}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#0F1E5A] to-[#1D4ED8] px-5 py-3 min-h-[44px] text-sm font-semibold text-white transition-all duration-150 hover:brightness-110"
                >
                  <span>Send This Scope to Raj</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <p className="mt-3 text-xs leading-relaxed text-slate-600">
                  Base rates cover design &amp; development. Toggle Domain + Hosting, Website
                  Management Admin Panel, or Cloud Storage Facility above to include them.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
