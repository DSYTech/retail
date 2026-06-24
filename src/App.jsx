import Navbar from './components/common/Navbar';
import Hero from './components/sections/Hero';
import QuickStats from './components/sections/QuickStats';
import FeaturedCategories from './components/sections/FeaturedCategories';
import About from './components/sections/About';
import Services from './components/sections/Services';
import TyreCatalogue from './components/sections/TyreCatalogue';
import Brands from './components/sections/Brands';
import WhyChooseUs from './components/sections/WhyChooseUs';
import Gallery from './components/sections/Gallery';
import Testimonials from './components/sections/Testimonials';
import FleetInquiry from './components/sections/FleetInquiry';
import Faq from './components/sections/Faq';
import GoogleMap from './components/sections/GoogleMap';
import Contact from './components/sections/Contact';
import Footer from './components/common/Footer';
import FloatingButtons from './components/common/FloatingButtons';

function App() {
  return (
    <div className="font-poppins">
      <Navbar />
      <Hero />
      <QuickStats />
      <FeaturedCategories />
      <About />
      <Services />
      <TyreCatalogue />
      <Brands />
      <WhyChooseUs />
      <Gallery />
      <Testimonials />
      <FleetInquiry />
      <Faq />
      <GoogleMap />
      <Contact />
      <Footer />
      <FloatingButtons />
    </div>
  );
}

export default App;
