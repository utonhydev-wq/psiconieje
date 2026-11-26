import React from 'react';
import { ArrowDownRight } from 'lucide-react';
import { motion } from 'motion/react';
import { SITE_CONFIG } from '../config/site';
import {
  BotanicalSprig,
  DelicateFlowerDivider,
  WhatsAppIcon,
} from './Icons';

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle organic rose-blush atmospheric backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] h-[460px] w-[460px] rounded-full bg-[#F5E4DF]/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-12%] h-[360px] w-[360px] rounded-full bg-[#F3EAE3]/80 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Primary Editorial Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            {/* Clean unboxed metadata strip with typographic separators */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#7A6358]">
              <span className="font-medium text-[#5C473D]">{SITE_CONFIG.role}</span>
              <span aria-hidden="true" className="text-[#C7B3A8]">·</span>
              <span className="tabular-nums">{SITE_CONFIG.crp}</span>
              <span aria-hidden="true" className="text-[#C7B3A8]">·</span>
              <span>{SITE_CONFIG.location}</span>
              <span aria-hidden="true" className="text-[#C7B3A8]">·</span>
              <span>{SITE_CONFIG.serviceMode}</span>
            </div>

            <h1 className="mt-5 font-editorial text-[clamp(2.85rem,5.5vw,4.5rem)] font-medium leading-[1.05] tracking-tight text-[#3B2D26]">
              {SITE_CONFIG.name}
            </h1>

            <p className="mt-6 font-editorial text-2xl sm:text-[1.85rem] italic leading-snug text-[#6B4F43] max-w-xl">
              “{SITE_CONFIG.tagline}”
            </p>

            <p className="mt-5 max-w-xl text-base sm:text-[1.0625rem] leading-relaxed text-[#5C473D]">
              {SITE_CONFIG.introText}
            </p>

            {/* Primary CTA & Gentle Anchor to E-book */}
            <div className="mt-9 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
              <a
                href={SITE_CONFIG.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-[#6B4F43] px-7 py-3.5 text-sm sm:text-base font-medium text-[#FCF9F7] shadow-[0_8px_24px_-8px_rgba(107,79,67,0.45)] transition-all duration-150 hover:bg-[#563E34] hover:-translate-y-0.5 whitespace-nowrap"
              >
                <WhatsAppIcon className="h-4.5 w-4.5 shrink-0" />
                <span>Agendar atendimento pelo WhatsApp</span>
              </a>

              <a
                href="#ebook"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 px-3 py-2 text-sm font-medium text-[#6B4F43] transition-colors duration-150 hover:text-[#3B2D26] whitespace-nowrap"
              >
                <span>Acessar e-book gratuito</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Refined Botanical Editorial Arch Composition */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative overflow-hidden rounded-t-[180px] rounded-b-3xl border border-[#E6DBD4] bg-gradient-to-b from-[#F7EAE6] via-[#F5ECE7] to-[#FCF9F7] px-8 pt-12 pb-10 text-center">
                <div className="mx-auto flex justify-center text-[#9E7E70]/85">
                  <BotanicalSprig className="h-32 w-24 sm:h-36 sm:w-28" />
                </div>

                <div className="mt-4 flex justify-center text-[#B59586]">
                  <DelicateFlowerDivider className="h-6 w-20" />
                </div>

                <p className="mt-4 font-editorial text-xl sm:text-2xl text-[#3B2D26]">
                  Escuta acolhedora e ética
                </p>

                <p className="mt-2 text-sm leading-relaxed text-[#6E594E]">
                  Atendimento psicológico voltado para mulheres, com cuidado individualizado em cada fase da vida.
                </p>

                <div className="mt-7 grid grid-cols-2 divide-x divide-[#E6DBD4] border-t border-[#E6DBD4] pt-5 text-left">
                  <div className="pr-4">
                    <p className="text-xs text-[#8A7165]">Presencial</p>
                    <p className="mt-0.5 text-sm font-medium text-[#3B2D26]">
                      {SITE_CONFIG.location}
                    </p>
                  </div>
                  <div className="pl-4">
                    <p className="text-xs text-[#8A7165]">On-line</p>
                    <p className="mt-0.5 text-sm font-medium text-[#3B2D26]">
                      Atendimento remoto
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
