import Header from './components/Header';
import Hero from './components/Hero';
import ExploreProperties from './components/ExploreProperties';
import Features from './components/Features';
import UIPreviews from './components/UIPreviews';
import Benefits from './components/Benefits';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import ContactUs from './components/ContactUs';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <ExploreProperties />
      <Features />
      <UIPreviews />
      <Benefits />
      <Pricing />
      <Testimonials />
      <FAQ />
      <ContactUs />
      <Footer />
    </div>
  );
}
