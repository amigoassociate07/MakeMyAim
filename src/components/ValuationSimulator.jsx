import React, { useState } from 'react';
import { 
  Calculator, 
  Sparkles, 
  TrendingUp, 
  Clock, 
  ArrowRight,
  Award
} from 'lucide-react';

// Progressive step scale from ₹1,00,000 (0.01 Cr) up to ₹1.50 Crores, with ₹50 Lakhs at exact midpoint (index 14/28)
const INR_RAISE_STEPS = [
  0.01, 0.02, 0.03, 0.04, 0.05, 0.06, 0.07, 0.08, 0.09, 0.1,
  0.15, 0.2, 0.25, 0.35, 0.5,
  0.6, 0.7, 0.75, 0.8, 0.9, 1,
  1.05, 1.1, 1.15, 1.2, 1.25, 1.3, 1.4, 1.5
];

// Progressive monthly burn scale from ₹10,000 (0.1 Lakhs) up to ₹15 Lakhs, with ₹4 Lakhs at exact midpoint (index 10/20)
const INR_BURN_STEPS = [
  0.1, 0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3,
  4,
  5, 6, 7, 8, 9, 10, 11, 12, 13.5, 15
];

function formatINRRaise(crores) {
  if (crores < 1) {
    const lakhs = Math.round(crores * 100);
    if (lakhs === 1) return '₹1,00,000 (₹1 Lakh)';
    return `₹${lakhs} Lakhs`;
  }
  return `₹${crores.toFixed(2)} ${crores === 1 ? 'Crore' : 'Crores'}`;
}

function formatINRCompact(crores) {
  if (crores < 0.01) {
    return `₹${Math.round(crores * 100000).toLocaleString('en-IN')}`;
  }
  if (crores < 1) {
    const lakhs = Number((crores * 100).toFixed(2));
    return `₹${lakhs} ${lakhs === 1 ? 'Lakh' : 'Lakhs'}`;
  }
  return `₹${crores.toFixed(2)} Cr`;
}

function formatINRBurn(lakhs) {
  if (lakhs < 1) {
    return `₹${Math.round(lakhs * 100000).toLocaleString('en-IN')} / mo`;
  }
  if (lakhs === 1) return '₹1 Lakh / mo';
  return `₹${lakhs} Lakhs / mo`;
}

function formatUSDCompact(thousands) {
  if (thousands >= 1000) {
    return `$${(thousands / 1000).toFixed(2)}M`;
  }
  return `$${Math.round(thousands)}K`;
}

