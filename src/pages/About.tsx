import { hotelConfig } from '@/config/hotel';

export function About() {
  return (
    <div className="pt-24 pb-24">
      <div className="bg-charcoal-900 text-white py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-display mb-4">About {hotelConfig.name}</h1>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-3xl font-display mb-6 text-charcoal-900">Hospitality in Mbeya</h2>
            <div className="space-y-4 text-charcoal-800 font-light leading-relaxed">
              <p>
                Situated on Kaunda Avenue, {hotelConfig.name} is a dedicated hospitality establishment designed to provide comfortable accommodation for visitors to Mbeya, Tanzania.
              </p>
              <p>
                Whether your journey brings you here for business, a conference, or leisurely exploration of the southern highlands, our property serves as a convenient and welcoming base.
              </p>
            </div>
          </div>
          <div className="aspect-[4/5]">
             <img src="https://images.unsplash.com/photo-1540541338287-41700207dee6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Hotel exterior" className="w-full h-full object-cover" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center flex-col-reverse md:flex-row">
          <div className="aspect-[4/5] md:order-1 order-2">
             <img src="https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Hotel interior" className="w-full h-full object-cover" />
          </div>
          <div className="md:order-2 order-1">
            <h2 className="text-3xl font-display mb-6 text-charcoal-900">Our Establishment</h2>
            <div className="space-y-4 text-charcoal-800 font-light leading-relaxed">
              <p>
                Built in 2017, the hotel features 16 well-appointed rooms, offering an intimate and attentive experience for our guests. 
              </p>
              <p>
                We are committed to maintaining high standards of cleanliness, comfort, and professional service, ensuring that every guest enjoys a restful stay supported by our modern amenities and dining options.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
