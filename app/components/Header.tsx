'use client';

import { useState, useEffect } from 'react';
import { Home, Menu, X, ChevronDown, LogIn, UserPlus } from 'lucide-react';

interface HeaderProps {
  isLoggedIn?: boolean;
}

export default function Header({ isLoggedIn = false }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [companyDropdown, setCompanyDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    const handleClickOutside = (event: MouseEvent) => {
      if (!(event.target as Element).closest('.dropdown')) {
        setServicesDropdown(false);
        setCompanyDropdown(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-2">
            <Home className={`w-8 h-8 ${scrolled ? 'text-emerald-600' : 'text-white'}`} />
            <span className={`text-2xl font-bold ${scrolled ? 'text-gray-900' : 'text-white'}`}>Propsoch</span>
          </div>

          <div className="hidden md:flex items-center justify-between flex-1">

            <div className="flex items-center space-x-6 sm:space-x-8 justify-center flex-1">
              {isLoggedIn ? null : (
                <>
                  <button className={`text-sm sm:text-base ${scrolled ? 'text-gray-700 hover:text-emerald-600' : 'text-white hover:text-emerald-300'} transition-colors`}>
                    Home
                  </button>
                  <div className="relative">
                    <button
                      onMouseEnter={() => setServicesDropdown(true)}
                      onMouseLeave={() => setServicesDropdown(false)}
                      className={`flex items-center space-x-1 text-sm sm:text-base ${scrolled ? 'text-gray-700 hover:text-emerald-600' : 'text-white hover:text-emerald-300'} transition-colors`}
                    >
                      <span>Services</span>
                      <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4" />
                    </button>
                    {servicesDropdown && (
                      <div
                        className="absolute top-full mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50"
                        onMouseEnter={() => setServicesDropdown(true)}
                        onMouseLeave={() => setServicesDropdown(false)}
                      >
                        <a href="#property-search" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 text-sm">Property Search</a>
                        <a href="#market-analysis" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 text-sm">Market Analysis</a>
                        <div className="border-t border-gray-200 mt-2 pt-2">
                          <button className="w-full bg-emerald-600 text-white px-3 py-2 rounded-md hover:bg-emerald-700 transition-colors text-sm">
                            Get Started
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="relative dropdown">
                    <button
                      onClick={() => setCompanyDropdown(!companyDropdown)}
                      className={`flex items-center space-x-1 text-sm sm:text-base ${scrolled ? 'text-gray-700 hover:text-emerald-600' : 'text-white hover:text-emerald-300'} transition-colors`}
                    >
                      <span>Company</span>
                      <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4" />
                    </button>
                    {companyDropdown && (
                      <div className="absolute top-full mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50">
                        <a href="#about" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 text-sm">About Us</a>
                        <a href="#careers" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 text-sm">Careers</a>
                        <a href="#contact" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 text-sm">Contact</a>
                        <a href="#blog" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 text-sm">Blog</a>
                        <div className="border-t border-gray-200 mt-2 pt-2">
                          <button className="w-full bg-emerald-600 text-white px-3 py-2 rounded-md hover:bg-emerald-700 transition-colors text-sm">
                            Get In Touch
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>

            <div className="flex items-center space-x-3 sm:space-x-4">
              {isLoggedIn ? (
                <>
                  <button className={`text-sm sm:text-base ${scrolled ? 'text-gray-700 hover:text-emerald-600' : 'text-white hover:text-emerald-300'} transition-colors`}>
                    Bell
                  </button>
                  <button className={`text-sm sm:text-base ${scrolled ? 'text-gray-700 hover:text-emerald-600' : 'text-white hover:text-emerald-300'} transition-colors`}>
                    Profile
                  </button>
                  <button className="bg-emerald-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg hover:bg-emerald-700 transition-all transform hover:scale-105 text-sm sm:text-base">
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <button className={`flex items-center space-x-2 text-sm sm:text-base ${scrolled ? 'text-gray-700 hover:text-emerald-600' : 'text-white hover:text-emerald-300'} transition-colors`}>
                    <LogIn className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span>Login</span>
                  </button>
                  <button className="flex items-center space-x-2 bg-emerald-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg hover:bg-emerald-700 transition-all transform hover:scale-105 text-sm sm:text-base">
                    <UserPlus className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span>Register</span>
                  </button>
                </>
              )}
            </div>
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ?
              <X className={`w-6 h-6 ${scrolled ? 'text-gray-900' : 'text-white'}`} /> :
              <Menu className={`w-6 h-6 ${scrolled ? 'text-gray-900' : 'text-white'}`} />
            }
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <div className="px-4 py-4 space-y-3">
            {isLoggedIn ? (
              <>
                <button className="block text-gray-700 hover:text-emerald-600">Bell</button>
                <button className="block text-gray-700 hover:text-emerald-600">Profile</button>
                <button className="w-full bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-700">
                  Logout
                </button>
              </>
            ) : (
              <>
                <a href="#home" className="block text-gray-700 hover:text-emerald-600">Home</a>
                <a href="#features" className="block text-gray-700 hover:text-emerald-600">Features</a>
                <a href="#pricing" className="block text-gray-700 hover:text-emerald-600">Pricing</a>
                <button className="flex items-center space-x-2 px-4 py-2 rounded-lg border-2 border-gray-700 text-gray-700 hover:bg-gray-700 hover:text-white transition-all duration-300">
                  <LogIn className="w-4 h-4" />
                  <span>Login</span>
                </button>
                <button className="flex items-center space-x-2 w-full bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 transition-all transform hover:scale-105">
                  <UserPlus className="w-4 h-4" />
                  <span>Register</span>
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
