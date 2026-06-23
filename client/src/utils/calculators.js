export function formatCurrency(n) {
  return '₪' + Math.round(n).toLocaleString('he-IL');
}

export function compoundInterest(initial, monthly, rate, years) {
  const r = rate / 100 / 12;
  const n = years * 12;
  let total = initial;
  const points = [];

  for (let m = 0; m <= n; m++) {
    if (m > 0) {
      total = total * (1 + r) + monthly;
    }
    if (m % 12 === 0) {
      points.push({ year: m / 12, value: total });
    }
  }

  const deposited = initial + monthly * n;
  const growth = total - deposited;
  return { total, deposited, growth, points };
}

export function calcMonthlyForTarget(target, saved, rate, years) {
  const r = rate / 100 / 12;
  const n = years * 12;
  const fvSaved = saved * Math.pow(1 + r, n);
  const remaining = target - fvSaved;
  if (remaining <= 0) return { monthly: 0, deposits: saved, growth: target - saved };

  let monthly;
  if (r === 0) {
    monthly = remaining / n;
  } else {
    monthly = (remaining * r) / (Math.pow(1 + r, n) - 1);
  }

  const deposits = saved + monthly * n;
  const growth = target - deposits;
  return { monthly, deposits, growth };
}

export function drawChart(canvas, points) {
  if (!canvas || points.length === 0) return;

  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.scale(dpr, dpr);

  const w = rect.width;
  const h = rect.height;
  const pad = { top: 10, right: 10, bottom: 30, left: 50 };
  const chartW = w - pad.left - pad.right;
  const chartH = h - pad.top - pad.bottom;

  ctx.clearRect(0, 0, w, h);

  const maxVal = Math.max(...points.map((p) => p.value), 1);
  const minVal = 0;

  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = pad.top + (chartH / 4) * i;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(w - pad.right, y);
    ctx.stroke();
  }

  ctx.fillStyle = '#64748b';
  ctx.font = '11px Heebo, sans-serif';
  ctx.textAlign = 'right';
  for (let i = 0; i <= 4; i++) {
    const val = maxVal - (maxVal - minVal) * (i / 4);
    const y = pad.top + (chartH / 4) * i;
    ctx.fillText(formatCurrency(val), pad.left - 6, y + 4);
  }

  const gradient = ctx.createLinearGradient(0, pad.top, 0, h - pad.bottom);
  gradient.addColorStop(0, 'rgba(201, 162, 39, 0.3)');
  gradient.addColorStop(1, 'rgba(201, 162, 39, 0.02)');

  const lastYear = points[points.length - 1].year || 1;

  ctx.beginPath();
  points.forEach((p, i) => {
    const x = pad.left + (p.year / lastYear) * chartW;
    const y = pad.top + chartH - ((p.value - minVal) / (maxVal - minVal)) * chartH;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.lineTo(pad.left + chartW, pad.top + chartH);
  ctx.lineTo(pad.left, pad.top + chartH);
  ctx.closePath();
  ctx.fillStyle = gradient;
  ctx.fill();

  ctx.beginPath();
  points.forEach((p, i) => {
    const x = pad.left + (p.year / lastYear) * chartW;
    const y = pad.top + chartH - ((p.value - minVal) / (maxVal - minVal)) * chartH;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.fillStyle = '#64748b';
  ctx.textAlign = 'center';
  [0, Math.floor(lastYear / 2), lastYear].forEach((yr) => {
    const x = pad.left + (yr / lastYear) * chartW;
    ctx.fillText(yr + ' שנים', x, h - 8);
  });
}
