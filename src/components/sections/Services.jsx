import { m } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';
import Text from '../ui/Text';
import Icon from '../ui/icons';
import { services } from '../../content/siteContent';
import './Services.css';

const ease = [0.22, 1, 0.36, 1];

function ServiceCard({ item, index }) {

  return (
    <m.li
      className="service"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.7, delay: (index % 4) * 0.08, ease }}
    >
      <span className="service__icon">
        <Icon name={item.icon} size={24} strokeWidth={1.5} />
      </span>
      <Text as="h3" className="service__name" value={item.name} />
      <Text as="p" className="service__desc" value={item.description} />
    </m.li>
  );
}

export default function Services() {
  return (
    <section id="services" className="section section--navy services" aria-labelledby="services-title">
      <div className="container">
        <div className={`services__head ${services.intro ? '' : 'services__head--solo'}`}>
          <SectionHeading id="services-title" tone="dark" eyebrow={services.eyebrow} title={services.title} />
          {services.intro && <p className="services__intro">{services.intro}</p>}
        </div>

        <ul className="services__grid">
          {services.items.map((item, i) => (
            <ServiceCard key={i} item={item} index={i} />
          ))}
        </ul>

        {services.cta && (
          <div className="services__foot">
            <p className="services__foot-text">Not sure which service fits your needs?</p>
            <Button href={services.cta.href} variant="outline-light" arrow>
              {services.cta.label}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
