'use client';

import { useState, useMemo } from 'react';
import { MapPin } from 'lucide-react';

const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Hyderabad', 'Chennai'] as const;
type City = typeof cities[number];

export default function ExploreProperties() {
  const [selectedCity, setSelectedCity] = useState<City>('Mumbai');
  const [searchTerm, setSearchTerm] = useState('');

  const cityData: Record<City, { residential: string; commercial: string; avgPrice: string }> = {
    Mumbai: {
      residential: '2,450+',
      commercial: '890+',
      avgPrice: '₹85L',
    },
    Delhi: {
      residential: '3,200+',
      commercial: '1,150+',
      avgPrice: '₹75L',
    },
    Bangalore: {
      residential: '2,800+',
      commercial: '950+',
      avgPrice: '₹90L',
    },
    Pune: {
      residential: '1,900+',
      commercial: '650+',
      avgPrice: '₹65L',
    },
    Hyderabad: {
      residential: '2,100+',
      commercial: '720+',
      avgPrice: '₹70L',
    },
    Chennai: {
      residential: '1,750+',
      commercial: '580+',
      avgPrice: '₹60L',
    },
  };

  const filteredCities = useMemo(() => {
    return Object.keys(cityData).filter(city =>
      city.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const currentData = cityData[selectedCity];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Explore Properties</h2>
          <p className="text-xl text-gray-600">Select your city and discover the best deals</p>
        </div>

        <div className="mb-8">
          <input
            type="text"
            placeholder="Search cities..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full max-w-md mx-auto block px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
          />
        </div>

        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-12">
          {filteredCities.map((city) => (
            <button
              key={city}
              onClick={() => setSelectedCity(city as City)}
              className={`px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold transition-all transform hover:scale-105 text-sm sm:text-base ${
                selectedCity === city
                  ? 'bg-emerald-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {city}
            </button>
          ))}
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-12 rounded-3xl">
          <div className="flex items-center space-x-3 mb-6">
            <MapPin size={30} />
            <h3 className="text-3xl font-bold text-gray-900">{selectedCity}</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="text-emerald-600 font-bold text-sm mb-2">RESIDENTIAL</div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{currentData.residential}</div>
              <div className="text-gray-600">Properties Available</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="text-emerald-600 font-bold text-sm mb-2">COMMERCIAL</div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{currentData.commercial}</div>
              <div className="text-gray-600">Properties Available</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="text-emerald-600 font-bold text-sm mb-2">AVG. PRICE</div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{currentData.avgPrice}</div>
              <div className="text-gray-600">Per Unit</div>
            </div>
          </div>
          <button className="mt-8 bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-emerald-700 transition-all transform hover:scale-105 shadow-lg">
            View All Properties in {selectedCity}
          </button>
        </div>
      </div>
    </section>
  );
}
