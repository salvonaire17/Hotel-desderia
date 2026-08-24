export interface Room {
  id: string;
  name: string;
  description: string;
  shortDescription: string;
  image: string;
  gallery: string[];
  amenities: string[];
  capacity: string;
  price: string;
}

export const rooms: Room[] = [
  {
    id: 'premium-suite',
    name: 'Premium Suite',
    shortDescription: 'Spacious and elegantly appointed suite for maximum comfort.',
    description: 'Experience refined comfort in our Premium Suite, offering spacious accommodations ideal for both business and leisure travelers in Mbeya.',
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
    ],
    amenities: [
      'Free Wi-Fi',
      'Air conditioning',
      'Flat-screen TV',
      'Satellite channels',
      'Tea/coffee facilities',
      'Refrigerator/minibar',
      'Desk',
      'Private bathroom',
      'Daily housekeeping',
      'Room service',
      'Premium bedding',
    ],
    capacity: 'Details available on request',
    price: 'Details available on request',
  },
  {
    id: 'premium-suite-one-bedroom',
    name: 'Premium Suite One Bedroom',
    shortDescription: 'A luxurious suite featuring a separate living area.',
    description: 'Our Premium Suite One Bedroom provides an enhanced level of privacy and space, featuring a separate bedroom and living area, perfect for longer stays.',
    image: 'https://images.unsplash.com/photo-1608198399988-341cb1011195?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1608198399988-341cb1011195?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1590490359683-658d3d23f972?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
    ],
    amenities: [
      'Free Wi-Fi',
      'Air conditioning',
      'Flat-screen TV',
      'Satellite channels',
      'Separate living area',
      'Tea/coffee facilities',
      'Refrigerator/minibar',
      'Desk',
      'Private bathroom',
      'Daily housekeeping',
      'Room service',
      'Premium bedding',
    ],
    capacity: 'Details available on request',
    price: 'Details available on request',
  },
  {
    id: 'standard-room',
    name: 'Standard Room',
    shortDescription: 'Comfortable and well-equipped room for a relaxing stay.',
    description: 'Details to be confirmed by Hotel Desderia. A comfortable base for visitors to Mbeya.',
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
    ],
    amenities: [
      'Free Wi-Fi',
      'Air conditioning',
      'Flat-screen TV',
      'Private bathroom',
      'Daily housekeeping',
    ],
    capacity: 'Details available on request',
    price: 'Details available on request',
  }
];
