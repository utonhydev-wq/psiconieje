import React from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { Reveal } from './Reveal';

export function LocationSection() {
  return (
    <section
      id="localizacao"
      className="border-t border-[#EFE6E0] bg-[#FCF9F7] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Location Text & Maps Action */}
            <div className="flex flex-col justify-center lg:col-span-5">
              <p className="text-sm font-medium text-[#8C6D5E]">Localização</p>

              <h2 className="mt-2 font-editorial text-[clamp(2rem,3.6vw,3rem)] font-medium leading-tight text-[#3B2D26]">
                Onde me encontrar
              </h2>

              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#5C473D]">
                Atendimento presencial em{' '}
                <strong className="font-medium text-[#3B2D26]">
                  {SITE_CONFIG.location}
                </strong>
                .
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#7A6358]">
                Também disponível na modalidade on-line, oferecendo flexibilidade para o seu acompanhamento psicológico.
              </p>

              <div className="mt-8">
                <a
                  href={SITE_CONFIG.maps.shareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#6B4F43] bg-[#6B4F43] px-7 py-3 text-sm sm:text-base font-medium text-[#FCF9F7] transition-colors duration-150 hover:bg-[#563E34] whitespace-nowrap"
                >
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Ver localização no Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-80" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Clean City-Level Map Preview of Piedade/SP (no fabricated street address) */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-[#E6DBD4] bg-[#F3EBE5]">
                <div className="relative h-[280px] sm:h-[340px] w-full">
                  <iframe
                    title="Mapa de referência da cidade de Piedade, SP"
                    src={SITE_CONFIG.maps.cityEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0 grayscale-[20%] contrast-[0.96] sepia-[8%]"
                  />
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-[#E6DBD4] bg-[#FFFFFF] px-5 py-3.5 text-xs text-[#7A6358]">
                  <span>Região de {SITE_CONFIG.location}</span>
                  <a
                    href={SITE_CONFIG.maps.shareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#6B4F43] underline underline-offset-4 hover:text-[#3B2D26] whitespace-nowrap"
                  >
                    Abrir no mapa
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
