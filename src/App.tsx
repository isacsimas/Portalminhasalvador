/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AboutSection } from './components/AboutSection';
import { DifferentialsSection } from './components/DifferentialsSection';
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PaymentConditionsSection } from './components/PaymentConditionsSection';
import { PricingSection } from './components/PricingSection';
import { RegionsSection } from './components/RegionsSection';
import { ResultsSection } from './components/ResultsSection';
import { BackToTopButton, ScrollProgressBar } from './components/ScrollReveal';

export default function App() {
  return (
    <div className="min-h-screen bg-[#012782] text-[#F8FAFC]">
      <ScrollProgressBar />

      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#FFFFFF] focus:text-[#01164B] focus:font-bold"
      >
        Pular para o conteúdo principal
      </a>

      <Header />

      <main id="conteudo-principal">
        <HeroSection />
        <PricingSection />
        <AboutSection />
        <ResultsSection />
        <DifferentialsSection />
        <PaymentConditionsSection />
        <RegionsSection />
        <FinalCtaAndFooter />
      </main>

      <BackToTopButton />
    </div>
  );
}
