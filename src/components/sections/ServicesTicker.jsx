import Marquee from '../ui/Marquee';
import { services } from '../../content/siteContent';
import './ServicesTicker.css';

/** Slow ticker of all eight service names, moving right → left above the footer. */
export default function ServicesTicker() {
  return (
    <div className="services-ticker">
      <Marquee
        items={services.items.map((s) => s.name)}
        direction="left"
        duration={70}
        variant="band"
        label="Our services"
      />
    </div>
  );
}
