import { m } from 'framer-motion';
import Text from './Text';
import Reveal from './Reveal';
import './ui.css';

const EASE = [0.22, 1, 0.36, 1];

/**
 * Consistent section header: eyebrow (with a gold rule that draws in), serif title that
 * rises from behind a mask, optional intro.
 * tone: 'light' (dark text) | 'dark' (light text, for navy/slate sections)
 */
export default function SectionHeading({ eyebrow, title, intro, tone = 'light', align = 'left', from = 'up', id, className = '' }) {
  return (
    <Reveal
      from={from === 'up' ? 'none' : from}
      duration={0.6}
      className={`section-heading section-heading--${tone} section-heading--${align} ${className}`.trim()}
    >
      {eyebrow && (
        <p className="eyebrow">
          <m.span
            className="eyebrow__rule"
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
          />
          <Text value={eyebrow} />
        </p>
      )}
      {/* The mask (always on screen) triggers the rise; the hidden title itself can't be observed */}
      <m.span
        className="section-heading__mask"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      >
        <m.span
          className="section-heading__rise"
          variants={{
            hidden: { y: '110%' },
            visible: { y: '0%', transition: { duration: 0.95, delay: 0.15, ease: EASE } },
          }}
        >
          <Text as="h2" id={id} className="section-heading__title" value={title} />
        </m.span>
      </m.span>
      {intro && (
        <Reveal delay={0.3} duration={0.7}>
          <Text as="p" className="section-heading__intro" value={intro} />
        </Reveal>
      )}
    </Reveal>
  );
}
