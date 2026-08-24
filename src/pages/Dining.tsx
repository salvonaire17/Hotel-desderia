import { dining } from '@/data/dining';
import { motion } from 'motion/react';

export function Dining() {
  return (
    <div className="pt-24 pb-24">
      <div className="bg-charcoal-900 text-white py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-display mb-4">Restaurant & Dining</h1>
        <p className="text-ivory/80 font-light max-w-2xl mx-auto">
          {dining.headline}
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-lg text-charcoal-800 font-light">{dining.description}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {dining.venues.map((venue, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-white border border-charcoal-900/5 group"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={venue.image} 
                  alt={venue.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8 text-center">
                <h3 className="text-2xl font-display text-charcoal-900 mb-3">{venue.title}</h3>
                <p className="text-charcoal-800/80 font-light">{venue.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="bg-ivory border border-gold-500/30 p-12 text-center max-w-4xl mx-auto">
          <h2 className="text-2xl font-display mb-4">Menu & Dining Details</h2>
          <p className="text-charcoal-800 font-light italic">{dining.notice}</p>
        </div>
      </div>
    </div>
  );
}
