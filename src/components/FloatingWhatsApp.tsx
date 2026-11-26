import React from 'react';
import { SITE_CONFIG } from '../config/site';
import { WhatsAppIcon } from './Icons';

export function FloatingWhatsApp() {
  return (
    <a
      href={SITE_CONFIG.contact.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar pelo WhatsApp com Niéje Pino"
      className="group fixed bottom-5 right-5 z-40 inline-flex h-13 items-center gap-2.5 rounded-full bg-[#4E6B50] px-4 text-sm font-medium text-[#FCF9F7] shadow-[0_12px_28px_-8px_rgba(59,45,38,0.38)] transition-all duration-150 hover:bg-[#3F5941] hover:-translate-y-0.5 sm:px-5"
    >
      <WhatsAppIcon className="h-5 w-5 shrink-0" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
    </a>
  );
}
