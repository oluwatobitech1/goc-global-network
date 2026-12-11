import { useState } from 'react';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import Icon from '../ui/icons';
import { whyChooseUs } from '../../content/siteContent';
import './WhyChooseUs.css';

const pad = (n) => String(n).padStart(2, '0');

/**
 * Four expanding panels. On wide screens the active panel (hover / focus / tap)
 * widens and reveals its text; on phones all four are stacked and open.
 */
export default function WhyChooseUs() {
  const [active, setActive] = useState(0);

  return (
    <section id="why-us" className="section section--ivory why" aria-labelledby="why-title">
      <div className="container">
        <div className="why__head">
          <SectionHeading id="why-title" eyebrow={whyChooseUs.eyebrow} title={whyChooseUs.title} intro={whyChooseUs.intro} />
          <Reveal from="right" delay={0.15}>
            <Button href="#contact" variant="outline-dark" arrow>
              Start a conversation
            </Button>
          </Reveal>
        </div>

        <Reveal as="ul" className="why__panels" stagger={0.1} from="none">
          {whyChooseUs.points.map((point, i) => (
            <Reveal.Item
              as="li"
              key={point.title}
              from="up"
              className={`why__panel ${i === active ? 'is-active' : ''}`}
              tabIndex={0}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <span className="why__num">{pad(i + 1)}</span>
              <span className="why__icon">
                <Icon name={point.icon} size={26} strokeWidth={1.5} />
              </span>
              <div className="why__body">
                <h3 className="why__title">{point.title}</h3>
                <p className="why__text">{point.text}</p>
              </div>
            </Reveal.Item>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
