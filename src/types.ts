export type ThemeMode = 'light' | 'dark';

export interface MenuItem {
  id: string;
  name: string;
  frenchName?: string;
  category: 'viennoiseries' | 'bread';
  description: string;
  image: string;
  alt: string;
  price?: string;
  tags?: string[];
  allergens?: string[];
  bakeTime?: string;
}

export interface TableReservation {
  fullName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  seatingPreference: string;
  specialNotes?: string;
}

export interface ReservationConfirmation extends TableReservation {
  referenceCode: string;
  createdAt: string;
}

export interface BakeryContactInfo {
  name: string;
  address: string;
  street: string;
  area: string;
  cityPostal: string;
  country: string;
  phone: string;
  phoneRaw: string;
  email: string;
  instagram: string;
  facebook: string;
  youtube: string;
  googleMapsUrl: string;
  embedMapUrl: string;
}
