import { useState } from 'react';
import { Monitor } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../data/studioData';

export function Portfolio() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="portfolio" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-blue-700">Selected Work</p>
          <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-slate-900 text-balance">
            Websites Designed for Speed, Trust, and Conversion
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Every build pairs clear messaging and responsive mobile ergonomics with measurable
            engineering benchmarks.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {PORTFOLIO_ITEMS.map((item) => {
            const isFailed = Boolean(failedImages[item.id]);
            return (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-slate-900 to-blue-950">
                  {!isFailed ? (
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [item.id]: true,
                        }))
                      }
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B153D] to-[#1D4ED8] p-6 text-center text-white">
                      <Monitor className="h-10 w-10 text-sky-300" aria-hidden="true" />
                      <p className="mt-3 font-display text-base font-bold">{item.title}</p>
                      <p className="mt-1 text-xs text-slate-300">{item.category}</p>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                    <span className="text-blue-700">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.stack}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{item.turnaround}</span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>

                  <div className="mt-5 border-t border-slate-200 pt-4">
                    <p className="font-mono text-xs font-medium text-slate-800 tabular-nums">
                      {item.outcome}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
