import { useState, useRef } from 'react';
import { CONTACT } from '../data/constants';
import { sendContact } from '../api';

export default function Contact() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const statusRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      await sendContact({ name, phone, message });
      setStatus({ type: 'success', text: 'ההודעה נשלחה בהצלחה.' });
      setName('');
      setPhone('');
      setMessage('');
      setTimeout(() => statusRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);
    } catch (err) {
      setStatus({ type: 'error', text: err.message || 'שגיאה בשליחה. נסו שוב.' });
      setTimeout(() => statusRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <span className="section-tag">צרו קשר</span>
            <h2>בואו נדבר — ייעוץ ראשוני חינם</h2>
            <p>שלחו הודעה, התקשרו, או כתבו מייל. אני מחזיר תוך 24 שעות (לרוב הרבה יותר מהר).</p>
            <div className="contact-methods">
              <a href={`tel:${CONTACT.phoneTel}`} className="contact-btn phone">
                <span>התקשרו</span>
                <small>{CONTACT.phone}</small>
              </a>
              <a href={`mailto:${CONTACT.email}?subject=${encodeURIComponent('ייעוץ פיננסי')}`} className="contact-btn email">
                <span>אימייל</span>
                <small>{CONTACT.email}</small>
              </a>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>שלחו הודעה</h3>
            <label>
              <span>שם מלא</span>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} required placeholder="ישראל ישראלי" />
            </label>
            <label>
              <span>טלפון</span>
              <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required placeholder="058-000-0000" />
            </label>
            <label>
              <span>מה תרצו לדעת?</span>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                placeholder="למשל: איך מתחילים לחסוך עם 200 ₪ בחודש?"
              />
            </label>
            <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
              {loading ? 'שולח...' : 'שלחו — נחזור אליכם בהקדם'}
            </button>
            {status && (
              <div
                ref={statusRef}
                className={`form-status form-status--${status.type}`}
                role="status"
              >
                {status.text}
              </div>
            )}
            <p className="form-note">ההודעה נשלחת ישירות לידידיה. אפשר גם להתקשר: 058-325-7779</p>
          </form>
        </div>
      </div>
    </section>
  );
}
