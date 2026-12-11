import { MapPin, Phone, Mail, ArrowUpRight } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import ContactForm from './ContactForm';
import MapEmbed from './MapEmbed';
import { directionsUrl } from '../../utils/maps';
import { contact } from '../../content/siteContent';
import './Contact.css';

/** One contact method as a single clickable card. */
function ContactCard({ icon: CardIcon, label, href, action, external, children }) {
  return (
    <Reveal.Item
      as="a"
      from="left"
      className="contact-card"
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <span className="contact-card__icon" aria-hidden="true">
        <CardIcon size={20} strokeWidth={1.6} />
      </span>
      <span className="contact-card__body">
        <span className="contact-card__label">{label}</span>
        <span className="contact-card__value">{children}</span>
        <span className="contact-card__action">
          {action}
          <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
        </span>
      </span>
    </Reveal.Item>
  );
}

export default function Contact() {
  const { phone, email, addressLines } = contact.details;
  const tel = phone.replace(/[^\d+]/g, '');
  const addressText = addressLines.join(' ');

  return (
    <section id="contact" className="section section--ivory contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact__grid">
          <div className="contact__info">
            <SectionHeading id="contact-title" eyebrow={contact.eyebrow} title={contact.title} intro={contact.intro} />

            <Reveal as="div" className="contact__cards" stagger={0.1} delay={0.05} from="none">
              <ContactCard icon={Phone} label="Call us" href={`tel:${tel}`} action="Call now">
                {phone}
              </ContactCard>
              <ContactCard icon={Mail} label="Email us" href={`mailto:${email}`} action="Send an email">
                {email}
              </ContactCard>
              <ContactCard
                icon={MapPin}
                label="Visit our office"
                href={directionsUrl(contact.mapQuery)}
                action="Get directions"
                external
              >
                <address>
                  {addressLines.map((line) => (
                    <span key={line} className="contact-card__line">
                      {line}
                    </span>
                  ))}
                </address>
              </ContactCard>
            </Reveal>
          </div>

          <Reveal className="contact__form-wrap" from="right" delay={0.15}>
            <ContactForm />
          </Reveal>
        </div>

        <Reveal className="contact__map-wrap" from="scale" delay={0.1}>
          <MapEmbed query={contact.mapQuery} label={addressText} />
        </Reveal>
      </div>
    </section>
  );
}
