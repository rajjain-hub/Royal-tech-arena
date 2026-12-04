import { CONTACT_INFO } from '../data/studioData';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-10">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="font-display text-base font-bold text-slate-900">{CONTACT_INFO.brand}</p>
          <p className="mt-1 text-sm text-slate-600">
            © 2026 {CONTACT_INFO.brand} · Founded by {CONTACT_INFO.founder}
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600">
          <a href="#services" className="hover:text-slate-900 hover:underline underline-offset-4">
            Services
          </a>
          <a href="#portfolio" className="hover:text-slate-900 hover:underline underline-offset-4">
            Portfolio
          </a>
          <a href="#pricing" className="hover:text-slate-900 hover:underline underline-offset-4">
            Pricing
          </a>
          <a href="#contact" className="hover:text-slate-900 hover:underline underline-offset-4">
            Contact
          </a>
        </nav>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-700">
          <a
            href={CONTACT_INFO.phoneHref}
            className="font-mono font-medium hover:text-blue-700 hover:underline"
          >
            {CONTACT_INFO.phoneDisplay}
          </a>
          <span aria-hidden="true" className="text-slate-400">
            ·
          </span>
          <a
            href={CONTACT_INFO.emailHref}
            className="font-mono font-medium hover:text-blue-700 hover:underline"
          >
            {CONTACT_INFO.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
