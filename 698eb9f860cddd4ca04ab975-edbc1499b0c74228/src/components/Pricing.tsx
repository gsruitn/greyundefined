import { Check, Tag } from 'lucide-react';

const Pricing = () => {
  const prices = [
    {
      game: 'Cricket Arena',
      price: 'PKR 2,500',
      unit: 'per hour',
      features: ['Flood lights included', 'Professional pitch', 'Equipment available'],
      highlight: false,
    },
    {
      game: 'Padel Rackets',
      price: 'PKR 3,800',
      originalPrice: 'PKR 4,800',
      unit: 'per hour',
      features: ['Special discount', 'Modern court', 'Rackets provided'],
      highlight: true,
      discount: '21% OFF',
    },
    {
      game: 'Table Tennis',
      price: 'PKR 500',
      unit: 'per hour',
      features: ['Indoor facility', 'Quality tables', 'Paddles & balls included'],
      highlight: false,
    },
    {
      game: 'Ludo',
      price: 'PKR 500',
      unit: 'per hour',
      features: ['Indoor gaming', 'Family friendly', 'Clean environment'],
      highlight: false,
    },
    {
      game: 'Football Game',
      price: 'PKR 500',
      unit: 'per hour',
      features: ['Mini football court', 'Handball available', 'Multi-purpose use'],
      highlight: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2
            className="text-4xl sm:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: 'Oswald, sans-serif' }}
          >
            Pricing <span className="text-orange-500">Plans</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-600 mx-auto mb-4"></div>
          <p
            className="text-gray-300 text-lg max-w-2xl mx-auto"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Affordable rates for all your favorite games
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {prices.map((item, index) => (
            <div
              key={index}
              className={`relative bg-gradient-to-br ${
                item.highlight
                  ? 'from-orange-500/20 to-red-600/20 border-2 border-orange-500'
                  : 'from-gray-800 to-gray-900 border border-gray-700'
              } rounded-2xl p-8 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl`}
            >
              {item.discount && (
                <div className="absolute -top-4 -right-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-bold px-4 py-2 rounded-full shadow-lg flex items-center gap-1 animate-pulse">
                  <Tag size={18} />
                  {item.discount}
                </div>
              )}

              <h3
                className="text-2xl font-bold text-white mb-2"
                style={{ fontFamily: 'Oswald, sans-serif' }}
              >
                {item.game}
              </h3>

              <div className="mb-6">
                {item.originalPrice && (
                  <p className="text-gray-400 line-through text-lg" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    {item.originalPrice}
                  </p>
                )}
                <p className="text-4xl font-bold text-white mb-1" style={{ fontFamily: 'Oswald, sans-serif' }}>
                  {item.price}
                </p>
                <p className="text-gray-400" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  {item.unit}
                </p>
              </div>

              <div className="space-y-3 mb-6">
                {item.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-gradient-to-br from-teal-500 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check size={14} className="text-white" />
                    </div>
                    <p className="text-gray-300" style={{ fontFamily: 'Poppins, sans-serif' }}>
                      {feature}
                    </p>
                  </div>
                ))}
              </div>

              <button
                onClick={() => {
                  const element = document.querySelector('#contact');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`w-full py-3 rounded-full font-bold transition-all duration-300 ${
                  item.highlight
                    ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white hover:shadow-lg hover:scale-105'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                Book Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
