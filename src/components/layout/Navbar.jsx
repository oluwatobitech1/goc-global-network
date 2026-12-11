import { useEffect, useState } from 'react';
import { AnimatePresence, m, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import Logo from '../ui/Logo';
import Button from '../ui/Button';
import SocialIcon from '../ui/SocialIcon';
import useScrolled from '../../hooks/useScrolled';
import useActiveSection from '../../hooks/useActiveSection';
import { navigation, contact, company, social } from '../../content/siteContent';
import './Navbar.css';

const SECTION_IDS = navigation.map((item) => item.href.slice(1));

function SocialLinks({ className }) {
  return (
    <ul className={className} aria-label="Social media">
      {social.map((s) => (
        <li key={s.network}>
          {s.url ? (
            <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`GOC Global Network on ${s.label}`}>
              <SocialIcon network={s.network} size={14} />
            </a>
          ) : (
            <span title={`${s.label} link to be added`}>
              <SocialIcon network={s.network} size={14} />
              <span className="sr-only">{s.label}</span>
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function Navbar() {
  const scrolled = useScrolled(40);
  // Reading progress: an ember line under the header that fills as the page scrolls
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  const active = useActiveSection(SECTION_IDS);
  const [open, setOpen] = useState(false);
  const { phone, email } = contact.details;
  const tel = phone.replace(/[^\d+]/g, '');

  // Lock page scroll and allow Escape while the mobile menu is open
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // Close the menu if the viewport grows to desktop size
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const close = () => setOpen(false);
  const isActive = (href) => active === href.slice(1);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      {/* Utility bar — tucks away once the page scrolls */}
      <div className="utility">
        <div className="container utility__inner">
          <ul className="utility__contact">
            <li>
              <Phone size={14} strokeWidth={2} aria-hidden="true" />
              <a href={`tel:${tel}`}>{phone}</a>
            </li>
            <li>
              <Mail size={14} strokeWidth={2} aria-hidden="true" />
              <a href={`mailto:${email}`}>{email}</a>
            </li>
            <li className="utility__location">
              <MapPin size={14} strokeWidth={2} aria-hidden="true" />
              {company.location}
            </li>
          </ul>
          <SocialLinks className="utility__social" />
        </div>
      </div>

      {/* Main bar */}
      <div className="mainbar">
        <div className="container mainbar__inner">
          <Logo tone="light" />

          <nav className="mainnav" aria-label="Primary">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`mainnav__link ${isActive(item.href) ? 'is-active' : ''}`}
                aria-current={isActive(item.href) ? 'true' : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mainbar__actions">
            <Button href="#contact" variant="primary" arrow className="mainbar__cta">
              Get in touch
            </Button>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={22} strokeWidth={2} /> : <Menu size={22} strokeWidth={2} />}
            </button>
          </div>
        </div>
        <m.div className="progress" style={{ scaleX: progress }} aria-hidden="true" />
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="container mobile-menu__inner" aria-label="Mobile">
              <ul className="mobile-menu__list">
                {navigation.map((item, i) => (
                  <m.li
                    key={item.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i + 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a
                      href={item.href}
                      onClick={close}
                      className={`mobile-menu__link ${isActive(item.href) ? 'is-active' : ''}`}
                      aria-current={isActive(item.href) ? 'true' : undefined}
                    >
                      {item.label}
                      <ArrowUpRight size={22} strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  </m.li>
                ))}
              </ul>
              <div className="mobile-menu__footer">
                <a href={`tel:${tel}`} className="mobile-menu__meta">{phone}</a>
                <a href={`mailto:${email}`} className="mobile-menu__meta">{email}</a>
                <Button href="#contact" onClick={close} arrow>
                  Get in touch
                </Button>
              </div>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
