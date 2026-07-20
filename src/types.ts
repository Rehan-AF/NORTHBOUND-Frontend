export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
}

export interface Tour {
  id: string;
  title: string;
  region: 'Gilgit' | 'Hunza' | 'Skardu' | 'Astore' | 'Astore/Diamer' | 'Baltistan' | 'Karakoram';
  duration: string;
  price: string;
  originalPrice?: string;
  difficulty: 'Easy' | 'Moderate' | 'Strenuous' | 'Extreme';
  image: string;
  shortDescription: string;
  longDescription: string;
  highlights: string[];
  itinerary: ItineraryDay[];
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  image: string;
  category: string;
  author: {
    name: string;
    avatar: string;
  };
}

export interface BookingSubmission {
  tourId: string;
  tourTitle: string;
  fullName: string;
  email: string;
  phone: string;
  date: string;
  guests: number;
  specialRequests?: string;
}

export interface ContactSubmission {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}
