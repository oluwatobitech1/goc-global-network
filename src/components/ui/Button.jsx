import { ArrowRight } from 'lucide-react';
import './ui.css';

/**
 * variant: 'primary' (gold) | 'outline-light' (on dark) | 'outline-dark' (on light)
 */
export default function Button({
  href,
  children,
  variant = 'primary',
  arrow = false,
  type = 'button',
  className = '',
  ...rest
}) {
  const cls = `btn btn--${variant} ${className}`.trim();
  const content = (
    <>
      <span>{children}</span>
      {arrow && <ArrowRight className="btn__arrow" size={18} strokeWidth={2} aria-hidden="true" />}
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
