import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { INTERESTS, type InterestId } from '../data/japan';
import type { Budget, Pace, PlanInput } from '../lib/planner';

const DURATIONS = [
  { id: 'few', label: 'A few days', days: 4, range: '3–5 days', emoji: '🌅', desc: 'Tokyo essentials & a day trip' },
  { id: 'week', label: 'One week', days: 7, range: '6–9 days', emoji: '🗾', desc: 'The classic Golden Route' },
  { id: 'twoweeks', label: 'Two weeks', days: 14, range: '10–16 days', emoji: '🚄', desc: 'Deep dive along the corridor' },
  { id: 'month', label: 'A month', days: 28, range: '17–30 days', emoji: '🏔️', desc: 'The grand tour, Hokkaido to Kyushu' },
];

const PACES: { id: Pace; label: string; emoji: string; desc: string }[] = [
  { id: 'relaxed', label: 'Relaxed', emoji: '🍵', desc: '2 sights a day, slow mornings' },
  { id: 'balanced', label: 'Balanced', emoji: '🚶', desc: '3 sights a day, some downtime' },
  { id: 'packed', label: 'Packed', emoji: '⚡', desc: '4+ sights a day, dawn to dusk' },
];

const BUDGETS: { id: Budget; label: string; emoji: string; desc: string }[] = [
  { id: 'budget', label: 'Shoestring', emoji: '🎒', desc: 'Hostels & convenience-store wins' },
  { id: 'moderate', label: 'Comfortable', emoji: '🏨', desc: 'Business hotels & restaurant meals' },
  { id: 'luxury', label: 'Luxury', emoji: '✨', desc: 'Ryokan, kaiseki & first-class seats' },
];

interface Props {
  onComplete: (input: PlanInput) => void;
  onBack: () => void;
}

export default function Quiz({ onComplete, onBack }: Props) {
  const [step, setStep] = useState(0);
  const [days, setDays] = useState(7);
  const [durationId, setDurationId] = useState('week');
  const [interests, setInterests] = useState<InterestId[]>(['food', 'culture', 'nature']);
  const [pace, setPace] = useState<Pace>('balanced');
  const [budget, setBudget] = useState<Budget>('moderate');
  const [generating, setGenerating] = useState(false);

  const toggleInterest = (id: InterestId) =>
    setInterests((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));

  const finish = () => {
    setGenerating(true);
    window.setTimeout(() => onComplete({ days, interests, pace, budget }), 1600);
  };

  const stepVariants = {
    initial: { opacity: 0, x: 60 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -60 },
  };

  return (
    <section className="quiz">
      <div className="quiz-progress">
        {['Duration', 'Interests', 'Style'].map((label, i) => (
          <button
            key={label}
            className={`quiz-dot ${i === step ? 'active' : ''} ${i < step ? 'done' : ''}`}
            onClick={() => i < step && setStep(i)}
            disabled={i > step}
          >
            <span className="quiz-dot-num">{i < step ? '✓' : i + 1}</span>
            {label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {generating ? (
          <motion.div key="gen" className="generating" {...stepVariants}>
            <div className="generating-torii">⛩️</div>
            <h2>Crafting your journey…</h2>
            <p>Plotting shinkansen routes, reserving ryokan, counting torii gates.</p>
            <div className="generating-bar">
              <motion.div
                className="generating-bar-fill"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.4, ease: 'easeInOut' }}
              />
            </div>
          </motion.div>
        ) : step === 0 ? (
          <motion.div key="s0" className="quiz-step" {...stepVariants} transition={{ duration: 0.35 }}>
            <h2>How long is your trip?</h2>
            <p className="quiz-hint">From a quick taste to the full grand tour.</p>
            <div className="duration-grid">
              {DURATIONS.map((d) => (
                <button
                  key={d.id}
                  className={`option-card ${durationId === d.id ? 'selected' : ''}`}
                  onClick={() => {
                    setDurationId(d.id);
                    setDays(d.days);
                  }}
                >
                  <span className="option-emoji">{d.emoji}</span>
                  <strong>{d.label}</strong>
                  <span className="option-range">{d.range}</span>
                  <span className="option-desc">{d.desc}</span>
                </button>
              ))}
            </div>
            <div className="day-stepper">
              <span>Fine-tune:</span>
              <button onClick={() => setDays((d) => Math.max(3, d - 1))} aria-label="Fewer days">−</button>
              <strong>{days} days</strong>
              <button onClick={() => setDays((d) => Math.min(30, d + 1))} aria-label="More days">+</button>
            </div>
            <div className="quiz-nav">
              <button className="btn btn-ghost" onClick={onBack}>← Back</button>
              <button className="btn btn-primary" onClick={() => setStep(1)}>Next: your interests →</button>
            </div>
          </motion.div>
        ) : step === 1 ? (
          <motion.div key="s1" className="quiz-step" {...stepVariants} transition={{ duration: 0.35 }}>
            <h2>What do you love?</h2>
            <p className="quiz-hint">Pick at least one — three to five works best.</p>
            <div className="interest-grid">
              {INTERESTS.map((i) => (
                <button
                  key={i.id}
                  className={`interest-chip ${interests.includes(i.id) ? 'selected' : ''}`}
                  onClick={() => toggleInterest(i.id)}
                >
                  <span className="option-emoji">{i.emoji}</span>
                  <strong>{i.label}</strong>
                  <span className="option-desc">{i.blurb}</span>
                </button>
              ))}
            </div>
            <div className="quiz-nav">
              <button className="btn btn-ghost" onClick={() => setStep(0)}>← Back</button>
              <button className="btn btn-primary" disabled={interests.length === 0} onClick={() => setStep(2)}>
                Next: travel style →
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div key="s2" className="quiz-step" {...stepVariants} transition={{ duration: 0.35 }}>
            <h2>How do you like to travel?</h2>
            <p className="quiz-hint">Pace sets how much we pack in; budget tunes hotels & dining.</p>
            <h3 className="quiz-group-label">Pace</h3>
            <div className="style-grid">
              {PACES.map((p) => (
                <button
                  key={p.id}
                  className={`option-card ${pace === p.id ? 'selected' : ''}`}
                  onClick={() => setPace(p.id)}
                >
                  <span className="option-emoji">{p.emoji}</span>
                  <strong>{p.label}</strong>
                  <span className="option-desc">{p.desc}</span>
                </button>
              ))}
            </div>
            <h3 className="quiz-group-label">Budget</h3>
            <div className="style-grid">
              {BUDGETS.map((b) => (
                <button
                  key={b.id}
                  className={`option-card ${budget === b.id ? 'selected' : ''}`}
                  onClick={() => setBudget(b.id)}
                >
                  <span className="option-emoji">{b.emoji}</span>
                  <strong>{b.label}</strong>
                  <span className="option-desc">{b.desc}</span>
                </button>
              ))}
            </div>
            <div className="quiz-nav">
              <button className="btn btn-ghost" onClick={() => setStep(1)}>← Back</button>
              <button className="btn btn-primary btn-lg" onClick={finish}>
                Build my itinerary ⛩️
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
