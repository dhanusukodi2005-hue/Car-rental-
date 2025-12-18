
import { Car, CarCategory } from './types';

export const CARS: Car[] = [
  {
    id: '1',
    name: 'Model S Plaid',
    brand: 'Tesla',
    category: CarCategory.ELECTRIC,
    pricePerDay: 250,
    image: 'https://picsum.photos/seed/tesla/800/600',
    features: {
      transmission: 'Automatic',
      seats: 5,
      fuel: 'Electric',
      acceleration: '1.99s 0-60'
    },
    description: 'The quickest accelerating car in production today. Experience the future of performance.'
  },
  {
    id: '2',
    name: '911 Carrera',
    brand: 'Porsche',
    category: CarCategory.SPORT,
    pricePerDay: 450,
    image: 'https://picsum.photos/seed/porsche/800/600',
    features: {
      transmission: 'Automatic',
      seats: 4,
      fuel: 'Premium',
      acceleration: '3.8s 0-60'
    },
    description: 'The definitive sports car. Precision engineering meet pure driving pleasure.'
  },
  {
    id: '3',
    name: 'G-Class',
    brand: 'Mercedes-Benz',
    category: CarCategory.SUV,
    pricePerDay: 550,
    image: 'https://picsum.photos/seed/gwagon/800/600',
    features: {
      transmission: 'Automatic',
      seats: 5,
      fuel: 'Gasoline'
    },
    description: 'Unmatched off-road capability combined with uncompromising luxury.'
  },
  {
    id: '4',
    name: 'Ghost',
    brand: 'Rolls-Royce',
    category: CarCategory.LUXURY,
    pricePerDay: 1200,
    image: 'https://picsum.photos/seed/rolls/800/600',
    features: {
      transmission: 'Automatic',
      seats: 4,
      fuel: 'Premium'
    },
    description: 'Effortless luxury. The pinnacle of automotive refinement and comfort.'
  },
  {
    id: '5',
    name: 'Urve',
    brand: 'Lamborghini',
    category: CarCategory.SUV,
    pricePerDay: 600,
    image: 'https://picsum.photos/seed/urus/800/600',
    features: {
      transmission: 'Automatic',
      seats: 5,
      fuel: 'Premium',
      acceleration: '3.6s 0-60'
    },
    description: 'The soul of a super sports car and the functionality of an SUV.'
  },
  {
    id: '6',
    name: 'Vantage',
    brand: 'Aston Martin',
    category: CarCategory.SPORT,
    pricePerDay: 400,
    image: 'https://picsum.photos/seed/aston/800/600',
    features: {
      transmission: 'Automatic',
      seats: 2,
      fuel: 'Premium'
    },
    description: 'Raw, instinctive, and unwavering. A beautiful predator on the road.'
  }
];

export const LOCATIONS = [
  'Los Angeles International (LAX)',
  'San Francisco (SFO)',
  'Miami South Beach',
  'New York JFK',
  'Las Vegas Strip'
];
