import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import GallerySimple from '../components/GallerySimple';
import History from '../components/History';
import Team from '../components/Team';
import Blog from '../components/Blog';
import Justification from '../components/Justification';
import Sponsors from '../components/Sponsors';
import ImpactCards from '../components/ImpactCards';
import Mission from '../components/Mission';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main id="hero">
        <Hero />
        <About />
        <GallerySimple />
        <History />
        <Team />
        <Blog />
        <Justification />
        <Sponsors />
        <ImpactCards />
        <Mission />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
