import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { DelicateFlowerDivider, WhatsAppIcon } from './Icons';
import { Reveal } from './Reveal';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contact.phoneDisplay);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <section
      id="contato"
      className="border-t border-[#EAE0D8] bg-[#F4E7E3] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
        <Reveal>
          <div className="flex justify-center text-[#9E7E70]">
            <DelicateFlowerDivider className="h-6 w-20" />
          </div>

          <p className="mt-4 text-sm font-medium text-[#7A5E51]">
            Contato e agendamento
          </p>

          <h2 className="mt-2 font-editorial text-[clamp(2.1rem,4vw,3.25rem)] font-medium leading-tight text-[#3B2D26]">
            Vamos conversar sobre o seu atendimento?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-[#5C473D]">
            Para tirar dúvidas, conhecer a disponibilidade de horários ou agendar sua sessão presencial em {SITE_CONFIG.location} ou on-line, entre em contato pelo WhatsApp.
          </p>

          {/* Highlighted WhatsApp Number */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={SITE_CONFIG.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-editorial text-3xl sm:text-4xl font-medium tracking-tight text-[#3B2D26] tabular-nums transition-colors hover:text-[#6B4F43]"
            >
              {SITE_CONFIG.contact.phoneDisplay}
            </a>

            <button
              type="button"
              onClick={handleCopyPhone}
              aria-label="Copiar número de WhatsApp"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#D8C5BC] bg-[#FCF9F7]/80 px-3.5 text-xs font-medium text-[#5C473D] transition-colors hover:bg-[#FFFFFF] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#4D6B4F]" aria-hidden="true" />
                  <span>Número copiado</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copiar</span>
                </>
              )}
            </button>
          </div>

          {/* Primary WhatsApp CTA */}
          <div className="mt-8">
            <a
              href={SITE_CONFIG.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-[#6B4F43] px-8 py-3.5 text-sm sm:text-base font-medium text-[#FCF9F7] shadow-[0_10px_28px_-10px_rgba(107,79,67,0.5)] transition-all duration-150 hover:bg-[#563E34] hover:-translate-y-0.5 whitespace-nowrap"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>Agendar atendimento pelo WhatsApp</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
