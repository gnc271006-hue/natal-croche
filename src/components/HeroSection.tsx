import { useState } from 'react';
import { ArrowDown, FileText, Sparkles } from 'lucide-react';
import { MAIN_IMAGE } from '../data/salesData';

export function HeroSection() {
  const [imageError, setImageError] = useState(false);

  const scrollToOffer = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById('oferta')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="topo"
      className="border-b border-[#E5DFD5] bg-[#FAF7F2] py-3.5 sm:py-8 lg:py-11"
    >
      <div className="mx-auto max-w-[840px] px-4 text-center sm:px-6">
        {/* 1. Selo */}
        <div className="inline-flex items-center justify-center gap-1.5 text-[11px] font-semibold tracking-wider text-[#9B2C2C] uppercase sm:text-xs">
          <Sparkles className="h-3 w-3 shrink-0 text-[#C49A45]" aria-hidden="true" />
          <span>COLEÇÃO ESPECIAL DE NATAL</span>
        </div>

        {/* 2. Headline */}
        <h1 className="mx-auto mt-1.5 max-w-[760px] font-serif text-[1.6rem] font-medium leading-[1.16] tracking-tight text-[#163024] sm:mt-3 sm:text-[2.4rem] lg:text-[2.85rem] text-balance">
          <span className="font-bold text-[#9B2C2C]">20 receitas</span> de{' '}
          <span className="font-bold underline decoration-[#C49A45]/75 decoration-2 underline-offset-4">
            lembrancinhas de Natal
          </span>{' '}
          em <span className="font-bold text-[#9B2C2C]">crochê</span> para
          presentear pessoas especiais com algo feito por você!
        </h1>

        {/* 3. Subheadline */}
        <p className="mx-auto mt-2 max-w-[560px] text-[12.5px] leading-[1.38] text-[#4E463D] sm:mt-3 sm:text-sm lg:text-base">
          20 modelos em PDF, com mapas mentais e um guia detalhado para criar suas
          lembrancinhas de Natal.
        </p>

        {/* 4. Imagem principal do produto */}
        <div className="mx-auto mt-5 w-full max-w-[380px] overflow-hidden rounded-2xl border border-[#E5DFD5] bg-white p-1.5 shadow-sm sm:mt-7 sm:w-fit sm:max-w-[390px] sm:p-2 lg:max-w-[430px]">
          {!imageError ? (
            <img
              src={MAIN_IMAGE.src}
              alt={MAIN_IMAGE.alt}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-auto w-full rounded-xl bg-[#FAF7F2] object-contain sm:aspect-square sm:max-h-[370px] lg:max-h-[410px]"
            />
          ) : (
            <div className="flex aspect-square h-[320px] w-full flex-col items-center justify-center rounded-xl bg-[#F3EDE2] p-6 text-center sm:h-[370px]">
              <p className="font-serif text-xl font-semibold text-[#163024]">
                20 Apliques de Crochê Natalino
              </p>
              <p className="mt-2 text-xs text-[#5C5349]">
                Material digital em PDF
              </p>
            </div>
          )}
        </div>

        {/* 5. Botão CTA */}
        <div className="mt-6 flex flex-col items-center gap-1.5 sm:mt-8 sm:gap-2.5">
          <a
            href="#oferta"
            onClick={scrollToOffer}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#9B2C2C] px-6 py-3 text-center text-sm font-bold tracking-wide text-white shadow-sm hover:bg-[#7F2222] transition-colors sm:px-8 sm:py-4 sm:text-base"
          >
            <span>QUERO CONHECER OS 20 MODELOS</span>
            <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>

          {/* 6. Texto pequeno */}
          <p className="inline-flex items-center justify-center gap-1.5 text-[10.5px] font-medium text-[#5C5349] sm:text-xs">
            <FileText className="h-3.5 w-3.5 shrink-0 text-[#163024]" aria-hidden="true" />
            <span>
              Material digital em PDF • Acesso imediato após confirmação do pagamento
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
