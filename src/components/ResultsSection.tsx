import { useEffect, useRef, useState } from 'react';
import { TrendingUp } from 'lucide-react';
import { PORTAL_STATS } from '../data/portalData';
import { Reveal, SpotlightCard } from './ScrollReveal';

function formatPtBr(value: number): string {
  return value.toLocaleString('pt-BR');
}

function useInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

function AnimatedNumber({
  target,
  prefix = '',
  active,
}: {
  target: number;
  prefix?: string;
  active: boolean;
}) {
  const [displayValue, setDisplayValue] = useState(target);
  const ran = useRef(false);

  useEffect(() => {
    if (!active || ran.current) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      ran.current = true;
      setDisplayValue(target);
      return;
    }

    ran.current = true;
    const duration = 1200;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayValue(Math.round(target * eased));
      if (t < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(target);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [active, target]);

  return (
    <span className="tabular-nums">
      {prefix}
      {formatPtBr(displayValue)}
    </span>
  );
}

const STAT_INDEX = ['01', '02', '03', '04'];

export function ResultsSection() {
  const { ref, inView } = useInView(0.1);

  return (
    <section
      id="resultados"
      ref={ref}
      className="bg-gradient-to-b from-[#02226F] to-[#012782] text-white py-5 lg:py-6 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Media Kit Header */}
        <div className="rounded-xl bg-[#011B5C]/90 border border-white/15 overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-white/12 text-center">
            <p className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-[#DBEAFE] tracking-wide mb-1">
              <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mídia Kit · Benchmarking de engajamento</span>
            </p>
            <h2
              className="font-display font-extrabold text-[#F8FAFC] leading-[1.08] tracking-[-0.025em]"
              style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.25rem)' }}
            >
              Alcance real que impulsiona o crescimento da sua marca
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed lg:whitespace-nowrap">
              Indicadores que comprovam a presença e o engajamento do Portal
              Minha Salvador junto ao público local.
            </p>
          </div>

          {/* 4-column Media Kit KPI strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/12">
            {PORTAL_STATS.map((stat, idx) => (
              <Reveal key={stat.id} direction="up" delay={idx * 55} className="flex">
                <SpotlightCard className="w-full p-4 sm:p-5 transition-colors">
                  <div className="flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[11px] font-bold text-[#93C5FD] tabular-nums">
                          {STAT_INDEX[idx]}
                        </span>
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                          Benchmarking
                        </span>
                      </div>
                      <p
                        className={`font-display font-extrabold text-3xl sm:text-[2.1rem] tracking-[-0.03em] leading-none ${
                          idx === 1 ? 'text-gold-gradient' : 'text-[#F8FAFC]'
                        }`}
                      >
                        <AnimatedNumber
                          target={stat.value}
                          prefix={stat.prefix}
                          active={inView}
                        />
                      </p>
                      <p className="mt-2 text-sm font-semibold text-white leading-snug">
                        {stat.label}
                      </p>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-300/85">{stat.detail}</p>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
