import { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Download,
  FileText,
  Gift,
  Layers,
  Lock,
  Mail,
  Scissors,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import {
  CHECKOUT_URL,
  FAQ_ITEMS,
  MAIN_IMAGE,
  PRODUCT_INFO,
} from '../data/salesData';

const OFFER_INCLUDES = [
  {
    icon: Layers,
    label: '20 mapas mentais de apliques de crochê natalino',
  },
  {
    icon: FileText,
    label: '1 PDF com instruções detalhadas',
  },
  {
    icon: Gift,
    label: 'Bônus 1 — Kit de cartões e etiquetas',
  },
  {
    icon: Scissors,
    label: 'Bônus 2 — Guia de acabamento e montagem.',
  },
  {
    icon: Download,
    label: 'Acesso digital imediato',
  },
  {
    icon: ShieldCheck,
    label: 'Garantia de 7 dias',
  },
];

const DELIVERY_STAGES = [
  {
    icon: Lock,
    stage: 'ETAPA 1',
    title: 'Confirmação do pagamento',
    text: 'Após a confirmação do pagamento, seu acesso é liberado conforme o processamento da plataforma. O prazo pode variar de acordo com o meio de pagamento.',
  },
  {
    icon: Mail,
    stage: 'ETAPA 2',
    title: 'Receba o acesso por e-mail',
    text: 'Você receberá as orientações de acesso ao material digital no e-mail utilizado na compra, conforme o fluxo de entrega da Hotmart.',
  },
  {
    icon: Smartphone,
    stage: 'ETAPA 3',
    title: 'Consulte quando quiser',
    text: 'Os arquivos ficam disponíveis em formato digital para você consultar quando quiser, pelo celular, computador ou tablet. Você também pode imprimir os materiais sempre que desejar.',
  },
];

export function OfferAndTrust() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [offerImgError, setOfferImgError] = useState(false);

  return (
    <>
      {/* SEÇÃO 8 — OFERTA PRINCIPAL */}
      <section id="oferta" className="bg-[#163024] py-14 sm:py-20">
        <div className="mx-auto max-w-[1040px] px-5 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-wider text-[#D6B265] uppercase">
              Oferta Completa
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl text-balance">
              Garanta sua coleção de 20 Apliques de Crochê Natalino
            </h2>
          </div>

          <div className="mt-10 overflow-hidden rounded-3xl border border-[#D6B265]/40 bg-[#FAF7F2] p-6 shadow-xl sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-5">
                <div className="mx-auto max-w-[380px] overflow-hidden rounded-2xl border border-[#E5DFD5] bg-white p-2">
                  {!offerImgError ? (
                    <img
                      src={MAIN_IMAGE.src}
                      alt={MAIN_IMAGE.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() => setOfferImgError(true)}
                      className="aspect-square w-full rounded-xl object-contain"
                    />
                  ) : (
                    <div className="flex aspect-square w-full items-center justify-center rounded-xl bg-[#F3EDE2] p-6 text-center">
                      <p className="font-serif text-xl font-semibold text-[#163024]">
                        {PRODUCT_INFO.name}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="text-xs font-semibold tracking-wider text-[#9B2C2C] uppercase">
                  O que você vai receber:
                </p>

                <ul className="mt-4 space-y-3">
                  {OFFER_INCLUDES.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li
                        key={item.label}
                        className="flex items-center gap-3 text-sm font-semibold leading-snug text-[#163024] sm:text-base"
                      >
                        <Icon
                          className="h-4 w-4 shrink-0 text-[#651B2B]"
                          aria-hidden="true"
                        />
                        <span>{item.label}</span>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-7 border-t border-[#E5DFD5] pt-6 text-center">
                  <p className="text-base font-semibold text-[#B91C1C] line-through sm:text-lg tabular-nums">
                    {PRODUCT_INFO.originalPrice}
                  </p>
                  <p className="mt-1 font-serif text-4xl font-bold text-[#15803D] sm:text-5xl tabular-nums">
                    {PRODUCT_INFO.price}
                  </p>

                  <div className="mt-3 space-y-1 text-center text-xs font-medium text-[#5C5349]">
                    <p>Pagamento único • Acesso digital imediato</p>
                    <p>Compra 100% Segura · 7 dias de garantia</p>
                  </div>

                  <div className="mt-7">
                    <a
                      href={CHECKOUT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#9B2C2C] px-7 py-4 text-center text-sm font-bold tracking-wide text-white shadow-sm hover:bg-[#7F2222] transition-colors sm:text-base"
                    >
                      <span>QUERO MINHA COLEÇÃO DE NATAL</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 9 — GARANTIA */}
      <section className="border-b border-[#E5DFD5] bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-[900px] px-5 sm:px-6">
          <div className="flex flex-col items-center gap-8 rounded-2xl border border-[#E5DFD5] bg-[#FAF7F2] p-7 text-center sm:flex-row sm:p-10 sm:text-left">
            <div className="flex shrink-0 flex-col items-center justify-center rounded-2xl border border-[#D6B265] bg-[#163024] px-6 py-5 text-white">
              <ShieldCheck
                className="h-9 w-9 text-[#D6B265]"
                aria-hidden="true"
              />
              <span className="mt-2 font-serif text-2xl font-bold tabular-nums">
                7 Dias
              </span>
              <span className="text-[11px] font-medium tracking-wider text-[#E3DDD2] uppercase">
                de Garantia
              </span>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#163024] sm:text-3xl">
                Você tem 7 dias de garantia
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C5349] sm:text-base">
                Após adquirir a coleção, você possui 7 dias de garantia para acessar
                e avaliar todo o material digital com tranquilidade. Caso não fique
                satisfeito com o conteúdo, você pode solicitar o reembolso dentro
                desse prazo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 10 — COMO VOCÊ RECEBE O MATERIAL */}
      <section className="border-b border-[#E5DFD5] bg-[#FAF7F2] py-14 sm:py-18">
        <div className="mx-auto max-w-[1140px] px-5 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-[#163024] sm:text-4xl text-balance">
              Como você recebe seu material?
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {DELIVERY_STAGES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.stage}
                  className="rounded-2xl border border-[#E5DFD5] bg-white p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold tracking-wider text-[#9B2C2C]">
                      {item.stage}
                    </span>
                    <Icon
                      className="h-5 w-5 text-[#163024]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-[#163024]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5C5349]">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl border border-[#9B2C2C]/30 bg-white px-6 py-5 text-center">
            <p className="text-sm font-semibold text-[#9B2C2C]">
              Aviso importante sobre o formato do produto
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#24201C]">
              {PRODUCT_INFO.disclaimer}
            </p>
          </div>
        </div>
      </section>

      {/* SEÇÃO 11 — PERGUNTAS FREQUENTES */}
      <section id="duvidas" className="border-b border-[#E5DFD5] bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-[820px] px-5 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-wider text-[#9B2C2C] uppercase">
              Tire suas dúvidas
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-[#163024] sm:text-4xl">
              Perguntas Frequentes
            </h2>
          </div>

          <div className="mt-10 divide-y divide-[#E5DFD5] rounded-2xl border border-[#E5DFD5] bg-[#FAF7F2]">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={item.question} className="px-5 py-4 sm:px-7">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenFaqIndex((prev) => (prev === index ? null : index))
                    }
                    className="flex w-full items-center justify-between gap-4 py-1 text-left cursor-pointer"
                  >
                    <span className="font-serif text-base font-semibold text-[#163024] sm:text-lg">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#9B2C2C] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 pb-1 text-sm leading-relaxed text-[#5C5349] sm:text-base">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SEÇÃO 12 — CTA FINAL */}
      <section className="bg-[#163024] py-14 text-center text-white sm:py-18">
        <div className="mx-auto max-w-[760px] px-5 sm:px-6">
          <h2 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl text-balance">
            Prepare seu Natal com detalhes feitos por você
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#E3DDD2]">
            Tenha acesso aos 20 modelos de apliques de crochê natalino e aos dois
            bônus especiais para começar a criar suas peças.
          </p>

          <p className="mt-6 font-serif text-4xl font-bold text-[#D6B265] tabular-nums">
            {PRODUCT_INFO.price}
          </p>

          <div className="mt-6">
            <a
              href="#oferta"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById('oferta')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-[#9B2C2C] px-8 py-4 text-sm font-bold tracking-wide text-white shadow-sm hover:bg-[#7F2222] transition-colors sm:text-base"
            >
              <span>QUERO ACESSAR OS 20 MODELOS</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <p className="mt-3 text-xs text-[#D5CEC2]">
            Material digital em PDF · Acesso imediato após confirmação do pagamento
          </p>
        </div>
      </section>

      {/* RODAPÉ DISCRETO */}
      <footer className="border-t border-white/10 bg-[#0F2219] py-8 text-center text-xs text-[#C7C0B4]">
        <div className="mx-auto max-w-[1140px] px-5 sm:px-6">
          <p className="font-serif text-sm font-medium text-white">
            {PRODUCT_INFO.name}
          </p>
          <p className="mt-2">{PRODUCT_INFO.disclaimer}</p>
        </div>
      </footer>
    </>
  );
}
