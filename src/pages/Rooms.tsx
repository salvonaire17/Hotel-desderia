import { Link } from 'react-router-dom';
import { rooms } from '@/data/rooms';
import { Button } from '@/components/ui/button';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';

export function Rooms() {
  return (
    <div className="pt-24 pb-24">
      {/* Page Header */}
      <div className="bg-charcoal-900 text-white py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-display mb-4">Rooms & Rates</h1>
        <p className="text-ivory/80 font-light max-w-2xl mx-auto">
          Comfortable and elegant accommodation tailored to meet the needs of both business and leisure travelers.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-16">
          {rooms.map((room, index) => (
            <motion.div 
              key={room.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 lg:gap-16 items-center`}
            >
              <div className="w-full lg:w-1/2">
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
                  <img 
                    src={room.image} 
                    alt={room.name} 
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>
              <div className="w-full lg:w-1/2">
                <h2 className="text-3xl font-display mb-4 text-charcoal-900">{room.name}</h2>
                <p className="text-charcoal-800 font-light leading-relaxed mb-6">
                  {room.description}
                </p>
                <div className="grid grid-cols-2 gap-y-3 gap-x-4 mb-8">
                  {room.amenities.slice(0, 6).map((amenity, i) => (
                    <div key={i} className="flex items-center text-sm text-charcoal-800">
                      <Check className="w-4 h-4 text-gold-500 mr-2 shrink-0" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                  {room.amenities.length > 6 && (
                    <div className="flex items-center text-sm text-charcoal-800 italic">
                      + more amenities
                    </div>
                  )}
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg">
                    <Link to={`/rooms/${room.id}`}>View Room Details</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="border-charcoal-900 text-charcoal-900">
                    <Link to="/booking">Book This Room</Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
