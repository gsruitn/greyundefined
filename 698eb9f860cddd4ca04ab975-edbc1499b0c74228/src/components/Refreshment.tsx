import { Coffee, Droplets, Zap, Cookie } from 'lucide-react';

const Refreshment = () => {
  const items = [
    {
      icon: <Droplets className="w-12 h-12" />,
      title: 'Cold Drinks',
      color: 'from-blue-500 to-cyan-600',
    },
    {
      icon: <Coffee className="w-12 h-12" />,
      title: 'Mineral Water',
      color: 'from-teal-500 to-green-600',
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: 'Energy Drinks',
      color: 'from-yellow-500 to-orange-600',
    },
    {
      icon: <Cookie className="w-12 h-12" />,
      title: 'Light Snacks',
      color: 'from-orange-500 to-red-600',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2
            className="text-4xl sm:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: 'Oswald, sans-serif' }}
          >
            Refresh & <span className="text-orange-500">Recharge</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-600 mx-auto mb-6"></div>
          <p
            className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Enjoy cold drinks, snacks, and a clean refreshment area while you relax between games.
            Our mini canteen provides a hygienic environment for players and families.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {items.map((item, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-2xl border border-gray-700 hover:border-transparent transition-all duration-300 hover:transform hover:scale-110 text-center"
            >
              <div className={`w-20 h-20 mx-auto bg-gradient-to-br ${item.color} rounded-full flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform duration-300 shadow-lg`}>
                <div className="text-white">{item.icon}</div>
              </div>
              <h3
                className="text-lg font-bold text-white"
                style={{ fontFamily: 'Oswald, sans-serif' }}
              >
                {item.title}
              </h3>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-orange-500/20 to-red-600/20 border border-orange-500/30 rounded-2xl p-8 text-center">
          <h3
            className="text-2xl font-bold text-white mb-3"
            style={{ fontFamily: 'Oswald, sans-serif' }}
          >
            Mini Canteen & Refreshment Area
          </h3>
          <p
            className="text-gray-300 max-w-2xl mx-auto"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Our canteen offers a refreshing experience with a variety of beverages and snacks.
            Perfect for staying energized during your visit!
          </p>
        </div>
      </div>
    </section>
  );
};

export default Refreshment;
