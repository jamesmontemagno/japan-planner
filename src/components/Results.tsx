import { motion } from 'framer-motion';
import { fmtJpy, fmtUsd, INTERESTS, MODE_ICON } from '../data/japan';
import type { Itinerary } from '../lib/planner';
import RouteMap from './RouteMap';
import CostChart from './CostChart';
import Timeline, { LegBadge } from './Timeline';

export default function Results({ itinerary, onRestart }: { itinerary: Itinerary; onRestart: () => void }) {
  const { input, costs } = itinerary;
  const interestLabels = input.interests
    .map((i) => INTERESTS.find((x) => x.id === i)?.label)
    .filter(Boolean)
    .join(' · ');
  const realLegs = itinerary.legs.filter((l) => l.day > 0);

  return (
    <motion.section className="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
      <header className="results-hero">
        <p className="hero-kicker">旅の計画 · your itinerary</p>
        <h2>
          {input.days} days in <span className="hero-accent">Japan</span>
        </h2>
        <p className="results-sub">
          {itinerary.routeCities.map((c) => c.name).join(' → ')}
        </p>
        <div className="results-chips">
          <span className="chip">{input.pace} pace</span>
          <span className="chip">{input.budget} budget</span>
          <span className="chip">{interestLabels}</span>
        </div>
        <div className="results-total">
          <div>
            <span className="muted">Estimated total</span>
            <strong>{fmtJpy(costs.total)}</strong>
          </div>
          <div>
            <span className="muted">≈ USD</span>
            <strong>{fmtUsd(costs.total)}</strong>
          </div>
          <div>
            <span className="muted">Per day</span>
            <strong>{fmtJpy(costs.perDay)}</strong>
          </div>
        </div>
        <div className="results-actions">
          <button className="btn btn-ghost" onClick={onRestart}>← Plan another trip</button>
          <button className="btn btn-primary" onClick={() => window.print()}>Print / save PDF</button>
        </div>
      </header>

      <div className="results-grid">
        <RouteMap itinerary={itinerary} />
        <CostChart costs={costs} days={input.days} />
      </div>

      <section className="transport-section">
        <h3>
          Getting around <span className="muted">· trains, planes & automobiles</span>
        </h3>
        <div className="transport-grid">
          {realLegs.map((leg, i) => (
            <motion.div
              key={`${leg.day}-${leg.name}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: 0.03 * i }}
            >
              <div className="transport-day">
                <span className="chip">Day {leg.day}</span> {MODE_ICON[leg.mode]}
              </div>
              <LegBadge leg={leg} />
            </motion.div>
          ))}
        </div>
      </section>

      <section className="timeline-section">
        <h3>Day by day</h3>
        <Timeline itinerary={itinerary} />
      </section>

      <footer className="results-footer">
        <button className="btn btn-primary btn-lg" onClick={onRestart}>Plan another adventure</button>
        <p className="muted">
          Estimates are per person and exclude international flights. Book shinkansen seats and popular
          attractions (teamLab, Ghibli Museum) 2–4 weeks ahead.
        </p>
      </footer>
    </motion.section>
  );
}
