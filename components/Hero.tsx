
import React from 'react';
import { LOCATIONS } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full opacity-10">
        <div className="w-full h-full bg-gradient-to-l from-indigo-500 to-transparent blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block py-1 px-4 rounded-full bg-indigo-50 text-indigo-600 text-xs font-bold uppercase tracking-widest mb-4">
            Premium Car Experiences
          </span>
          <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 mb-6 leading-tight">
            Elevate Your Journey with <span className="text-indigo-600">LuxeDrive</span>
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            Experience the world's most exclusive fleet. From electric supercars to luxury SUVs, we redefine the road.
          </p>
        </div>

        <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl p-6 lg:p-8 -mt-8 border border-slate-100">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Pickup Location</label>
              <div className="relative">
                <i className="fas fa-location-dot absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i>
                <select className="w-full bg-slate-50 border-none rounded-xl py-3 pl-10 pr-4 text-sm font-medium focus:ring-2 focus:ring-indigo-500 appearance-none">
                  <option disabled selected>Select Location</option>
                  {LOCATIONS.map(loc => <option key={loc}>{loc}</option>)}
                </select>
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Pickup Date</label>
              <div className="relative">
                <i className="fas fa-calendar-alt absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i>
                <input type="date" className="w-full bg-slate-50 border-none rounded-xl py-3 pl-10 pr-4 text-sm font-medium focus:ring-2 focus:ring-indigo-500" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Return Date</label>
              <div className="relative">
                <i className="fas fa-calendar-alt absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i>
                <input type="date" className="w-full bg-slate-50 border-none rounded-xl py-3 pl-10 pr-4 text-sm font-medium focus:ring-2 focus:ring-indigo-500" />
              </div>
            </div>

            <div className="flex items-end">
              <button className="w-full bg-indigo-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 transform hover:-translate-y-0.5">
                Find Your Car
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
