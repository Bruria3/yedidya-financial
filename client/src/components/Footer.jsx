export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <strong>ידידיה רזניק — פתרונות פיננסיים</strong>
          <p>ייעוץ פיננסי לבני תורה ואברכים בכולל. המידע באתר לצורכי הדרכה בלבד ואינו מהווה ייעוץ השקעות מחייב.</p>
        </div>
        <div className="footer-links">
          <a href="#tools">כלים</a>
          <a href="#faq">שאלות</a>
          <a href="#contact">צור קשר</a>
          {import.meta.env.DEV && (
            <a href="http://localhost:3002" target="_blank" rel="noopener noreferrer">
              סטודיו וידאו
            </a>
          )}
        </div>
        <p className="footer-copy">© 2026 ידידיה רזניק. כל הזכויות שמורות.</p>
      </div>
    </footer>
  );
}
