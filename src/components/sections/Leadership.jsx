import { useState } from 'react';
import { Quote, Check } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Text from '../ui/Text';
import { leadership, images } from '../../content/siteContent';
import './Leadership.css';

/** Official portrait; shows a monogram plate until the photo is supplied or if it fails to load. */
function Portrait({ src, name, initials }) {
  const [failed, setFailed] = useState(false);
  const showPhoto = Boolean(src) && !failed;

  return (
    <div className={`portrait ${showPhoto ? '' : 'portrait--monogram'}`}>
      {showPhoto ? (
        <img
          src={src}
          alt={`Portrait of ${name}`}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          ref={(el) => {
            if (el && el.complete && el.naturalWidth === 0) setFailed(true);
          }}
        />
      ) : (
        <span className="portrait__monogram" role="img" aria-label={`${name} monogram`}>
          {initials}
        </span>
      )}
    </div>
  );
}

export default function Leadership() {
  const { ceo } = leadership;

  return (
    <section id="leadership" className="section section--white leadership" aria-labelledby="leadership-title">
      <div className="container leadership__grid">
        <Reveal className="leadership__visual" from="left">
          <div className="leadership__frame" aria-hidden="true" />
          <Portrait src={images.ceo} name={ceo.name} initials={ceo.initials} />
          <div className="leadership__plate">
            <p className="leadership__plate-name">{ceo.name}</p>
            <p className="leadership__plate-role">
              {ceo.role}
              <span className="leadership__plate-org">{ceo.organisation}</span>
            </p>
          </div>
        </Reveal>

        <div className="leadership__copy">
          <SectionHeading id="leadership-title" eyebrow={leadership.eyebrow} title={leadership.title} />

          <Reveal className="leadership__bio" from="right" delay={0.15}>
            {ceo.bio.map((p, i) => (
              <Text key={i} as="p" value={p} className={i === 0 ? 'leadership__bio-lead' : undefined} />
            ))}
          </Reveal>

          {ceo.quote && (
            <Reveal as="figure" className="leadership__quote" delay={0.15}>
              <Quote className="leadership__quote-mark" size={28} strokeWidth={1.25} aria-hidden="true" />
              <blockquote>
                <Text as="p" value={ceo.quote} />
              </blockquote>
              <figcaption>{ceo.name}</figcaption>
            </Reveal>
          )}

          {ceo.credentials.length > 0 && (
            <Reveal as="ul" className="leadership__credentials" delay={0.2}>
              {ceo.credentials.map((c, i) => (
                <li key={i}>
                  <Check size={18} strokeWidth={2} aria-hidden="true" />
                  <Text value={c} />
                </li>
              ))}
            </Reveal>
          )}

        </div>
      </div>
    </section>
  );
}
