import type { CSSProperties } from 'react';
import {
  Check,
  Clock,
  Download,
  FileText,
  Gift,
  Heart,
  HeartHandshake,
  Layers,
  Scissors,
  ShoppingBag,
  Sparkles,
  Star,
} from 'lucide-react';
import { BONUSES, TWENTY_MODELS } from '../data/salesData';

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    icon: ShoppingBag,
    title: 'Adquira o material',
    description:
      'Finalize sua compra pela página segura da Kiwify de forma prática pelo celular ou computador.',
  },
  {
    step: '02',
    icon: Download,
    title: 'Receba seus PDFs',
    description:
      'Após a confirmação do pagamento, tenha acesso imediato ao material digital completo.',
  },
  {
    step: '03',
    icon: Scissors,
    title: 'Escolha seu modelo e comece',
    description:
      'Consulte as instruções ilustradas em português e produza seus apliques de crochê.',
  },
];

const SENTIMENTAL_REASONS = [
  {
    icon: Gift,
    text: 'Criar lembrancinhas inesquecíveis, feitas à mão, para presentear pessoas queridas.',
  },
  {
    icon: HeartHandshake,
    text: 'Compartilhar momentos especiais com seus filhos, criando juntos pequenos enfeites de Natal.',
  },
  {
    icon: Sparkles,
    text: 'Presentear alguém com algo único, feito com carinho e significado.',
  },
  {
    icon: Heart,
    text: 'Transformar linhas e fios em pequenas demonstrações de amor e afeto.',
  },
  {
    icon: Star,
    text: 'Criar recordações artesanais que tornam o Natal ainda mais especial.',
  },
];

const SNOWFLAKES = [
  { left: '4%', size: 12, duration: '15s', delay: '-4s', drift: '14px', opacity: 0.72, crystal: true },
  { left: '10%', size: 6, duration: '11s', delay: '-9s', drift: '-10px', opacity: 0.65, crystal: false },
  { left: '16%', size: 10, duration: '17s', delay: '-2s', drift: '16px', opacity: 0.6, crystal: true },
  { left: '22%', size: 5, duration: '12s', delay: '-7s', drift: '-12px', opacity: 0.55, crystal: false },
  { left: '29%', size: 13, duration: '16s', delay: '-11s', drift: '12px', opacity: 0.7, crystal: true },
  { left: '35%', size: 6, duration: '10.5s', delay: '-5s', drift: '-14px', opacity: 0.62, crystal: false },
  { left: '42%', size: 11, duration: '18s', delay: '-14s', drift: '15px', opacity: 0.65, crystal: true },
  { left: '48%', size: 5, duration: '13s', delay: '-3s', drift: '-9px', opacity: 0.58, crystal: false },
  { left: '54%', size: 12, duration: '15.5s', delay: '-8s', drift: '18px', opacity: 0.72, crystal: true },
  { left: '61%', size: 7, duration: '11.5s', delay: '-1s', drift: '-15px', opacity: 0.64, crystal: false },
  { left: '67%', size: 10, duration: '16.5s', delay: '-12s', drift: '11px', opacity: 0.62, crystal: true },
  { left: '73%', size: 5, duration: '12.5s', delay: '-6s', drift: '-11px', opacity: 0.56, crystal: false },
  { left: '79%', size: 13, duration: '17.5s', delay: '-10s', drift: '14px', opacity: 0.7, crystal: true },
  { left: '85%', size: 6, duration: '10s', delay: '-4s', drift: '-13px', opacity: 0.65, crystal: false },
  { left: '91%', size: 11, duration: '14.5s', delay: '-13s', drift: '12px', opacity: 0.68, crystal: true },
  { left: '96%', size: 5, duration: '13.5s', delay: '-7s', drift: '-8px', opacity: 0.58, crystal: false },
];

const DETAILED_PDF_TOPICS = [
  'Materiais necessários para cada modelo',
  'Instruções passo a passo',
  'Dicas para execução e acabamento',
  'Siglas e abreviações utilizadas no crochê',
  'Orientações para acompanhar as receitas',
];

