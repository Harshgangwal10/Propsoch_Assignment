export default function Pricing() {
  const plans = [
    {
      name: 'Basic',
      price: '₹999',
      period: '/month',
      features: [
        'Property consultation',
        'Market analysis',
        'Basic legal guidance',
        'Email support'
      ],
      popular: false
    },
    {
      name: 'Pro',
      price: '₹2,499',
      period: '/month',
      features: [
        'Everything in Basic',
        'Investment advisory',
        'Priority support',
        'Document assistance',
        'Market alerts'
      ],
      popular: true
    },
    {
      name: 'Enterprise',
      price: '₹4,999',
      period: '/month',
      features: [
        'Everything in Pro',
        'Dedicated advisor',
        'Custom reports',
        '24/7 support',
        'Bulk property deals'
      ],
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Choose Your Plan</h2>
          <p className="text-xl text-gray-600">Flexible pricing for all your real estate needs</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-white p-6 sm:p-8 rounded-2xl shadow-lg transition-all hover:shadow-xl ${
                plan.popular ? 'border-2 border-emerald-600 transform scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="bg-emerald-600 text-white text-sm font-semibold px-3 py-1 rounded-full inline-block mb-4">
                  Most Popular
                </div>
              )}
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">{plan.name}</h3>
              <div className="text-3xl sm:text-4xl font-bold text-emerald-600 mb-2">
                {plan.price}
                <span className="text-base sm:text-lg text-gray-600">{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center space-x-3">
                    <span className="text-emerald-600">✓</span>
                    <span className="text-gray-600 text-sm sm:text-base">{feature}</span>
                  </li>
                ))}
              </ul>
              <button className={`w-full py-3 px-6 rounded-lg font-semibold transition-all ${
                plan.popular
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
              }`}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
