import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

const NAV_LINKS = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'E-book', href: '#ebook' },
  { label: 'Redes', href: '#redes' },
  { label: 'Localização', href: '#localizacao' },
  { label: 'Contato', href: '#contato' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FCF9F7]/92 backdrop-blur-md border-b border-[#E6DBD4]'
          : 'bg-[#FCF9F7]/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#inicio"
          className="font-editorial text-2xl font-medium tracking-tight text-[#3B2D26] whitespace-nowrap shrink-0"
        >
          {SITE_CONFIG.name}
        </a>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-normal text-[#5C473D]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#3B2D26] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#8A695B] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action (+ Mobile Menu Toggle) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={SITE_CONFIG.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-[#6B4F43] px-5 py-2 text-xs sm:text-sm font-medium text-[#FCF9F7] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#563E34]"
          >
            Agendar
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E6DBD4] text-[#5C473D] transition-colors hover:bg-[#F3EBE5] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Menu móvel"
          className="border-t border-[#E6DBD4] bg-[#FCF9F7] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col divide-y divide-[#EFE6E0]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-base text-[#3B2D26] transition-colors hover:text-[#7A5B4E]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
