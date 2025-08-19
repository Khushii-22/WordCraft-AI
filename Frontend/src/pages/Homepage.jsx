import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import Trusted from '../components/Trusted';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import TestimonialsSection from '../components/TestimonialsSection';
import ContactSection from '../components/ContactSection';
import FooterSection from '../components/FooterSection';

const Homepage = () => (
  <div>
    <Navbar />
    <HeroSection />
    <Trusted />
    <AboutSection />
    <ServicesSection />
    <TestimonialsSection />
    <ContactSection />
    <FooterSection />
  </div>
);
export default Homepage;
