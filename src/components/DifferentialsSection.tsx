import { Clock, MapPinned, MessageCircle, Store, Wallet } from 'lucide-react';
import { AnimatedLine, Reveal, SpotlightCard } from './ScrollReveal';

const DIFFERENTIALS = [
  {
    title: 'Público regional',
    description:
      'Comunicação direta com moradores e consumidores de Salvador, Bahia.',
    icon: MapPinned,
  },
  {
    title: 'Visibilidade para negócios locais',
    description:
      'Destaque real para comércios de bairro, serviços e empreendedores.',
    icon: Store,
  },
  {
    title: 'Divulgação prática',
    description:
      'Fluxo simples para alinhar datas e enviar seus materiais sem burocracia.',
    icon: Clock,
  },
  {
    title: 'Planos acessíveis',
    description: 'Valores claros a partir de R$10 e sem fidelidade.',
    icon: Wallet,
  },
  {
    title: 'Contato direto pelo WhatsApp',
    description: 'Atendimento próximo e rápido diretamente com nossa equipe.',
    icon: MessageCircle,
  },
];

export function DifferentialsSection() {
  return (
    <section
      id="diferenciais"
      className="bg-[#011B5C] text-white py-5 lg:py-6 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <p className="text-xs font-bold text-[#DBEAFE] tracking-wide mb-1">
            Diferenciais
          </p>
          <h2
            className="font-display font-extrabold text-[#F8FAFC] leading-[1.08] tracking-[-0.025em] mb-3"
            style={{ fontSize: 'clamp(1.55rem, 2.5vw, 2.15rem)' }}
          >
            Por que anunciar no Portal Minha Salvador?
          </h2>
          <AnimatedLine className="mb-4" />
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {DIFFERENTIALS.map((item, idx) => {
            const Icon = item.icon;
            const isLast = idx === DIFFERENTIALS.length - 1;
            return (
              <Reveal
                key={item.title}
                direction="up"
                delay={idx * 50}
                className={isLast ? 'sm:col-span-2 lg:col-span-2' : ''}
              >
                <SpotlightCard className="h-full rounded-xl bg-[#012782] border border-white/12 p-4 hover:border-[#FFFFFF]/45 transition-all duration-200 hover:-translate-y-0.5">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#02226F] border border-[#FFFFFF]/30 text-[#FFFFFF] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-[15px] text-[#F8FAFC] leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-[13px] text-slate-300 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
