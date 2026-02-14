import { Facebook, Instagram, Twitter, Youtube, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Games', href: '#games' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ];

  const socialLinks = [
    { icon: <Facebook className="w-5 h-5" />, href: '#', label: 'Facebook' },
    { icon: <Instagram className="w-5 h-5" />, href: '#', label: 'Instagram' },
    { icon: <Twitter className="w-5 h-5" />, href: '#', label: 'Twitter' },
    { icon: <Youtube className="w-5 h-5" />, href: '#', label: 'YouTube' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gradient-to-b from-black to-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center font-bold text-white text-xl">
                GSA
              </div>
              <span className="text-white font-bold text-xl" style={{ fontFamily: 'Oswald, sans-serif' }}>
                Gujrat Sports Arena
              </span>
            </div>
            <p className="text-gray-400 mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Your premier destination for sports and recreation in Gujrat. Play hard, stay active, and enjoy the game!
            </p>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-orange-500" />
              <a href="mailto:info@gujratsportsarena.com" className="text-gray-400 hover:text-orange-500 transition-colors duration-300" style={{ fontFamily: 'Poppins, sans-serif' }}>
                info@gujratsportsarena.com
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6" style={{ fontFamily: 'Oswald, sans-serif' }}>
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-400 hover:text-orange-500 transition-colors duration-300 flex items-center gap-2"
                    style={{ fontFamily: 'Poppins, sans-serif' }}
                  >
                    <span className="w-1 h-1 bg-orange-500 rounded-full"></span>
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6" style={{ fontFamily: 'Oswald, sans-serif' }}>
              Connect With Us
            </h3>
            <div className="flex gap-4 mb-6">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-gradient-to-br from-gray-800 to-gray-900 rounded-full flex items-center justify-center hover:from-orange-500 hover:to-red-600 transition-all duration-300 hover:scale-110 border border-gray-700 hover:border-transparent"
                >
                  {social.icon}
                </a>
              ))}
            </div>
            <div className="bg-gradient-to-r from-gray-800 to-gray-900 p-4 rounded-lg border border-gray-700">
              <p className="text-sm text-gray-400 mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Open Daily
              </p>
              <p className="text-white font-bold" style={{ fontFamily: 'Oswald, sans-serif' }}>
                24/Hour Open 
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-center md:text-left" style={{ fontFamily: 'Poppins, sans-serif' }}>
              © {currentYear} Gujrat Sports Arena. All Rights Reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <button className="text-gray-400 hover:text-orange-500 transition-colors duration-300" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Privacy Policy
              </button>
              <button className="text-gray-400 hover:text-orange-500 transition-colors duration-300" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
