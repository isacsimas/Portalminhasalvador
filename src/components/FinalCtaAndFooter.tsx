import { MessageSquareText } from 'lucide-react';
import {
  WHATSAPP_BRAND_CTA_URL,
  WHATSAPP_DOUBTS_URL,
} from '../data/portalData';
import { PortalWordmark, WhatsAppIcon } from './icons';
import { Reveal, useParallax } from './ScrollReveal';

const CTA_IMAGE = '/src/assets/images/cta_salvador_baia_1798679192942.jpg';

export function FinalCtaAndFooter() {
  const { ref, offset } = useParallax(0.14);

  return (
    <>
      <section
        id="contato"
        ref={ref}
        className="relative bg-[#011B5C] text-white py-5 lg:py-6 overflow-hidden"
      >
        <img
          src={CTA_IMAGE}
          alt="Baía de Todos-os-Santos e Elevador Lacerda iluminados à noite em Salvador"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 w-full h-[120%] -top-[10%] object-cover object-center opacity-40 hero-ken-burns will-change-transform"
          style={{
            transform: `translate3d(0, ${offset}px, 0)`,
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#011B5C]/95 via-[#012782]/84 to-[#011B5C]/92"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-[#FFFFFF]/30 bg-[#011B5C]/78 backdrop-blur-md p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5 shadow-2xl shadow-black/40">
            <Reveal direction="left" className="flex flex-col sm:flex-row sm:items-center gap-5">
              <PortalWordmark
                className="h-16 sm:h-20 w-auto shrink-0 self-start sm:self-center drop-shadow-[0_10px_22px_rgba(0,0,0,0.45)]"
                alt="Logo oficial do Portal Minha Salvador"
              />
              <div className="max-w-xl">
                <h2
                  className="font-display font-extrabold text-[#F8FAFC] leading-[1.08] tracking-[-0.025em]"
                  style={{ fontSize: 'clamp(1.55rem, 2.8vw, 2.3rem)' }}
                >
                  Sua marca não pode
                  <br />
                  ficar de fora!
                </h2>
                <p className="mt-2 text-sm sm:text-[15px] text-slate-200/90 leading-relaxed">
                  Posicione sua empresa ao lado de quem conecta Salvador.
                  <br />
                  Nossa equipe está pronta para colocar sua marca em evidência.
                </p>
              </div>
            </Reveal>

            <Reveal
              direction="right"
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0"
            >
              <a
                href={WHATSAPP_BRAND_CTA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-auto-sheen inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#17994B] hover:bg-[#127D3D] text-white text-sm sm:text-[15px] font-extrabold transition-all duration-150 whitespace-nowrap shrink-0 shadow-lg shadow-black/30 hover:-translate-y-0.5 active:scale-[0.97] group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
              >
                <WhatsAppIcon className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
                <span>Quero divulgar minha marca</span>
              </a>
              <a
                href={WHATSAPP_DOUBTS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#012782] hover:bg-[#0036AB] border border-white/30 hover:border-[#FFFFFF] text-white text-sm font-bold transition-all duration-150 whitespace-nowrap shrink-0 hover:-translate-y-0.5 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
              >
                <MessageSquareText className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Tirar dúvidas</span>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      <footer className="bg-[#01113B] text-slate-300 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-4 flex items-center justify-center text-center">
          <p className="text-xs sm:text-sm text-slate-200/90">
            Valorizando os negócios que movimentam a nossa cidade.
          </p>
        </div>
      </footer>
    </>
  );
}
