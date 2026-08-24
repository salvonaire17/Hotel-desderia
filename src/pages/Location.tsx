import { hotelConfig } from '@/config/hotel';
import { Button } from '@/components/ui/button';
import { MapPin, Phone, Mail } from 'lucide-react';

export function LocationPage() {
  return (
    <div className="pt-24 pb-24">
      <div className="bg-charcoal-900 text-white py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-display mb-4">Location</h1>
        <p className="text-ivory/80 font-light max-w-2xl mx-auto">
          Find your way to {hotelConfig.name}.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-display mb-6 text-charcoal-900">Getting Here</h2>
            <p className="text-charcoal-800 font-light mb-8">
              {hotelConfig.name} is conveniently located on Kaunda Avenue in Mbeya, Tanzania, providing easy access to the city centre. Airport transfer services can be arranged upon request.
            </p>

            <div className="space-y-6 mb-12">
              <div className="flex items-start">
                <MapPin className="w-6 h-6 text-gold-500 mr-4 shrink-0" />
                <div>
                  <h3 className="font-medium text-charcoal-900 mb-1">Address</h3>
                  <p className="text-charcoal-800 font-light">{hotelConfig.contact.address}</p>
                </div>
              </div>
              <div className="flex items-start">
                <Phone className="w-6 h-6 text-gold-500 mr-4 shrink-0" />
                <div>
                  <h3 className="font-medium text-charcoal-900 mb-1">Phone</h3>
                  <a href={`tel:${hotelConfig.contact.phone}`} className="text-charcoal-800 font-light hover:text-gold-500 transition-colors">
                    {hotelConfig.contact.phoneDisplay}
                  </a>
                </div>
              </div>
              <div className="flex items-start">
                <Mail className="w-6 h-6 text-gold-500 mr-4 shrink-0" />
                <div>
                  <h3 className="font-medium text-charcoal-900 mb-1">Email</h3>
                  <a href={`mailto:${hotelConfig.contact.email}`} className="text-charcoal-800 font-light hover:text-gold-500 transition-colors">
                    {hotelConfig.contact.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
               <Button asChild size="lg">
                  <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hotelConfig.name + ' ' + hotelConfig.contact.address)}`} target="_blank" rel="noreferrer">
                    Get Directions
                  </a>
               </Button>
            </div>
          </div>

          <div className="bg-charcoal-100 min-h-[400px] flex items-center justify-center border border-charcoal-900/10">
            {/* Placeholder for map */}
            <div className="text-center p-8">
              <MapPin className="w-12 h-12 text-charcoal-900/20 mx-auto mb-4" />
              <p className="text-charcoal-900/60 font-medium">Interactive Map Integration</p>
              <p className="text-sm text-charcoal-900/40 mt-2">(Requires Google Maps API Key)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