export function HowItWorksAndDeliverables() {
  return (
    <>
      {/* SEÇÃO 4 — COMO FUNCIONA */}
      <section className="bg-[#163024] py-14 text-[#FAF7F2] sm:py-18">
        <div className="mx-auto max-w-[1140px] px-5 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-wider text-[#D6B265] uppercase">
              Passo a passo da compra ao crochê
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl text-balance">
              É simples começar a criar seus apliques natalinos
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {HOW_IT_WORKS_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-2xl border border-white/15 bg-[#1D3C2D] p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-medium text-[#D6B265] tabular-nums">
                      {item.step}.
                    </span>
                    <Icon
                      className="h-5 w-5 text-[#D6B265]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#E3DDD2]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SEÇÃO 5 — APRESENTAÇÃO DOS ENTREGÁVEIS */}
      <section id="entregaveis" className="border-b border-[#E5DFD5] bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-[1140px] px-5 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-wider text-[#651B2B] uppercase">
              O que você recebe
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-[#163024] sm:text-4xl text-balance">
              Tudo o que você precisa para começar sua coleção natalina
            </h2>
          </div>

          <div className="mt-10 space-y-6">
            {/* Card 1: Produto Principal */}
            <div className="rounded-2xl border border-[#651B2B] bg-[#FAF7F2] p-6 sm:p-8">
              <div className="border-b border-[#E5DFD5] pb-5">
                <p className="text-xs font-semibold tracking-wider text-[#651B2B] uppercase">
                  Produto Principal — 20 Apliques de Crochê Natalino
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#163024] sm:text-3xl">
                  Mapas mentais ilustrados + PDF detalhado com todas as receitas
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5C5349] sm:text-base">
                  Além dos <strong className="text-[#163024]">mapas mentais ilustrados</strong>{' '}
                  para acompanhar visualmente a execução de cada peça, você também
                  recebe um <strong className="text-[#163024]">PDF detalhado</strong>{' '}
                  com as instruções escritas completas de cada uma das 20
                  lembrancinhas.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Diferenciação: Mapas Mentais vs PDF Detalhado */}
                <div className="space-y-4 lg:col-span-5">
                  <div className="rounded-xl border border-[#DFD7C8] bg-white p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#651B2B] uppercase">
                      <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Mapas Mentais Ilustrados</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#5C5349]">
                      Guias visuais de referência rápida para acompanhar a
                      sequência e os detalhes de cada um dos 20 modelos.
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#DFD7C8] bg-white p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#651B2B] uppercase">
                      <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>PDF Detalhado com Instruções Escritas</span>
                    </div>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-[#24201C]">
                      {DETAILED_PDF_TOPICS.map((topic) => (
                        <li key={topic} className="flex items-start gap-2">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#651B2B]"
                            aria-hidden="true"
                          />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Grade dos 20 Modelos (2 colunas no mobile) */}
                <div className="rounded-xl border border-[#DFD7C8] bg-white p-5 lg:col-span-7">
                  <p className="text-xs font-semibold tracking-wider text-[#163024] uppercase">
                    Os 20 modelos incluídos na coleção
                  </p>
                  <ol className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 sm:grid-cols-3 text-xs sm:text-sm text-[#24201C]">
                    {TWENTY_MODELS.map((model, idx) => (
                      <li key={model} className="flex items-start gap-1.5">
                        <span className="font-mono text-[11px] font-semibold text-[#651B2B] tabular-nums sm:text-xs">
                          {idx + 1}.
                        </span>
                        <span className="leading-snug">{model}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>

            {/* Cards Bônus 1 e Bônus 2 */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {BONUSES.map((bonus) => (
                <div
                  key={bonus.badge}
                  className="flex flex-col justify-between rounded-2xl border border-[#651B2B] bg-[#FAF7F2] p-6 shadow-xs sm:p-7"
                >
                  <div>
                    <h3 className="text-center font-serif text-xl font-bold tracking-wider text-[#651B2B] uppercase sm:text-2xl">
                      {bonus.badge}
                    </h3>
                    <h4 className="mt-3 text-center font-serif text-lg font-semibold leading-snug text-[#163024] sm:text-xl">
                      {bonus.title}
                    </h4>
                    <p className="mt-3 text-center text-sm leading-relaxed text-[#5C5349]">
                      {bonus.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-baseline justify-center gap-2.5 border-t border-[#E5DFD5] pt-4 whitespace-nowrap">
                    <span className="text-sm font-semibold text-[#B91C1C] line-through tabular-nums sm:text-base">
                      {bonus.originalPrice}
                    </span>
                    <span className="font-serif text-lg font-bold tracking-wide text-[#15803D] sm:text-xl">
                      GRÁTIS
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 6 — MOMENTO AFETIVO E INDICAÇÃO DE USO */}
      <section className="relative overflow-hidden border-b border-[#E0D6C6] bg-[#EDE4D5] py-14 sm:py-18">
        {/* Camada sutil de flocos de neve ao fundo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          {SNOWFLAKES.map((flake, index) => (
            <span
              key={index}
              className="snowflake-drop"
              style={
                {
                  left: flake.left,
                  animationDuration: flake.duration,
                  animationDelay: flake.delay,
                  '--snow-drift': flake.drift,
                } as CSSProperties
              }
            >
              {flake.crystal ? (
                <svg
                  width={flake.size}
                  height={flake.size}
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-white drop-shadow-[0_1px_2px_rgba(92,83,73,0.22)]"
                  style={{ opacity: flake.opacity }}
                >
                  <path
                    d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                <span
                  className="block rounded-full bg-white shadow-[0_1px_2px_rgba(92,83,73,0.18)]"
                  style={{
                    width: `${flake.size}px`,
                    height: `${flake.size}px`,
                    opacity: flake.opacity,
                  }}
                />
              )}
            </span>
          ))}
        </div>

        <div className="relative z-10 mx-auto max-w-[1140px] px-5 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-wider text-[#651B2B] uppercase">
              Mais do que crochê, é carinho em cada ponto
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-[#163024] sm:text-4xl text-balance">
              Para você que deseja...
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4E463D] sm:text-base">
              Quando um presente é feito pelas suas próprias mãos, cada detalhe
              carrega tempo, cuidado e presença que ficam guardados na memória.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-6">
            {SENTIMENTAL_REASONS.map((item, idx) => {
              const Icon = item.icon;
              const colSpanClass =
                idx < 3 ? 'md:col-span-2' : 'md:col-span-3';
              return (
                <div
                  key={item.text}
                  className={`flex items-start gap-4 rounded-2xl border border-[#DFD4C3] bg-white/95 p-5 shadow-xs sm:p-6 ${colSpanClass}`}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F6EFE4] text-[#9B2C2C]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="text-sm font-medium leading-relaxed text-[#24201C] sm:text-base">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
          {/* Cartão de destaque: Praticidade e tempo de confecção */}
          <div className="mx-auto mt-7 max-w-[780px] rounded-2xl border border-[#C49A45]/60 bg-[#FAF7F2] p-5 shadow-sm ring-1 ring-[#163024]/10 sm:mt-8 sm:p-6">
            <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-center sm:gap-5 sm:text-left">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#C49A45]/50 bg-[#163024] text-[#E6C77E] shadow-xs">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-bold tracking-widest text-[#8A6A28] uppercase sm:text-xs">
                  PRATICIDADE PARA SEU NATAL
                </p>
                <h3 className="mt-1 font-serif text-xl font-semibold leading-snug text-[#163024] sm:text-2xl">
                  <span className="font-bold text-[#163024] underline decoration-[#C49A45] decoration-2 underline-offset-4 sm:text-[1.65rem]">
                    Até 30 minutos
                  </span>{' '}
                  <span className="font-medium text-[#274636]">
                    para criar cada peça!
                  </span>
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4E463D]">
                  Mesmo sem experiência com crochê, você pode acompanhar os modelos
                  e criar lembrancinhas feitas à mão para pessoas especiais.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
