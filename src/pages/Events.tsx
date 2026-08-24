import { events } from '@/data/events';
import { Button } from '@/components/ui/button';
import { hotelConfig } from '@/config/hotel';
import { motion } from 'motion/react';

export function Events() {
  return (
    <div className="pt-24 pb-24">
      <div className="bg-charcoal-900 text-white py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-display mb-4">{events.headline}</h1>
        <p className="text-ivory/80 font-light max-w-2xl mx-auto">
          {events.description}
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {events.types.map((type, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative aspect-[16/9] overflow-hidden group"
            >
              <img src={type.image} alt={type.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/90 via-charcoal-900/40 to-transparent flex flex-col justify-end p-8">
                <h3 className="text-2xl font-display text-white mb-2">{type.title}</h3>
                <p className="text-ivory/90 font-light">{type.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="bg-charcoal-900 text-white p-12 text-center max-w-4xl mx-auto">
          <h2 className="text-3xl font-display mb-4">Plan Your Event</h2>
          <p className="font-light text-ivory/80 mb-8 max-w-xl mx-auto">{events.notice}</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild size="lg" className="bg-gold-500 text-white hover:bg-gold-600 border-none">
              <a href={`mailto:${hotelConfig.contact.email}?subject=Event Enquiry`}>Enquire via Email</a>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-charcoal-900">
               <a href={`https://wa.me/${hotelConfig.contact.whatsapp}?text=I would like to enquire about hosting an event at Hotel Desderia.`} target="_blank" rel="noreferrer">
                  Enquire via WhatsApp
               </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
