import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Games from './components/Games';
import Pricing from './components/Pricing';
import Facilities from './components/Facilities';
import Refreshment from './components/Refreshment';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <Hero />
      <About />
      <Games />
      <Pricing />
      <Facilities />
      <Refreshment />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
