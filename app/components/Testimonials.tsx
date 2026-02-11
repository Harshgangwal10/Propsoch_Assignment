import { Star } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: "Rajesh Kumar",
      role: "Home Buyer",
      content: "Outstanding service! They helped me find my dream home in Mumbai within my budget.",
      rating: 5
    },
    {
      name: "Priya Sharma",
      role: "Investor",
      content: "Their investment advisory saved me lakhs. Highly professional team.",
      rating: 5
    },
    {
      name: "Amit Patel",
      role: "Property Seller",
      content: "Sold my property at the best price. Their market analysis was spot on!",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">Client Success Stories</h2>
          <p className="text-lg sm:text-xl text-gray-600">Hear from our satisfied clients</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-50 p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:transform hover:scale-105">
              <div className="flex space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic text-sm sm:text-base">"{testimonial.content}"</p>
              <div>
                <div className="font-bold text-gray-900 text-sm sm:text-base">{testimonial.name}</div>
                <div className="text-gray-600 text-xs sm:text-sm">{testimonial.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
