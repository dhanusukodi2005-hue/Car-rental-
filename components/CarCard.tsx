
import React from 'react';
import { Car } from '../types';

interface CarCardProps {
  car: Car;
  onBook: (car: Car) => void;
}

const CarCard: React.FC<CarCardProps> = ({ car, onBook }) => {
  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-slate-100 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={car.image} 
          alt={car.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
        />
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-indigo-600 shadow-sm">
            {car.category}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{car.brand} {car.name}</h3>
            <p className="text-sm text-slate-500 line-clamp-1">{car.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="flex items-center gap-2 text-slate-600">
            <i className="fas fa-gear text-xs"></i>
            <span className="text-xs font-medium">{car.features.transmission}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600">
            <i className="fas fa-users text-xs"></i>
            <span className="text-xs font-medium">{car.features.seats} Seats</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600">
            <i className="fas fa-gas-pump text-xs"></i>
            <span className="text-xs font-medium">{car.features.fuel}</span>
          </div>
          {car.features.acceleration && (
            <div className="flex items-center gap-2 text-indigo-600">
              <i className="fas fa-bolt text-xs"></i>
              <span className="text-xs font-bold">{car.features.acceleration}</span>
            </div>
          )}
        </div>

        <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
          <div>
            <span className="text-2xl font-black text-slate-900">${car.pricePerDay}</span>
            <span className="text-sm text-slate-400 font-medium">/ day</span>
          </div>
          <button 
            onClick={() => onBook(car)}
            className="bg-slate-900 text-white text-sm font-bold px-6 py-2.5 rounded-xl hover:bg-indigo-600 transition-all"
          >
            Rent Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
