import { GLOSSARY } from '../data/constants';

export default function Glossary() {
  return (
    <section className="section section-alt" id="glossary">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">מילון מונחים</span>
          <h2>מונחים פיננסיים — בשפה פשוטה</h2>
        </div>
        <div className="glossary-grid">
          {GLOSSARY.map((item) => (
            <dl className="glossary-item" key={item.term}>
              <dt>{item.term}</dt>
              <dd>{item.def}</dd>
            </dl>
          ))}
        </div>
      </div>
    </section>
  );
}
