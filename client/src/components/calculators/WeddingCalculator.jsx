import { useMemo, useState } from 'react';
import { calcMonthlyForTarget, formatCurrency } from '../../utils/calculators';

export default function WeddingCalculator() {
  const [target, setTarget] = useState(80000);
  const [years, setYears] = useState(8);
  const [rate, setRate] = useState(5);
  const [saved, setSaved] = useState(5000);

  const result = useMemo(
    () => calcMonthlyForTarget(target, saved, rate, years),
    [target, saved, rate, years],
  );

  return (
    <div className="calculator-card">
      <h3>קרן לשידוך / דירה</h3>
      <p className="calc-desc">תכננו מראש — כמה לחסוך בחודש כדי להגיע ליעד בזמן.</p>
      <div className="calc-grid">
        <div className="calc-inputs">
          <label>
            <span>יעד (₪)</span>
            <input type="number" value={target} min={0} step={5000} onChange={(e) => setTarget(+e.target.value || 0)} />
          </label>
          <label>
            <span>שנים עד היעד</span>
            <input type="range" min={1} max={20} value={years} step={1} onChange={(e) => setYears(+e.target.value)} />
            <output>{years} שנים</output>
          </label>
          <label>
            <span>תשואה שנתית (%)</span>
            <input type="range" min={0} max={10} value={rate} step={0.5} onChange={(e) => setRate(+e.target.value)} />
            <output>{rate}%</output>
          </label>
          <label>
            <span>כבר חסכתם (₪)</span>
            <input type="number" value={saved} min={0} step={1000} onChange={(e) => setSaved(+e.target.value || 0)} />
          </label>
        </div>
        <div className="calc-results">
          <div className="result-highlight">
            <span className="result-label">חיסכון חודשי נדרש</span>
            <span className="result-value">{formatCurrency(result.monthly)}</span>
          </div>
          <div className="result-breakdown">
            <div><span>סה&quot;כ הפקדות</span><strong>{formatCurrency(result.deposits)}</strong></div>
            <div><span>רווח צפוי</span><strong className="text-success">{formatCurrency(Math.max(0, result.growth))}</strong></div>
          </div>
        </div>
      </div>
    </div>
  );
}
