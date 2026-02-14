import { MapPin, Phone, MessageCircle } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: <MapPin className="w-8 h-8" />,
      title: 'Location',
      content: 'Gujrat, Pakistan',
      color: 'from-red-500 to-pink-600',
    },
    {
      icon: <Phone className="w-8 h-8" />,
      title: 'Phone',
      content: '0302 1668889',
      link: 'tel:+923021668889',
      color: 'from-orange-500 to-red-600',
    },
    {
      icon: <MessageCircle className="w-8 h-8" />,
      title: 'WhatsApp',
      content: '0302 1668889',
      link: 'https://wa.me/923021668889',
      color: 'from-green-500 to-teal-600',
    },
  ];

  return (
    <section id="contact" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2
            className="text-4xl sm:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: 'Oswald, sans-serif' }}
          >
            Get In <span className="text-orange-500">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-600 mx-auto mb-4"></div>
          <p
            className="text-gray-300 text-lg max-w-2xl mx-auto"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Book your slot today and experience the best sports facility in Gujrat
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {contactInfo.map((info, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl border border-gray-700 hover:border-transparent transition-all duration-300 hover:transform hover:scale-105 text-center"
            >
              <div className={`w-20 h-20 mx-auto bg-gradient-to-br ${info.color} rounded-full flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-300 shadow-lg`}>
                <div className="text-white">{info.icon}</div>
              </div>

              <h3
                className="text-2xl font-bold text-white mb-3"
                style={{ fontFamily: 'Oswald, sans-serif' }}
              >
                {info.title}
              </h3>

              {info.link ? (
                <a
                  href={info.link}
                  className="text-gray-300 hover:text-orange-500 transition-colors duration-300 text-lg"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  {info.content}
                </a>
              ) : (
                <p
                  className="text-gray-300 text-lg"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  {info.content}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl p-8 md:p-12 text-center shadow-2xl">
          <h3
            className="text-3xl md:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: 'Oswald, sans-serif' }}
          >
            Ready to Play?
          </h3>
          <p
            className="text-white/90 text-lg mb-8 max-w-2xl mx-auto"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Contact us now to book your favorite game and enjoy the best sports experience in Gujrat!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+923021668889"
              className="px-8 py-4 bg-white text-orange-600 font-bold text-lg rounded-full hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              Call Now
            </a>
            <a
              href="https://wa.me/923021668889"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-green-600 text-white font-bold text-lg rounded-full hover:bg-green-700 transition-all duration-300 hover:scale-105 shadow-lg"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
