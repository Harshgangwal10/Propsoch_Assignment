import { Home, BarChart3, MessageCircle, Smartphone, Shield, TrendingUp } from 'lucide-react';

export default function UIPreviews() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Experience the Future of Property Search</h2>
          <p className="text-xl text-gray-600">Our intuitive platform makes finding your perfect property effortless</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <div className="bg-gray-50 p-6 sm:p-8 rounded-2xl shadow-lg hover:scale-105 hover:shadow-2xl hover:bg-gray-100 transition-all duration-300">
            <Home className="w-12 h-12 sm:w-16 sm:h-16 mb-4 text-blue-600" />
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Smart Search</h3>
            <p className="text-gray-600 text-sm sm:text-base">Advanced filters and AI-powered recommendations to find exactly what you're looking for.</p>
          </div>

          <div className="bg-gray-50 p-6 sm:p-8 rounded-2xl shadow-lg hover:scale-105 hover:shadow-2xl hover:bg-gray-100 transition-all duration-300">
            <BarChart3 className="w-12 h-12 sm:w-16 sm:h-16 mb-4 text-blue-600" />
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Market Insights</h3>
            <p className="text-gray-600 text-sm sm:text-base">Real-time data and analytics to make informed investment decisions.</p>
          </div>

          <div className="bg-gray-50 p-6 sm:p-8 rounded-2xl shadow-lg hover:scale-105 hover:shadow-2xl hover:bg-gray-100 transition-all duration-300">
            <MessageCircle className="w-12 h-12 sm:w-16 sm:h-16 mb-4 text-blue-600" />
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Expert Chat</h3>
            <p className="text-gray-600 text-sm sm:text-base">Connect instantly with certified property advisors for personalized guidance.</p>
          </div>

          <div className="bg-gray-50 p-6 sm:p-8 rounded-2xl shadow-lg hover:scale-105 hover:shadow-2xl hover:bg-gray-100 transition-all duration-300">
            <Smartphone className="w-12 h-12 sm:w-16 sm:h-16 mb-4 text-blue-600" />
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Mobile App</h3>
            <p className="text-gray-600 text-sm sm:text-base">Access all features on-the-go with our responsive mobile application.</p>
          </div>

          <div className="bg-gray-50 p-6 sm:p-8 rounded-2xl shadow-lg hover:scale-105 hover:shadow-2xl hover:bg-gray-100 transition-all duration-300">
            <Shield className="w-12 h-12 sm:w-16 sm:h-16 mb-4 text-blue-600" />
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Secure Transactions</h3>
            <p className="text-gray-600 text-sm sm:text-base">Bank-grade security for all your property transactions and data.</p>
          </div>

          <div className="bg-gray-50 p-6 sm:p-8 rounded-2xl shadow-lg hover:scale-105 hover:shadow-2xl hover:bg-gray-100 transition-all duration-300">
            <TrendingUp className="w-12 h-12 sm:w-16 sm:h-16 mb-4 text-blue-600" />
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Portfolio Tracking</h3>
            <p className="text-gray-600 text-sm sm:text-base">Monitor your property investments and track performance over time.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
