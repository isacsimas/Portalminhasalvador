import { useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  Check,
  Clock,
  Handshake,
  Layers,
  Mic,
  Repeat2,
  ShieldCheck,
} from 'lucide-react';
import {
  buildCustomWhatsAppUrl,
  buildPlanWhatsAppUrl,
  COLLAB_DESCRIPTIONS,
  COLLAB_PLANS,
  COLLAB_VALIDITY,
  DEPOSIT_DESCRIPTION,
  DEPOSIT_OBSERVATION,
  DEPOSIT_TIERS,
  DEPOSIT_TITLE,
  DEPOSIT_VALIDITY,
  DIVULGATION_MODALITIES,
  HUMANIZED_STORIES,
  PRICING_PLANS,
  REPORTAGEM_ACTIONS,
  REPOST_DESCRIPTION,
  REPOST_NOTE,
  REPOST_PLANS,
  REPOST_VALIDITY,
  SEASONAL_DESCRIPTION,
  SEASONAL_PLANS,
  SEASONAL_VALIDITY,
  SINGLE_STORY_DESCRIPTION,
  SINGLE_STORY_PLANS,
  SINGLE_STORY_VALIDITY,
} from '../data/portalData';
import { WhatsAppIcon } from './icons';
import { AnimatedLine, Reveal, SpotlightCard } from './ScrollReveal';

type PricingTab =
  | 'todos'
  | 'modalidades'
  | 'mensal'
  | 'avulsa'
  | 'sazonais'
  | 'repost'
  | 'humanizado'
  | 'collab'
  | 'sinal';

const TABS: { id: PricingTab; label: string }[] = [
  { id: 'todos', label: 'Todos os planos' },
  { id: 'modalidades', label: 'Modalidades (5)' },
  { id: 'mensal', label: 'Plano Mensal' },
  { id: 'avulsa', label: 'Divulgação avulsa' },
  { id: 'sazonais', label: 'Divulgações sazonais' },
  { id: 'repost', label: 'Stories + Repostagem' },
  { id: 'humanizado', label: 'Stories Humanizado' },
  { id: 'collab', label: 'Collabs' },
  { id: 'sinal', label: 'Tabela de sinal' },
];

const PLAN_RULES = [
  'Divulgação nos Stories: 1 ou 2 publicações diárias conforme o plano contratado.',
  'Sem fidelidade: contrate pelo período que fizer sentido para o seu negócio.',
  'Envio prático: mande fotos, artes ou vídeos diretamente pelo WhatsApp.',
  'Renovação flexível: mantenha os mesmos materiais ou envie novos conteúdos.',
  'Alinhamento direto: tire dúvidas e combine detalhes sem burocracia.',
  'Foco local: sua marca exibida para quem acompanha os bairros de Salvador.',
];

