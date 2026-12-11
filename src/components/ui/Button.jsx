import { ArrowUpRight } from 'lucide-react';
import './ui.css';

/**
 * Pill button with an optional arrow badge.
 * variant: 'primary' (navy, for light sections) | 'gold' (for dark sections)
 *        | 'outline-dark' (on light) | 'outline-light' (on dark)
 */
export default function Button({ href, children, variant = 'primary', arrow = false, type = 'button', className = '', ...rest }) {
  const cls = `btn btn--${variant} ${arrow ? 'btn--arrow' : ''} ${className}`.replace(/\s+/g, ' ').trim();
  const content = (
    <>
      <span className="btn__label">{children}</span>
      {arrow && (
        <span className="btn__badge" aria-hidden="true">
          <ArrowUpRight size={18} strokeWidth={2.2} />
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} className={cls} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <button type={type} className={cls} {...rest}>
      {content}
    </button>
  );
}
