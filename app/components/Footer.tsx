import { Home } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Home className="w-6 h-6 sm:w-8 sm:h-8 text-emerald-600" />
              <span className="text-xl sm:text-2xl font-bold">Propsoch</span>
            </div>
            <p className="text-gray-400 text-sm sm:text-base">Your trusted partner in real estate advisory across India.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-sm sm:text-base">Quick Links</h4>
            <div className="space-y-2 text-gray-400">
              <div className="hover:text-emerald-400 cursor-pointer transition-colors text-sm sm:text-base">About Us</div>
              <div className="hover:text-emerald-400 cursor-pointer transition-colors text-sm sm:text-base">Services</div>
              <div className="hover:text-emerald-400 cursor-pointer transition-colors text-sm sm:text-base">Properties</div>
              <div className="hover:text-emerald-400 cursor-pointer transition-colors text-sm sm:text-base">Contact</div>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-sm sm:text-base">Services</h4>
            <div className="space-y-2 text-gray-400">
              <div className="hover:text-emerald-400 cursor-pointer transition-colors text-sm sm:text-base">Buy Property</div>
              <div className="hover:text-emerald-400 cursor-pointer transition-colors text-sm sm:text-base">Sell Property</div>
              <div className="hover:text-emerald-400 cursor-pointer transition-colors text-sm sm:text-base">Investment Advisory</div>
              <div className="hover:text-emerald-400 cursor-pointer transition-colors text-sm sm:text-base">Legal Support</div>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-sm sm:text-base">Contact</h4>
            <div className="space-y-2 text-gray-400">
              <div className="text-sm sm:text-base">support@propsoch.com</div>
              <div className="text-sm sm:text-base">+91 98765 43210</div>
              <div className="text-sm sm:text-base">Mumbai, Maharashtra</div>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-6 sm:pt-8 text-center text-gray-400">
          <p className="text-sm sm:text-base">&copy; 2024 Propsoch. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