export function PricingSection() {
  const [activeTab, setActiveTab] = useState<PricingTab>('todos');
  const [modalitiesOpen, setModalitiesOpen] = useState(false);

  const showModalitiesOverview = activeTab === 'modalidades' || modalitiesOpen;
  const showMonthly = activeTab === 'todos' || activeTab === 'mensal';
  const showSingle = activeTab === 'todos' || activeTab === 'avulsa';
  const showSeasonal = activeTab === 'todos' || activeTab === 'sazonais';
  const showRepost = activeTab === 'todos' || activeTab === 'repost';
  const showHumanized = activeTab === 'todos' || activeTab === 'humanizado';
  const showCollab = activeTab === 'todos' || activeTab === 'collab';
  const showDeposit = activeTab === 'todos' || activeTab === 'sinal';
  const showModalitiesGrid = showSingle || showSeasonal || showRepost;
  const showFeaturedPair = showHumanized || showCollab;
  const isSingleModalityFocus = activeTab !== 'todos';

  const handleToggleModalitiesButton = () => {
    if (activeTab === 'modalidades') {
      setActiveTab('todos');
      setModalitiesOpen(false);
    } else {
      setModalitiesOpen((prev) => !prev);
    }
  };

  const handleJumpToTab = (tab: PricingTab) => {
    setActiveTab(tab);
    setModalitiesOpen(false);
  };

  return (
    <section
      id="planos"
      className="bg-[#012782] text-white pt-4 pb-5 lg:py-6 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-3">
          <div>
            <p className="text-xs font-bold text-[#FFFFFF] tracking-wide mb-1">
              Planos e valores com parceria
            </p>
            <h2
              className="font-display font-extrabold text-[#F8FAFC] leading-[1.08] tracking-[-0.025em]"
              style={{ fontSize: 'clamp(1.55rem, 2.8vw, 2.3rem)' }}
            >
              Escolha a divulgação ideal para o seu negócio
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 md:justify-end">
            <button
              type="button"
              onClick={handleToggleModalitiesButton}
              aria-expanded={showModalitiesOverview}
              className={`btn-sheen inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border text-xs sm:text-sm font-bold transition-all active:scale-[0.97] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF] ${
                showModalitiesOverview
                  ? 'bg-[#FFFFFF] text-[#011B5C] border-[#FFFFFF]'
                  : 'bg-[#011B5C] hover:bg-[#0036AB] text-[#FFFFFF] border-white/30 hover:border-[#FFFFFF]'
              }`}
            >
              <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Modalidades de Divulgação (5)</span>
            </button>
          </div>
        </div>
        <AnimatedLine />

        {/* Expandable 5 official Modalidades de Divulgação panel */}
        {showModalitiesOverview && (
          <div className="mt-4 rounded-xl bg-gradient-to-br from-[#011B5C] via-[#01206B] to-[#02226F] border border-white/20 p-4 sm:p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 mb-3 border-b border-white/12">
              <div>
                <h3 className="font-display font-extrabold text-lg text-[#F8FAFC]">
                  Modalidades de Divulgação
                </h3>
                <p className="text-xs text-[#DBEAFE]">
                  Conectando pessoas e comércios de Salvador - Bahia · Consultar a tabela vigente.
                </p>
              </div>
              {activeTab !== 'modalidades' && (
                <button
                  type="button"
                  onClick={() => setModalitiesOpen(false)}
                  className="text-xs font-semibold text-slate-300 hover:text-white self-start sm:self-auto cursor-pointer"
                >
                  Ocultar ×
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
              {DIVULGATION_MODALITIES.map((mod) => (
                <div
                  key={mod.id}
                  className="rounded-lg bg-[#01164B]/85 border border-white/12 hover:border-[#FFFFFF]/45 transition-colors p-3.5 flex flex-col justify-between gap-3"
                >
                  <div>
                    <span className="font-display font-extrabold text-2xl text-[#DBEAFE] leading-none tabular-nums block">
                      {mod.number}
                    </span>
                    <h4 className="font-display font-bold text-sm text-[#FFFFFF] mt-1.5 leading-snug">
                      {mod.title}
                    </h4>
                    <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                      {mod.description}
                    </p>
                  </div>

                  {mod.whatsappMessage ? (
                    <a
                      href={buildCustomWhatsAppUrl(mod.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FFFFFF] hover:text-[#DBEAFE] transition-colors mt-auto pt-2 border-t border-white/10"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                      <span>{mod.actionLabel}</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => mod.targetTab && handleJumpToTab(mod.targetTab)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#FFFFFF] hover:text-[#DBEAFE] transition-colors mt-auto pt-2 border-t border-white/10 text-left cursor-pointer"
                    >
                      <span>{mod.actionLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Clean editorial underline filter bar */}
        <div
          role="tablist"
          aria-label="Filtrar tabelas de preços"
          className="mt-3.5 flex items-center gap-1 sm:gap-2 overflow-x-auto pb-1 border-b border-white/12 [scrollbar-width:none]"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => {
                  setActiveTab(tab.id);
                  if (tab.id !== 'modalidades') setModalitiesOpen(false);
                }}
                className={`relative px-2.5 sm:px-3 py-2.5 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF] ${
                  isActive
                    ? 'text-[#FFFFFF]'
                    : 'text-slate-300/80 hover:text-white'
                }`}
              >
                {tab.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-2 -bottom-[1px] h-[2px] bg-[#FFFFFF] transition-transform duration-300 origin-center ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* 1) Flagship 4-column Plano Minha Salvador (15, 20 e 30 dias) */}
        {showMonthly && (
          <div className="mt-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mb-3">
              <div>
                <h3 className="font-display font-bold text-lg text-[#F8FAFC]">
                  Plano Minha Salvador · 15 a 30 dias
                </h3>
                <p className="text-xs text-slate-300">
                  Divulgação contínua nos Stories com rodízio de materiais e melhor custo por dia.
                </p>
              </div>
              <span className="text-xs font-semibold text-[#DBEAFE] tabular-nums">
                A partir de R$ 40,00 · Sem fidelidade
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3 items-stretch">
              {PRICING_PLANS.map((plan, idx) => {
                const isPopular = Boolean(plan.popular);
                const whatsappUrl = buildPlanWhatsAppUrl(
                  plan.name,
                  plan.duration,
                  plan.price
                );

                const cardContent = (
                  <SpotlightCard
                    spotlightColor={
                      isPopular
                        ? 'rgba(219, 234, 254, 0.24)'
                        : 'rgba(255, 255, 255, 0.14)'
                    }
                    className={`w-full rounded-[10px] md:h-full ${
                      isPopular
                        ? 'bg-gradient-to-b from-[#0036AB] via-[#012782] to-[#01206B]'
                        : 'bg-[#011B5C] border border-white/12 hover:border-[#FFFFFF]/50'
                    }`}
                  >
                    {isPopular ? (
                      <div className="bg-gradient-to-r from-[#DBEAFE] via-[#FFFFFF] to-[#DBEAFE] text-[#011B5C] px-5 py-1.5 font-display text-xs font-extrabold flex items-center justify-between">
                        <span>Mais popular</span>
                        <span>Melhor custo/dia</span>
                      </div>
                    ) : (
                      <div
                        className="h-[3px] bg-gradient-to-r from-white/15 via-white/5 to-transparent"
                        aria-hidden="true"
                      />
                    )}

                    <div className="p-4 flex flex-col flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <h4 className="font-display font-extrabold text-xl text-[#F8FAFC] tracking-[-0.02em]">
                          {plan.duration}
                        </h4>
                        <span className="text-xs font-semibold text-[#FFFFFF]">
                          {plan.name}
                        </span>
                      </div>

                      <div className="mt-3 pb-3 border-b border-white/10">
                        <div className="flex items-center gap-2 text-xs">
                          <span className="line-through text-slate-400 tabular-nums">
                            De {plan.originalPrice}
                          </span>
                          <span className="text-[#FFFFFF] font-bold tabular-nums">
                            {plan.discountText}
                          </span>
                        </div>
                        <div className="mt-1 flex items-baseline gap-1">
                          <span className="text-sm font-bold text-slate-300">
                            R$
                          </span>
                          <span
                            className={`font-display font-extrabold text-[2.1rem] tracking-[-0.035em] leading-none tabular-nums ${
                              isPopular ? 'text-gold-gradient' : 'text-[#F8FAFC]'
                            }`}
                          >
                            {plan.priceCents}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-300/80 tabular-nums">
                          {plan.dailyCost}
                        </p>
                      </div>

                      <ul className="mt-3 space-y-1.5 text-sm text-slate-100/95 flex-1">
                        {[plan.materials, plan.stories, plan.fidelity].map(
                          (item) => (
                            <li key={item} className="flex items-start gap-2">
                              <Check
                                className="w-4 h-4 text-[#FFFFFF] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          )
                        )}
                      </ul>

                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${
                          isPopular ? 'btn-auto-sheen' : 'btn-sheen'
                        } mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#17994B] hover:bg-[#127D3D] text-white text-sm font-bold transition-all duration-150 whitespace-nowrap shrink-0 active:scale-[0.97] group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]`}
                      >
                        <WhatsAppIcon className="w-4 h-4 transition-transform duration-200 group-hover:scale-110" />
                        <span>Contratar pelo WhatsApp</span>
                      </a>
                    </div>
                  </SpotlightCard>
                );

                return (
                  <Reveal
                    key={plan.id}
                    direction="up"
                    delay={idx * 60}
                    className="md:flex md:h-full"
                  >
                    {isPopular ? (
                      <div className="gold-conic-frame w-full md:flex md:h-full">
                        {cardContent}
                      </div>
                    ) : (
                      cardContent
                    )}
                  </Reveal>
                );
              })}
            </div>
          </div>
        )}

        {/* 2) 3 compact official partnership rate tables in requested order:
               Divulgação avulsa, Divulgações sazonais, Stories + Repostagem */}
        {showModalitiesGrid && (
          <div className="mt-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mb-3">
              <div>
                <h3 className="font-display font-bold text-lg text-[#F8FAFC]">
                  Outras modalidades · Valores com parceria
                </h3>
                <p className="text-xs text-slate-300">
                  Escolha o formato avulso, sazonal ou para eventos e chame direto no WhatsApp.
                </p>
              </div>
              <span className="text-xs font-medium text-slate-300 tabular-nums">
                Tabela vigente a partir de: 15/12/2026
              </span>
            </div>

            <div
              className={`grid grid-cols-1 gap-3 items-start ${
                isSingleModalityFocus ? 'max-w-3xl' : 'lg:grid-cols-3'
              }`}
            >
              {/* 1st: Divulgação avulsa (24h) */}
              {showSingle && (
                <Reveal direction="up" delay={0}>
                  <SpotlightCard
                    tilt={!isSingleModalityFocus}
                    className="w-full rounded-xl bg-[#011B5C] border border-white/14 hover:border-[#FFFFFF]/45 transition-colors flex flex-col"
                  >
                    <div className="p-4 flex flex-col">
                      <div className="flex items-start gap-2.5 pb-2.5 border-b border-white/10">
                        <div className="w-8 h-8 rounded-lg bg-[#02226F] border border-white/25 text-[#FFFFFF] flex items-center justify-center shrink-0">
                          <Clock className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-display font-bold text-base text-[#F8FAFC] leading-tight">
                            Divulgação avulsa
                          </h4>
                          <p className="text-xs text-[#DBEAFE] mt-0.5 tabular-nums">
                            Publicação individual · Duração de 24H
                          </p>
                        </div>
                      </div>

                      <div className="mt-2 overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="border-b border-white/12 text-[11px] font-semibold text-slate-300 uppercase tracking-wider">
                              <th className="py-1.5 pr-2">Stories</th>
                              <th className="py-1.5 px-2">Valor</th>
                              <th className="py-1.5 pl-2 text-right">Ação</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/8 text-sm">
                            {SINGLE_STORY_PLANS.map((item) => {
                              const storyWord =
                                item.stories === '1' ? 'story' : 'stories';
                              const url = buildCustomWhatsAppUrl(
                                `Olá! Tenho interesse na Divulgação Avulsa de ${item.stories} ${storyWord} (${item.duration} — por ${item.price}) no Portal Minha Salvador.`
                              );
                              return (
                                <tr
                                  key={item.id}
                                  className="hover:bg-white/[0.04] transition-colors"
                                >
                                  <td className="py-2 pr-2 align-middle">
                                    <span className="font-display font-bold text-[#F8FAFC] block leading-tight">
                                      {item.stories} {storyWord}
                                    </span>
                                    <span className="text-[11px] text-slate-300/85">
                                      Duração {item.duration}
                                    </span>
                                  </td>
                                  <td className="py-2 px-2 align-middle tabular-nums">
                                    <div className="flex items-center gap-1.5 text-[11px]">
                                      <span className="line-through text-slate-400">
                                        {item.originalPrice}
                                      </span>
                                      <span className="font-bold text-[#DBEAFE]">
                                        {item.discountText}
                                      </span>
                                    </div>
                                    <span className="font-display font-extrabold text-base text-[#FFFFFF] leading-tight">
                                      {item.price}
                                    </span>
                                  </td>
                                  <td className="py-2 pl-2 align-middle text-right">
                                    <a
                                      href={url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      aria-label={`Contratar ${item.stories} ${storyWord} ${item.stories === '1' ? 'avulso' : 'avulsos'} por ${item.price}`}
                                      className="btn-sheen inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#17994B] hover:bg-[#127D3D] text-white text-xs font-bold transition-all active:scale-95 whitespace-nowrap"
                                    >
                                      <WhatsAppIcon className="w-3.5 h-3.5" />
                                      <span>Contratar</span>
                                    </a>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>

                      <p className="mt-2.5 pt-2.5 border-t border-white/10 text-xs text-slate-300/90 leading-relaxed">
                        {SINGLE_STORY_DESCRIPTION}
                      </p>
                      <p className="mt-2 text-[11px] text-slate-400 tabular-nums">
                        Vigente a partir de {SINGLE_STORY_VALIDITY}
                      </p>
                    </div>
                  </SpotlightCard>
                </Reveal>
              )}

              {/* 2nd: Divulgações sazonais */}
              {showSeasonal && (
                <Reveal direction="up" delay={60}>
                  <SpotlightCard
                    tilt={!isSingleModalityFocus}
                    className="w-full rounded-xl bg-[#011B5C] border border-white/14 hover:border-[#FFFFFF]/45 transition-colors flex flex-col"
                  >
                    <div className="p-4 flex flex-col">
                      <div className="flex items-start gap-2.5 pb-2.5 border-b border-white/10">
                        <div className="w-8 h-8 rounded-lg bg-[#02226F] border border-white/25 text-[#FFFFFF] flex items-center justify-center shrink-0">
                          <CalendarDays className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-display font-bold text-base text-[#F8FAFC] leading-tight">
                            Divulgações sazonais
                          </h4>
                          <p className="text-xs text-[#DBEAFE] mt-0.5 tabular-nums">
                            3, 5 ou 7 dias · Até 5 materiais · 1 a 2 stories/dia
                          </p>
                        </div>
                      </div>

                      <div className="mt-2 overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="border-b border-white/12 text-[11px] font-semibold text-slate-300 uppercase tracking-wider">
                              <th className="py-1.5 pr-2">Tempo</th>
                              <th className="py-1.5 px-2">Valor</th>
                              <th className="py-1.5 pl-2 text-right">Ação</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/8 text-sm">
                            {SEASONAL_PLANS.map((item) => {
                              const url = buildCustomWhatsAppUrl(
                                `Olá! Tenho interesse na Divulgação Sazonal de ${item.duration} (${item.materials} materiais, ${item.storiesPerDay} stories/dia — por ${item.price}) no Portal Minha Salvador.`
                              );
                              return (
                                <tr
                                  key={item.id}
                                  className="hover:bg-white/[0.04] transition-colors"
                                >
                                  <td className="py-2 pr-2 align-middle">
                                    <span className="font-display font-bold text-[#F8FAFC] block leading-tight">
                                      {item.duration}
                                    </span>
                                    <span className="text-[11px] text-slate-300/85">
                                      {item.materials} mat. · {item.storiesPerDay} stories/dia
                                    </span>
                                  </td>
                                  <td className="py-2 px-2 align-middle tabular-nums">
                                    <div className="flex items-center gap-1.5 text-[11px]">
                                      <span className="line-through text-slate-400">
                                        {item.originalPrice}
                                      </span>
                                      <span className="font-bold text-[#DBEAFE]">
                                        {item.discountText}
                                      </span>
                                    </div>
                                    <span className="font-display font-extrabold text-base text-[#FFFFFF] leading-tight">
                                      {item.price}
                                    </span>
                                  </td>
                                  <td className="py-2 pl-2 align-middle text-right">
                                    <a
                                      href={url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      aria-label={`Contratar divulgação sazonal ${item.duration} por ${item.price}`}
                                      className="btn-sheen inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#17994B] hover:bg-[#127D3D] text-white text-xs font-bold transition-all active:scale-95 whitespace-nowrap"
                                    >
                                      <WhatsAppIcon className="w-3.5 h-3.5" />
                                      <span>Contratar</span>
                                    </a>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>

                      <p className="mt-2.5 pt-2.5 border-t border-white/10 text-xs text-slate-300/90 leading-relaxed">
                        {SEASONAL_DESCRIPTION}
                      </p>
                      <p className="mt-2 text-[11px] text-slate-400 tabular-nums">
                        Vigente a partir de {SEASONAL_VALIDITY}
                      </p>
                    </div>
                  </SpotlightCard>
                </Reveal>
              )}

              {/* 3rd: Stories + Repostagem */}
              {showRepost && (
                <Reveal direction="up" delay={120}>
                  <SpotlightCard
                    tilt={!isSingleModalityFocus}
                    className="w-full rounded-xl bg-[#011B5C] border border-white/14 hover:border-[#FFFFFF]/45 transition-colors flex flex-col"
                  >
                    <div className="p-4 flex flex-col">
                      <div className="flex items-start gap-2.5 pb-2.5 border-b border-white/10">
                        <div className="w-8 h-8 rounded-lg bg-[#02226F] border border-white/25 text-[#FFFFFF] flex items-center justify-center shrink-0">
                          <Repeat2 className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-display font-bold text-base text-[#F8FAFC] leading-tight">
                            Stories + Repostagem
                          </h4>
                          <p className="text-xs text-[#DBEAFE] mt-0.5 tabular-nums">
                            Até 7 dias · Ideal para shows, bandas e eventos
                          </p>
                        </div>
                      </div>

                      <div className="mt-2 overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="border-b border-white/12 text-[11px] font-semibold text-slate-300 uppercase tracking-wider">
                              <th className="py-1.5 pr-2">Pacote</th>
                              <th className="py-1.5 px-2">Valor</th>
                              <th className="py-1.5 pl-2 text-right">Ação</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/8 text-sm">
                            {REPOST_PLANS.map((item) => {
                              const storyWord =
                                item.stories === '1' ? 'story' : 'stories';
                              const repostWord =
                                item.repost === '1'
                                  ? 'repostagem'
                                  : 'repostagens';
                              const url = buildCustomWhatsAppUrl(
                                `Olá! Tenho interesse no pacote Stories + Repostagem (${item.stories} ${storyWord} + ${item.repost} ${repostWord}, ${item.duration} — por ${item.price}) no Portal Minha Salvador.`
                              );
                              return (
                                <tr
                                  key={item.id}
                                  className="hover:bg-white/[0.04] transition-colors"
                                >
                                  <td className="py-2 pr-2 align-middle">
                                    <span className="font-display font-bold text-[#F8FAFC] block leading-tight">
                                      {item.stories} {storyWord} + {item.repost} repost.
                                    </span>
                                    <span className="text-[11px] text-slate-300/85">
                                      {item.duration}
                                    </span>
                                  </td>
                                  <td className="py-2 px-2 align-middle tabular-nums">
                                    <div className="flex items-center gap-1.5 text-[11px]">
                                      <span className="line-through text-slate-400">
                                        {item.originalPrice}
                                      </span>
                                      <span className="font-bold text-[#DBEAFE]">
                                        {item.discountText}
                                      </span>
                                    </div>
                                    <span className="font-display font-extrabold text-base text-[#FFFFFF] leading-tight">
                                      {item.price}
                                    </span>
                                  </td>
                                  <td className="py-2 pl-2 align-middle text-right">
                                    <a
                                      href={url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      aria-label={`Contratar ${item.stories} ${storyWord} e ${item.repost} ${repostWord} por ${item.price}`}
                                      className="btn-sheen inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#17994B] hover:bg-[#127D3D] text-white text-xs font-bold transition-all active:scale-95 whitespace-nowrap"
                                    >
                                      <WhatsAppIcon className="w-3.5 h-3.5" />
                                      <span>Contratar</span>
                                    </a>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>

                      <div className="mt-2.5 pt-2.5 border-t border-white/10 space-y-1 text-xs text-slate-300/90 leading-relaxed">
                        <p>{REPOST_DESCRIPTION}</p>
                        <p className="text-[#DBEAFE]">{REPOST_NOTE}</p>
                      </div>
                      <p className="mt-2 text-[11px] text-slate-400 tabular-nums">
                        Vigente a partir de {REPOST_VALIDITY}
                      </p>
                    </div>
                  </SpotlightCard>
                </Reveal>
              )}
            </div>
          </div>
        )}

        {/* 3) Stories Humanizado (R$ 80,00) & Divulgações em Collab (Reels/Feed) */}
        {showFeaturedPair && (
          <div
            className={`mt-4 grid grid-cols-1 gap-3 items-start ${
              isSingleModalityFocus ? 'max-w-3xl' : 'lg:grid-cols-12'
            }`}
          >
            {showHumanized && (
              <Reveal
                direction="up"
                delay={40}
                className={isSingleModalityFocus ? '' : 'lg:col-span-5'}
              >
                <SpotlightCard
                  tilt={!isSingleModalityFocus}
                  className="w-full rounded-xl bg-gradient-to-br from-[#0036AB]/90 via-[#01206B] to-[#011B5C] border border-white/25 hover:border-[#FFFFFF]/60 transition-colors p-4 sm:p-5"
                >
                  <div className="flex items-start gap-3 pb-3 border-b border-white/12">
                    <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#FFFFFF] to-[#DBEAFE] text-[#011B5C] flex items-center justify-center shrink-0">
                      <Mic className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="font-display font-extrabold text-lg text-[#F8FAFC] leading-tight">
                        {HUMANIZED_STORIES.title}
                      </h4>
                      <p className="text-xs text-[#DBEAFE] mt-0.5">
                        {HUMANIZED_STORIES.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex items-baseline gap-1 tabular-nums">
                    <span className="text-sm font-bold text-slate-300">R$</span>
                    <span className="font-display font-extrabold text-[2.25rem] leading-none text-gold-gradient tracking-[-0.03em]">
                      {HUMANIZED_STORIES.priceCents}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm text-slate-200 leading-relaxed">
                    {HUMANIZED_STORIES.description}
                  </p>

                  <ul className="mt-3 space-y-1.5 text-xs sm:text-[13px] text-slate-100/95">
                    {HUMANIZED_STORIES.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          className="w-3.5 h-3.5 text-[#FFFFFF] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={buildCustomWhatsAppUrl(
                      `Olá! Tenho interesse no ${HUMANIZED_STORIES.title} (${HUMANIZED_STORIES.price}) no Portal Minha Salvador. Pode me passar os próximos passos?`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-auto-sheen mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#17994B] hover:bg-[#127D3D] text-white text-sm font-bold transition-all active:scale-[0.97] whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Contratar Stories Humanizado</span>
                  </a>
                </SpotlightCard>
              </Reveal>
            )}

            {showCollab && (
              <Reveal
                direction="up"
                delay={90}
                className={isSingleModalityFocus ? '' : 'lg:col-span-7'}
              >
                <SpotlightCard
                  tilt={!isSingleModalityFocus}
                  className="w-full rounded-xl bg-[#011B5C] border border-white/14 hover:border-[#FFFFFF]/45 transition-colors p-4 sm:p-5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 pb-2.5 border-b border-white/10">
                    <div className="flex items-start gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-[#02226F] border border-white/25 text-[#FFFFFF] flex items-center justify-center shrink-0">
                        <Handshake className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div>
                        <h4 className="font-display font-bold text-base text-[#F8FAFC] leading-tight">
                          Divulgações em Collabs · Reels/Feed
                        </h4>
                        <p className="text-xs text-[#DBEAFE] mt-0.5">
                          Permanente · Valores com parceria
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] text-slate-400 tabular-nums shrink-0">
                      Vigente a partir de {COLLAB_VALIDITY}
                    </span>
                  </div>

                  <div className="mt-2 overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-white/12 text-[11px] font-semibold text-slate-300 uppercase tracking-wider">
                          <th className="py-1.5 pr-2">Tipo</th>
                          <th className="py-1.5 px-2">Local</th>
                          <th className="py-1.5 px-2">Valor</th>
                          <th className="py-1.5 pl-2 text-right">Ação</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/8 text-sm">
                        {COLLAB_PLANS.map((item) => {
                          const collabWord =
                            item.quantity === '1' ? 'Collab' : 'Collabs';
                          const url = buildCustomWhatsAppUrl(
                            `Olá! Tenho interesse em ${item.quantity} ${collabWord} (${item.duration}, ${item.location} — por ${item.price}) no Portal Minha Salvador.`
                          );
                          return (
                            <tr
                              key={item.id}
                              className="hover:bg-white/[0.04] transition-colors"
                            >
                              <td className="py-2 pr-2 align-middle">
                                <span className="font-display font-bold text-[#F8FAFC] block leading-tight">
                                  {item.quantity} {collabWord}
                                </span>
                                <span className="text-[11px] text-slate-300/85">
                                  {item.duration}
                                </span>
                              </td>
                              <td className="py-2 px-2 align-middle text-xs text-slate-200 whitespace-nowrap">
                                {item.location}
                              </td>
                              <td className="py-2 px-2 align-middle tabular-nums">
                                <div className="flex items-center gap-1.5 text-[11px]">
                                  <span className="line-through text-slate-400">
                                    {item.originalPrice}
                                  </span>
                                  <span className="font-bold text-[#DBEAFE]">
                                    {item.discountText}
                                  </span>
                                </div>
                                <span className="font-display font-extrabold text-base text-[#FFFFFF] leading-tight">
                                  {item.price}
                                </span>
                              </td>
                              <td className="py-2 pl-2 align-middle text-right">
                                <a
                                  href={url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="btn-sheen inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#17994B] hover:bg-[#127D3D] text-white text-xs font-bold transition-all active:scale-95 whitespace-nowrap"
                                >
                                  <WhatsAppIcon className="w-3.5 h-3.5" />
                                  <span>Contratar</span>
                                </a>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  <div className="mt-2.5 pt-2.5 border-t border-white/10 space-y-1.5 text-xs text-slate-300/90 leading-relaxed">
                    {COLLAB_DESCRIPTIONS.map((text) => (
                      <p key={text}>{text}</p>
                    ))}
                  </div>
                </SpotlightCard>
              </Reveal>
            )}
          </div>
        )}

        {/* 4) Compact Tabela de Sinal · Reportagem, Matéria e Publicidade */}
        {showDeposit && (
          <Reveal direction="up" delay={80}>
            <div className="mt-4 rounded-xl bg-gradient-to-br from-[#011B5C] via-[#011B5C] to-[#02226F] border border-white/18 overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-5 p-4 sm:p-5 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/12">
                  <div>
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <div className="w-8 h-8 rounded-lg bg-[#0036AB] border border-white/25 text-[#FFFFFF] flex items-center justify-center shrink-0">
                        <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <h3 className="font-display font-bold text-base sm:text-lg text-[#F8FAFC] leading-tight">
                        {DEPOSIT_TITLE}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-200/95 leading-relaxed mt-1.5">
                      {DEPOSIT_DESCRIPTION}
                    </p>
                  </div>

                  <div className="mt-3.5 pt-3 border-t border-white/10 space-y-2.5">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {REPORTAGEM_ACTIONS.map((action) => (
                        <a
                          key={action.id}
                          href={buildCustomWhatsAppUrl(action.whatsappMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-sheen inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg bg-[#17994B] hover:bg-[#127D3D] text-white text-xs font-bold transition-all active:scale-95 whitespace-nowrap"
                        >
                          <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                          <span>{action.label}</span>
                        </a>
                      ))}
                    </div>
                    <span className="block text-[11px] text-slate-400 tabular-nums">
                      Vigente a partir de: {DEPOSIT_VALIDITY}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-7 p-4 sm:p-5 flex flex-col justify-center gap-3">
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {DEPOSIT_TIERS.map((tier) => (
                      <div
                        key={tier.id}
                        className="rounded-lg bg-[#01164B]/80 border border-white/12 hover:border-[#FFFFFF]/45 transition-colors px-2.5 py-2.5 text-center tabular-nums"
                      >
                        <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                          A partir de
                        </span>
                        <span className="block font-display font-bold text-sm text-[#F8FAFC] mt-0.5">
                          {tier.fromValue}
                        </span>
                        <div className="my-1.5 h-px bg-white/12" aria-hidden="true" />
                        <span className="block text-[10px] font-semibold uppercase tracking-wide text-[#DBEAFE]">
                          Sinal / Entrada
                        </span>
                        <span className="block font-display font-extrabold text-base text-[#FFFFFF] mt-0.5">
                          {tier.depositValue}
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className="text-xs text-[#DBEAFE] bg-[#01164B]/65 border border-white/12 rounded-lg px-3.5 py-2.5 leading-relaxed">
                    <strong className="text-[#FFFFFF] font-bold">Observação:</strong>{' '}
                    {DEPOSIT_OBSERVATION}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* Attached compact rules band (without 'Tirar dúvidas no WhatsApp') */}
        <Reveal direction="fade" delay={100}>
          <div className="mt-4 rounded-xl bg-[#011B5C] border border-white/12 px-4 py-4 sm:px-5">
            <div className="mb-3 pb-2.5 border-b border-white/10">
              <h3 className="font-display font-bold text-base text-[#F8FAFC]">
                Como funciona o Plano Minha Salvador
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-2 text-xs sm:text-[13px] text-slate-200/90">
              {PLAN_RULES.map((rule) => (
                <div key={rule} className="flex items-start gap-2">
                  <Check
                    className="w-3.5 h-3.5 text-[#FFFFFF] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{rule}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
