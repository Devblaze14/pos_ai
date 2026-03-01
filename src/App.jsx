import { useState } from 'react';
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Legend, Cell,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
} from 'recharts';
import {
  LayoutDashboard, FlaskConical, TrendingUp, Leaf, Server, Bot,
  Clock, Zap, Gauge, Flame, ShieldCheck, Thermometer, Droplets, Wind,
  MapPin, ArrowUp, ArrowDown, ArrowRight, AlertTriangle, CheckCircle2,
  Loader2, Pause, Maximize2, DollarSign, Rocket, Target, Building2,
  Award, Cloud, Database, Wifi, Shield, Layers, Radio, Monitor, Cpu,
  Globe, Lock, RefreshCcw, Plug, FileJson,
} from 'lucide-react';
import {
  kpis, strengthCurve, demouldTime, climate, moulds,
  simMerged, simCompare, roiData, capitalCards, yards,
  esgTrend, compliance,
} from './data';

/* ────────────────────── Shared Tooltip ────────────────────── */
function Tip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass p-3 shadow-xl text-xs">
      <p className="text-steel-400 mb-1">{label}</p>
      {payload.map((e, i) => (
        <p key={i} className="font-semibold" style={{ color: e.color }}>{e.name}: {e.value}</p>
      ))}
    </div>
  );
}

/* ═══════════════════════════ TABS ═══════════════════════════ */
const tabs = [
  { key: 'dash', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'sim', label: 'Digital Twin', icon: FlaskConical },
  { key: 'cap', label: 'Capital Efficiency', icon: TrendingUp },
  { key: 'esg', label: 'ESG & Sustainability', icon: Leaf },
  { key: 'arch', label: 'Integration Hub', icon: Server },
];

/* ═════════════════════════ APP ═════════════════════════════ */
export default function App() {
  const [tab, setTab] = useState('dash');

  return (
    <div className="min-h-screen bg-navy-900 text-white font-sans">

      {/* ──── Top Bar ──── */}
      <header className="sticky top-0 z-50 h-14 bg-navy-900/85 backdrop-blur-xl border-b border-steel-700/30 flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-accent-dark flex items-center justify-center">
            <Bot size={18} />
          </div>
          <div className="leading-none">
            <span className="text-sm font-bold tracking-tight">POS AI</span>
            <span className="text-[9px] text-steel-400 tracking-widest uppercase ml-2">Precast Operating System</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden md:inline text-[11px] text-steel-400 bg-steel-800/60 px-3 py-1 rounded-full border border-steel-700/40">
            Yard: Mumbai Metro L3 — Segment Factory
          </span>
          <span className="text-[11px] text-steel-400 bg-steel-800/60 px-3 py-1 rounded-full border border-steel-700/40">
            Priya Sharma · Manager
          </span>
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-accent to-accent-dark flex items-center justify-center text-[10px] font-bold">PS</div>
        </div>
      </header>

      {/* ──── Tab Nav ──── */}
      <nav className="sticky top-14 z-40 bg-navy-900/80 backdrop-blur-xl border-b border-steel-700/20 px-6 py-2 flex gap-1 overflow-x-auto">
        {tabs.map(t => (
          <button key={t.key} onClick={() => setTab(t.key)}
            className={`tab-btn flex items-center gap-1.5 whitespace-nowrap ${tab === t.key ? 'active' : ''}`}>
            <t.icon size={15} />{t.label}
          </button>
        ))}
      </nav>

      {/* ──── Content ──── */}
      <main className="max-w-[1400px] mx-auto px-6 py-6">
        {tab === 'dash' && <DashboardTab />}
        {tab === 'sim' && <SimulationTab />}
        {tab === 'cap' && <CapitalTab />}
        {tab === 'esg' && <ESGTab />}
        {tab === 'arch' && <ArchTab />}
      </main>

      {/* ──── Footer ──── */}
      <footer className="text-center py-4 text-[11px] text-steel-500 border-t border-steel-700/20">
        © 2026 POS AI — Precast Operating System · Built for L&T · Prototype Demo v1.0
      </footer>
    </div>
  );
}

