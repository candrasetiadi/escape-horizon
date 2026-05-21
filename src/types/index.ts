export interface VillaData {
  id: number;
  name: string;
  tagline: string;
  description: string;
  location: string;
  whatsapp: string;
  airbnbUrl: string;
}

export interface VillaImageData {
  id: number;
  url: string;
  alt: string;
  caption: string | null;
  sortOrder: number;
}

export interface AmenityData {
  id: number;
  name: string;
  icon: string;
  category: string;
}

export interface ReviewData {
  id: number;
  name: string;
  country: string;
  rating: number;
  comment: string;
  platform: string;
  featured: boolean;
}
