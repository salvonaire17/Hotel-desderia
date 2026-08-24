import { Link } from 'react-router-dom';
import { hotelConfig } from '@/config/hotel';
import { Button } from '@/components/ui/button';
import { motion } from 'motion/react';
import { rooms } from '@/data/rooms';
import { TestimonialsSection } from '@/components/Testimonials';
import { useLanguage } from '@/context/LanguageContext';

export function Home() {
  const { t } = useLanguage();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt="Hotel Exterior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal-900/40"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl text-white font-display font-medium mb-6"
          >
            {hotelConfig.tagline}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-white/90 mb-10 font-light max-w-2xl mx-auto"
          >
            {hotelConfig.description}
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link to="/booking">{t('Book Your Stay')}</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto text-white border-white hover:bg-white hover:text-charcoal-900">
              <Link to="/rooms">{t('Explore Rooms')}</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Booking Bar (Demo) */}
      <section className="relative -mt-16 z-20 px-4 max-w-5xl mx-auto hidden md:block">
        <div className="bg-white p-6 shadow-xl rounded-sm flex items-end gap-4 border border-charcoal-900/5">
          <div className="flex-1">
            <label className="block text-xs uppercase tracking-wider text-charcoal-900/60 mb-2">Check-in</label>
            <input type="date" className="w-full border-b border-charcoal-900/20 py-2 focus:outline-none focus:border-gold-500 bg-transparent text-charcoal-900" />
          </div>
          <div className="flex-1">
            <label className="block text-xs uppercase tracking-wider text-charcoal-900/60 mb-2">Check-out</label>
            <input type="date" className="w-full border-b border-charcoal-900/20 py-2 focus:outline-none focus:border-gold-500 bg-transparent text-charcoal-900" />
          </div>
          <div className="flex-1">
            <label className="block text-xs uppercase tracking-wider text-charcoal-900/60 mb-2">Guests</label>
            <select className="w-full border-b border-charcoal-900/20 py-2 focus:outline-none focus:border-gold-500 bg-transparent text-charcoal-900">
              <option>1 Guest</option>
              <option>2 Guests</option>
              <option>3 Guests</option>
              <option>4 Guests</option>
            </select>
          </div>
          <Button asChild className="h-12 px-8 shrink-0">
             <Link to="/booking">{t('Check Availability')}</Link>
          </Button>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold-500 uppercase tracking-widest text-sm font-semibold mb-4 block">Welcome to Mbeya</span>
            <h2 className="text-4xl md:text-5xl font-display mb-6">Discover Hotel Desderia</h2>
            <div className="space-y-4 text-charcoal-800 leading-relaxed font-light">
              <p>
                Located on Kaunda Avenue in the heart of Mbeya, Hotel Desderia provides a comfortable base for both business and leisure travelers. Built in 2017, our 16-room property is designed to offer a peaceful retreat with contemporary African hospitality.
              </p>
              <p>
                Whether you are visiting for a conference, exploring the southern highlands, or seeking a restful stopover, our dedicated team is here to ensure your stay is memorable.
              </p>
            </div>
            <Button asChild variant="outline" className="mt-8 border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-white">
              <Link to="/about">More About Us</Link>
            </Button>
          </motion.div>
          <motion.div 
             initial={{ opacity: 0, x: 20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
             className="relative h-[500px]"
          >
            <img 
              src="https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
              alt="Hotel Desderia Reception" 
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="py-24 bg-charcoal-900 text-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-gold-500 uppercase tracking-widest text-sm font-semibold mb-4 block">Accommodation</span>
            <h2 className="text-4xl md:text-5xl font-display mb-6 text-white">Our Rooms & Suites</h2>
            <p className="text-ivory/80 font-light">Experience refined comfort in our thoughtfully appointed rooms.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rooms.map((room) => (
              <div key={room.id} className="group bg-charcoal-800 border border-white/10 overflow-hidden transition-all hover:border-gold-500/50">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={room.image} 
                    alt={room.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-display mb-3 text-white">{room.name}</h3>
                  <p className="text-ivory/70 font-light mb-6 line-clamp-2">{room.shortDescription}</p>
                  <div className="flex gap-4">
                    <Button asChild variant="outline" className="flex-1 border-white/20 text-white hover:bg-white hover:text-charcoal-900">
                      <Link to={`/rooms/${room.id}`}>View Room</Link>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Button asChild variant="link" className="text-gold-500 hover:text-gold-600 text-lg uppercase tracking-wider">
              <Link to="/rooms">View All Accommodation &rarr;</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsSection />
    </div>
  );
}
