import { Users, Shield, TrendingUp, Home, CheckCircle } from 'lucide-react';

export default function Benefits() {
  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Why Choose Propsoch?</h2>
            <p className="text-xl text-gray-300 mb-8">
              We combine deep market knowledge with cutting-edge technology to provide you with unparalleled real estate advisory services.
            </p>
            <div className="space-y-4">
              {[
                'Experienced team of certified advisors',
                'Data-driven market insights',
                'End-to-end transaction support',
                'Zero hidden charges policy',
                'Post-purchase assistance'
              ].map((item, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-emerald-400 flex-shrink-0" />
                  <span className="text-lg text-gray-300">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-emerald-600 p-6 sm:p-8 rounded-2xl transform hover:scale-105 transition-all">
              <Users className="w-10 h-10 sm:w-12 sm:h-12 mb-4" />
              <div className="text-2xl sm:text-3xl font-bold mb-2">Expert</div>
              <div className="text-emerald-100">Team</div>
            </div>
            <div className="bg-teal-600 p-6 sm:p-8 rounded-2xl transform hover:scale-105 transition-all mt-4 sm:mt-8">
              <Shield className="w-10 h-10 sm:w-12 sm:h-12 mb-4" />
              <div className="text-2xl sm:text-3xl font-bold mb-2">Trusted</div>
              <div className="text-teal-100">Service</div>
            </div>
            <div className="bg-cyan-600 p-6 sm:p-8 rounded-2xl transform hover:scale-105 transition-all">
              <TrendingUp className="w-10 h-10 sm:w-12 sm:h-12 mb-4" />
              <div className="text-2xl sm:text-3xl font-bold mb-2">Best</div>
              <div className="text-cyan-100">Returns</div>
            </div>
            <div className="bg-emerald-500 p-6 sm:p-8 rounded-2xl transform hover:scale-105 transition-all mt-4 sm:mt-8">
              <Home className="w-10 h-10 sm:w-12 sm:h-12 mb-4" />
              <div className="text-2xl sm:text-3xl font-bold mb-2">Premium</div>
              <div className="text-emerald-100">Properties</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
