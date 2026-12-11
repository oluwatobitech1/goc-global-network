import { useState } from 'react';
import { m } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Text from '../ui/Text';
import { leadership, images } from '../../content/siteContent';
import './Leadership.css';

const ease = [0.22, 1, 0.36, 1];

/** Official portrait; a monogram card until the photo is supplied or if it fails to load. */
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

/** Editorial spread: statement first, then the profile card and biography side by side. */
export default function Leadership() {
  const { ceo } = leadership;
  const words = ceo.statement.split(' ');

  return (
    <section id="leadership" className="section section--white leadership" aria-labelledby="leadership-title">
      <div className="container">
        <SectionHeading id="leadership-title" eyebrow={leadership.eyebrow} title={leadership.title} />

        {/* Statement: words light up one after another */}
        <m.blockquote
          className="leadership__statement"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '0px 0px -15% 0px' }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.045 } } }}
        >
          <span className="leadership__mark" aria-hidden="true">“</span>
          <p>
            {words.map((w, i) => (
              <m.span
                key={i}
                className="leadership__word"
                variants={{ hidden: { opacity: 0.15 }, visible: { opacity: 1, transition: { duration: 0.5, ease } } }}
              >
                {w}{' '}
              </m.span>
            ))}
          </p>
        </m.blockquote>

        <div className="leadership__grid">
          <Reveal className="leadership__card" from="left">
            <Portrait src={images.ceo} name={ceo.name} initials={ceo.initials} />
            <div className="leadership__id">
              <p className="leadership__name">{ceo.name}</p>
              <p className="leadership__role">
                {ceo.role} · {ceo.organisation}
              </p>
            </div>
          </Reveal>

          <Reveal className="leadership__bio" from="right" delay={0.1}>
            {ceo.bio.map((p, i) => (
              <Text key={i} as="p" value={p} className={i === 0 ? 'leadership__bio-lead' : undefined} />
            ))}
            <p className="leadership__sign">
              <span className="leadership__sign-rule" aria-hidden="true" />
              {ceo.name}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
