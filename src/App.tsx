import { useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Portfolio } from './components/Portfolio';
import { PricingAndProcess } from './components/PricingAndProcess';
import { ServicesAndEstimator } from './components/ServicesAndEstimator';
import type { CurrencyCode } from './data/studioData';

export function App() {
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [prefillPackage, setPrefillPackage] = useState('Business Website');
  const [prefillBudget, setPrefillBudget] = useState('');
  const [prefillNotes, setPrefillNotes] = useState('');

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleApplyEstimate = (summary: {
    packageName: string;
    estimatedBudget: string;
    notes: string;
  }) => {
    setPrefillPackage(summary.packageName);
    setPrefillBudget(summary.estimatedBudget);
    setPrefillNotes(summary.notes);
    scrollToContact();
  };

  const handleSelectTier = (tierName: string, priceLabel: string) => {
    setPrefillPackage(tierName);
    setPrefillBudget(priceLabel);
    setPrefillNotes(`Interested in the ${tierName} package (${priceLabel}).`);
    scrollToContact();
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <ServicesAndEstimator
          currency={currency}
          onCurrencyChange={setCurrency}
          onApplyEstimate={handleApplyEstimate}
        />
        <Portfolio />
        <PricingAndProcess currency={currency} onSelectTier={handleSelectTier} />
        <ContactSection
          prefillPackage={prefillPackage}
          prefillBudget={prefillBudget}
          prefillNotes={prefillNotes}
        />
      </main>
      <Footer />
    </div>
  );
}

export default App;
