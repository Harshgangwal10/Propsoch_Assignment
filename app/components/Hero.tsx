'use client';

import Link from 'next/link';
import { ChevronRight, ArrowRight } from 'lucide-react';

export default function Hero() {
  const stats = [
    { number: '10,000+', label: 'Happy Clients' },
    { number: '₹500Cr+', label: 'Properties Advised' },
    { number: '50+', label: 'Expert Advisors' },
    { number: '15+', label: 'Cities Covered' }
  ];

  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-20 sm:py-0">
        <div className="absolute inset-0 bg-linear-to-br from-emerald-600 via-teal-600 to-cyan-700"></div>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-4 sm:mb-6 animate-fade-in">
            Stop Wasting Countless Weekends
            <span className="block text-emerald-200">on Irrelevant Visits</span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-white mb-8 sm:mb-12 max-w-3xl mx-auto">
            Visit curated homes, negotiate smarter & buy intelligently. Get end-to-end guidance from property wizards who've helped intelligent homebuyers like you buy 200+ homes in the last year alone.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 sm:mb-16">
            <button className="bg-white text-emerald-600 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-emerald-50 transition-all transform hover:scale-105 shadow-xl flex items-center space-x-2 text-sm sm:text-base">
              <span>Book An Appointment</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button className="border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-white hover:text-emerald-600 transition-all transform hover:scale-105 text-sm sm:text-base">
              Explore Properties
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-white text-center">
                <div className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold mb-2">{stat.number}</div>
                <div className="text-xs sm:text-sm lg:text-base text-emerald-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronRight className="w-8 h-8 text-white rotate-90" />
        </div>
      </section>


    </>
  );
}
