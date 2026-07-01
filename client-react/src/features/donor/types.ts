export interface Donor {
  _id: string;
  name: string;
  type: 'Blood' | 'Plasma' | 'Organ';
  bloodGroup: string;
  rating: number;
  status: 'Free' | 'Paid';
  location: string;
  city: string;
  phone: string;
  email: string;
  image?: string;
  serviceFee?: number; // Service fee for paid donations (USD)
}