export default function ValuationSimulator({ onOpenPitchWithData }) {
  const [currency, setCurrency] = useState('INR'); // 'INR' (₹ Lakhs/Cr) or 'USD' ($K)
  const [stage, setStage] = useState('Seed Stage');
  const [sector, setSector] = useState('tech');
  const [raiseAmountINR, setRaiseAmountINR] = useState(0.25); // in ₹ Crores (₹1,00,000 to ₹1.50 Cr)
  const [targetDilution, setTargetDilution] = useState(15); // in %
  const [monthlyBurnINR, setMonthlyBurnINR] = useState(1.5); // in ₹ Lakhs / month

  // USD equivalents when currency is USD (in $K, up to $180K ≈ ₹1.5 Cr)
  const [raiseAmountUSD, setRaiseAmountUSD] = useState(30); // in $K
  const [monthlyBurnUSD, setMonthlyBurnUSD] = useState(2); // in $K / month

  const raiseINRIndex = Math.max(0, INR_RAISE_STEPS.indexOf(raiseAmountINR));
  const burnINRIndex = Math.max(0, INR_BURN_STEPS.indexOf(monthlyBurnINR));

  // Calculations
  const isINR = currency === 'INR';
  const raise = isINR ? raiseAmountINR : raiseAmountUSD;
  const impliedPostMoney = raise / (targetDilution / 100);
  const impliedPreMoney = impliedPostMoney - raise;
  
  // Runway calculation
  const rawRunway = isINR 
    ? (raiseAmountINR * 100) / (monthlyBurnINR || 0.1) // 1 Cr = 100 Lakhs
    : raiseAmountUSD / (monthlyBurnUSD || 1);
  const runwayMonths = Math.round(rawRunway);
  const runwayLabel = rawRunway < 1
    ? '< 1 Month'
    : `${runwayMonths} ${runwayMonths === 1 ? 'Month' : 'Months'}`;

  const checkType = isINR
    ? (raiseAmountINR <= 0.25 ? 'Day-Zero Seed + CFO' : raiseAmountINR <= 0.75 ? 'Direct Conviction Check' : 'Lead Seed + CFO')
    : (raiseAmountUSD <= 30 ? 'Day-Zero Seed + CFO' : 'Direct Conviction Check');

  let fitScore = 96;
  const partner = "Mr. Ganpat Rao Jadhav (Founder • 40+ Yrs Exp.)";
  let sectorNote = "Focus: Tech, AI, Software & Scalable Digital Platforms";

  if (sector === 'consumer') {
    fitScore = 95;
    sectorNote = "Focus: Consumer Brands, D2C, Packaged Goods & Retail";
  } else if (sector === 'agri') {
    fitScore = 97;
    sectorNote = "Focus: AgriTech, Rural Supply Chains & Bharat Markets";
  } else if (sector === 'mfg') {
    fitScore = 94;
    sectorNote = "Focus: Precision MSMEs, Manufacturing, EV & Hardware";
  } else if (sector === 'health') {
    fitScore = 93;
    sectorNote = "Focus: Affordable Healthcare, Education & Essential Services";
  }

  const handleApply = () => {
    onOpenPitchWithData({
      stage,
      sector,
      raiseAmount: isINR ? formatINRRaise(raiseAmountINR) : `$${raiseAmountUSD}K`,
      preMoney: isINR ? formatINRCompact(impliedPreMoney) : formatUSDCompact(impliedPreMoney),
      runway: runwayLabel
    });
  };

  return (
    <section id="simulator" className="py-24 relative border-t border-slate-800/80 overflow-hidden">
      {/* Ambient background glow */}
      <div className="ambient-glow-gold w-[550px] h-[550px] top-1/4 -left-36 opacity-25"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-gold-400 uppercase mb-3">
            <span className="w-2 h-2 rounded-full bg-gold-400"></span>
            Indian Founder Toolkit
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif text-white tracking-tight mb-4">
            Founder Round & <span className="italic text-gold-gradient">Valuation Model.</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-light">
            Plan your raise from <strong className="text-white">₹1,00,000</strong> to <strong className="text-white">₹1.5 Crores</strong> (or <strong className="text-white">$ USD</strong>). Model equity dilution, calculate capital runway, and review your fit with MakeMyAim criteria.
          </p>
        </div>

        {/* Main Simulator Card */}
        <div className="glass-panel rounded-3xl border border-white/[0.08] p-6 sm:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Input Controls (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Currency Toggle */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 pb-4 border-b border-slate-800">
                <span className="text-xs font-mono uppercase text-slate-400">Denomination:</span>
                <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900 border border-slate-800 w-full sm:w-auto justify-between sm:justify-start">
                  <button
                    onClick={() => setCurrency('INR')}
                    className={`flex-1 sm:flex-initial px-3 py-1 rounded-lg text-xs font-bold transition-all text-center ${
                      currency === 'INR'
                        ? 'btn-gold shadow-sm'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    ₹ INR (Lakhs / Crores)
                  </button>
                  <button
                    onClick={() => setCurrency('USD')}
                    className={`flex-1 sm:flex-initial px-3 py-1 rounded-lg text-xs font-bold transition-all text-center ${
                      currency === 'USD'
                        ? 'btn-gold shadow-sm'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    $ USD (Thousands)
                  </button>
                </div>
              </div>

              {/* Round Stage Selector */}
              <div>
                <label className="text-xs font-mono uppercase text-slate-400 block mb-2">
                  1. Funding Round Stage:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { key: 'Idea & Prototype', inr: 0.01, usd: 5, dil: 12, burnInr: 0.25, burnUsd: 1 },
                    { key: 'Seed Stage', inr: 0.25, usd: 30, dil: 15, burnInr: 1.5, burnUsd: 2 },
                    { key: 'Early Revenue', inr: 0.75, usd: 90, dil: 16, burnInr: 4, burnUsd: 5 },
                    { key: 'Growth & Scale', inr: 1.5, usd: 180, dil: 18, burnInr: 8, burnUsd: 10 },
                  ].map((s) => (
                    <button
                      key={s.key}
                      onClick={() => {
                        setStage(s.key);
                        setRaiseAmountINR(s.inr);
                        setRaiseAmountUSD(s.usd);
                        setTargetDilution(s.dil);
                        setMonthlyBurnINR(s.burnInr);
                        setMonthlyBurnUSD(s.burnUsd);
                      }}
                      className={`py-2.5 px-2 text-center rounded-xl text-xs font-bold transition-all ${
                        stage === s.key
                          ? 'btn-gold shadow-gold-glow'
                          : 'bg-slate-900/80 text-slate-300 border border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {s.key}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sector selector */}
              <div>
                <label className="text-xs font-mono uppercase text-slate-400 block mb-2">
                  2. Business Category / Industry:
                </label>
                <select
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-gold-400"
                >
                  <option value="tech">Tech, Software, AI & Mobile Apps</option>
                  <option value="consumer">Consumer Brand, Food, Lifestyle & D2C</option>
                  <option value="agri">AgriTech, Dairy, Farming & Rural Bharat</option>
                  <option value="mfg">Manufacturing, EV Mobility & MSME Hardware</option>
                  <option value="health">Healthcare Clinics, Pharma & Diagnostics</option>
                </select>
              </div>

              {/* Slider 1: Target Raise */}
              <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-medium text-slate-300">Target Raise Amount:</span>
                  <span className="text-base font-extrabold text-gold-400 font-mono">
                    {isINR ? formatINRRaise(raiseAmountINR) : `$${raiseAmountUSD}K`}
                  </span>
                </div>
                {isINR ? (
                  <input
                    type="range"
                    min={0}
                    max={INR_RAISE_STEPS.length - 1}
                    step={1}
                    value={raiseINRIndex}
                    onChange={(e) => setRaiseAmountINR(INR_RAISE_STEPS[parseInt(e.target.value, 10)])}
                    className="w-full accent-amber-400 h-2 bg-slate-800 rounded-lg cursor-pointer"
                  />
                ) : (
                  <input
                    type="range"
                    min="5"
                    max="180"
                    step="5"
                    value={raiseAmountUSD}
                    onChange={(e) => setRaiseAmountUSD(parseInt(e.target.value, 10))}
                    className="w-full accent-amber-400 h-2 bg-slate-800 rounded-lg cursor-pointer"
                  />
                )}
                <div className="grid grid-cols-3 text-[10px] text-slate-500 mt-1.5 font-mono">
                  <span className="text-left">{isINR ? '₹1,00,000 (Idea / MVP)' : '$5K'}</span>
                  <span className="text-center">{isINR ? '₹50 Lakhs' : '$90K'}</span>
                  <span className="text-right">{isINR ? '₹1.5 Crores' : '$180K'}</span>
                </div>
              </div>

              {/* Slider 2: Target Dilution */}
              <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-medium text-slate-300">Target Round Dilution:</span>
                  <span className="text-base font-extrabold text-white font-mono">{targetDilution}%</span>
                </div>
                <input
                  type="range"
                  min="8"
                  max="28"
                  step="1"
                  value={targetDilution}
                  onChange={(e) => setTargetDilution(parseInt(e.target.value, 10))}
                  className="w-full accent-amber-400 h-2 bg-slate-800 rounded-lg cursor-pointer"
                />
                <div className="grid grid-cols-3 text-[10px] text-slate-500 mt-1.5 font-mono">
                  <span className="text-left">8% (Founder Friendly)</span>
                  <span className="text-center">18% (Market Standard)</span>
                  <span className="text-right">28% (Growth Round)</span>
                </div>
              </div>

              {/* Slider 3: Projected Monthly Burn */}
              <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-medium text-slate-300">Projected Post-Round Monthly Burn:</span>
                  <span className="text-base font-extrabold text-slate-300 font-mono">
                    {isINR ? formatINRBurn(monthlyBurnINR) : `$${monthlyBurnUSD}K / mo`}
                  </span>
                </div>
                {isINR ? (
                  <input
                    type="range"
                    min={0}
                    max={INR_BURN_STEPS.length - 1}
                    step={1}
                    value={burnINRIndex}
                    onChange={(e) => setMonthlyBurnINR(INR_BURN_STEPS[parseInt(e.target.value, 10)])}
                    className="w-full accent-amber-400 h-2 bg-slate-800 rounded-lg cursor-pointer"
                  />
                ) : (
                  <input
                    type="range"
                    min="1"
                    max="21"
                    step="1"
                    value={monthlyBurnUSD}
                    onChange={(e) => setMonthlyBurnUSD(parseInt(e.target.value, 10))}
                    className="w-full accent-amber-400 h-2 bg-slate-800 rounded-lg cursor-pointer"
                  />
                )}
                <div className="grid grid-cols-3 text-[10px] text-slate-500 mt-1.5 font-mono">
                  <span className="text-left">{isINR ? '₹10,000' : '$1K'}</span>
                  <span className="text-center">{isINR ? '₹4 Lakhs' : '$11K'}</span>
                  <span className="text-right">{isINR ? '₹15 Lakhs' : '$21K'}</span>
                </div>
              </div>

            </div>

            {/* Live Outputs & Fit Card (5 cols) */}
            <div className="lg:col-span-5 bg-gradient-to-b from-navy-900 to-navy-950 border border-gold-500/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-navy-depth">
              
              <div className="flex items-center justify-between pb-4 border-b border-navy-700/80">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-gold-400" />
                  <span className="text-xs font-mono uppercase text-gold-300">MakeMyAim Investment Fit</span>
                </div>
                <div className="px-2.5 py-1 rounded-full bg-gold-500/20 border border-gold-400/50 text-gold-300 text-xs font-bold font-mono">
                  {fitScore}% Alignment
                </div>
              </div>

              {/* Financial Metrics Box */}
              <div className="space-y-3.5">
                
                <div className="p-3.5 rounded-xl bg-navy-950/90 border border-gold-500/15 flex justify-between items-center">
                  <div>
                    <div className="text-[10px] font-mono uppercase text-slate-400">Implied Pre-Money</div>
                    <div className="text-lg font-bold text-white font-mono">
                      {isINR ? formatINRCompact(impliedPreMoney) : formatUSDCompact(impliedPreMoney)}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] font-mono uppercase text-slate-400">Implied Post-Money</div>
                    <div className="text-lg font-bold text-gold-400 font-mono">
                      {isINR ? formatINRCompact(impliedPostMoney) : formatUSDCompact(impliedPostMoney)}
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-navy-950/90 border border-gold-500/15 flex justify-between items-center">
                  <div>
                    <div className="text-[10px] font-mono uppercase text-slate-400">Capital Runway</div>
                    <div className="text-base font-bold text-white font-mono flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-gold-400" />
                      {runwayLabel}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] font-mono uppercase text-slate-400">Support Structure</div>
                    <div className="text-xs font-semibold text-gold-300 mt-1">{checkType}</div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-gold-500/10 border border-gold-500/25">
                  <div className="text-[10px] font-mono uppercase text-gold-400 mb-1">Direct Review & CFO Guidance:</div>
                  <div className="text-xs font-semibold text-white">{partner}</div>
                  <div className="text-[11px] text-slate-300 mt-0.5">{sectorNote}</div>
                </div>

              </div>

              {/* Action Button */}
              <button
                onClick={handleApply}
                className="btn-gold w-full py-4 rounded-xl text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2 group"
              >
                <span>Pitch MakeMyAim with this Model</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <p className="text-[10px] text-slate-500 text-center font-mono">
                *Simulated figures based on standard early-stage venture benchmarks. No binding commitment implied.
              </p>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
