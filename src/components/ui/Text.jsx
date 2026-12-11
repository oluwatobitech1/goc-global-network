import { isTbc, textOf } from '../../utils/content';

/**
 * Renders a content value from siteContent.js.
 * Plain strings render as-is; tbc() placeholders render with a dashed underline
 * so unconfirmed copy is always visible during review.
 */
export default function Text({ value, as: Tag = 'span', className = '', ...rest }) {
  if (value == null || value === '') return null;
  const pending = isTbc(value);
  return (
    <Tag
      className={[className, pending ? 'tbc' : ''].filter(Boolean).join(' ') || undefined}
      title={pending ? 'Placeholder — replace with the original website copy' : undefined}
      {...rest}
    >
      {textOf(value)}
    </Tag>
  );
}
