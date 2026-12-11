import Marquee from '../ui/Marquee';
import { hero } from '../../content/siteContent';
import './TaglineBand.css';

/**
 * Large moving statement built from GOC's tagline,
 * travelling left → right between Leadership and Why Choose Us.
 */
export default function TaglineBand() {
  return (
    <section className="tagline-band" aria-label="Our purpose">
      <Marquee items={hero.tagline} direction="right" duration={55} variant="display" label="Our purpose" />
    </section>
  );
}
