import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { Tables } from '../components/Tables';
import { LiveDemo } from '../components/LiveDemo';
import { HowItWorks } from '../components/HowItWorks';
import { Pricing } from '../components/Pricing';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';
import { Marquee } from '../components/Marquee';
import { Work } from '../components/Work';
import { ScanDemo } from '../components/ScanDemo';
import { ScrollProgress, SmoothScroll } from '../components/Motion';

export function HomePage() {
  return (
    <>
      <SmoothScroll />
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <Tables />
        <Work />
        <LiveDemo />
        <ScanDemo />
        <HowItWorks />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
