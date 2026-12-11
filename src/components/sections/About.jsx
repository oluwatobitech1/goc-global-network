import { useRef } from 'react';
import { m, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Photo from '../ui/Photo';
import Text from '../ui/Text';
import Icon from '../ui/icons';
import CountUp from '../ui/CountUp';
import { about, images, statistics } from '../../content/siteContent';
import './About.css';

const ease = [0.22, 1, 0.36, 1];
const TILE_TONES = ['navy', 'ember', 'white', 'gold'];

/**
 * About as a bento grid: story tile, photo tile and four figure tiles.
 */
export default function About() {
  const photoRef = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: photoRef, offset: ['start end', 'end start'] });
  const photoY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-5%', '5%']);

  return (
    <section id="about" className="section section--cream about" aria-labelledby="about-title">
      <div className="container">
        <div className="bento">
          {/* Story */}
          <Reveal className="bento__tile bento__story" from="left">
            <SectionHeading id="about-title" eyebrow={about.eyebrow} title={about.title} />
            <p className="about__lead">{about.lead}</p>
            {about.paragraphs.map((p, i) => (
              <Text key={i} as="p" value={p} className="about__para" />
            ))}

            <h3 className="about__focus-title">{about.focusTitle}</h3>
            <Reveal as="ul" className="about__chips" stagger={0.07} from="none" delay={0.2}>
              {about.focusAreas.map(({ icon, label }) => (
                <Reveal.Item as="li" key={label} from="scale" className="about__chip">
                  <Icon name={icon} size={17} strokeWidth={1.8} />
                  {label}
                </Reveal.Item>
              ))}
            </Reveal>
          </Reveal>

          {/* Photo */}
          <Reveal className="bento__tile bento__photo" from="right" delay={0.1} ref={photoRef}>
            <m.div
              className="about__reveal"
              initial={{ clipPath: 'inset(100% 0 0 0)' }}
              whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 1.3, delay: 0.2, ease }}
            >
              <m.div className="about__drift" style={{ y: photoY }}>
                <Photo
                  src={images.about}
                  alt="GOC Global Network team members collaborating around a shared screen"
                  className="about__photo"
                  position="center 45%"
                />
              </m.div>
            </m.div>
            <p className="about__photo-tag">
              <span className="about__photo-dot" aria-hidden="true" />
              Africa and beyond
            </p>
          </Reveal>

          {/* Figures */}
          {statistics.map((stat, i) => (
            <Reveal
              key={stat.label}
              as="div"
              from="up"
              delay={0.08 * i}
              className={`bento__tile bento__stat bento__stat--${TILE_TONES[i]}`}
            >
              <dl>
                <dt className="bento__stat-label">{stat.label}</dt>
                <dd className="bento__stat-value">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </dd>
              </dl>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
