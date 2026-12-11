import Reveal from '../ui/Reveal';
import CountUp from '../ui/CountUp';
import { statistics } from '../../content/siteContent';
import './Statistics.css';

/**
 * Company figures. The panel straddles the ivory → navy boundary between
 * About and Services; each figure rises in turn, then counts up.
 */
export default function Statistics() {
  return (
    <section className="stats" aria-label="GOC Global Network at a glance">
      <div className="container">
        <Reveal as="dl" className="stats__panel" from="up" stagger={0.12} duration={0.9}>
          {statistics.map((stat) => (
            <Reveal.Item className="stats__item" key={stat.label}>
              <dt className="stats__label">{stat.label}</dt>
              <dd className="stats__value">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </dd>
            </Reveal.Item>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
