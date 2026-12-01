import { useState } from 'react';
import { ZoomIn } from 'lucide-react';
import {
  COLLECTION_GROUPS,
  GALLERY_IMAGES,
  type GalleryImageItem,
} from '../data/salesData';

interface CollectionOverviewProps {
  onSelectImage: (item: GalleryImageItem) => void;
}

export function CollectionOverview({ onSelectImage }: CollectionOverviewProps) {
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  const renderGalleryTrack = (prefix: string, ariaHidden = false) => (
    <div
      aria-hidden={ariaHidden || undefined}
      className="flex shrink-0 items-stretch gap-5 pr-5"
    >
      {GALLERY_IMAGES.map((item) => (
        <button
          key={`${prefix}-${item.id}`}
          type="button"
          tabIndex={ariaHidden ? -1 : 0}
          onClick={() => onSelectImage(item)}
          className="group flex w-[220px] sm:w-[250px] lg:w-[265px] shrink-0 flex-col overflow-hidden rounded-2xl border border-[#DFD7C8] bg-white p-2.5 text-left shadow-xs transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B2C2C]"
        >
          <div className="relative w-full overflow-hidden rounded-xl bg-[#FAF7F2]">
            {!failedIds[item.id] ? (
              <img
                src={item.src}
                alt={ariaHidden ? '' : item.title}
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedIds((prev) => ({ ...prev, [item.id]: true }))
                }
                className="aspect-[3/4] w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
            ) : (
              <div className="flex aspect-[3/4] w-full items-center justify-center p-4 text-center">
                <span className="font-serif text-base text-[#163024]">
                  {item.title}
                </span>
              </div>
            )}
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 px-1 pb-1">
            <div className="min-w-0">
              <p className="truncate font-serif text-sm font-semibold text-[#163024]">
                {item.title}
              </p>
              <p className="truncate text-xs text-[#6B6157]">
                Toque para ampliar
              </p>
            </div>
            <ZoomIn
              className="h-4 w-4 shrink-0 text-[#9B2C2C] opacity-80 group-hover:opacity-100"
              aria-hidden="true"
            />
          </div>
        </button>
      ))}
    </div>
  );

  return (
    <>
      {/* SEÇÃO 3 (POSICIONADA LOGO ABAIXO DA PRIMEIRA DOBRA) — CONTEÚDO POR DENTRO */}
      <section
        id="modelos"
        className="overflow-hidden border-b border-[#4E1320] bg-[#651B2B] py-12 text-white sm:py-16"
      >
        <div className="mx-auto max-w-[1140px] px-5 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-wider text-[#E6C77E] uppercase">
              Conteúdo por dentro do material
            </p>
            <h2 className="mt-2.5 font-serif text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl text-balance">
              Veja um pouco do que você vai encontrar no material
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#F2E4E7] sm:text-base">
              Conheça alguns dos modelos e materiais que fazem parte da coleção.
            </p>
          </div>
        </div>

        <div className="marquee-wrapper relative mt-8 w-full overflow-hidden py-2 sm:mt-10">
          <div className="marquee-track">
            {renderGalleryTrack('primary', false)}
            {renderGalleryTrack('duplicate', true)}
          </div>
        </div>
      </section>

      {/* SEÇÃO 2 — APRESENTAÇÃO DA COLEÇÃO */}
      <section id="colecao" className="border-b border-[#E5DFD5] bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-[1140px] px-5 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-wider text-[#9B2C2C] uppercase">
              Variedade para o seu Natal
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-[#163024] sm:text-4xl text-balance">
              Pequenos detalhes que deixam o Natal ainda mais especial
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5C5349]">
              A coleção reúne 20 motivos natalinos variados — de árvores, estrelas e
              bolinhas clássicas a personagens festivos, bengalas doces, flocos de
              neve e ramos botânicos — para compor diferentes projetos manuais.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {COLLECTION_GROUPS.map((group) => (
              <div
                key={group.title}
                className="flex flex-col justify-between rounded-2xl border border-[#E5DFD5] bg-[#FAF7F2] p-6"
              >
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#163024]">
                    {group.title}
                  </h3>
                  <p className="mt-2.5 text-xs font-medium leading-relaxed text-[#9B2C2C]">
                    {group.items}
                  </p>
                </div>
                <p className="mt-4 border-t border-[#E5DFD5] pt-3.5 text-sm leading-relaxed text-[#5C5349]">
                  {group.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
