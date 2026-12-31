import {
  buildNeighborhoodWhatsAppUrl,
  SALVADOR_NEIGHBORHOODS,
} from '../data/portalData';
import { AnimatedLine } from './ScrollReveal';

export function RegionsSection() {
  return (
    <section
      id="regioes"
      className="bg-[#011B5C] text-white py-5 lg:py-6 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 pb-3">
          <div>
            <p className="text-xs font-bold text-[#DBEAFE] tracking-wide mb-1">
              Bairros de Salvador
            </p>
            <h2
              className="font-display font-extrabold text-[#F8FAFC] leading-[1.08] tracking-[-0.025em]"
              style={{ fontSize: 'clamp(1.55rem, 2.6vw, 2.2rem)' }}
            >
              Regiões que alcançamos
            </h2>
          </div>
          <p className="text-sm text-slate-300 md:text-right max-w-md leading-snug">
            Identifique seu bairro na lista abaixo para solicitar divulgações,
            coberturas, parcerias ou outros serviços na sua região.
          </p>
        </div>
        <AnimatedLine />

        <div className="mt-4 rounded-xl bg-[#012782] border border-white/15 p-4 sm:p-5">
          <ul
            aria-label="Lista alfabética dos bairros de Salvador"
            className="columns-2 sm:columns-3 md:columns-4 lg:columns-5 gap-x-6"
          >
            {SALVADOR_NEIGHBORHOODS.map((neighborhood) => (
              <li key={neighborhood} className="break-inside-avoid">
                <a
                  href={buildNeighborhoodWhatsAppUrl(neighborhood)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block py-1 px-2 -mx-2 rounded-md text-sm text-slate-100 hover:text-[#FFFFFF] hover:bg-white/10 hover:underline underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
                >
                  {neighborhood}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
