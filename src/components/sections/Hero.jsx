import { useRef } from 'react';
import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Users, Layers } from 'lucide-react';
import Button from '../ui/Button';
import Photo from '../ui/Photo';
import Marquee from '../ui/Marquee';
import emblem from '../../assets/images/logo-emblem.webp';
import { hero, images, statistics, company } from '../../content/siteContent';
import './Hero.css';

const ease = [0.22, 1, 0.36, 1];
const stat = (label) => statistics.find((s) => s.label === label);

/** Circular text seal that turns slowly beside the photo. */
function Seal() {
  const text = `${company.name} · Africa and beyond · `;
  return (
    <div className="hero__seal" aria-hidden="true">
      <svg viewBox="0 0 120 120" className="hero__seal-ring">
        <defs>
          <path id="seal-path" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text>
          <textPath href="#seal-path" startOffset="0">
            {text.toUpperCase()}
          </textPath>
        </text>
      </svg>
      <img className="hero__seal-core" src={emblem} alt="" width="56" height="56" decoding="async" />
    </div>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const photoY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['0%', '10%']);
  const cardsY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['0%', '-30%']);

  const mentees = stat('Mentees guided');
  const sectors = stat('Service sectors');

  const fadeUp = (delay) => ({
    initial: { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease },
  });

  return (
    <section id="home" ref={ref} className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true" />

      <div className="container hero__grid">
        {/* Copy */}
        <div className="hero__copy">
          <m.p className="hero__eyebrow" {...fadeUp(0.1)}>
            <span className="hero__pulse" aria-hidden="true" />
            {hero.eyebrow}
          </m.p>

          <h1 id="hero-title" className="hero__title">
            {hero.headline.map((line, i) => (
              <span key={line} className="hero__line-mask">
                <m.span
                  className="hero__line"
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 1.05, delay: 0.2 + i * 0.13, ease }}
                >
                  {i === 1 ? (
                    <span className="hero__line--marked">
                      {line}
                      {/* draws itself in after the headline lands */}
                      <svg className="hero__swoosh" viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
                        <m.path
                          d="M3 14 C 70 4, 150 4, 297 11"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="5"
                          strokeLinecap="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 1.1, delay: 1.0, ease }}
                        />
                      </svg>
                    </span>
                  ) : (
                    line
                  )}
                </m.span>
              </span>
            ))}
          </h1>

          <m.p className="hero__sub" {...fadeUp(0.7)}>
            {hero.subheadline}
          </m.p>

          <m.div className="hero__ctas" {...fadeUp(0.85)}>
            <Button href={hero.primaryCta.href} arrow>
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} variant="outline-dark">
              {hero.secondaryCta.label}
            </Button>
          </m.div>
        </div>

        {/* Visual */}
        <m.div
          className="hero__visual"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.1, delay: 0.25, ease }}
        >
          <div className="hero__arc" aria-hidden="true" />
          <div className="hero__frame">
            <m.div className="hero__photo-wrap" style={{ y: photoY }}>
              <Photo
                src={images.hero}
                alt="Young professionals working at computers in a modern office"
                className="hero__photo"
                position="78% 40%"
                sizes="(min-width: 1024px) 560px, 92vw"
                priority
              />
            </m.div>
          </div>

          <m.div className="hero__cards" style={{ y: cardsY }}>
            <m.div className="hero__card hero__card--top" {...fadeUp(1.0)}>
              <span className="hero__card-icon hero__card-icon--ember"><Users size={20} strokeWidth={1.8} aria-hidden="true" /></span>
              <span>
                <strong>{mentees.value}{mentees.suffix}</strong>
                <span>{mentees.label}</span>
              </span>
            </m.div>
            <m.div className="hero__card hero__card--bottom" {...fadeUp(1.15)}>
              <span className="hero__card-icon hero__card-icon--gold"><Layers size={20} strokeWidth={1.8} aria-hidden="true" /></span>
              <span>
                <strong>{sectors.value}</strong>
                <span>{sectors.label}</span>
              </span>
            </m.div>
          </m.div>

          <Seal />
        </m.div>
      </div>

      <div className="hero__band">
        <Marquee items={hero.focusAreas} direction="left" duration={34} variant="band" label="Focus areas" />
      </div>
    </section>
  );
}
