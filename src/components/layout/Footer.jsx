import { ArrowUp, Phone, Mail, MapPin } from 'lucide-react';
import Logo from '../ui/Logo';
import Button from '../ui/Button';
import Reveal from '../ui/Reveal';
import SocialIcon from '../ui/SocialIcon';
import { navigation, services, contact, social, footer, company } from '../../content/siteContent';
import './Footer.css';

export default function Footer() {
  const { addressLines, phone, email } = contact.details;
  const tel = phone.replace(/[^\d+]/g, '');

  return (
    <footer className="footer">
      <div className="container">
        {/* Call to action */}
        <Reveal className="footer__cta" from="up">
          <p className="footer__cta-title">{footer.cta.title}</p>
          <Button href={footer.cta.href} variant="gold" arrow>
            {footer.cta.label}
          </Button>
        </Reveal>

        <div className="footer__grid">
          <div className="footer__brand">
            <Logo tone="dark" />
            <p className="footer__summary">{footer.summary}</p>
            <ul className="footer__social" aria-label="Social media">
              {social.map((s) => (
                <li key={s.network}>
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`GOC Global Network on ${s.label}`}>
                      <SocialIcon network={s.network} />
                    </a>
                  ) : (
                    <span title={`${s.label} link to be added`}>
                      <SocialIcon network={s.network} />
                      <span className="sr-only">{s.label}</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <nav className="footer__col" aria-label="Footer">
            <h2 className="footer__heading">Explore</h2>
            <ul>
              {navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col">
            <h2 className="footer__heading">Services</h2>
            <ul>
              {services.items.map((item) => (
                <li key={item.name}>
                  <a href="#services">{item.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h2 className="footer__heading">Reach us</h2>
            <ul className="footer__contact">
              <li>
                <Phone size={16} strokeWidth={1.75} aria-hidden="true" />
                <a href={`tel:${tel}`}>{phone}</a>
              </li>
              <li>
                <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
                <a href={`mailto:${email}`}>{email}</a>
              </li>
              <li>
                <MapPin size={16} strokeWidth={1.75} aria-hidden="true" />
                <address>{addressLines.join(' ')}</address>
              </li>
            </ul>
          </div>
        </div>

        {/* Giant wordmark */}
        <p className="footer__wordmark" aria-hidden="true">
          {company.name}
        </p>

        <div className="footer__bottom">
          <p>{footer.legal}</p>
          <p className="footer__tagline">{footer.tagline}</p>
          <a href="#home" className="footer__back">
            Back to top <ArrowUp size={16} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
