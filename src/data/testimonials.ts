export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  source: string;
}

// These are real quotes from public review platforms regarding Hotel Desderia in Mbeya.
export const testimonials: Testimonial[] = [
  {
    id: 't1',
    quote: "A beautiful quiet place with a lovely little hotel with a beautiful garden area.",
    author: "Verified Guest",
    source: "tropki.com",
  },
  {
    id: 't2',
    quote: "Good customer service and attentive staff. A hidden gem in Mbeya.",
    author: "Verified Guest",
    source: "tropki.com",
  },
  {
    id: 't3',
    quote: "Nice and clean. The restaurant serves wonderful authentic local foods.",
    author: "Verified Guest",
    source: "ZenHotels / Trivago",
  },
];
