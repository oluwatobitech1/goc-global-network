import { useState } from 'react';
import './ui.css';

/**
 * Image with fixed aspect cropping and a branded fallback (navy tone with fine gold
 * linework) if the file cannot load.
 *
 * src: a URL string, or { src, srcSet } for responsive images.
 * sizes: how wide the image displays, so the browser picks the right file from srcSet.
 * priority: load immediately with high priority (use only for the hero image).
 */
export default function Photo({ src, alt, ratio, sizes = '100vw', position = 'center', className = '', priority = false }) {
  const [failed, setFailed] = useState(false);
  const source = typeof src === 'string' ? { src } : src ?? {};
  const showImage = Boolean(source.src) && !failed;

  return (
    <div
      className={`photo ${showImage ? '' : 'photo--fallback'} ${className}`.trim()}
      style={ratio ? { aspectRatio: ratio } : undefined}
    >
      {showImage ? (
        <img
          src={source.src}
          srcSet={source.srcSet}
          sizes={source.srcSet ? sizes : undefined}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          style={{ objectPosition: position }}
          onError={() => setFailed(true)}
          // Pre-rendered images can fail before React hydrates (the error event is missed),
          // so also check the image's state when it attaches.
          ref={(el) => {
            if (el && el.complete && el.naturalWidth === 0) setFailed(true);
          }}
        />
      ) : (
        alt && <span className="sr-only">{alt}</span>
      )}
    </div>
  );
}
