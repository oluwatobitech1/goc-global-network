import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Services from './components/sections/Services';
import Leadership from './components/sections/Leadership';
import WhyChooseUs from './components/sections/WhyChooseUs';
import Contact from './components/sections/Contact';
import TaglineBand from './components/sections/TaglineBand';

export default function App() {
  return (
    // LazyMotion + `m` components ship only the animation features this site uses.
    // reducedMotion="user": visitors who prefer reduced motion get no movement, only fades.
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Navbar />
        <main id="main">
          <Hero />
          <About />
          <Services />
          <Leadership />
          <TaglineBand />
          <WhyChooseUs />
          <Contact />
        </main>
        <Footer />
      </MotionConfig>
    </LazyMotion>
  );
}
