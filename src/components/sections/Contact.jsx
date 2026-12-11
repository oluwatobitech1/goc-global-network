import { MapPin, Phone, Mail, ArrowUpRight } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import SocialIcon from '../ui/SocialIcon';
import ContactForm from './ContactForm';
import MapEmbed from './MapEmbed';
import { directionsUrl } from '../../utils/maps';
import { contact, social } from '../../content/siteContent';
import './Contact.css';

/** One contact method as a large clickable row. */
function ContactRow({ icon: RowIcon, label, href, external, children }) {
  return (
    <Reveal.Item
      as="a"
      from="left"
      className="contact-row"
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <span className="contact-row__icon" aria-hidden="true">
        <RowIcon size={20} strokeWidth={1.7} />
      </span>
      <span className="contact-row__body">
        <span className="contact-row__label">{label}</span>
        <span className="contact-row__value">{children}</span>
      </span>
      <span className="contact-row__arrow" aria-hidden="true">
        <ArrowUpRight size={20} strokeWidth={2} />
      </span>
    </Reveal.Item>
  );
}

export default function Contact() {
  const { phone, email, addressLines } = contact.details;
  const tel = phone.replace(/[^\d+]/g, '');

  return (
    <section id="contact" className="section section--cream contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact__block">
          <div className="contact__info">
            <SectionHeading id="contact-title" tone="dark" eyebrow={contact.eyebrow} title={contact.title} intro={contact.intro} />

            <Reveal as="div" className="contact__rows" stagger={0.1} from="none" delay={0.1}>
              <ContactRow icon={Phone} label="Call us" href={`tel:${tel}`}>
                {phone}
              </ContactRow>
              <ContactRow icon={Mail} label="Email us" href={`mailto:${email}`}>
                {/* allow a tidy break after "@" on very narrow screens */}
                {email.split('@')[0]}@<wbr />
                {email.split('@')[1]}
              </ContactRow>
              <ContactRow icon={MapPin} label="Visit us" href={directionsUrl(contact.mapQuery)} external>
                <address>{addressLines.join(' ')}</address>
              </ContactRow>
            </Reveal>

            <ul className="contact__social" aria-label="Social media">
              {social.map((s) => (
                <li key={s.network}>
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`GOC Global Network on ${s.label}`}>
                      <SocialIcon network={s.network} size={16} />
                    </a>
                  ) : (
                    <span title={`${s.label} link to be added`}>
                      <SocialIcon network={s.network} size={16} />
                      <span className="sr-only">{s.label}</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <Reveal className="contact__form-wrap" from="right" delay={0.15}>
            <ContactForm />
          </Reveal>
        </div>

        <Reveal className="contact__map-wrap" from="up" delay={0.1}>
          <MapEmbed query={contact.mapQuery} label={addressLines.join(' ')} />
        </Reveal>
      </div>
    </section>
  );
}
