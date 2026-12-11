import { useRef } from 'react';
import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Button from '../ui/Button';
import Photo from '../ui/Photo';
import Marquee from '../ui/Marquee';
import { hero, images } from '../../content/siteContent';
import './Hero.css';

const ease = [0.22, 1, 0.36, 1];

export default function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  // Parallax: photo drifts slower than the page; copy lifts and fades as you scroll away
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '14%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.04, reduce ? 1.04 : 1.12]);
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-18%']);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.75], [1, reduce ? 1 : 0.15]);

  const fadeUp = (delay) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease },
  });

  return (
    <section id="home" ref={ref} className="hero" aria-labelledby="hero-title">
      {/* Background: visible immediately (largest paint), gentle parallax on scroll */}
      <m.div className="hero__media" style={{ y: imageY, scale: imageScale }}>
        <Photo
          src={images.hero}
          alt="Young professionals working at computers in a modern office"
          className="hero__photo"
          position="70% 35%"
          sizes="100vw"
          priority
        />
      </m.div>
      <div className="hero__overlay" aria-hidden="true" />
      <div className="hero__glow" aria-hidden="true" />

      <m.div className="container hero__content" style={{ y: copyY, opacity: copyOpacity }}>
        <m.p className="hero__eyebrow" {...fadeUp(0.1)}>
          <m.span
            className="hero__eyebrow-rule"
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease }}
          />
          {hero.eyebrow}
        </m.p>

        {/* Each line rises from behind its own mask */}
        <h1 id="hero-title" className="hero__title">
          {hero.headline.map((line, i) => (
            <span key={line} className="hero__line-mask">
              <m.span
                className="hero__title-line"
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1.05, delay: 0.25 + i * 0.14, ease }}
              >
                {line}
              </m.span>
            </span>
          ))}
        </h1>

        <m.div
          className="hero__rule"
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.85, ease }}
        />

        <m.p className="hero__sub" {...fadeUp(0.9)}>
          {hero.subheadline}
        </m.p>

        <m.div className="hero__ctas" {...fadeUp(1.05)}>
          <Button href={hero.primaryCta.href} arrow>
            {hero.primaryCta.label}
          </Button>
          <Button href={hero.secondaryCta.href} variant="outline-light">
            {hero.secondaryCta.label}
          </Button>
        </m.div>
      </m.div>

      <a href="#about" className="hero__scroll" aria-label="Scroll to the About section">
        <ChevronDown size={20} strokeWidth={1.75} />
      </a>

      <m.div
        className="hero__band"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
      >
        <Marquee items={hero.focusAreas} direction="left" duration={32} variant="band" label="Focus areas" />
      </m.div>
    </section>
  );
}
