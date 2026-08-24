import { Link } from 'react-router-dom';
import { hotelConfig } from '@/config/hotel';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="bg-charcoal-900 text-ivory/80 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <Logo textColor="text-white" className="mb-6 scale-90 origin-left" />
            <p className="mb-4">{hotelConfig.description}</p>
          </div>
          
          <div>
            <h4 className="font-display text-lg text-white mb-6 uppercase tracking-wider">Contact</h4>
            <address className="not-italic space-y-3">
              <p>{hotelConfig.contact.address}</p>
              <p><a href={`tel:${hotelConfig.contact.phone}`} className="hover:text-gold-500 transition-colors">{hotelConfig.contact.phoneDisplay}</a></p>
              <p><a href={`mailto:${hotelConfig.contact.email}`} className="hover:text-gold-500 transition-colors">{hotelConfig.contact.email}</a></p>
            </address>
          </div>

          <div>
            <h4 className="font-display text-lg text-white mb-6 uppercase tracking-wider">Explore</h4>
            <ul className="space-y-3">
              <li><Link to="/rooms" className="hover:text-gold-500 transition-colors">Rooms & Rates</Link></li>
              <li><Link to="/dining" className="hover:text-gold-500 transition-colors">Dining</Link></li>
              <li><Link to="/events" className="hover:text-gold-500 transition-colors">Events & Conferences</Link></li>
              <li><Link to="/gallery" className="hover:text-gold-500 transition-colors">Gallery</Link></li>
              <li><Link to="/about" className="hover:text-gold-500 transition-colors">About Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg text-white mb-6 uppercase tracking-wider">Connect</h4>
            <ul className="space-y-3">
              <li>
                <a href={`https://wa.me/${hotelConfig.contact.whatsapp}`} target="_blank" rel="noreferrer" className="hover:text-gold-500 transition-colors">
                  WhatsApp
                </a>
              </li>
              <li><Link to="/contact" className="hover:text-gold-500 transition-colors">Contact Form</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>&copy; {new Date().getFullYear()} {hotelConfig.name}. All rights reserved.</p>
          <p className="text-white/40 italic">{hotelConfig.demoNotice}</p>
        </div>
      </div>
    </footer>
  );
}
