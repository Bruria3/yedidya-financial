import { useMemo, useState } from 'react';
import { formatCurrency } from '../../utils/calculators';

export default function EmergencyCalculator() {
  const [expenses, setExpenses] = useState(4000);
  const [months, setMonths] = useState(6);
  const [saved, setSaved] = useState(0);

  const { target, gap, progress } = useMemo(() => {
    const t = expenses * months;
    const g = Math.max(0, t - saved);
    const p = Math.min(100, Math.round((saved / t) * 100) || 0);
    return { target: t, gap: g, progress: p };
  }, [expenses, months, saved]);

  return (
    <div className="calculator-card">
      <h3>קרן חירום — כמה צריך?</h3>
      <p className="calc-desc">לפני השקעות — וודאו שיש לכם כרית ביטחון ל-3–6 חודשי הוצאות.</p>
      <div className="calc-grid">
        <div className="calc-inputs">
          <label>
            <span>הוצאות חודשיות (₪)</span>
            <input type="number" value={expenses} min={0} step={100} onChange={(e) => setExpenses(+e.target.value || 0)} />
          </label>
          <label>
            <span>חודשים לכיסוי</span>
            <input type="range" min={3} max={12} value={months} step={1} onChange={(e) => setMonths(+e.target.value)} />
            <output>{months} חודשים</output>
          </label>
          <label>
            <span>כבר חסכתם (₪)</span>
            <input type="number" value={saved} min={0} step={500} onChange={(e) => setSaved(+e.target.value || 0)} />
          </label>
        </div>
        <div className="calc-results">
          <div className="result-highlight">
            <span className="result-label">יעד קרן חירום</span>
            <span className="result-value">{formatCurrency(target)}</span>
          </div>
          <div className="result-breakdown">
            <div><span>עוד צריך לחסוך</span><strong>{formatCurrency(gap)}</strong></div>
            <div><span>אחוז השלמה</span><strong>{progress}%</strong></div>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}
