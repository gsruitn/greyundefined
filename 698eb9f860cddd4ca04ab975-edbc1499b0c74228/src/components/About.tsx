import { Trophy, Users, Shield, DollarSign, Home } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Trophy className="w-8 h-8" />,
      title: 'Indoor & Outdoor Games',
      description: 'Diverse range of sports facilities for all preferences',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Family-Friendly Environment',
      description: 'Perfect place for families to spend quality time together',
    },
    {
      icon: <Home className="w-8 h-8" />,
      title: 'Professional Sports Courts',
      description: 'High-quality courts maintained to professional standards',
    },
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: 'Affordable Rates',
      description: 'Competitive pricing for all games and facilities',
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Safe & Clean Surroundings',
      description: 'Hygienic and secure environment for everyone',
    },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2
            className="text-4xl sm:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: 'Oswald, sans-serif' }}
          >
            About <span className="text-orange-500">Our Arena</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-600 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl border border-gray-700 hover:border-orange-500 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-300">
                <div className="text-white">{feature.icon}</div>
              </div>
              <h3
                className="text-2xl font-bold text-white mb-3"
                style={{ fontFamily: 'Oswald, sans-serif' }}
              >
                {feature.title}
              </h3>
              <p
                className="text-gray-300"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
