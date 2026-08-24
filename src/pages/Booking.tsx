import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { rooms } from '@/data/rooms';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export function Booking() {
  const [searchParams] = useSearchParams();
  const initialRoom = searchParams.get('room') || '';
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    checkIn: '',
    checkOut: '',
    guests: '1',
    roomType: initialRoom,
    specialRequests: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, this would send data to an API/backend.
    // For this sales demo, we simulate a successful submission.
    console.log('Booking request submitted:', formData);
    setIsSubmitted(true);
  };

  return (
    <div className="pt-24 pb-24 min-h-screen bg-ivory">
      <div className="bg-charcoal-900 text-white py-16 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-display mb-4">Book Your Stay</h1>
        <p className="text-ivory/80 font-light max-w-2xl mx-auto">
          Send a request and our team will contact you shortly to confirm availability.
        </p>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white p-8 md:p-12 shadow-sm border border-charcoal-900/5"
            >
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-charcoal-900">Full Name *</label>
                    <input 
                      required
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full border-b border-charcoal-900/20 py-2 focus:outline-none focus:border-gold-500 bg-transparent text-charcoal-900" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-charcoal-900">Phone Number *</label>
                    <input 
                      required
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full border-b border-charcoal-900/20 py-2 focus:outline-none focus:border-gold-500 bg-transparent text-charcoal-900" 
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-charcoal-900">Email Address *</label>
                  <input 
                    required
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full border-b border-charcoal-900/20 py-2 focus:outline-none focus:border-gold-500 bg-transparent text-charcoal-900" 
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-charcoal-900">Check-in Date *</label>
                    <input 
                      required
                      type="date" 
                      name="checkIn"
                      value={formData.checkIn}
                      onChange={handleChange}
                      className="w-full border-b border-charcoal-900/20 py-2 focus:outline-none focus:border-gold-500 bg-transparent text-charcoal-900" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-charcoal-900">Check-out Date *</label>
                    <input 
                      required
                      type="date" 
                      name="checkOut"
                      value={formData.checkOut}
                      onChange={handleChange}
                      className="w-full border-b border-charcoal-900/20 py-2 focus:outline-none focus:border-gold-500 bg-transparent text-charcoal-900" 
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-charcoal-900">Number of Guests</label>
                    <select 
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className="w-full border-b border-charcoal-900/20 py-2 focus:outline-none focus:border-gold-500 bg-transparent text-charcoal-900"
                    >
                      {[1,2,3,4,5,6].map(num => (
                        <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-charcoal-900">Room Preference</label>
                    <select 
                      name="roomType"
                      value={formData.roomType}
                      onChange={handleChange}
                      className="w-full border-b border-charcoal-900/20 py-2 focus:outline-none focus:border-gold-500 bg-transparent text-charcoal-900"
                    >
                      <option value="">No Preference / Not Sure</option>
                      {rooms.map(room => (
                        <option key={room.id} value={room.id}>{room.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-charcoal-900">Special Requests</label>
                  <textarea 
                    rows={4}
                    name="specialRequests"
                    value={formData.specialRequests}
                    onChange={handleChange}
                    className="w-full border-b border-charcoal-900/20 py-2 focus:outline-none focus:border-gold-500 bg-transparent text-charcoal-900 resize-none"
                    placeholder="Any specific requirements or questions?"
                  ></textarea>
                </div>

                <div className="pt-4">
                  <Button type="submit" size="lg" className="w-full bg-gold-500 hover:bg-gold-600 text-white font-medium tracking-wide">
                    Send Booking Request
                  </Button>
                  <p className="text-center text-xs text-charcoal-800/60 mt-4 italic">
                    This is a booking enquiry. No payment is required at this stage.
                  </p>
                </div>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white p-12 text-center shadow-sm border border-charcoal-900/5 flex flex-col items-center"
            >
              <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 className="w-10 h-10 text-green-500" />
              </div>
              <h2 className="text-3xl font-display text-charcoal-900 mb-4">Booking Request Received</h2>
              <p className="text-charcoal-800 font-light mb-8 max-w-md">
                Thank you, {formData.name}. Your booking request has been received. Hotel Desderia will contact you shortly at {formData.email} to confirm availability.
              </p>
              <Button onClick={() => setIsSubmitted(false)} variant="outline">
                Submit Another Request
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
