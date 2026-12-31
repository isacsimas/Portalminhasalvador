import { Banknote, CreditCard, Info, Plus, QrCode } from 'lucide-react';
import {
  PAYMENT_IMPORTANT_NOTES,
  PAYMENT_METHODS,
} from '../data/portalData';
import { AnimatedLine, Reveal, SpotlightCard } from './ScrollReveal';

const METHOD_ICONS = [Banknote, QrCode, CreditCard, Plus];

export function PaymentConditionsSection() {
  return (
    <section
      id="pagamento"
      className="bg-[#012782] text-white py-5 lg:py-6 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 pb-3">
          <div>
            <p className="text-xs font-bold text-[#DBEAFE] tracking-wide mb-1">
              Condições de Pagamento
            </p>
            <h2
              className="font-display font-extrabold text-[#F8FAFC] leading-[1.08] tracking-[-0.025em]"
              style={{ fontSize: 'clamp(1.55rem, 2.6vw, 2.2rem)' }}
            >
              Formas de Pagamento
            </h2>
          </div>
          <p className="text-sm text-slate-300 md:text-right max-w-sm leading-snug">
            Flexibilidade para você, com a condição certa para cada serviço.
          </p>
        </div>
        <AnimatedLine />

        <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Left: Modalidades que aceitamos */}
          <div className="lg:col-span-6 rounded-xl bg-[#011B5C] border border-white/15 p-4 sm:p-5 flex flex-col">
            <h3 className="font-display font-bold text-base text-[#FFFFFF] mb-3 pb-2.5 border-b border-white/10">
              Modalidades que aceitamos
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 flex-1">
              {PAYMENT_METHODS.map((method, idx) => {
                const Icon = METHOD_ICONS[idx] ?? Banknote;
                return (
                  <Reveal key={method.id} direction="up" delay={idx * 50} className="sm:flex sm:h-full">
                    <SpotlightCard className="w-full rounded-lg bg-[#012782]/90 border border-white/12 hover:border-[#FFFFFF]/45 transition-colors p-3.5">
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#FFFFFF] to-[#DBEAFE] text-[#011B5C] flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-display font-bold text-sm text-[#FFFFFF] leading-snug">
                            {method.title}
                          </h4>
                          <p className="mt-0.5 text-xs text-slate-300 leading-relaxed">
                            {method.description}
                          </p>
                        </div>
                      </div>
                    </SpotlightCard>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Right: IMPORTANTE ENTENDER */}
          <Reveal direction="right" delay={70} className="lg:col-span-6 flex">
            <div className="w-full rounded-xl bg-[#011B5C] border border-white/20 p-4 sm:p-5 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-3 pb-2.5 border-b border-white/10">
                <div className="w-7 h-7 rounded-lg bg-[#0036AB] border border-white/25 text-[#FFFFFF] flex items-center justify-center shrink-0">
                  <Info className="w-4 h-4" aria-hidden="true" />
                </div>
                <h3 className="font-display font-extrabold text-sm sm:text-base tracking-wide text-[#FFFFFF] uppercase">
                  Importante entender
                </h3>
              </div>

              <div className="space-y-2.5 text-xs sm:text-sm text-slate-200/95 leading-relaxed">
                {PAYMENT_IMPORTANT_NOTES.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
