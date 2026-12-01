import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CollectionOverview } from './components/CollectionOverview';
import { HowItWorksAndDeliverables } from './components/HowItWorksAndDeliverables';
import { OfferAndTrust } from './components/OfferAndTrust';
import { GalleryLightbox } from './components/GalleryLightbox';
import { GALLERY_IMAGES, type GalleryImageItem } from './data/salesData';

export function App() {
  const [selectedItem, setSelectedItem] = useState<GalleryImageItem | null>(
    null
  );

  const handlePrev = () => {
    if (!selectedItem) return;
    const index = GALLERY_IMAGES.findIndex((i) => i.id === selectedItem.id);
    const prevIndex =
      (index - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length;
    setSelectedItem(GALLERY_IMAGES[prevIndex]);
  };

  const handleNext = () => {
    if (!selectedItem) return;
    const index = GALLERY_IMAGES.findIndex((i) => i.id === selectedItem.id);
    const nextIndex = (index + 1) % GALLERY_IMAGES.length;
    setSelectedItem(GALLERY_IMAGES[nextIndex]);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#24201C]">
      <Navbar />

      <main>
        <HeroSection />

        <CollectionOverview onSelectImage={(item) => setSelectedItem(item)} />

        <HowItWorksAndDeliverables />

        <OfferAndTrust />
      </main>

      <GalleryLightbox
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
}

export default App;
