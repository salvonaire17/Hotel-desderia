import { hotelConfig } from '@/config/hotel';
import { Button } from '@/components/ui/button';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Contact() {
  return (
    <div className="pt-24 pb-24">
      <div className="bg-charcoal-900 text-white py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-display mb-4">Contact Us</h1>
        <p className="text-ivory/80 font-light max-w-2xl mx-auto">
          We look forward to hearing from you.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-16">
          
          <div>
            <h2 className="text-3xl font-display mb-8 text-charcoal-900">Get in Touch</h2>
            
            <div className="grid sm:grid-cols-2 gap-8 mb-12">
              <div className="bg-white p-6 border border-charcoal-900/5 text-center">
                <Phone className="w-8 h-8 text-gold-500 mx-auto mb-4" />
                <h3 className="font-medium text-charcoal-900 mb-2">Call Us</h3>
                <a href={`tel:${hotelConfig.contact.phone}`} className="text-charcoal-800 font-light hover:text-gold-500">
                  {hotelConfig.contact.phoneDisplay}
                </a>
              </div>
              <div className="bg-white p-6 border border-charcoal-900/5 text-center">
                <MessageCircle className="w-8 h-8 text-gold-500 mx-auto mb-4" />
                <h3 className="font-medium text-charcoal-900 mb-2">WhatsApp</h3>
                <a href={`https://wa.me/${hotelConfig.contact.whatsapp}`} target="_blank" rel="noreferrer" className="text-charcoal-800 font-light hover:text-gold-500">
                  Chat with us
                </a>
              </div>
              <div className="bg-white p-6 border border-charcoal-900/5 text-center">
                <Mail className="w-8 h-8 text-gold-500 mx-auto mb-4" />
                <h3 className="font-medium text-charcoal-900 mb-2">Email</h3>
                <a href={`mailto:${hotelConfig.contact.email}`} className="text-charcoal-800 font-light hover:text-gold-500 break-all">
                  {hotelConfig.contact.email}
                </a>
              </div>
              <div className="bg-white p-6 border border-charcoal-900/5 text-center">
                <MapPin className="w-8 h-8 text-gold-500 mx-auto mb-4" />
                <h3 className="font-medium text-charcoal-900 mb-2">Address</h3>
                <p className="text-charcoal-800 font-light">
                  {hotelConfig.contact.address}
                </p>
              </div>
            </div>

            <Button asChild size="lg" className="w-full">
              <Link to="/booking">Send Booking Request</Link>
            </Button>
          </div>

          <div>
             <h2 className="text-3xl font-display mb-8 text-charcoal-900">Send a Message</h2>
             <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-medium text-charcoal-900 mb-2">Name</label>
                  <input type="text" className="w-full bg-white border border-charcoal-900/20 px-4 py-3 focus:outline-none focus:border-gold-500" placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal-900 mb-2">Email</label>
                  <input type="email" className="w-full bg-white border border-charcoal-900/20 px-4 py-3 focus:outline-none focus:border-gold-500" placeholder="Your email address" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal-900 mb-2">Subject</label>
                  <input type="text" className="w-full bg-white border border-charcoal-900/20 px-4 py-3 focus:outline-none focus:border-gold-500" placeholder="Subject of your enquiry" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal-900 mb-2">Message</label>
                  <textarea rows={5} className="w-full bg-white border border-charcoal-900/20 px-4 py-3 focus:outline-none focus:border-gold-500 resize-none" placeholder="How can we help you?"></textarea>
                </div>
                <Button type="submit" size="lg" className="bg-charcoal-900 text-white hover:bg-charcoal-800">
                  Send Message
                </Button>
             </form>
          </div>

        </div>
      </div>
    </div>
  );
}
