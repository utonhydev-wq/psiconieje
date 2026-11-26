import React from 'react';
import { ExternalLink, Star } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { GoogleGIcon } from './Icons';
import { Reveal } from './Reveal';

export function ReviewsSection() {
  return (
    <section
      id="avaliacoes"
      className="border-t border-[#EFE6E0] bg-[#FFFFFF] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Reveal>
          <div className="rounded-3xl border border-[#E6DBD4] bg-gradient-to-b from-[#FCF9F7] to-[#F7EEEA] px-6 py-12 text-center sm:px-12 sm:py-16">
            <div className="mx-auto flex items-center justify-center gap-1.5 text-[#C99F78]">
              {[0, 1, 2, 3, 4].map((index) => (
                <Star
                  key={index}
                  className="h-4.5 w-4.5 fill-current opacity-85"
                  aria-hidden="true"
                />
              ))}
            </div>

            <h2 className="mt-5 font-editorial text-[clamp(2rem,3.6vw,3rem)] font-medium leading-tight text-[#3B2D26]">
              Sua opinião é importante
            </h2>

            <p className="mx-auto mt-3 max-w-lg text-base sm:text-lg leading-relaxed text-[#5C473D]">
              Sua experiência pode ajudar outras pessoas a conhecerem meu trabalho.
            </p>

            <div className="mt-8">
              <a
                href={SITE_CONFIG.reviews.googleWriteReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full border border-[#D4C3B8] bg-[#FFFFFF] px-7 py-3 text-sm sm:text-base font-medium text-[#3B2D26] shadow-[0_6px_18px_-10px_rgba(59,45,38,0.2)] transition-all duration-150 hover:border-[#9E7E70] hover:-translate-y-0.5 whitespace-nowrap"
              >
                <GoogleGIcon className="h-4.5 w-4.5 shrink-0" />
                <span>Avaliar no Google</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#8A7165]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
