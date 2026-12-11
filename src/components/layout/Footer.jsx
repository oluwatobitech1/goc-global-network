import { ArrowUp, Phone, Mail, MapPin } from 'lucide-react';
import Logo from '../ui/Logo';
import SocialIcon from '../ui/SocialIcon';
import { navigation, services, contact, social, footer } from '../../content/siteContent';
import './Footer.css';

export default function Footer() {
  const { addressLines, phone, email } = contact.details;
  const tel = phone.replace(/[^\d+]/g, '');

  return (
    <footer className="footer">
      <div className="container">
        {/* Brand statement */}
        <div className="footer__top">
          <div className="footer__brand">
            <Logo tone="dark" />
            <p className="footer__summary">{footer.summary}</p>
          </div>
          <p className="footer__tagline">{footer.tagline}</p>
        </div>

        <div className="footer__grid">
          <nav className="footer__col" aria-label="Quick links">
            <h2 className="footer__heading">Quick links</h2>
            <ul>
              {navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col footer__col--wide">
            <h2 className="footer__heading">Our services</h2>
            <ul className="footer__services">
              {services.items.map((item) => (
                <li key={item.name}>
                  <a href="#services">{item.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h2 className="footer__heading">Contact</h2>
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

            <h2 className="footer__heading footer__heading--social">Follow us</h2>
            <ul className="footer__social">
              {social.map((s) => (
                <li key={s.network}>
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`GOC Global Network on ${s.label}`}>
                      <SocialIcon network={s.network} />
                    </a>
                  ) : (
                    <span className="is-inactive" title={`${s.label} link to be added`}>
                      <SocialIcon network={s.network} />
                      <span className="sr-only">{s.label} (link to be added)</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>{footer.legal}</p>
          <a href="#home" className="footer__back">
            Back to top <ArrowUp size={16} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
