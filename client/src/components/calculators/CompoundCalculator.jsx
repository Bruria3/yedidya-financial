import { useEffect, useRef, useState } from 'react';
import { compoundInterest, drawChart, formatCurrency } from '../../utils/calculators';

export default function CompoundCalculator() {
  const canvasRef = useRef(null);
  const [initial, setInitial] = useState(1000);
  const [monthly, setMonthly] = useState(200);
  const [rate, setRate] = useState(6);
  const [years, setYears] = useState(15);

  const result = compoundInterest(initial, monthly, rate, years);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) drawChart(canvas, result.points);
  }, [result.points]);

  useEffect(() => {
    const onResize = () => {
      const canvas = canvasRef.current;
      if (canvas) drawChart(canvas, result.points);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [result.points]);

  return (
    <div className="calculator-card" id="calculator">
      <h3>מחשבון ריבית דריבית</h3>
      <p className="calc-desc">ראו איך כסף קטן הופך לגדול לאורך זמן — זה הקסם של ריבית דריבית.</p>
      <div className="calc-grid">
        <div className="calc-inputs">
          <label>
            <span>סכום התחלתי (₪)</span>
            <input type="number" value={initial} min={0} step={100} onChange={(e) => setInitial(+e.target.value || 0)} />
          </label>
          <label>
            <span>הפקדה חודשית (₪)</span>
            <input type="number" value={monthly} min={0} step={50} onChange={(e) => setMonthly(+e.target.value || 0)} />
          </label>
          <label>
            <span>תשואה שנתית ממוצעת (%)</span>
            <input type="range" min={1} max={12} value={rate} step={0.5} onChange={(e) => setRate(+e.target.value)} />
            <output>{rate}%</output>
          </label>
          <label>
            <span>מספר שנים</span>
            <input type="range" min={1} max={40} value={years} step={1} onChange={(e) => setYears(+e.target.value)} />
            <output>{years} שנים</output>
          </label>
        </div>
        <div className="calc-results">
          <div className="result-highlight">
            <span className="result-label">סכום צפוי בסוף התקופה</span>
            <span className="result-value">{formatCurrency(result.total)}</span>
          </div>
          <div className="result-breakdown">
            <div><span>מה שהפקדתם</span><strong>{formatCurrency(result.deposited)}</strong></div>
            <div><span>רווח מריבית</span><strong className="text-success">{formatCurrency(result.growth)}</strong></div>
          </div>
          <canvas ref={canvasRef} className="ci-chart" height={200} />
        </div>
      </div>
    </div>
  );
}
