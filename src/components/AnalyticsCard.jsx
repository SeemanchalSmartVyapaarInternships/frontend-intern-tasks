import React, { useState } from 'react';
import { TrendingUp, Users, Calendar, ArrowUpRight } from 'lucide-react';

const MOCK_DATA = {
  '24h': {
    labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
    values: [120, 280, 420, 310, 680, 520],
    total: '2,332',
    change: '+12.4%',
    metricName: 'Active Users',
  },
  '7d': {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    values: [1200, 1600, 1400, 2100, 2800, 1900, 2400],
    total: '13,400',
    change: '+8.2%',
    metricName: 'Unique Visitors',
  },
  '30d': {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    values: [5400, 6800, 7200, 9500],
    total: '28,900',
    change: '+15.7%',
    metricName: 'Page Views',
  },
};

export default function AnalyticsCard() {
  const [timeframe, setTimeframe] = useState('7d');
  const [hoveredPoint, setHoveredPoint] = useState(null);

  const data = MOCK_DATA[timeframe];
  const maxVal = Math.max(...data.values);
  const minVal = Math.min(...data.values);
  
  // Calculate SVG dimensions
  const width = 500;
  const height = 180;
  const paddingX = 40;
  const paddingY = 20;
  
  // Map points to SVG coordinates
  const points = data.values.map((val, idx) => {
    const x = paddingX + (idx / (data.values.length - 1)) * (width - 2 * paddingX);
    // Invert Y because SVG coordinates start from top
    const y = height - paddingY - ((val - minVal * 0.8) / (maxVal - minVal * 0.8)) * (height - 2 * paddingY);
    return { x, y, value: val, label: data.labels[idx] };
  });

  // Generate SVG Path for Area Chart
  const pathD = points.reduce((acc, pt, idx) => {
    return acc + `${idx === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`;
  }, '');

  // Generate SVG Area Path (closes the path at the bottom)
  const areaD = `${pathD} L ${points[points.length - 1].x} ${height - paddingY} L ${points[0].x} ${height - paddingY} Z`;

  return (
    <div className="flex flex-col h-full justify-between p-6 bg-card-light dark:bg-card-dark border border-card-border-light dark:border-card-border-dark rounded-3xl transition-all duration-300 hover:shadow-xl hover:border-brand-primary/30 dark:hover:border-brand-primary/30 group">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Analytics Overview</span>
          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5 mt-0.5">
            {data.metricName}
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center gap-0.5">
              <TrendingUp className="w-3 h-3" /> {data.change}
            </span>
          </h3>
        </div>
        
        {/* Toggle */}
        <div className="flex bg-slate-100 dark:bg-slate-900 p-0.5 rounded-xl border border-slate-200 dark:border-slate-800">
          {['24h', '7d', '30d'].map((tf) => (
            <button
              key={tf}
              onClick={() => { setTimeframe(tf); setHoveredPoint(null); }}
              className={`px-3 py-1 text-xs font-medium rounded-lg transition-all duration-200 ${
                timeframe === tf
                  ? 'bg-white dark:bg-card-dark text-brand-primary shadow-sm'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              {tf.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Hero Stats */}
      <div className="flex items-baseline gap-2 mb-2">
        <span className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">{data.total}</span>
        <span className="text-xs text-slate-400">total this period</span>
      </div>

      {/* SVG Chart Container */}
      <div className="relative flex-1 min-h-[160px] w-full mt-2">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-brand-primary)" stopOpacity="0.3" />
              <stop offset="100%" stopColor="var(--color-brand-primary)" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Grid lines (horizontal) */}
          {[0, 0.5, 1].map((ratio, i) => {
            const y = paddingY + ratio * (height - 2 * paddingY);
            return (
              <line
                key={i}
                x1={paddingX}
                y1={y}
                x2={width - paddingX}
                y2={y}
                stroke="currentColor"
                className="text-slate-200 dark:text-slate-800"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
            );
          })}

          {/* Area under curve */}
          <path d={areaD} fill="url(#chartGradient)" />

          {/* Curve Path */}
          <path
            d={pathD}
            fill="none"
            stroke="var(--color-brand-primary)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-all duration-300"
          />

          {/* Data point indicators */}
          {points.map((pt, idx) => (
            <g key={idx}>
              <circle
                cx={pt.x}
                cy={pt.y}
                r="4"
                className="fill-brand-primary stroke-white dark:stroke-card-dark stroke-2 cursor-pointer transition-all duration-150 hover:r-6"
                onMouseEnter={() => setHoveredPoint(pt)}
                onMouseLeave={() => setHoveredPoint(null)}
              />
              {/* Invisible interactive hover zone */}
              <circle
                cx={pt.x}
                cy={pt.y}
                r="16"
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setHoveredPoint(pt)}
                onMouseLeave={() => setHoveredPoint(null)}
              />
            </g>
          ))}
        </svg>

        {/* Dynamic Tooltip */}
        {hoveredPoint && (
          <div
            className="absolute z-10 px-2.5 py-1.5 bg-slate-900/90 dark:bg-slate-800/90 border border-slate-700/50 text-white rounded-lg shadow-md text-xs font-semibold pointer-events-none transform -translate-x-1/2 -translate-y-full transition-all duration-150"
            style={{
              left: `${(hoveredPoint.x / width) * 100}%`,
              top: `${(hoveredPoint.y / height) * 100 - 8}%`,
            }}
          >
            <div className="text-[10px] text-slate-400 font-normal leading-none mb-1">{hoveredPoint.label}</div>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-primary"></span>
              {hoveredPoint.value.toLocaleString()}
            </div>
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="flex justify-between items-center text-xs text-slate-400 dark:text-slate-500 mt-4 border-t border-slate-100 dark:border-slate-800 pt-3">
        <div className="flex items-center gap-1">
          <Users className="w-3.5 h-3.5" />
          <span>Real-time tracking</span>
        </div>
        <div className="flex items-center gap-1 cursor-pointer hover:text-brand-primary group-hover:translate-x-0.5 transition-transform duration-200">
          <span>View full report</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </div>
      </div>

    </div>
  );
}
