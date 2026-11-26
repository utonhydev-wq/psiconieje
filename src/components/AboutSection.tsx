import React from 'react';
import { SITE_CONFIG } from '../config/site';
import { BotanicalSprig } from './Icons';
import { Reveal } from './Reveal';

const CREDENTIALS = [
  {
    label: 'Atuação',
    value: 'Psicóloga de mulheres',
  },
  {
    label: 'Registro profissional',
    value: SITE_CONFIG.crp,
  },
  {
    label: 'Atendimento presencial',
    value: SITE_CONFIG.location,
  },
  {
    label: 'Atendimento on-line',
    value: 'Sessões por videochamada',
  },
];

export function AboutSection() {
  const hasPhoto = Boolean(SITE_CONFIG.professionalPhotoUrl);

  return (
    <section
      id="sobre"
      className="border-t border-[#EFE6E0] bg-[#FFFFFF] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Dedicated Space Reserved for Future Professional Photograph */}
            <div className="lg:col-span-5">
              <div className="relative h-full min-h-[340px] sm:min-h-[400px] overflow-hidden rounded-t-[160px] rounded-b-2xl border border-[#E6DBD4] bg-gradient-to-b from-[#F6EAE7] to-[#F3ECE6] flex flex-col items-center justify-center p-8 text-center">
                {hasPhoto ? (
                  <img
                    src={SITE_CONFIG.professionalPhotoUrl}
                    alt={`Retrato profissional da psicóloga ${SITE_CONFIG.name}`}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : (
                  <>
                    <div className="pointer-events-none absolute inset-4 rounded-t-[148px] rounded-b-xl border border-[#DFCFC6]/70" />
                    <BotanicalSprig className="h-28 w-20 text-[#9E7E70]/65" />
                    <p className="mt-4 font-editorial text-3xl tracking-wide text-[#5C473D]">
                      NP
                    </p>
                    <p className="mt-3 max-w-[220px] text-xs leading-relaxed text-[#8A7165]">
                      Espaço reservado para fotografia profissional de {SITE_CONFIG.name}
                    </p>
                  </>
                )}
              </div>
            </div>

            {/* Humanized Professional Presentation */}
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-sm font-medium text-[#8C6D5E]">
                Sobre a profissional
              </p>

              <h2 className="mt-2 font-editorial text-[clamp(2rem,3.6vw,3rem)] font-medium leading-tight text-[#3B2D26]">
                Acolhimento, escuta e cuidado em cada encontro
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#5C473D]">
                <p>
                  Sou <strong className="font-medium text-[#3B2D26]">{SITE_CONFIG.name}</strong>,{' '}
                  psicóloga dedicada ao atendimento de mulheres ({SITE_CONFIG.crp}). Meu propósito é oferecer um ambiente ético, seguro e respeitoso para que você possa se ouvir com mais gentileza.
                </p>
                <p>
                  Realizo atendimentos psicológicos presenciais em{' '}
                  <strong className="font-medium text-[#3B2D26]">{SITE_CONFIG.location}</strong> e também na modalidade{' '}
                  <strong className="font-medium text-[#3B2D26]">on-line</strong>, possibilitando que o cuidado com a sua saúde emocional aconteça com conforto, continuidade e sigilo, esteja você onde estiver.
                </p>
              </div>

              {/* Clean 2x2 Editorial Hairline Summary (no nested card boxes) */}
              <dl className="mt-9 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-[#E6DBD4] pt-7 sm:grid-cols-2">
                {CREDENTIALS.map((item) => (
                  <div key={item.label} className="space-y-1">
                    <dt className="text-xs text-[#8A7165]">{item.label}</dt>
                    <dd className="text-sm sm:text-[0.95rem] font-medium text-[#3B2D26] tabular-nums">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
