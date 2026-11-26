import React from 'react';
import { SITE_CONFIG } from '../config/site';
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from './Icons';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E6DBD4] bg-[#FCF9F7] pt-14 pb-24 sm:pb-14">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          {/* Professional Identification */}
          <div className="md:col-span-6">
            <p className="font-editorial text-2xl font-medium text-[#3B2D26]">
              {SITE_CONFIG.name} | Psicóloga
            </p>
            <div className="mt-2 space-y-1 text-sm text-[#5C473D]">
              <p className="tabular-nums">{SITE_CONFIG.crp}</p>
              <p>
                {SITE_CONFIG.location} | Atendimento presencial e on-line.
              </p>
            </div>
          </div>

          {/* Direct External Links */}
          <div className="md:col-span-6 md:flex md:flex-col md:items-end">
            <p className="text-xs font-medium text-[#8A7165]">Canais oficiais</p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <a
                href={SITE_CONFIG.social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#E6DBD4] bg-[#FFFFFF] px-4 py-2 text-xs sm:text-sm font-medium text-[#5C473D] transition-colors hover:border-[#C7B3A8] hover:text-[#3B2D26]"
              >
                <InstagramIcon className="h-4 w-4 shrink-0" />
                <span>Instagram</span>
              </a>

              <a
                href={SITE_CONFIG.social.tiktok.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#E6DBD4] bg-[#FFFFFF] px-4 py-2 text-xs sm:text-sm font-medium text-[#5C473D] transition-colors hover:border-[#C7B3A8] hover:text-[#3B2D26]"
              >
                <TikTokIcon className="h-4 w-4 shrink-0" />
                <span>TikTok</span>
              </a>

              <a
                href={SITE_CONFIG.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#E6DBD4] bg-[#FFFFFF] px-4 py-2 text-xs sm:text-sm font-medium text-[#5C473D] transition-colors hover:border-[#C7B3A8] hover:text-[#3B2D26]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Ethical Confidentiality & Privacy Notice */}
        <div className="mt-10 border-t border-[#EAE0D8] pt-7">
          <p className="max-w-3xl text-xs leading-relaxed text-[#7A6358]">
            <strong className="font-medium text-[#5C473D]">
              Privacidade e sigilo profissional:
            </strong>{' '}
            Os atendimentos psicológicos são realizados em estrita conformidade com o Código de Ética Profissional do Psicólogo (Conselho Federal de Psicologia), garantindo respeito, privacidade e sigilo das informações compartilhadas. Este site tem caráter informativo e não substitui atendimento de urgência ou emergência.
          </p>

          <p className="mt-4 text-xs text-[#9A8377] tabular-nums">
            © {year} {SITE_CONFIG.name}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
