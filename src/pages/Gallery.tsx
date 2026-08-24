import { gallery, GalleryImage } from '@/data/gallery';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Gallery() {
  const [filter, setFilter] = useState<'All' | GalleryImage['category']>('All');
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const categories = ['All', 'Hotel & Grounds', 'Room/Suite', 'Bathroom', 'Dining & Bar'];

  const filteredImages = filter === 'All' 
    ? gallery 
    : gallery.filter(img => img.category === filter);

  const openLightbox = (index: number) => {
    setSelectedImageIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImageIndex(null);
    document.body.style.overflow = 'auto';
  };

  const nextImage = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((prev) => (prev! + 1) % filteredImages.length);
    }
  };

  const prevImage = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((prev) => (prev! - 1 + filteredImages.length) % filteredImages.length);
    }
  };

  return (
    <div className="pt-24 pb-24 min-h-screen">
      <div className="bg-charcoal-900 text-white py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-display mb-4">Gallery</h1>
        <p className="text-ivory/80 font-light max-w-2xl mx-auto">
          Take a visual tour of Hotel Desderia.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat as any)}
              className={cn(
                "px-6 py-2 text-sm uppercase tracking-wider font-medium transition-colors border",
                filter === cat 
                  ? "bg-charcoal-900 text-white border-charcoal-900" 
                  : "bg-transparent text-charcoal-900 border-charcoal-900/20 hover:border-charcoal-900"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence>
            {filteredImages.map((img, index) => (
              <motion.div
                key={img.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="aspect-square relative overflow-hidden cursor-pointer group"
                onClick={() => openLightbox(index)}
              >
                <img 
                  src={img.url} 
                  alt={img.alt} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-charcoal-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white font-display text-lg px-4 text-center">{img.alt}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImageIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-charcoal-900 flex items-center justify-center"
          >
            <button onClick={closeLightbox} className="absolute top-6 right-6 text-white/70 hover:text-white p-2">
              <X className="w-8 h-8" />
            </button>
            
            <button onClick={prevImage} className="absolute left-4 md:left-8 text-white/70 hover:text-white p-2">
              <ChevronLeft className="w-10 h-10" />
            </button>

            <div className="w-full h-full max-w-6xl max-h-[80vh] p-4 flex flex-col items-center justify-center">
               <img 
                 src={filteredImages[selectedImageIndex].url} 
                 alt={filteredImages[selectedImageIndex].alt}
                 className="max-w-full max-h-full object-contain"
               />
               <p className="text-white mt-4 font-light text-center">{filteredImages[selectedImageIndex].alt}</p>
            </div>

            <button onClick={nextImage} className="absolute right-4 md:right-8 text-white/70 hover:text-white p-2">
              <ChevronRight className="w-10 h-10" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
