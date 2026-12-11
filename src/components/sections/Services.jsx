import { useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import Icon from '../ui/icons';
import { services } from '../../content/siteContent';
import './Services.css';

const ease = [0.22, 1, 0.36, 1];
const pad = (n) => String(n).padStart(2, '0');

/**
 * Services explorer.
 * Desktop: list of eight sectors on the left; the selected one opens in a large panel.
 * Mobile/tablet: the same list works as an accordion (description opens under the name).
 */
export default function Services() {
  const [active, setActive] = useState(0);
  const current = services.items[active];
  const total = pad(services.items.length);

  return (
    <section id="services" className="section section--navy services" aria-labelledby="services-title">
      <div className="services__glow" aria-hidden="true" />
      <div className="container">
        <div className="services__head">
          <SectionHeading id="services-title" tone="dark" eyebrow={services.eyebrow} title={services.title} />
          <Reveal as="p" className="services__hint" from="right" delay={0.2}>
            {services.intro}
          </Reveal>
        </div>

        <div className="explorer">
          <Reveal as="ul" className="explorer__list" stagger={0.06} from="none">
            {services.items.map((item, i) => {
              const isActive = i === active;
              return (
                <Reveal.Item as="li" key={item.name} from="left" className={`explorer__item ${isActive ? 'is-active' : ''}`}>
                  <button
                    type="button"
                    className="explorer__trigger"
                    aria-expanded={isActive}
                    aria-controls={`service-panel-${i}`}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => window.matchMedia('(hover: hover) and (min-width: 1024px)').matches && setActive(i)}
                  >
                    <span className="explorer__num">{pad(i + 1)}</span>
                    <span className="explorer__name">{item.name}</span>
                    <span className="explorer__toggle" aria-hidden="true">
                      {isActive ? <Minus size={18} strokeWidth={2} /> : <Plus size={18} strokeWidth={2} />}
                    </span>
                  </button>
                  {/* Inline answer for small screens */}
                  <div id={`service-panel-${i}`} className="explorer__inline" hidden={!isActive}>
                    <p>{item.description}</p>
                    <a className="explorer__link" href={services.cta.href}>
                      {services.cta.label} →
                    </a>
                  </div>
                </Reveal.Item>
              );
            })}
          </Reveal>

          {/* Large detail panel for desktop */}
          <Reveal className="explorer__panel" from="right" delay={0.1} aria-live="polite">
            <div className="explorer__panel-bg" aria-hidden="true" />
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={current.name}
                className="explorer__panel-body"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45, ease }}
              >
                <div className="explorer__panel-top">
                  <span className="explorer__panel-icon">
                    <Icon name={current.icon} size={34} strokeWidth={1.4} />
                  </span>
                  <span className="explorer__count">
                    {pad(active + 1)} <span>/ {total}</span>
                  </span>
                </div>
                <h3 className="explorer__panel-title">{current.name}</h3>
                <p className="explorer__panel-text">{current.description}</p>
                <Button href={services.cta.href} variant="gold" arrow>
                  {services.cta.label}
                </Button>
              </m.div>
            </AnimatePresence>
            {/* Big faint index number */}
            <span className="explorer__ghost" aria-hidden="true">{pad(active + 1)}</span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
