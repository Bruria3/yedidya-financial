import { INVESTMENT_OPTIONS } from '../data/constants';

export default function Options() {
  return (
    <section className="section section-alt" id="options">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">אפשרויות השקעה</span>
          <h2>דרכים פשוטות להתחיל — גם עם מעט כסף</h2>
          <p>אלה האפשרויות הנפוצות ביותר לאברכים בכולל. לכל אחת יש יתרונות שונים — אני אעזור לכם לבחור.</p>
        </div>
        <div className="options-grid">
          {INVESTMENT_OPTIONS.map((opt) => (
            <article className="option-card" key={opt.title}>
              <div className="option-header">
                <span className="option-icon">{opt.icon}</span>
                <div>
                  <span className={`option-tag ${opt.difficulty}`}>{opt.difficultyLabel}</span>
                  <h3>{opt.title}</h3>
                </div>
              </div>
              <p>{opt.desc}</p>
              <ul className="option-pros">
                {opt.pros.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="cta-banner">
          <p>לא בטוחים מה מתאים לכם? <strong>עשו את המבחן הקצר</strong> או דברו איתי ישירות.</p>
          <a href="#quiz" className="btn btn-primary">מבחן התאמה (2 דקות)</a>
        </div>
      </div>
    </section>
  );
}
