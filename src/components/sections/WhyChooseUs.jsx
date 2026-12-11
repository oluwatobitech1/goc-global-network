import { useRef } from 'react';
import { m, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Photo from '../ui/Photo';
import Button from '../ui/Button';
import Icon from '../ui/icons';
import { whyChooseUs, images } from '../../content/siteContent';
import './WhyChooseUs.css';

export default function WhyChooseUs() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-10%', '10%']);

  return (
    <section id="why-us" ref={ref} className="section section--slate why" aria-labelledby="why-title">
      <m.div className="why__bg" aria-hidden="true" style={{ y: bgY }}>
        <Photo src={images.whyChooseUs} alt="" className="why__photo" position="center 60%" />
      </m.div>

      <div className="container why__grid">
        <div className="why__intro">
          <SectionHeading
            from="left"
            id="why-title"
            tone="dark"
            eyebrow={whyChooseUs.eyebrow}
            title={whyChooseUs.title}
            intro={whyChooseUs.intro}
          />
          <Reveal delay={0.15} className="why__cta">
            <Button href="#contact" arrow>
              Start a conversation
            </Button>
          </Reveal>
        </div>

        <Reveal as="ul" className="why__points" stagger={0.12} from="none">
          {whyChooseUs.points.map((point) => (
            <Reveal.Item as="li" key={point.title} className="why__point" from="scale">
              <span className="why__icon">
                <Icon name={point.icon} size={26} strokeWidth={1.4} />
              </span>
              <h3 className="why__point-title">{point.title}</h3>
              <p className="why__point-text">{point.text}</p>
            </Reveal.Item>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
