export interface Booking {
  id: string;
  name: string;
  phone: string;
  address: string;
  leakType: string; // e.g., 'dripping', 'mold', 'water-bill', 'other'
  customLeakType?: string;
  preferredDate: string;
  preferredTime: string;
  details: string;
  createdAt: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  adminNotes?: string;
}

export interface Review {
  id: string;
  name: string;
  location: string;
  rating: number;
  leakType: string;
  content: string;
  insuranceCovered: boolean;
  date: string;
}
