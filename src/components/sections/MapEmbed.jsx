import { useState } from 'react';
import { MapPin, ExternalLink } from 'lucide-react';
import { directionsUrl, embedUrl } from '../../utils/maps';

// The single-file preview build runs inside a sandbox that cannot show Google Maps,
// so it shows a styled panel there. Every normal build shows the live map.
const IS_SANDBOX_PREVIEW = import.meta.env.MODE === 'single';

/**
 * Live Google Maps embed for the office (no API key needed), with an
 * "Open in Google Maps" shortcut on top. Pass autoLoad={false} to make it click-to-load.
 */
export default function MapEmbed({ query, label, autoLoad = !IS_SANDBOX_PREVIEW }) {
  const [loaded, setLoaded] = useState(autoLoad);

  if (loaded) {
    return (
      <div className="map">
        <iframe
          title={`Map showing ${label}`}
          src={embedUrl(query)}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
        <a className="map__open" href={directionsUrl(query)} target="_blank" rel="noopener noreferrer">
          Open in Google Maps <ExternalLink size={14} strokeWidth={2} aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <div className="map map--placeholder">
      <div className="map__grid" aria-hidden="true" />
      <div className="map__pin" aria-hidden="true">
        <MapPin size={26} strokeWidth={1.75} />
      </div>
      <div className="map__card">
        <p className="map__label">{label}</p>
        {IS_SANDBOX_PREVIEW && (
          <p className="map__note">The live Google map appears here on the published website.</p>
        )}
        <div className="map__actions">
          {!IS_SANDBOX_PREVIEW && (
            <button type="button" className="map__btn map__btn--primary" onClick={() => setLoaded(true)}>
              Show interactive map
            </button>
          )}
          <a className="map__btn" href={directionsUrl(query)} target="_blank" rel="noopener noreferrer">
            Open in Google Maps <ExternalLink size={15} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
