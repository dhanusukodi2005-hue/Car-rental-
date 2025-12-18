
export enum CarCategory {
  LUXURY = 'Luxury',
  SPORT = 'Sport',
  SUV = 'SUV',
  ECONOMY = 'Economy',
  ELECTRIC = 'Electric'
}

export interface Car {
  id: string;
  name: string;
  brand: string;
  category: CarCategory;
  pricePerDay: number;
  image: string;
  features: {
    transmission: 'Automatic' | 'Manual';
    seats: number;
    fuel: string;
    acceleration?: string;
  };
  description: string;
}

export interface BookingDetails {
  carId: string;
  pickupDate: string;
  returnDate: string;
  pickupLocation: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
