import { useMemo, useState } from 'react';
import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND_CONFIG, UI_COPY, getWhatsAppBookingUrl } from '../../data/restaurantData';
import './VisitBookingSection.css';

function sanitizeText(value) {
  return value.replace(/[<>]/g, '').trim();
}

export default function VisitBookingSection({ lang }) {
  const todayStr = useMemo(() => new Date().toISOString().split('T')[0], []);

  const [form, setForm] = useState({
    name: '',
    date: todayStr,
    time: '19:30',
    guests: '4',
  });
  const [errors, setErrors] = useState({});
  const [submittedUrl, setSubmittedUrl] = useState('');

  const validate = () => {
    const nextErrors = {};
    const cleanName = sanitizeText(form.name);
    if (cleanName.length < 2 || cleanName.length > 60) {
      nextErrors.name = UI_COPY.booking.errors.name[lang];
    }

    if (!form.date || form.date < todayStr) {
      nextErrors.date = UI_COPY.booking.errors.date[lang];
    }

    if (!form.time) {
      nextErrors.time = UI_COPY.booking.errors.time[lang];
    }

    const guestCount = Number.parseInt(form.guests, 10);
    if (Number.isNaN(guestCount) || guestCount < 1 || guestCount > 20) {
      nextErrors.guests = UI_COPY.booking.errors.guests[lang];
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const cleanName = sanitizeText(form.name);
    const guestCount = Number.parseInt(form.guests, 10);
    const url = getWhatsAppBookingUrl(
      {
        name: cleanName,
        date: form.date,
        time: form.time,
        guests: String(guestCount),
      },
      lang
    );

    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="visit"
      className="visit-booking-section"
      aria-labelledby="visit-heading"
    >
      <div className="container visit-booking-grid">
        {/* Visit Us & Sample Map */}
        <div className="visit-card">
          <span className="section-eyebrow section-eyebrow--green">
            {UI_COPY.visit.eyebrow[lang]}
          </span>
          <h2 id="visit-heading" className="section-title">
            {UI_COPY.visit.title[lang]}
          </h2>

          <div className="visit-info-list">
            <div className="visit-info-item">
              <span className="visit-info-icon" aria-hidden="true">
                <Clock size={18} />
              </span>
              <div>
                <p className="visit-info-label">{UI_COPY.visit.hoursLabel[lang]}</p>
                <p className="visit-info-val">{BRAND_CONFIG.hours[lang]}</p>
              </div>
            </div>

            <div className="visit-info-item">
              <span className="visit-info-icon" aria-hidden="true">
                <MapPin size={18} />
              </span>
              <div>
                <p className="visit-info-label">{UI_COPY.visit.addressLabel[lang]}</p>
                <p className="visit-info-val">{BRAND_CONFIG.address[lang]}</p>
              </div>
            </div>

            <div className="visit-info-item">
              <span className="visit-info-icon" aria-hidden="true">
                <Phone size={18} />
              </span>
              <div>
                <p className="visit-info-label">{UI_COPY.footer.callLabel[lang]}</p>
                <a href={BRAND_CONFIG.contact.phoneHref} className="visit-info-val">
                  {BRAND_CONFIG.contact.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Fast Zero-External-Iframe Sample Map Card */}
          <div className="visit-map-box">
            <svg
              viewBox="0 0 520 200"
              className="visit-map-svg"
              role="img"
              aria-label="Sample location map for Shine Restaurant in Madurai"
            >
              <rect width="520" height="200" fill="#DDE9DC" />
              <path d="M0 60 L520 95" stroke="#FFF9EC" strokeWidth="14" />
              <path d="M0 145 L520 120" stroke="#FFF9EC" strokeWidth="10" />
              <path d="M140 0 L175 200" stroke="#FFF9EC" strokeWidth="12" />
              <path d="M360 0 L330 200" stroke="#F6B21A" strokeWidth="8" opacity="0.65" />
              <rect x="188" y="20" width="90" height="32" rx="6" fill="#C7DEC5" />
              <rect x="382" y="138" width="110" height="40" rx="8" fill="#C7DEC5" />
              <text x="200" y="94" fill="#3A1F14" fontSize="11" fontWeight="700">
                Anna Salai (Sample)
              </text>
              {/* Pin */}
              <g transform="translate(260 100)">
                <circle cx="0" cy="0" r="24" fill="#0F5B36" opacity="0.2" />
                <path
                  d="M0 -28 C-11 -28 -18 -19 -18 -9 C-18 6 0 22 0 22 C0 22 18 6 18 -9 C18 -19 11 -28 0 -28 Z"
                  fill="#B3202A"
                />
                <circle cx="0" cy="-9" r="6" fill="#FFF9EC" />
              </g>
            </svg>
            <a
              href={BRAND_CONFIG.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="visit-map-btn"
            >
              <ExternalLink size={16} aria-hidden="true" />
              {UI_COPY.visit.mapBtn[lang]}
            </a>
          </div>
        </div>

        {/* Table Booking Form */}
        <div id="booking" className="booking-card">
          <span className="section-eyebrow section-eyebrow--red">
            {UI_COPY.booking.eyebrow[lang]}
          </span>
          <h2 className="section-title">{UI_COPY.booking.title[lang]}</h2>
          <p className="section-subtitle">{UI_COPY.booking.subtitle[lang]}</p>

          <form className="booking-form" onSubmit={handleSubmit} noValidate>
            <div className="field-group">
              <label htmlFor="booking-name" className="field-label">
                {UI_COPY.booking.fields.name[lang]}
              </label>
              <input
                id="booking-name"
                type="text"
                maxLength={60}
                required
                placeholder={UI_COPY.booking.fields.namePlaceholder[lang]}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="field-input"
              />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </div>

            <div className="booking-row">
              <div className="field-group">
                <label htmlFor="booking-date" className="field-label">
                  {UI_COPY.booking.fields.date[lang]}
                </label>
                <input
                  id="booking-date"
                  type="date"
                  min={todayStr}
                  required
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="field-input"
                />
                {errors.date && <span className="field-error">{errors.date}</span>}
              </div>

              <div className="field-group">
                <label htmlFor="booking-time" className="field-label">
                  {UI_COPY.booking.fields.time[lang]}
                </label>
                <input
                  id="booking-time"
                  type="time"
                  min="07:00"
                  max="22:30"
                  required
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  className="field-input"
                />
                {errors.time && <span className="field-error">{errors.time}</span>}
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="booking-guests" className="field-label">
                {UI_COPY.booking.fields.guests[lang]}
              </label>
              <input
                id="booking-guests"
                type="number"
                min={1}
                max={20}
                required
                value={form.guests}
                onChange={(e) => setForm({ ...form, guests: e.target.value })}
                className="field-input"
              />
              {errors.guests && <span className="field-error">{errors.guests}</span>}
            </div>

            <button type="submit" className="booking-submit">
              <MessageCircle size={19} aria-hidden="true" />
              {UI_COPY.booking.fields.submit[lang]}
            </button>

            {submittedUrl && (
              <p className="booking-success-note">
                WhatsApp ready!{' '}
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: 'underline' }}
                >
                  Open pre-filled message
                </a>
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
