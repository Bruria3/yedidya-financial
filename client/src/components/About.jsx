const FEATURES = [
  { icon: '📖', title: 'בשפה שלכם', desc: 'הסברים בעברית פשוטה, עם דוגמאות מהחיים — קניות, שידוכים, דירה, ילדים.' },
  { icon: '🛡️', title: 'בטוח ושמרני', desc: 'מתחילים ממסלולים בטוחים. רק כשאתם מוכנים — עוברים לשלב הבא.' },
  { icon: '🤝', title: 'ליווי אישי', desc: 'לא רק מידע — שיחה אמיתית בטלפון או במייל. אני כאן בשבילכם.' },
  { icon: '💡', title: 'התחלה קטנה', desc: 'גם 50–100 ₪ בחודש יכולים לעשות הבדל עצום לאורך שנים. כל שקל נספר.' },
];

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">מי אנחנו</span>
          <h2>ידידיה רזניק — יועץ פיננסי שמבין אתכם</h2>
          <p>
            אני יודע שחיים בכולל אומרים תקציב צמוד. לכן אני מתמחה בפתרונות פשוטים, נגישים ומותאמים לאברכים ולמשפחות בני תורה — בלי jargon, בלי לחץ, ובלי סיכונים מיותרים.
          </p>
        </div>
        <div className="features-grid">
          {FEATURES.map((f) => (
            <article className="feature-card" key={f.title}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
