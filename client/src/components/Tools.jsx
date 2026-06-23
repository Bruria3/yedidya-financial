import { useState } from 'react';
import CompoundCalculator from './calculators/CompoundCalculator';
import SavingsCalculator from './calculators/SavingsCalculator';
import EmergencyCalculator from './calculators/EmergencyCalculator';
import WeddingCalculator from './calculators/WeddingCalculator';

const TABS = [
  { id: 'compound', label: 'ריבית דריבית' },
  { id: 'savings', label: 'תוכנית חיסכון' },
  { id: 'emergency', label: 'קרן חירום' },
  { id: 'wedding', label: 'קרן לשידוך' },
];

export default function Tools() {
  const [active, setActive] = useState('compound');

  return (
    <section className="section" id="tools">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">כלים חכמים</span>
          <h2>חשבו בעצמכם — ואז בואו נדבר</h2>
        </div>
        <div className="tools-tabs">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`tab-btn${active === tab.id ? ' active' : ''}`}
              onClick={() => setActive(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className={`tool-panel active`}>
          {active === 'compound' && <CompoundCalculator />}
          {active === 'savings' && <SavingsCalculator />}
          {active === 'emergency' && <EmergencyCalculator />}
          {active === 'wedding' && <WeddingCalculator />}
        </div>
      </div>
    </section>
  );
}
