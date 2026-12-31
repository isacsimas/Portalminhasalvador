import { Calendar, Megaphone, Newspaper, Store } from 'lucide-react';
import { AnimatedLine, Reveal, SpotlightCard } from './ScrollReveal';

const ABOUT_PILLARS = [
  {
    index: '01',
    title: 'Comunicação local',
    description:
      'Linguagem próxima e direta sobre o cotidiano, as pautas e as novidades dos bairros de Salvador.',
    icon: Megaphone,
  },
  {
    index: '02',
    title: 'Divulgação de comércios',
    description:
      'Espaço para lojas, bares, restaurantes e empreendedores mostrarem seu negócio à cidade.',
    icon: Store,
  },
  {
    index: '03',
    title: 'Cobertura de eventos',
    description:
      'Registro de inaugurações, ações comunitárias e eventos que movimentam a capital baiana.',
    icon: Calendar,
  },
  {
    index: '04',
    title: 'Conteúdo relevante para a comunidade',
    description:
      'Informações úteis e pautas de serviço que aproximam o portal de quem vive em Salvador.',
    icon: Newspaper,
  },
];

export function AboutSection() {
  return (
    <section
      id="sobre"
      className="bg-[#011B5C] text-white py-5 lg:py-6 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <Reveal direction="left" className="lg:col-span-5 flex flex-col justify-start">
            <div>
              <p className="text-xs font-bold text-[#DBEAFE] tracking-wide mb-1.5">
                Portal Minha Salvador
              </p>
              <h2
                className="font-display font-extrabold text-[#F8FAFC] leading-[1.08] tracking-[-0.025em]"
                style={{ fontSize: 'clamp(1.65rem, 2.8vw, 2.25rem)' }}
              >
                Nosso diferencial
              </h2>
              <AnimatedLine className="my-3" />
              <p className="text-sm text-slate-200/95 leading-[1.65]">
                O Portal Minha Salvador se destaca por trazer uma comunicação
                próxima, diversificada e conectada com a realidade dos
                soteropolitanos. Além de informar, buscamos valorizar os
                bairros, dar visibilidade aos pequenos e grandes negócios,
                apresentar histórias, curiosidades, oportunidades e iniciativas
                que movimentam nossa cidade. Tudo isso seguindo nossa identidade
                própria, com uma linguagem e uma forma de comunicar que refletem
                a essência de Salvador. Nosso compromisso é ir além da
                informação, criando conexões entre pessoas, comércios e
                comunidades, dando visibilidade ao que acontece na nossa cidade
                e merece ser visto.
              </p>
            </div>

          </Reveal>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3">
            {ABOUT_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} direction="up" delay={idx * 55} className="sm:flex sm:h-full">
                  <SpotlightCard className="w-full rounded-xl bg-[#012782] border border-white/12 p-4 transition-all duration-200 hover:border-[#FFFFFF]/50 hover:-translate-y-0.5">
                    <div className="flex gap-3.5 items-start">
                      <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#FFFFFF] to-[#DBEAFE] text-[#011B5C] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="font-display font-bold text-base text-[#F8FAFC] leading-snug">
                            {pillar.title}
                          </h3>
                          <span className="text-xs font-semibold text-[#FFFFFF]/80 tabular-nums shrink-0">
                            {pillar.index}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
