// ============================================================
// POS AI Light Demo — Pre-filled Data
// ============================================================

export const kpis = [
  { title: 'Current Avg Cycle Time', value: '14.2', unit: 'hrs', change: '−2.1h', positive: true },
  { title: 'AI Optimized Cycle', value: '10.8', unit: 'hrs', change: '+24%', positive: true },
  { title: 'Mould Utilization', value: '78', unit: '%', change: '+12%', positive: true },
  { title: 'Energy Consumption', value: '2,450', unit: 'kWh', change: '−18%', positive: true },
  { title: 'Carbon Reduction', value: '23.5', unit: '%', change: '+5.2%', positive: true },
  { title: 'Risk Confidence', value: '87', unit: '%', change: '+3%', positive: true },
];

export const strengthCurve = (() => {
  const pts = [];
  for (let t = 0; t <= 20; t += 0.5) {
    pts.push({
      time: t,
      strength: parseFloat((100 * (1 - Math.exp(-0.042 * t * 1.45))).toFixed(1)),
      threshold: 70,
    });
  }
  return pts;
})();

export const demouldTime = 12.5;

export const climate = {
  name: 'Delhi NCR', region: 'North India', season: 'Winter',
  temp: 14, humidity: 55, wind: 12, icon: '❄️',
  desc: 'Cold dry winter — strength gain modifier 0.78×',
};

export const moulds = [
  { id: 'M-001', el: 'Box Girder Segment', status: 'casting', pct: 72, time: '3h 15m', risk: 'low', next: 'Pier Cap PC-14' },
  { id: 'M-002', el: 'Pier Cap PC-12', status: 'curing', pct: 88, time: '1h 40m', risk: 'low', next: 'I-Girder IG-08' },
  { id: 'M-003', el: 'Voussoir V-22', status: 'done', pct: 100, time: '0h 20m', risk: 'none', next: 'Box Girder BG-15' },
  { id: 'M-004', el: 'I-Girder IG-07', status: 'casting', pct: 35, time: '6h 50m', risk: 'medium', next: 'Voussoir V-23' },
  { id: 'M-005', el: 'Precast Slab PS-19', status: 'curing', pct: 55, time: '4h 30m', risk: 'low', next: 'Pier Cap PC-15' },
  { id: 'M-006', el: 'Parapet Wall PW-08', status: 'idle', pct: 0, time: '—', risk: 'high', next: 'Retaining Wall RW-03' },
];

// Simulation comparison
export const simCurrent = (() => {
  const pts = [];
  for (let t = 0; t <= 20; t += 0.5) {
    pts.push({ time: t, current: parseFloat((100 * (1 - Math.exp(-0.042 * t * 1.45))).toFixed(1)) });
  }
  return pts;
})();

export const simNew = (() => {
  const pts = [];
  for (let t = 0; t <= 20; t += 0.5) {
    pts.push({ time: t, simulated: parseFloat((100 * (1 - Math.exp(-0.028 * t * 1.0))).toFixed(1)) });
  }
  return pts;
})();

export const simMerged = simCurrent.map((c, i) => ({
  time: c.time,
  current: c.current,
  simulated: simNew[i]?.simulated ?? 0,
  threshold: 70,
}));

export const simCompare = [
  { label: 'Cycle Time', current: '12.5 hrs', sim: '18.0 hrs', delta: '+5.5h', good: false },
  { label: 'Output / Day', current: '5.1 units', sim: '5.6 units', delta: '+0.5', good: true },
  { label: 'Energy Cost', current: '₹6,800/d', sim: '₹840/d', delta: '−₹5,960', good: true },
  { label: 'Carbon Score', current: '14.4 t', sim: '3.0 t', delta: '−11.4t', good: true },
  { label: 'Risk Score', current: '87%', sim: '72%', delta: '−15%', good: false },
];

// ROI
export const roiData = [
  { month: 'Apr', current: 100, optimized: 100 },
  { month: 'May', current: 105, optimized: 118 },
  { month: 'Jun', current: 108, optimized: 135 },
  { month: 'Jul', current: 112, optimized: 152 },
  { month: 'Aug', current: 115, optimized: 168 },
  { month: 'Sep', current: 118, optimized: 185 },
  { month: 'Oct', current: 121, optimized: 198 },
  { month: 'Nov', current: 124, optimized: 215 },
  { month: 'Dec', current: 128, optimized: 230 },
  { month: 'Jan', current: 130, optimized: 248 },
  { month: 'Feb', current: 132, optimized: 262 },
  { month: 'Mar', current: 135, optimized: 280 },
];

export const capitalCards = [
  { title: 'Yard Footprint Optimization', value: '34%', sub: 'Space utilization improvement' },
  { title: 'Working Capital Unlocked', value: '₹2.4 Cr', sub: 'Annual capital freed up' },
  { title: 'Revenue Acceleration', value: '₹8.7 Cr', sub: 'Additional revenue potential / year' },
  { title: 'Payback Period', value: '4.2 Mo', sub: 'Time to full ROI recovery' },
];

export const yards = [
  { name: 'Mumbai Yard A', util: 82, cycle: 11.5, eff: 91, carbon: 18 },
  { name: 'Delhi Yard B', util: 68, cycle: 15.2, eff: 74, carbon: 32 },
  { name: 'Chennai Yard C', util: 76, cycle: 12.8, eff: 85, carbon: 22 },
  { name: 'Gujarat Yard D', util: 71, cycle: 13.5, eff: 79, carbon: 28 },
  { name: 'Assam Yard E', util: 63, cycle: 16.1, eff: 68, carbon: 35 },
];

// ESG
export const esgTrend = [
  { month: 'Jul', carbon: 4850, energy: 3200, score: 62 },
  { month: 'Aug', carbon: 4600, energy: 3050, score: 65 },
  { month: 'Sep', carbon: 4350, energy: 2880, score: 68 },
  { month: 'Oct', carbon: 4100, energy: 2720, score: 71 },
  { month: 'Nov', carbon: 3900, energy: 2580, score: 74 },
  { month: 'Dec', carbon: 3710, energy: 2450, score: 78 },
];

export const compliance = [
  { name: 'ISO 14001', status: 'compliant', score: 94 },
  { name: 'IS 16714', status: 'compliant', score: 88 },
  { name: 'GreenPro', status: 'in-progress', score: 72 },
  { name: 'IGBC', status: 'compliant', score: 85 },
];
