import { Calendar } from 'lucide-react';

const Games = () => {
  const games = [
    {
      title: 'Cricket Arena',
      description: 'Professional cricket pitch with flood lights for day and night matches',
      image: 'https://images.pexels.com/photos/1263426/pexels-photo-1263426.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-orange-500 to-red-600',
    },
    {
      title: 'Padel Rackets Court',
      description: 'Modern padel tennis court with professional equipment available',
      image: 'https://images.pexels.com/photos/5069380/pexels-photo-5069380.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-teal-500 to-blue-600',
    },
    {
      title: 'Table Tennis',
      description: 'Indoor table tennis facility with quality tables and equipment',
      image: 'https://images.pexels.com/photos/5069467/pexels-photo-5069467.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-yellow-500 to-orange-600',
    },
    {
      title: 'Ludo (Indoor Game)',
      description: 'Fun indoor board games area for families and friends',
      image: 'https://images.pexels.com/photos/4691567/pexels-photo-4691567.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-red-500 to-pink-600',
    },
    {
      title: 'Mini Football / Handball Court',
      description: 'Multi-purpose court for football and handball enthusiasts',
      image: 'https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-green-500 to-teal-600',
    },
  ];

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="games" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2
            className="text-4xl sm:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: 'Oswald, sans-serif' }}
          >
            Our <span className="text-orange-500">Games</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-600 mx-auto mb-4"></div>
          <p
            className="text-gray-300 text-lg max-w-2xl mx-auto"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Choose from our wide variety of sports and recreational activities
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {games.map((game, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-2xl transition-all duration-500 hover:transform hover:scale-105"
            >
              <div className="aspect-w-16 aspect-h-12 relative h-80">
                <img
                  src={game.image}
                  alt={game.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <div className={`w-12 h-1 bg-gradient-to-r ${game.color} mb-3`}></div>
                <h3
                  className="text-2xl font-bold text-white mb-2"
                  style={{ fontFamily: 'Oswald, sans-serif' }}
                >
                  {game.title}
                </h3>
                <p
                  className="text-gray-200 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  {game.description}
                </p>
                <button
                  onClick={scrollToContact}
                  className={`px-6 py-3 bg-gradient-to-r ${game.color} text-white font-bold rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:shadow-lg flex items-center gap-2`}
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  <Calendar size={18} />
                  Book Slot
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Games;
