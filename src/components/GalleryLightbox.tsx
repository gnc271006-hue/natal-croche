import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryImageItem } from '../data/salesData';

interface GalleryLightboxProps {
  item: GalleryImageItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function GalleryLightbox({
  item,
  onClose,
  onPrev,
  onNext,
}: GalleryLightboxProps) {
  useEffect(() => {
    if (!item) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose, onPrev, onNext]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2219]/85 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92vh] w-full max-w-[720px] flex-col overflow-hidden rounded-2xl border border-[#E5DFD5] bg-[#FAF7F2] shadow-2xl"
      >
        <div className="flex items-center justify-between gap-3 border-b border-[#E5DFD5] bg-white px-5 py-3.5">
          <div className="min-w-0">
            <h3 className="truncate font-serif text-lg font-semibold text-[#163024]">
              {item.title}
            </h3>
            <p className="truncate text-xs text-[#5C5349]">{item.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar visualização"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#D8D0C4] bg-white text-[#163024] hover:bg-[#F3EDE2] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-auto bg-[#F3EDE2] p-4 sm:p-6">
          <img
            src={item.src}
            alt={item.title}
            referrerPolicy="no-referrer"
            className="mx-auto max-h-[70vh] w-auto rounded-xl border border-[#DFD7C8] bg-white object-contain"
          />
        </div>

        <div className="flex items-center justify-between border-t border-[#E5DFD5] bg-white px-5 py-3">
          <button
            type="button"
            onClick={onPrev}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8D0C4] bg-[#FAF7F2] px-3.5 py-2 text-xs font-medium text-[#163024] hover:bg-[#EFEAE1] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>Anterior</span>
          </button>

          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8D0C4] bg-[#FAF7F2] px-3.5 py-2 text-xs font-medium text-[#163024] hover:bg-[#EFEAE1] cursor-pointer"
          >
            <span>Próximo</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
