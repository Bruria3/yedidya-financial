import { CONTACT } from '../data/constants';
import { useChat } from '../context/ChatContext';

export default function Hero() {
  const { openChat } = useChat();
  return (
    <section className="hero">
      <div className="hero-bg" />
      <div className="container hero-content">
        <div className="hero-text">
          <span className="badge">ליווי אישי לבני תורה ואברכים בכולל</span>
          <h1>
            התחילו לבנות עתיד כלכלי —
            <br />
            בפשטות ובביטחון
          </h1>
          <p className="hero-sub">
            לא צריך להיות מומחה כדי להתחיל לחסוך ולהשקיע. אני כאן ללוות אתכם צעד אחר צעד, בשפה פשוטה ובהתאמה לחיים של בני תורה.
          </p>
          <div className="hero-actions">
            <button type="button" className="btn btn-primary btn-lg" onClick={openChat}>
              שאלו את היועץ הווירטואלי
            </button>
            <a href={`tel:${CONTACT.phoneTel}`} className="btn btn-outline btn-lg">
              התקשרו עכשיו
            </a>
          </div>
          <div className="hero-trust">
            <div className="trust-item"><strong>100%</strong> בשפה פשוטה</div>
            <div className="trust-item"><strong>ללא</strong> לחץ מכירה</div>
            <div className="trust-item"><strong>ייעוץ</strong> אישי וחינמי</div>
          </div>
        </div>
        <div className="hero-card">
          <h3>התחילו מהיום</h3>
          <ul className="hero-steps">
            <li><span>1</span> חשבו כמה אתם יכולים לחסוך בחודש</li>
            <li><span>2</span> בחרו מסלול מתאים — גם מ-50 ₪</li>
            <li>
              <span>3</span>
              <button type="button" className="hero-step-link" onClick={openChat}>
                דברו איתי — אני אעזור לכם להתחיל!
              </button>
            </li>
          </ul>
          <a href="#calculator" className="btn btn-accent btn-block">מחשבון ריבית דריבית</a>
        </div>
      </div>
    </section>
  );
}
