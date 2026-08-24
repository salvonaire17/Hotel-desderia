export interface GalleryImage {
  id: string;
  url: string;
  category: 'Hotel & Grounds' | 'Room/Suite' | 'Bathroom' | 'Dining & Bar';
  alt: string;
}

// Using high-quality placeholders until official images can be verified/loaded
export const gallery: GalleryImage[] = [
  {
    id: 'g1',
    url: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
    category: 'Hotel & Grounds',
    alt: 'Hotel Exterior and Grounds',
  },
  {
    id: 'g2',
    url: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
    category: 'Hotel & Grounds',
    alt: 'Hotel Reception Area',
  },
  {
    id: 'g3',
    url: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
    category: 'Room/Suite',
    alt: 'Premium Suite Bedroom',
  },
  {
    id: 'g4',
    url: 'https://images.unsplash.com/photo-1608198399988-341cb1011195?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
    category: 'Room/Suite',
    alt: 'Premium Suite Living Area',
  },
  {
    id: 'g5',
    url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
    category: 'Bathroom',
    alt: 'Elegant Bathroom',
  },
  {
    id: 'g6',
    url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
    category: 'Bathroom',
    alt: 'Bathroom Amenities',
  },
  {
    id: 'g7',
    url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
    category: 'Dining & Bar',
    alt: 'Restaurant Dining Area',
  },
  {
    id: 'g8',
    url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
    category: 'Dining & Bar',
    alt: 'Bar and Lounge',
  },
  {
    id: 'g9',
    url: 'https://images.unsplash.com/photo-1522798514-97ceb8c4f1c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
    category: 'Room/Suite',
    alt: 'Standard Room',
  }
];
