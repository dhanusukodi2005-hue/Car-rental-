
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CarCard from './components/CarCard';
import ChatBot from './components/ChatBot';
import { CARS } from './constants';
import { Car, CarCategory } from './types';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CarCategory | 'All'>('All');
  const [bookingCar, setBookingCar] = useState<Car | null>(null);

  const categories = ['All', ...Object.values(CarCategory)];

  const filteredCars = activeCategory === 'All' 
    ? CARS 
    : CARS.filter(car => car.category === activeCategory);

  const handleBook = (car: Car) => {
    setBookingCar(car);
    // Real implementation would open a complex modal or redirect
    alert(`Thank you for choosing the ${car.brand} ${car.name}! A luxury concierge will contact you shortly.`);
    setBookingCar(null);
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat as any)}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                activeCategory === cat 
                ? 'bg-slate-900 text-white shadow-xl scale-105' 
                : 'bg-white text-slate-500 border border-slate-200 hover:border-indigo-600 hover:text-indigo-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Fleet Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCars.map(car => (
            <CarCard key={car.id} car={car} onBook={handleBook} />
          ))}
        </div>

        {/* Empty State */}
        {filteredCars.length === 0 && (
          <div className="text-center py-20">
            <i className="fas fa-car-on text-6xl text-slate-200 mb-4"></i>
            <h3 className="text-xl font-bold text-slate-900">No cars found in this category</h3>
            <p className="text-slate-500">Check back later or try a different filter.</p>
          </div>
        )}

        {/* Features Section */}
        <section className="mt-32 mb-20">
          <div className="bg-slate-900 rounded-[3rem] p-12 lg:p-20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/3 h-full opacity-20 pointer-events-none">
              <div className="w-full h-full bg-gradient-to-l from-indigo-500 to-transparent blur-3xl"></div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-extrabold text-white mb-6 leading-tight">
                  Why Choose LuxeDrive?
                </h2>
                <div className="space-y-8">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                      <i className="fas fa-shield-check text-indigo-400 text-xl"></i>
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-1">Elite Security & Insurance</h4>
                      <p className="text-slate-400 text-sm">Full comprehensive coverage and 24/7 security tracking for peace of mind.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                      <i className="fas fa-map-location text-indigo-400 text-xl"></i>
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-1">Global Delivery</h4>
                      <p className="text-slate-400 text-sm">We deliver your chosen vehicle directly to your doorstep, airport, or hotel.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                      <i className="fas fa-headset text-indigo-400 text-xl"></i>
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-1">24/7 VIP Concierge</h4>
                      <p className="text-slate-400 text-sm">Dedicated assistant available at any moment for itinerary changes or support.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img 
                  src="https://picsum.photos/seed/luxury-car/1000/1000" 
                  alt="Luxury experience" 
                  className="rounded-3xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                  <i className="fas fa-car-side text-white"></i>
                </div>
                <span className="text-xl font-extrabold tracking-tighter">LUXEDRIVE</span>
              </div>
              <p className="text-slate-500 max-w-sm mb-6">
                The world's leading premium car rental service. Delivering excellence and luxury since 2012.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 hover:bg-indigo-600 hover:text-white transition-all"><i className="fab fa-instagram"></i></a>
                <a href="#" className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 hover:bg-indigo-600 hover:text-white transition-all"><i className="fab fa-twitter"></i></a>
                <a href="#" className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 hover:bg-indigo-600 hover:text-white transition-all"><i className="fab fa-facebook-f"></i></a>
              </div>
            </div>
            <div>
              <h5 className="font-bold mb-6">Company</h5>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><a href="#" className="hover:text-indigo-600">About Us</a></li>
                <li><a href="#" className="hover:text-indigo-600">Our Fleet</a></li>
                <li><a href="#" className="hover:text-indigo-600">Careers</a></li>
                <li><a href="#" className="hover:text-indigo-600">Press</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-6">Support</h5>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><a href="#" className="hover:text-indigo-600">Contact Us</a></li>
                <li><a href="#" className="hover:text-indigo-600">Terms of Service</a></li>
                <li><a href="#" className="hover:text-indigo-600">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-indigo-600">FAQs</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-50 pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
            <p>© 2024 LuxeDrive International. All rights reserved.</p>
            <div className="flex gap-8">
              <span>Managed by Premium Hospitality Group</span>
            </div>
          </div>
        </div>
      </footer>

      <ChatBot />
    </div>
  );
};

export default App;
