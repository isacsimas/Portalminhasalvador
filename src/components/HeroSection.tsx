import { ArrowDownRight } from 'lucide-react';
import { WHATSAPP_DEFAULT_URL } from '../data/portalData';
import { PortalWordmark, WhatsAppIcon } from './icons';
import { useParallax } from './ScrollReveal';

const SUNSET_FAROL_IMAGE =
  '/src/assets/images/farol_barra_golden_sunset_1798679568941.jpg';

const HERO_STRIPS = [
  { value: '+1.900', label: 'seguidores no Instagram' },
  { value: '292.155', label: 'visualizações em 30 dias', gold: true },
  { value: '16.419', label: 'interações em 30 dias' },
  { value: '79,2%', label: 'audiência em Salvador' },
];

const MARQUEE_PHRASES = [
  'Salvador, Bahia',
  'Divulgação de comércios locais',
  'Cobertura de eventos',
  '+1.900 seguidores',
  '292.155 visualizações em 30 dias',
  'Planos a partir de R$10',
  'Sem fidelidade',
  'Atendimento direto pelo WhatsApp',
];

export function HeroSection() {
  const { ref, offset, ratio } = useParallax(0.18);

  return (
    <section
      id="inicio"
      ref={ref}
      className="relative bg-[#011B5C] text-white pt-[60px] border-b border-[#FFFFFF]/20 overflow-hidden"
    >
      {/* Full-bleed golden sunset Farol da Barra backdrop with Ken Burns + Parallax */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={SUNSET_FAROL_IMAGE}
          alt="Pôr do sol dourado no Farol da Barra em Salvador, Bahia"
          referrerPolicy="no-referrer"
          className="w-full h-[118%] -mt-[4%] object-cover object-[70%_42%] hero-ken-burns will-change-transform"
          style={{
            transform: `translate3d(0, ${offset}px, 0)`,
          }}
        />
      </div>

      {/* Rich sapphire-to-transparent cinematic scrim keeping warm sunset visible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(100deg, rgba(1, 27, 92, 0.94) 0%, rgba(1, 39, 130, 0.80) 44%, rgba(1, 27, 92, 0.34) 76%, rgba(1, 27, 92, 0.54) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#011B5C]/95 via-[#011B5C]/45 to-transparent"
      />

      {/* Hero foreground copy with subtle parallax */}
      <div
        className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 w-full py-5 sm:py-6 lg:py-7 will-change-transform"
        style={{
          transform: `translate3d(0, ${ratio * -12}px, 0)`,
        }}
      >
        <div className="max-w-2xl">
          <div className="animate-editorial-rise flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-semibold text-[#FFFFFF] mb-2">
            <span>Portal Minha Salvador</span>
            <span aria-hidden="true" className="text-white/40">
              ·
            </span>
            <span className="text-slate-200 font-medium">
              Salvador, Bahia · @portal.minha.salvador
            </span>
          </div>

          <div className="animate-wordmark mb-3">
            <PortalWordmark
              className="h-20 sm:h-28 lg:h-32 w-auto drop-shadow-[0_12px_28px_rgba(0,0,0,0.5)] transition-transform duration-300 hover:scale-[1.03]"
              alt="Portal Minha Salvador"
            />
          </div>

          <h1
            className="animate-editorial-rise delay-100 font-display font-extrabold text-[#F8FAFC] leading-[1.05] tracking-[-0.03em] drop-shadow-[0_4px_18px_rgba(0,0,0,0.4)]"
            style={{
              fontSize: 'clamp(1.9rem, 4.2vw, 3.35rem)',
              textWrap: 'balance',
            }}
          >
            Sua marca merece ser vista por{' '}
            <span className="text-gold-gradient">Salvador!</span>
          </h1>

          <p className="animate-editorial-rise delay-200 mt-2.5 text-sm sm:text-base text-slate-100/90 leading-[1.55] max-w-[54ch] drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)]">
            Conectamos seu negócio a uma audiência local que acompanha,
            compartilha e valoriza o que acontece na cidade, de bairro em
            bairro, com alcance real e planos sem fidelidade.
          </p>

          <div className="animate-editorial-rise delay-300 mt-4 flex flex-col sm:flex-row sm:items-center gap-2.5">
            <a
              href={WHATSAPP_DEFAULT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-auto-sheen inline-flex items-center justify-center gap-2 px-6 py-3 sm:py-3.5 rounded-lg bg-[#17994B] hover:bg-[#127D3D] text-white text-sm sm:text-[15px] font-bold transition-all duration-150 whitespace-nowrap shrink-0 shadow-lg shadow-black/30 hover:-translate-y-0.5 active:scale-[0.97] group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
            >
              <WhatsAppIcon className="w-4 h-4 transition-transform duration-200 group-hover:scale-110" />
              <span>Quero anunciar</span>
            </a>

            <a
              href="#planos"
              className="btn-sheen inline-flex items-center justify-center gap-1.5 px-6 py-3 sm:py-3.5 rounded-lg bg-gradient-to-r from-[#FFFFFF] to-[#DBEAFE] hover:from-[#FFFFFF] hover:to-[#FFFFFF] text-[#011B5C] text-sm sm:text-[15px] font-extrabold transition-all duration-150 whitespace-nowrap shrink-0 shadow-lg shadow-black/30 hover:-translate-y-0.5 active:scale-[0.97] group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Ver planos</span>
              <ArrowDownRight className="w-4 h-4 animate-scroll-cue" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom stats bar + sleek marquee ticker */}
      <div className="relative z-10 bg-[#011B5C]/92 backdrop-blur-md border-t border-white/12">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-white/10">
          {HERO_STRIPS.map((item) => (
            <div key={item.label} className="px-3 sm:px-4 py-2.5 sm:py-3 lg:first:pl-0 flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2">
              <span
                className={`font-display font-extrabold text-lg sm:text-2xl tabular-nums leading-none ${
                  item.gold ? 'text-gold-gradient' : 'text-[#F8FAFC]'
                }`}
              >
                {item.value}
              </span>
              <span className="text-[11px] sm:text-xs text-slate-300 leading-tight">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Continuous refined editorial marquee */}
        <div className="marquee-wrap border-t border-[#FFFFFF]/15 bg-[#011342] py-2 overflow-hidden">
          <div className="marquee-track items-center gap-8 text-xs font-medium text-slate-300">
            {[...MARQUEE_PHRASES, ...MARQUEE_PHRASES].map((phrase, idx) => (
              <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
                <span className="hover:text-[#FFFFFF] transition-colors">{phrase}</span>
                <span aria-hidden="true" className="text-[#FFFFFF]/60">
                  ◆
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
