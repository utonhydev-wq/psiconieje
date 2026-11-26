import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { InstagramIcon, TikTokIcon } from './Icons';
import { Reveal } from './Reveal';

export function SocialSection() {
  const { instagram, tiktok } = SITE_CONFIG.social;

  return (
    <section
      id="redes"
      className="border-t border-[#EFE6E0] bg-[#FFFFFF] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#8C6D5E]">Redes sociais</p>
            <h2 className="mt-2 font-editorial text-[clamp(2rem,3.6vw,3rem)] font-medium leading-tight text-[#3B2D26]">
              Acompanhe conteúdos de cuidado no dia a dia
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Instagram Card */}
            <a
              href={instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-[#E6DBD4] bg-[#FCF9F7] p-7 sm:p-8 transition-all duration-200 hover:border-[#CDB8AC] hover:bg-[#FAF3F0]"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F4E4DF] text-[#6B4F43] transition-colors group-hover:bg-[#EEDAD5]">
                      <InstagramIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-editorial text-2xl font-medium text-[#3B2D26]">
                        Instagram
                      </h3>
                      <p className="text-sm text-[#7A6358]">{instagram.handle}</p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 text-[#9E7E70] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#3B2D26]"
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-6 space-y-1 border-t border-[#EAE0D8] pt-5 text-sm leading-relaxed text-[#5C473D]">
                  <p>{instagram.bioLine1}</p>
                  <p>{instagram.bioLine2}</p>
                </div>
              </div>

              <span className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-[#6B4F43] group-hover:text-[#3B2D26]">
                <span>Acessar perfil no Instagram</span>
              </span>
            </a>

            {/* TikTok Card */}
            <a
              href={tiktok.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-[#E6DBD4] bg-[#FCF9F7] p-7 sm:p-8 transition-all duration-200 hover:border-[#CDB8AC] hover:bg-[#FAF3F0]"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F4E4DF] text-[#6B4F43] transition-colors group-hover:bg-[#EEDAD5]">
                      <TikTokIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-editorial text-2xl font-medium text-[#3B2D26]">
                        TikTok
                      </h3>
                      <p className="text-sm text-[#7A6358]">{tiktok.handle}</p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 text-[#9E7E70] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#3B2D26]"
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-6 border-t border-[#EAE0D8] pt-5 text-sm leading-relaxed text-[#5C473D]">
                  <p>{tiktok.description}</p>
                </div>
              </div>

              <span className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-[#6B4F43] group-hover:text-[#3B2D26]">
                <span>Acessar perfil no TikTok</span>
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
