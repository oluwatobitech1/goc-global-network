import { useEffect, useRef, useState } from 'react';
import './Marquee.css';

/**
 * Infinite horizontal text marquee — pure CSS transform animation (GPU-friendly).
 *
 * items: array of strings, separated by a gold diamond.
 * direction: 'left' (moves right → left) | 'right' (moves left → right)
 * duration: seconds for one full loop (higher = slower).
 * variant: 'band' (small caps strip) | 'display' (large serif statement)
 *
 * Pauses on hover and whenever it is off-screen (saves CPU), and stays still
 * for visitors who prefer reduced motion. The duplicate copy is hidden from screen readers.
 */
export default function Marquee({ items, direction = 'left', duration = 40, variant = 'band', label, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '100px' });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Repeat the set so one copy is always wider than the screen
  const run = [...items, ...items, ...items];

  const group = (hidden) => (
    <ul className="marquee__group" aria-hidden={hidden || undefined}>
      {run.map((text, i) => (
        <li key={i} className="marquee__item">
          <span>{text}</span>
          <span className="marquee__sep" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );

  return (
    <div
      ref={ref}
      className={`marquee marquee--${variant} marquee--${direction} ${visible ? '' : 'is-paused'} ${className}`.trim()}
      style={{ '--marquee-duration': `${duration}s` }}
      role="region"
      aria-label={label}
    >
      <div className="marquee__track">
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}
