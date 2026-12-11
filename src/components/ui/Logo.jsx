import { company } from '../../content/siteContent';
import './ui.css';

/**
 * Wordmark. Replace the emblem with GOC's official logo file when supplied
 * (e.g. <img src="/images/logo.svg" alt="GOC Global Network" />).
 */
export default function Logo({ tone = 'dark', href = '#home' }) {
  return (
    <a href={href} className={`logo logo--${tone}`} aria-label={`${company.name} — home`}>
      <svg className="logo__emblem" viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="18.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <ellipse cx="20" cy="20" rx="8" ry="18.5" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.65" />
        <path d="M2 20h36M5.5 11h29M5.5 29h29" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      </svg>
      <span className="logo__text">
        <span className="logo__name">{company.shortName}</span>
        <span className="logo__descriptor">{company.descriptor}</span>
      </span>
    </a>
  );
}
