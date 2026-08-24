import { testimonials } from '@/data/testimonials';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-ivory text-charcoal-900 border-t border-charcoal-900/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold-500 uppercase tracking-widest text-sm font-semibold mb-4 block">Guest Experiences</span>
          <h2 className="text-4xl md:text-5xl font-display mb-6">What Our Guests Say</h2>
          <p className="text-charcoal-800 font-light">Real feedback from visitors who have experienced our hospitality in Mbeya.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-white p-8 md:p-10 border border-charcoal-900/5 shadow-sm flex flex-col h-full"
            >
              <div className="flex gap-1 mb-6 text-gold-500">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <blockquote className="flex-1">
                <p className="text-charcoal-800 font-display text-xl leading-relaxed italic mb-8">
                  &quot;{testimonial.quote}&quot;
                </p>
              </blockquote>
              <div className="mt-auto">
                <p className="font-medium text-sm tracking-wide uppercase text-charcoal-900">{testimonial.author}</p>
                <p className="text-sm font-light text-charcoal-900/60 mt-1">via {testimonial.source}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
