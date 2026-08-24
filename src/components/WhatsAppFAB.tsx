import { MessageCircle } from 'lucide-react';
import { hotelConfig } from '@/config/hotel';

export function WhatsAppFAB() {
  return (
    <a
      href={`https://wa.me/${hotelConfig.contact.whatsapp}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 bg-[#25D366] text-white p-3 rounded-full shadow-lg hover:scale-105 transition-transform duration-300 flex items-center justify-center group"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-6 h-6 md:w-7 md:h-7" />
      {/* Optional tooltip on hover for desktop */}
      <span className="absolute right-full mr-4 bg-charcoal-900 text-white text-sm py-1.5 px-3 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none hidden md:block">
        Chat with us
      </span>
    </a>
  );
}
