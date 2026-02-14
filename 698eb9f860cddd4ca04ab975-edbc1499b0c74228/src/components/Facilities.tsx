import { Lightbulb, Trophy, Armchair, Key, Shield, Car } from 'lucide-react';

const Facilities = () => {
  const facilities = [
    {
      icon: <Lightbulb className="w-10 h-10" />,
      title: 'Flood Lights',
      description: 'Play day or night with professional lighting',
      color: 'from-yellow-500 to-orange-600',
    },
    {
      icon: <Trophy className="w-10 h-10" />,
      title: 'Professional Courts',
      description: 'International standard sports facilities',
      color: 'from-orange-500 to-red-600',
    },
    {
      icon: <Armchair className="w-10 h-10" />,
      title: 'Seating Area',
      description: 'Comfortable seating for spectators',
      color: 'from-teal-500 to-blue-600',
    },
    {
      icon: <Key className="w-10 h-10" />,
      title: 'Equipment Rental',
      description: 'Quality sports equipment available',
      color: 'from-red-500 to-pink-600',
    },
    {
      icon: <Shield className="w-10 h-10" />,
      title: 'Secure Environment',
      description: 'Safe and monitored premises',
      color: 'from-green-500 to-teal-600',
    },
    {
      icon: <Car className="w-10 h-10" />,
      title: 'Parking Available',
      description: 'Ample parking space for visitors',
      color: 'from-blue-500 to-purple-600',
    },
  ];

  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2
            className="text-4xl sm:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: 'Oswald, sans-serif' }}
          >
            Our <span className="text-orange-500">Facilities</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-600 mx-auto mb-4"></div>
          <p
            className="text-gray-300 text-lg max-w-2xl mx-auto"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            World-class amenities for an exceptional sports experience
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilities.map((facility, index) => (
            <div
              key={index}
              className="group relative overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl border border-gray-700 hover:border-transparent transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-300 ${facility.color}"></div>

              <div className={`w-20 h-20 bg-gradient-to-br ${facility.color} rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
                <div className="text-white">{facility.icon}</div>
              </div>

              <h3
                className="text-2xl font-bold text-white mb-3"
                style={{ fontFamily: 'Oswald, sans-serif' }}
              >
                {facility.title}
              </h3>

              <p
                className="text-gray-300 leading-relaxed"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                {facility.description}
              </p>

              <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${facility.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Facilities;
