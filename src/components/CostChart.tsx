import { motion } from 'framer-motion';
import { fmtJpy, fmtUsd } from '../data/japan';
import type { CostBreakdown } from '../lib/planner';

const CATS = [
  { key: 'transport', label: 'Transport', emoji: '🚄', color: '#ff5d73' },
  { key: 'lodging', label: 'Lodging', emoji: '🏨', color: '#e8b45a' },
  { key: 'food', label: 'Food', emoji: '🍜', color: '#ffb7c5' },
  { key: 'activities', label: 'Activities', emoji: '🎟️', color: '#5fd4c4' },
] as const;

export default function CostChart({ costs, days }: { costs: CostBreakdown; days: number }) {
  const values = CATS.map((c) => costs[c.key as keyof CostBreakdown] as number);
  const total = costs.total || 1;

  // donut geometry
  const R = 70;
  const CIRC = 2 * Math.PI * R;
  let offset = 0;
  const arcs = CATS.map((c, i) => {
    const frac = values[i] / total;
    const arc = { ...c, frac, dash: frac * CIRC, offset };
    offset += frac * CIRC;
    return arc;
  });

  return (
    <div className="costchart card">
      <h3>Estimated budget <span className="muted">· per person</span></h3>
      <div className="costchart-body">
        <div className="donut-wrap">
          <svg viewBox="0 0 200 200" className="donut">
            <circle cx="100" cy="100" r={R} fill="none" stroke="#241c3a" strokeWidth="26" />
            {arcs.map((a, i) => (
              <motion.circle
                key={a.key}
                cx="100"
                cy="100"
                r={R}
                fill="none"
                stroke={a.color}
                strokeWidth="26"
                strokeDasharray={`${a.dash} ${CIRC - a.dash}`}
                strokeDashoffset={-a.offset + CIRC * 0.25}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 + i * 0.15, duration: 0.6 }}
              />
            ))}
            <text x="100" y="94" textAnchor="middle" className="donut-total">
              {fmtJpy(costs.total)}
            </text>
            <text x="100" y="116" textAnchor="middle" className="donut-sub">
              ≈ {fmtUsd(costs.total)}
            </text>
          </svg>
        </div>
        <div className="cost-rows">
          {CATS.map((c, i) => (
            <div className="cost-row" key={c.key}>
              <span className="cost-row-label">
                <span className="cost-emoji">{c.emoji}</span> {c.label}
              </span>
              <div className="cost-bar">
                <motion.div
                  className="cost-bar-fill"
                  style={{ background: c.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.max(2, (values[i] / total) * 100)}%` }}
                  transition={{ delay: 0.4 + i * 0.15, duration: 0.7, ease: 'easeOut' }}
                />
              </div>
              <span className="cost-row-val">
                {fmtJpy(values[i])} <span className="muted">{fmtUsd(values[i])}</span>
              </span>
            </div>
          ))}
          <div className="cost-row cost-row-total">
            <span className="cost-row-label">Per day average</span>
            <span className="cost-row-val">
              {fmtJpy(costs.perDay)} <span className="muted">{fmtUsd(costs.perDay)}</span>
            </span>
          </div>
        </div>
      </div>
      <p className="cost-note">
        Excludes international airfare. Based on {days} days; exchange rate ≈ ¥150 / $1. Prices are typical
        estimates — actual costs vary by season and booking lead time.
      </p>
    </div>
  );
}