/* ══════════════════════ 1. DASHBOARD ══════════════════════ */
function DashboardTab() {
  const kpiIcons = [Clock, Zap, Gauge, Flame, Leaf, ShieldCheck];
  const kpiColors = ['text-info', 'text-accent', 'text-success', 'text-danger', 'text-success', 'text-info'];

  const statusCfg = {
    casting: { cls: 'bg-info/15 text-info border-info/25', Icon: Loader2, bar: '#3b82f6' },
    curing: { cls: 'bg-accent/15 text-accent border-accent/25', Icon: Flame, bar: '#f97316' },
    done: { cls: 'bg-success/15 text-success border-success/25', Icon: CheckCircle2, bar: '#22c55e' },
    idle: { cls: 'bg-steel-700/30 text-steel-400 border-steel-600/25', Icon: Pause, bar: '#4a5168' },
  };
  const riskCls = { none: 'text-success', low: 'text-success', medium: 'text-warning', high: 'text-danger' };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Operations Dashboard</h2>
        <p className="text-sm text-steel-400 mt-0.5">Real-time AI-optimized production overview</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {kpis.map((k, i) => {
          const Icon = kpiIcons[i];
          return (
            <div key={i} className="kpi">
              <div className="flex items-start justify-between mb-2">
                <div className={`w-9 h-9 rounded-lg bg-steel-700/40 flex items-center justify-center ${kpiColors[i]}`}><Icon size={18} /></div>
                <span className="flex items-center gap-0.5 text-[11px] font-semibold text-success bg-success/10 px-1.5 py-0.5 rounded-full">
                  <ArrowUp size={10} />{k.change}
                </span>
              </div>
              <p className="text-xl font-bold">{k.value}<span className="text-xs text-steel-400 ml-1 font-normal">{k.unit}</span></p>
              <p className="text-[11px] text-steel-400 mt-0.5">{k.title}</p>
            </div>
          );
        })}
      </div>

      {/* Strength Chart + Climate */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-base font-semibold">Strength Gain Prediction</h3>
              <p className="text-[11px] text-steel-400">M40 Mix · Steam Curing · Delhi NCR</p>
            </div>
            <div className="flex items-center gap-4 text-[11px] text-steel-400">
              <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-accent rounded"></span>Predicted</span>
              <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-success rounded"></span>Threshold</span>
              <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-info rounded"></span>Demould</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={strengthCurve}>
              <defs>
                <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f97316" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#f97316" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#2d3240" />
              <XAxis dataKey="time" stroke="#6b7280" tick={{ fontSize: 10 }} />
              <YAxis stroke="#6b7280" tick={{ fontSize: 10 }} domain={[0, 100]} />
              <Tooltip content={<Tip />} />
              <ReferenceLine y={70} stroke="#22c55e" strokeDasharray="8 4" strokeWidth={1.5} label={{ value: '70% Threshold', position: 'right', style: { fill: '#22c55e', fontSize: 10 } }} />
              <ReferenceLine x={demouldTime} stroke="#3b82f6" strokeDasharray="6 3" strokeWidth={1.5} label={{ value: `Demould ${demouldTime}h`, position: 'top', style: { fill: '#3b82f6', fontSize: 10 } }} />
              <Area type="monotone" dataKey="strength" stroke="#f97316" strokeWidth={2.5} fill="url(#sg)" name="Strength %" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Climate Widget */}
        <div className="glass p-5 flex flex-col">
          <h3 className="text-base font-semibold mb-4">Climate Conditions</h3>
          <div className="text-center mb-4">
            <span className="text-4xl">{climate.icon}</span>
            <p className="text-lg font-bold mt-1">{climate.name}</p>
            <p className="text-[11px] text-steel-400">{climate.region} · {climate.season}</p>
          </div>
          <div className="space-y-3 flex-1">
            {[
              { Icon: Thermometer, label: 'Temperature', val: `${climate.temp}°C`, cls: 'text-danger' },
              { Icon: Droplets, label: 'Humidity', val: `${climate.humidity}%`, cls: 'text-info' },
              { Icon: Wind, label: 'Wind Speed', val: `${climate.wind} km/h`, cls: 'text-steel-300' },
              { Icon: MapPin, label: 'Region', val: climate.region, cls: 'text-accent' },
            ].map(r => (
              <div key={r.label} className="flex items-center justify-between bg-navy-800/50 rounded-lg px-3 py-2.5">
                <span className="flex items-center gap-2 text-sm text-steel-300"><r.Icon size={16} className={r.cls} />{r.label}</span>
                <span className="font-semibold text-sm">{r.val}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 bg-navy-800/40 rounded-lg p-2.5 border border-steel-700/30">
            <p className="text-[11px] text-steel-400">{climate.desc}</p>
          </div>
        </div>
      </div>

      {/* Production Board */}
      <div className="glass p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-semibold">Production Sequencing Board</h3>
            <p className="text-[11px] text-steel-400">AI-optimized mould allocation & scheduling</p>
          </div>
          <div className="flex items-center gap-3 text-[11px] text-steel-400">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-info"></span>Casting</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-accent"></span>Curing</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-success"></span>Done</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-steel-500"></span>Idle</span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {moulds.map(m => {
            const cfg = statusCfg[m.status];
            return (
              <div key={m.id} className={`p-4 rounded-xl border ${cfg.cls}`}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold tracking-wider">{m.id}</span>
                  <span className={`text-[10px] font-semibold ${riskCls[m.risk]} flex items-center gap-0.5`}>
                    {m.risk === 'high' && <AlertTriangle size={10} />}{m.risk.toUpperCase()}
                  </span>
                </div>
                <p className="text-sm font-semibold mb-1 truncate">{m.el}</p>
                <div className="flex items-center gap-2 mb-2 text-xs">
                  <cfg.Icon size={13} className={m.status === 'casting' ? 'animate-spin' : ''} />
                  <span className="capitalize">{m.status === 'done' ? 'demoulding' : m.status}</span>
                  <span className="ml-auto text-steel-400">{m.time}</span>
                </div>
                <div className="w-full h-1.5 bg-black/20 rounded-full overflow-hidden mb-2">
                  <div className="h-full rounded-full transition-all" style={{ width: `${m.pct}%`, background: cfg.bar }}></div>
                </div>
                <p className="text-[10px] text-steel-400 flex items-center gap-1">
                  <ArrowRight size={9} className="text-accent" />AI Next: <span className="text-white">{m.next}</span>
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════ 2. SIMULATION ══════════════════════ */
function SimulationTab() {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <FlaskConical size={22} className="text-accent" />
          <h2 className="text-2xl font-bold tracking-tight">Digital Twin Simulation</h2>
        </div>
        <p className="text-sm text-steel-400">Current: Steam Curing → Simulated: Natural Curing · Delhi NCR · M40</p>
      </div>

      {/* Compare Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        {simCompare.map((s, i) => {
          const icons = [Clock, TrendingUp, Zap, Leaf, ShieldCheck];
          const Icon = icons[i];
          return (
            <div key={i} className="glass p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-accent/10 text-accent flex items-center justify-center"><Icon size={16} /></div>
                <span className="text-[11px] text-steel-400">{s.label}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 mb-1">
                <div>
                  <p className="text-[9px] text-steel-500 uppercase tracking-wider">Current</p>
                  <p className="text-base font-bold">{s.current}</p>
                </div>
                <div>
                  <p className="text-[9px] text-steel-500 uppercase tracking-wider">Simulated</p>
                  <p className={`text-base font-bold ${s.good ? 'text-success' : 'text-danger'}`}>{s.sim}</p>
                </div>
              </div>
              <p className={`text-xs font-semibold flex items-center gap-0.5 ${s.good ? 'text-success' : 'text-danger'}`}>
                {s.good ? <ArrowDown size={11} /> : <ArrowUp size={11} />}{s.delta}
              </p>
            </div>
          );
        })}
      </div>

      {/* Curve Comparison */}
      <div className="glass p-5">
        <h3 className="text-base font-semibold mb-1">Strength Curve Comparison</h3>
        <p className="text-[11px] text-steel-400 mb-4">Steam Curing (Current) vs Natural Curing (Simulated)</p>
        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={simMerged}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2d3240" />
            <XAxis dataKey="time" stroke="#6b7280" tick={{ fontSize: 10 }} label={{ value: 'Time (hours)', position: 'insideBottomRight', offset: -5, style: { fill: '#6b7280', fontSize: 10 } }} />
            <YAxis stroke="#6b7280" tick={{ fontSize: 10 }} domain={[0, 100]} />
            <Tooltip content={<Tip />} />
            <ReferenceLine y={70} stroke="#22c55e" strokeDasharray="8 4" strokeWidth={1.5} />
            <Line type="monotone" dataKey="current" stroke="#6b7280" strokeWidth={2} dot={false} name="Current (Steam)" strokeDasharray="6 3" />
            <Line type="monotone" dataKey="simulated" stroke="#f97316" strokeWidth={2.5} dot={false} name="Simulated (Natural)" />
            <Legend iconType="line" wrapperStyle={{ fontSize: 11, color: '#9ca3af' }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Simulation Summary */}
      <div className="glass p-5">
        <h3 className="text-base font-semibold mb-3">Simulation Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-navy-800/50 rounded-xl p-4 border border-steel-700/30">
            <p className="text-[11px] text-steel-400 mb-1">Production Impact</p>
            <p className="text-lg font-bold">+0.5 units/day</p>
            <p className="text-[11px] text-steel-400 mt-0.5">5.5h longer cycle time (natural curing)</p>
          </div>
          <div className="bg-navy-800/50 rounded-xl p-4 border border-steel-700/30">
            <p className="text-[11px] text-steel-400 mb-1">Energy Savings</p>
            <p className="text-lg font-bold text-success">−₹5,960 / day</p>
            <p className="text-[11px] text-steel-400 mt-0.5">Saving ₹1,78,800 / month</p>
          </div>
          <div className="bg-navy-800/50 rounded-xl p-4 border border-steel-700/30">
            <p className="text-[11px] text-steel-400 mb-1">Sustainability</p>
            <p className="text-lg font-bold text-success">−11.4 tonnes CO₂</p>
            <p className="text-[11px] text-steel-400 mt-0.5">Risk confidence: <span className="text-white font-medium">72%</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════ 3. CAPITAL EFFICIENCY ══════════════════════ */
function CapitalTab() {
  const radarData = yards.map(y => ({
    yard: y.name.replace(' Yard ', ' '),
    Utilization: y.util,
    Efficiency: y.eff,
  }));

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-1"><TrendingUp size={22} className="text-accent" />
          <h2 className="text-2xl font-bold tracking-tight">Capital Efficiency</h2>
        </div>
        <p className="text-sm text-steel-400">Financial impact analysis & multi-yard benchmarking</p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {capitalCards.map((c, i) => {
          const icons = [Maximize2, DollarSign, Rocket, Target];
          const Icon = icons[i];
          return (
            <div key={i} className="glass p-5 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent via-accent-light to-transparent"></div>
              <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-3"><Icon size={20} /></div>
              <p className="text-2xl font-bold tracking-tight mb-0.5">{c.value}</p>
              <p className="text-sm font-medium">{c.title}</p>
              <p className="text-[11px] text-steel-400">{c.sub}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* ROI Chart */}
        <div className="glass p-5">
          <h3 className="text-base font-semibold mb-1">12-Month ROI Forecast</h3>
          <p className="text-[11px] text-steel-400 mb-4">Indexed comparison (base = 100)</p>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={roiData}>
              <defs>
                <linearGradient id="rg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f97316" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#f97316" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#2d3240" />
              <XAxis dataKey="month" stroke="#6b7280" tick={{ fontSize: 10 }} />
              <YAxis stroke="#6b7280" tick={{ fontSize: 10 }} />
              <Tooltip content={<Tip />} />
              <Area type="monotone" dataKey="current" stroke="#6b7280" strokeWidth={2} fill="transparent" name="Current" strokeDasharray="6 3" />
              <Area type="monotone" dataKey="optimized" stroke="#f97316" strokeWidth={2.5} fill="url(#rg)" name="AI Optimized" />
              <Legend iconType="line" wrapperStyle={{ fontSize: 11, color: '#9ca3af' }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Radar */}
        <div className="glass p-5">
          <h3 className="text-base font-semibold mb-1">Multi-Yard Benchmarking</h3>
          <p className="text-[11px] text-steel-400 mb-4">Comparative performance across yards</p>
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#2d3240" />
              <PolarAngleAxis dataKey="yard" tick={{ fontSize: 9, fill: '#9ca3af' }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 8, fill: '#6b7280' }} />
              <Radar name="Utilization" dataKey="Utilization" stroke="#f97316" fill="#f97316" fillOpacity={0.15} strokeWidth={2} />
              <Radar name="Efficiency" dataKey="Efficiency" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.1} strokeWidth={2} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 10, color: '#9ca3af' }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Yard Table */}
      <div className="glass p-5">
        <div className="flex items-center gap-2 mb-3"><Building2 size={16} className="text-accent" />
          <h3 className="text-base font-semibold">Yard Performance Matrix</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-steel-700/50">
                {['Yard', 'Utilization', 'Cycle Time', 'Efficiency', 'Carbon (t)', 'Status'].map(h => (
                  <th key={h} className="text-left py-2.5 px-3 text-steel-400 font-medium text-xs">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {yards.map(y => (
                <tr key={y.name} className="border-b border-steel-700/20 hover:bg-steel-800/20">
                  <td className="py-2.5 px-3 font-medium">{y.name}</td>
                  <td className="py-2.5 px-3">
                    <div className="flex items-center gap-2">
                      <div className="w-14 h-1.5 bg-steel-700 rounded-full overflow-hidden">
                        <div className="h-full rounded-full bg-accent" style={{ width: `${y.util}%` }}></div>
                      </div>
                      {y.util}%
                    </div>
                  </td>
                  <td className="py-2.5 px-3">{y.cycle}h</td>
                  <td className="py-2.5 px-3">
                    <span className={`px-2 py-0.5 rounded text-xs font-semibold ${y.eff >= 85 ? 'bg-success/15 text-success' : y.eff >= 75 ? 'bg-warning/15 text-warning' : 'bg-danger/15 text-danger'}`}>{y.eff}%</span>
                  </td>
                  <td className="py-2.5 px-3">{y.carbon}</td>
                  <td className="py-2.5 px-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${y.eff >= 85 ? 'bg-success/10 text-success border-success/20' : y.eff >= 75 ? 'bg-warning/10 text-warning border-warning/20' : 'bg-danger/10 text-danger border-danger/20'}`}>
                      {y.eff >= 85 ? 'Optimal' : y.eff >= 75 ? 'Review' : 'Action'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════ 4. ESG ══════════════════════ */
function ESGTab() {
  const carbonBar = [
    { name: 'Before', value: 4850 },
    { name: 'After AI', value: 3710 },
    { name: 'Saved', value: 1140 },
  ];
  const barColors = ['#ef4444', '#f97316', '#22c55e'];

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-1"><Leaf size={22} className="text-success" />
          <h2 className="text-2xl font-bold tracking-tight">ESG & Sustainability</h2>
        </div>
        <p className="text-sm text-steel-400">Environmental impact tracking & green compliance</p>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Carbon */}
        <div className="glass p-5 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-success via-success/60 to-transparent"></div>
          <div className="w-9 h-9 rounded-lg bg-danger/10 text-danger flex items-center justify-center mb-3"><Flame size={20} /></div>
          <p className="text-[11px] text-steel-400 mb-2 font-medium">Carbon Emissions (t CO₂/yr)</p>
          <div className="flex items-end gap-4 mb-2">
            <div><p className="text-[9px] text-steel-500 uppercase">Before</p><p className="text-base font-bold text-steel-400 line-through">4,850 t</p></div>
            <div><p className="text-[9px] text-accent uppercase">After AI</p><p className="text-xl font-bold">3,710 t</p></div>
          </div>
          <p className="text-xs text-success font-semibold flex items-center gap-1"><ArrowDown size={12} />23.5% reduction</p>
        </div>

        {/* Energy */}
        <div className="glass p-5 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-success via-success/60 to-transparent"></div>
          <div className="w-9 h-9 rounded-lg bg-info/10 text-info flex items-center justify-center mb-3"><Droplets size={20} /></div>
          <p className="text-[11px] text-steel-400 mb-2 font-medium">Steam Energy Consumption</p>
          <div className="flex items-end gap-4 mb-2">
            <div><p className="text-[9px] text-steel-500 uppercase">Before</p><p className="text-base font-bold text-steel-400 line-through">3,200 kWh/d</p></div>
            <div><p className="text-[9px] text-accent uppercase">After AI</p><p className="text-xl font-bold">2,450 kWh/d</p></div>
          </div>
          <p className="text-xs text-success font-semibold flex items-center gap-1"><ArrowDown size={12} />23.4% reduction</p>
        </div>

        {/* Green Score */}
        <div className="glass p-5 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-success via-success/60 to-transparent"></div>
          <div className="w-9 h-9 rounded-lg bg-success/10 text-success flex items-center justify-center mb-3"><Award size={20} /></div>
          <p className="text-[11px] text-steel-400 mb-2 font-medium">Green Compliance Score</p>
          <div className="flex items-center gap-4">
            <div className="relative w-20 h-20">
              <svg className="w-20 h-20 -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" fill="none" stroke="#2d3240" strokeWidth="8" />
                <circle cx="50" cy="50" r="42" fill="none" stroke="#22c55e" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${78 * 2.64} 264`} />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center"><span className="text-xl font-bold">78</span></div>
            </div>
            <div><p className="text-sm text-steel-300">Out of 100</p><p className="text-xs text-success mt-0.5">+16 pts from baseline</p></div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass p-5">
          <h3 className="text-base font-semibold mb-1">Sustainability Trend</h3>
          <p className="text-[11px] text-steel-400 mb-4">6-month environmental performance</p>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={esgTrend}>
              <defs>
                <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ef4444" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#2d3240" />
              <XAxis dataKey="month" stroke="#6b7280" tick={{ fontSize: 10 }} />
              <YAxis stroke="#6b7280" tick={{ fontSize: 10 }} />
              <Tooltip content={<Tip />} />
              <Area type="monotone" dataKey="carbon" stroke="#ef4444" strokeWidth={2} fill="url(#cg)" name="Carbon (t)" />
              <Area type="monotone" dataKey="energy" stroke="#3b82f6" strokeWidth={2} fill="transparent" name="Energy (kWh)" strokeDasharray="4 2" />
              <Legend iconType="line" wrapperStyle={{ fontSize: 10, color: '#9ca3af' }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="glass p-5">
          <h3 className="text-base font-semibold mb-1">Carbon Emission Breakdown</h3>
          <p className="text-[11px] text-steel-400 mb-4">Before vs After AI Optimization</p>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={carbonBar}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2d3240" />
              <XAxis dataKey="name" stroke="#6b7280" tick={{ fontSize: 10 }} />
              <YAxis stroke="#6b7280" tick={{ fontSize: 10 }} />
              <Tooltip content={<Tip />} />
              <Bar dataKey="value" radius={[6, 6, 0, 0]} name="Tonnes CO₂">
                {carbonBar.map((_, i) => <Cell key={i} fill={barColors[i]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Compliance */}
      <div className="glass p-5">
        <div className="flex items-center gap-2 mb-3"><Award size={16} className="text-accent" /><h3 className="text-base font-semibold">Compliance & Certifications</h3></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {compliance.map(c => {
            const ok = c.status === 'compliant';
            return (
              <div key={c.name} className="bg-navy-800/50 rounded-xl p-3.5 border border-steel-700/30 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${ok ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}`}>
                    {ok ? <CheckCircle2 size={16} /> : <Clock size={16} />}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{c.name}</p>
                    <p className={`text-[10px] ${ok ? 'text-success' : 'text-warning'}`}>{ok ? 'Compliant' : 'In Progress'}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold">{c.score}%</p>
                  <div className="w-16 h-1.5 bg-steel-700 rounded-full overflow-hidden mt-0.5">
                    <div className={`h-full rounded-full ${c.score >= 80 ? 'bg-success' : 'bg-warning'}`} style={{ width: `${c.score}%` }}></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════ 5. ARCHITECTURE ══════════════════════ */
function ArchBlock({ icon: Icon, label, sub, color }) {
  const cls = { accent: 'bg-accent/10 text-accent', info: 'bg-info/10 text-info', success: 'bg-success/10 text-success' };
  return (
    <div className="flex items-center gap-3 bg-navy-800/50 rounded-xl px-3.5 py-2.5 border border-steel-700/30">
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${cls[color] || cls.accent}`}><Icon size={16} /></div>
      <div><p className="text-xs font-semibold">{label}</p>{sub && <p className="text-[9px] text-steel-400">{sub}</p>}</div>
    </div>
  );
}

function IntCard({ icon: Icon, title, desc, status, tags }) {
  const st = { ready: 'text-success bg-success/10', placeholder: 'text-warning bg-warning/10', planned: 'text-info bg-info/10' };
  return (
    <div className="glass p-4 hover:border-accent/20 transition-all">
      <div className="flex items-start justify-between mb-2">
        <div className="w-9 h-9 rounded-lg bg-accent/10 text-accent flex items-center justify-center"><Icon size={18} /></div>
        <span className={`text-[9px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider ${st[status]}`}>{status}</span>
      </div>
      <h4 className="text-sm font-semibold mb-1">{title}</h4>
      <p className="text-[11px] text-steel-400 mb-2 leading-relaxed">{desc}</p>
      <div className="flex flex-wrap gap-1">
        {tags.map(t => <span key={t} className="text-[9px] px-1.5 py-0.5 rounded bg-steel-700/50 text-steel-300 border border-steel-600/30">{t}</span>)}
      </div>
    </div>
  );
}

function ArchTab() {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-1"><Server size={22} className="text-accent" />
          <h2 className="text-2xl font-bold tracking-tight">Integration Hub</h2>
        </div>
        <p className="text-sm text-steel-400">Cloud deployment architecture & system integration endpoints</p>
      </div>

      {/* Architecture Diagram */}
      <div className="glass p-5">
        <h3 className="text-base font-semibold mb-4">Cloud Deployment Architecture</h3>
        <div className="space-y-3">
          <p className="text-[9px] text-steel-500 uppercase tracking-widest font-semibold">Edge Layer — Precast Yard</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            <ArchBlock icon={Radio} label="IoT Sensors" sub="Temp, Humidity, Vibration" color="accent" />
            <ArchBlock icon={Wifi} label="Gateway Hub" sub="MQTT / Edge Compute" color="accent" />
            <ArchBlock icon={Monitor} label="HMI Displays" sub="Yard Floor Dashboards" color="accent" />
            <ArchBlock icon={Cpu} label="PLC Controllers" sub="Mould & Steam Control" color="accent" />
          </div>
          <div className="flex justify-center text-steel-500 text-[10px] flex-col items-center"><ArrowDown size={16} /><span>Secure TLS / MQTT</span></div>
          <p className="text-[9px] text-steel-500 uppercase tracking-widest font-semibold">Platform Layer — Cloud</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            <ArchBlock icon={Cloud} label="Azure / AWS" sub="Cloud Infrastructure" color="info" />
            <ArchBlock icon={Database} label="TimescaleDB" sub="Time-Series Data Store" color="info" />
            <ArchBlock icon={Layers} label="AI Engine" sub="Prediction & Optimization" color="info" />
            <ArchBlock icon={Shield} label="Auth Service" sub="OAuth 2.0 / RBAC" color="info" />
          </div>
          <div className="flex justify-center text-steel-500 text-[10px] flex-col items-center"><ArrowDown size={16} /><span>REST API / GraphQL</span></div>
          <p className="text-[9px] text-steel-500 uppercase tracking-widest font-semibold">Application Layer — Users</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            <ArchBlock icon={Globe} label="Web Dashboard" sub="React / POS AI Console" color="success" />
            <ArchBlock icon={Monitor} label="Mobile App" sub="React Native (Planned)" color="success" />
            <ArchBlock icon={FileJson} label="API Gateway" sub="External Integrations" color="success" />
            <ArchBlock icon={Lock} label="SSO Portal" sub="Enterprise SSO / LDAP" color="success" />
          </div>
        </div>
      </div>

      {/* Integrations */}
      <div>
        <h3 className="text-base font-semibold mb-3">Integration Endpoints</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          <IntCard icon={Database} title="ERP Integration" desc="Connect with SAP, Oracle, or custom ERP for production planning & financials." status="placeholder" tags={['SAP S/4HANA', 'REST API', 'Webhooks']} />
          <IntCard icon={Radio} title="IoT Sensor Gateway" desc="Real-time ingestion from temperature, humidity, vibration sensors across the yard." status="placeholder" tags={['MQTT', 'Modbus', 'OPC-UA']} />
          <IntCard icon={Layers} title="BIM / Digital Twin" desc="Bi-directional sync with BIM models for element-level tracking." status="planned" tags={['IFC', 'Autodesk Forge', 'glTF']} />
          <IntCard icon={RefreshCcw} title="SCADA / PLC" desc="Direct control for steam boilers, curing chambers, and mould handling." status="planned" tags={['OPC-UA', 'Modbus TCP', 'Siemens S7']} />
          <IntCard icon={Globe} title="Weather API" desc="Automated climate data for real-time strength prediction & risk scoring." status="ready" tags={['OpenWeather', 'IMD', 'Auto-refresh']} />
          <IntCard icon={Plug} title="Reporting & BI" desc="Export to Power BI, Tableau, or generate automated PDF/Excel reports." status="ready" tags={['Power BI', 'Tableau', 'PDF']} />
        </div>
      </div>

      {/* API Preview */}
      <div className="glass p-5">
        <h3 className="text-base font-semibold mb-2">Sample API Specification</h3>
        <div className="bg-navy-900 rounded-xl p-4 font-mono text-xs border border-steel-700/30 space-y-2 text-steel-300 overflow-x-auto">
          <div><span className="text-success font-semibold">GET</span><span className="text-white ml-3">/api/v1/predictions/strength</span><span className="text-steel-500 ml-3">— Strength prediction curve</span></div>
          <div><span className="text-info font-semibold">POST</span><span className="text-white ml-3">/api/v1/simulation/run</span><span className="text-steel-500 ml-3">— Execute simulation</span></div>
          <div><span className="text-success font-semibold">GET</span><span className="text-white ml-3">/api/v1/moulds/status</span><span className="text-steel-500 ml-3">— Mould slot statuses</span></div>
          <div><span className="text-warning font-semibold">PUT</span><span className="text-white ml-3">/api/v1/iot/sensors/{'{id}'}/data</span><span className="text-steel-500 ml-3">— Push sensor reading</span></div>
          <div><span className="text-info font-semibold">POST</span><span className="text-white ml-3">/api/v1/reports/export</span><span className="text-steel-500 ml-3">— Generate report</span></div>
          <div><span className="text-success font-semibold">GET</span><span className="text-white ml-3">/api/v1/esg/metrics</span><span className="text-steel-500 ml-3">— ESG data</span></div>
        </div>
      </div>

      {/* Footer note */}
      <div className="glass p-4 border-l-4 border-accent">
        <div className="flex items-start gap-3">
          <Cloud size={18} className="text-accent mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-semibold mb-0.5">Deployment Ready</p>
            <p className="text-[11px] text-steel-400 leading-relaxed">
              POS AI is designed for containerized deployment (Docker + K8s) on any major cloud provider.
              Multi-tenant support for managing multiple yards from a single instance. Prototype to production in 4–6 weeks.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
