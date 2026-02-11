'use client';

import { useState, useEffect } from 'react';
import { Home, TrendingUp, Shield, CreditCard, ArrowRight, CheckCircle } from 'lucide-react';

export default function Features() {
  const [activeService, setActiveService] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveService((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const services = [
    {
      icon: <Home className="w-8 h-8" />,
      title: "Property Consultation",
      description: "Expert guidance on residential & commercial properties",
      features: ["Market Analysis", "Property Valuation", "Location Insights"]
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Investment Advisory",
      description: "Data-driven insights for maximum returns",
      features: ["ROI Projections", "Risk Assessment", "Portfolio Management"]
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Legal Assistance",
      description: "Complete legal support for property transactions",
      features: ["Document Review", "Contract Drafting", "Compliance Check"]
    },
    {
      icon: <CreditCard className="w-8 h-8" />,
      title: "Home Loan",
      description: "Comprehensive home loan assistance and guidance",
      features: ["Rate Comparison", "Eligibility Check", "Loan Processing"]
    }
  ];

  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Comprehensive real estate solutions tailored to your needs</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`bg-white p-6 sm:p-8 rounded-2xl shadow-lg transition-all duration-300 cursor-pointer ${
                activeService === index ? 'transform scale-105 border-2 border-emerald-600' : 'border-2 border-transparent'
              }`}
              onMouseEnter={() => setActiveService(index)}
            >
              <div className={`${activeService === index ? 'text-emerald-600' : 'text-gray-700'} mb-4 transition-colors`}>
                {service.icon}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-4 text-sm sm:text-base">{service.description}</p>
              <ul className="mb-6 space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center space-x-2 text-xs sm:text-sm text-gray-600">
                    <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-500 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 sm:py-3 px-4 sm:px-6 rounded-lg flex items-center space-x-2 transition-all duration-300 hover:shadow-lg hover:scale-105 text-sm sm:text-base">
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
