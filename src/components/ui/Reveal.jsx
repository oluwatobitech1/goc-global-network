import { m } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

// Starting offsets for each direction. Kept modest so nothing feels thrown onto the page.
const OFFSETS = {
  up: { y: 28 },
  left: { x: -48 },
  right: { x: 48 },
  scale: { scale: 0.94 },
  none: {},
};

/**
 * Reveals its children once as they scroll into view.
 *
 * from: 'up' (default) | 'left' | 'right' | 'scale' | 'none' (fade only)
 * stagger: if set, direct children that are <Reveal.Item> animate one after another.
 *
 * Reduced motion is handled globally (MotionConfig reducedMotion="user"):
 * those visitors get a fade with no movement.
 */
export default function Reveal({
  children,
  from = 'up',
  delay = 0,
  duration = 0.85,
  stagger,
  as = 'div',
  className,
  ...rest
}) {
  const Tag = m[as] ?? m.div;

  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      variants={{
        hidden: { opacity: 0, ...OFFSETS[from] },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          transition: {
            duration,
            delay,
            ease: EASE,
            ...(stagger ? { staggerChildren: stagger, delayChildren: delay + 0.1 } : {}),
          },
        },
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** A child of a staggered <Reveal>: rises in turn after its siblings. */
function RevealItem({ children, as = 'div', from = 'up', className, ...rest }) {
  const Tag = m[as] ?? m.div;
  return (
    <Tag
      className={className}
      variants={{
        hidden: { opacity: 0, ...OFFSETS[from] },
        visible: { opacity: 1, x: 0, y: 0, scale: 1, transition: { duration: 0.7, ease: EASE } },
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

Reveal.Item = RevealItem;
