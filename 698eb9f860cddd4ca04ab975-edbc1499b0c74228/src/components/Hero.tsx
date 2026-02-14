import { Calendar, PlayCircle } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(https://images.pexels.com/photos/1618200/pexels-photo-1618200.jpeg?auto=compress&cs=tinysrgb&w=1920) center/cover',
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60"></div>

      <div className="relative z-10 text-center px-4 animate-fade-in">
        <div className="mb-8 flex justify-center">
          <div className="w-32 h-32 sm:w-40 sm:h-40 bg-gradient-to-br from-orange-500 via-red-600 to-teal-500 rounded-full flex items-center justify-center shadow-2xl animate-pulse-slow">
            <span className="text-white font-bold text-4xl sm:text-5xl" style={{ fontFamily: 'Oswald, sans-serif' }}>
              GSA
            </span>
          </div>
        </div>

        <h1
          className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 animate-slide-up"
          style={{ fontFamily: 'Oswald, sans-serif', letterSpacing: '2px' }}
        >
          Welcome to <span className="text-orange-500">Gujrat Sports Arena</span>
        </h1>

        <p
          className="text-xl sm:text-2xl md:text-3xl text-gray-200 mb-12 animate-slide-up-delay"
          style={{ fontFamily: 'Poppins, sans-serif' }}
        >
          Play Hard. Stay Active. Enjoy the Game.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up-delay-2">
          <button
            onClick={() => scrollToSection('#contact')}
            className="group relative px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white font-bold text-lg rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              <Calendar size={24} />
              Book Now
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>

          <button
            onClick={() => scrollToSection('#games')}
            className="px-8 py-4 bg-transparent border-3 border-white text-white font-bold text-lg rounded-full transition-all duration-300 hover:bg-white hover:text-black hover:scale-105 hover:shadow-2xl"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            <span className="flex items-center justify-center gap-2">
              <PlayCircle size={24} />
              View Games
            </span>
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-scroll"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
