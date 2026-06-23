import { useMemo, useState } from 'react';
import { formatCurrency } from '../../utils/calculators';

export default function SavingsCalculator() {
  const [income, setIncome] = useState(4500);
  const [expenses, setExpenses] = useState(3800);
  const [percent, setPercent] = useState(10);

  const { monthly, remaining, yearly, five, tip } = useMemo(() => {
    const monthlySave = Math.round(income * percent / 100);
    const rem = income - monthlySave;
    const free = income - expenses;
    let tipText;
    if (free < monthlySave) {
      tipText = `⚠️ יעד החיסכון גבוה מהכסף הפנוי (${formatCurrency(free)}). נסו להוריד ל-${Math.max(50, Math.floor(free / 50) * 50)} ₪.`;
    } else if (percent < 10) {
      tipText = '💡 טיפ: נסו להגיע ל-10% — זה הכלל הזהב. גם 50 ₪ עדיף על 0!';
    } else {
      tipText = `✅ מצוין! נשאר לכם ${formatCurrency(free - monthlySave)} לגמישות, ו-${formatCurrency(monthlySave)} עובדים בשבילכם.`;
    }
    return {
      monthly: monthlySave,
      remaining: rem,
      yearly: monthlySave * 12,
      five: monthlySave * 60,
      tip: tipText,
    };
  }, [income, expenses, percent]);

  return (
    <div className="calculator-card">
      <h3>תוכנית חיסכון חודשית</h3>
      <p className="calc-desc">כמה מהקצבה / משכורת שלכם כדאי לשים בצד? הכלל הפשוט: 10% לפחות, אם אפשר.</p>
      <div className="calc-grid">
        <div className="calc-inputs">
          <label>
            <span>הכנסה חודשית נטו (₪)</span>
            <input type="number" value={income} min={0} step={100} onChange={(e) => setIncome(+e.target.value || 0)} />
          </label>
          <label>
            <span>הוצאות קבועות (₪)</span>
            <input type="number" value={expenses} min={0} step={100} onChange={(e) => setExpenses(+e.target.value || 0)} />
          </label>
          <label>
            <span>יעד חיסכון (% מההכנסה)</span>
            <input type="range" min={5} max={30} value={percent} step={1} onChange={(e) => setPercent(+e.target.value)} />
            <output>{percent}%</output>
          </label>
        </div>
        <div className="calc-results">
          <div className="result-highlight">
            <span className="result-label">סכום לחיסכון בחודש</span>
            <span className="result-value">{formatCurrency(monthly)}</span>
          </div>
          <div className="result-breakdown">
            <div><span>נשאר לחיים</span><strong>{formatCurrency(remaining)}</strong></div>
            <div><span>בשנה</span><strong>{formatCurrency(yearly)}</strong></div>
            <div><span>ב-5 שנים (ללא ריבית)</span><strong>{formatCurrency(five)}</strong></div>
          </div>
          <p className="calc-tip">{tip}</p>
        </div>
      </div>
    </div>
  );
}
