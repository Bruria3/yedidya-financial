import { useState } from 'react';
import { FAQ_DATA } from '../data/constants';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="section" id="faq">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">שאלות נפוצות</span>
          <h2>תשובות לשאלות שכל אברך שואל</h2>
        </div>
        <div className="faq-list">
          {FAQ_DATA.map((item, i) => (
            <div key={item.q} className={`faq-item${openIndex === i ? ' open' : ''}`}>
              <button
                type="button"
                className="faq-question"
                aria-expanded={openIndex === i}
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                {item.q}
              </button>
              <div className="faq-answer">
                <p>{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
