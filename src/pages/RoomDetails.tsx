import { useParams, Link } from 'react-router-dom';
import { rooms } from '@/data/rooms';
import { Button } from '@/components/ui/button';
import { hotelConfig } from '@/config/hotel';
import { Check } from 'lucide-react';

export function RoomDetails() {
  const { id } = useParams<{ id: string }>();
  const room = rooms.find(r => r.id === id);

  if (!room) {
    return (
      <div className="pt-32 pb-24 text-center min-h-[60vh] flex flex-col items-center justify-center">
        <h1 className="text-3xl font-display mb-4">Room not found</h1>
        <Button asChild><Link to="/rooms">Back to Rooms</Link></Button>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-24">
      {/* Main Image */}
      <div className="h-[40vh] md:h-[60vh] w-full relative">
        <img src={room.gallery[0] || room.image} alt={room.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-charcoal-900/30"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-4xl md:text-6xl text-white font-display font-medium tracking-wide drop-shadow-lg">{room.name}</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-display mb-6">About this room</h2>
            <p className="text-charcoal-800 font-light leading-relaxed mb-12 text-lg">
              {room.description}
            </p>

            <h3 className="text-xl font-display mb-6">Room Amenities</h3>
            <div className="grid sm:grid-cols-2 gap-y-4 gap-x-8 mb-12 bg-white p-8 border border-charcoal-900/5">
              {room.amenities.map((amenity, i) => (
                <div key={i} className="flex items-center text-charcoal-800">
                  <Check className="w-5 h-5 text-gold-500 mr-3 shrink-0" />
                  <span>{amenity}</span>
                </div>
              ))}
            </div>

            <h3 className="text-xl font-display mb-6">Gallery</h3>
            <div className="grid grid-cols-2 gap-4">
              {room.gallery.slice(1).map((img, i) => (
                <div key={i} className="aspect-video overflow-hidden">
                  <img src={img} alt={`${room.name} view ${i+2}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-charcoal-900 text-white p-8 sticky top-32">
              <h3 className="text-2xl font-display mb-6 border-b border-white/20 pb-4">Reservation Options</h3>
              
              <div className="space-y-4 mb-8 text-ivory/80 font-light text-sm">
                <div className="flex justify-between">
                  <span>Capacity</span>
                  <span className="text-white text-right">{room.capacity}</span>
                </div>
                <div className="flex justify-between">
                  <span>Price</span>
                  <span className="text-white text-right">{room.price}</span>
                </div>
              </div>

              <div className="space-y-4">
                <Button asChild size="lg" className="w-full bg-gold-500 text-white hover:bg-gold-600">
                  <Link to={`/booking?room=${room.id}`}>Request Booking</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="w-full border-white/40 text-white hover:bg-white hover:text-charcoal-900">
                  <a href={`https://wa.me/${hotelConfig.contact.whatsapp}?text=I am interested in booking the ${room.name}.`} target="_blank" rel="noreferrer">
                    WhatsApp Enquiry
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
