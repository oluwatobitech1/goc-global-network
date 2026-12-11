import emblem from '../../assets/images/logo-emblem.webp';
import { company } from '../../content/siteContent';
import './ui.css';

/**
 * GOC Global Network logo: the official "GN" globe emblem with the name beside it.
 * tone: 'light' (dark text, for light backgrounds) | 'dark' (light text, for navy)
 */
export default function Logo({ tone = 'dark', href = '#home' }) {
  return (
    <a href={href} className={`logo logo--${tone}`} aria-label={`${company.name} — home`}>
      <img className="logo__emblem" src={emblem} alt="" width="48" height="48" decoding="async" />
      <span className="logo__text">
        <span className="logo__name">{company.shortName}</span>
        <span className="logo__descriptor">{company.descriptor}</span>
      </span>
    </a>
  );
}
