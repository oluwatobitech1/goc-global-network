import { useRef } from 'react';
import { m, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Photo from '../ui/Photo';
import Text from '../ui/Text';
import Button from '../ui/Button';
import Icon from '../ui/icons';
import { about, images } from '../../content/siteContent';
import './About.css';

const ease = [0.22, 1, 0.36, 1];

export default function About() {
  const mediaRef = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: mediaRef, offset: ['start end', 'end start'] });
  // The photo drifts gently inside its frame as the section scrolls past
  const photoY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-3.5%', '3.5%']);

  return (
    <section id="about" className="section section--ivory about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__copy">
          <SectionHeading id="about-title" eyebrow={about.eyebrow} title={about.title} />

          <Reveal className="about__body" from="left" delay={0.1}>
            <p className="about__lead">{about.lead}</p>
            {about.paragraphs.map((p, i) => (
              <Text key={i} as="p" value={p} />
            ))}
          </Reveal>

          <div className="about__focus">
            <Reveal as="h3" from="left" delay={0.15} className="about__focus-title">
              {about.focusTitle}
            </Reveal>
            <Reveal as="ul" className="about__focus-list" stagger={0.08} delay={0.15} from="none">
              {about.focusAreas.map(({ icon, label }) => (
                <Reveal.Item as="li" key={label} from="left" className="about__focus-item">
                  <span className="about__focus-icon">
                    <Icon name={icon} size={20} strokeWidth={1.6} />
                  </span>
                  {label}
                </Reveal.Item>
              ))}
            </Reveal>
          </div>

          <Reveal className="about__cta" delay={0.25}>
            <Button href="#services" variant="outline-dark" arrow>
              Explore our services
            </Button>
          </Reveal>
        </div>

        <Reveal className="about__media" from="right" delay={0.1} ref={mediaRef}>
          <div className="about__frame" aria-hidden="true" />
          {/* Wipe reveal: the photo uncovers from right to left while settling from a zoom.
              It rests at 108% so the scroll drift never shows an edge. */}
          <m.div
            className="about__reveal"
            initial={{ clipPath: 'inset(0 0 0 100%)' }}
            whileInView={{ clipPath: 'inset(0 0 0 0%)' }}
            viewport={{ once: true, margin: '0px 0px -15% 0px' }}
            transition={{ duration: 1.3, delay: 0.25, ease }}
          >
            <m.div
              className="about__zoom"
              initial={{ scale: 1.22 }}
              whileInView={{ scale: 1.08 }}
              viewport={{ once: true, margin: '0px 0px -15% 0px' }}
              transition={{ duration: 1.8, delay: 0.25, ease }}
            >
              <m.div style={{ y: photoY }} className="about__drift">
                <Photo
                  src={images.about}
                  alt="GOC Global Network team members collaborating around a shared screen"
                  className="about__photo-main"
                  ratio="612 / 400"
                  position="center 40%"
                />
              </m.div>
            </m.div>
          </m.div>
          <p className="about__caption">
            <span className="about__caption-rule" aria-hidden="true" />
            Africa and beyond
          </p>
        </Reveal>
      </div>
    </section>
  );
}
