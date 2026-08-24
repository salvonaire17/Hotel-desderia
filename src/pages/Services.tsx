import { services } from '@/data/services';
import { Check } from 'lucide-react';

export function Services() {
  return (
    <div className="pt-24 pb-24">
      <div className="bg-charcoal-900 text-white py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-display mb-4">Services & Amenities</h1>
        <p className="text-ivory/80 font-light max-w-2xl mx-auto">
          Everything you need for a comfortable and convenient stay in Mbeya.
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white p-8 md:p-12 border border-charcoal-900/5 shadow-sm">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-8">
            {services.map((service, i) => (
              <div key={i} className="flex items-start">
                <Check className="w-5 h-5 text-gold-500 mr-3 shrink-0 mt-0.5" />
                <span className="text-charcoal-800 font-light">{service}</span>
              </div>
            ))}
          </div>
          
          <div className="mt-16 pt-8 border-t border-charcoal-900/10 text-center">
            <p className="text-sm text-charcoal-800/60 italic">
              Note: Specific amenities may vary by room type and are subject to availability. Please contact us for detailed information.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
