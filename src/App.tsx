import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Sakura from './components/Sakura';
import Hero from './components/Hero';
import Quiz from './components/Quiz';
import Results from './components/Results';
import { buildItinerary, type PlanInput } from './lib/planner';

type Stage = 'landing' | 'quiz' | 'results';

export default function App() {
  const [stage, setStage] = useState<Stage>('landing');
  const [input, setInput] = useState<PlanInput | null>(null);

  const itinerary = useMemo(() => (input ? buildItinerary(input) : null), [input]);

  return (
    <div className="app">
      <Sakura />
      <header className="topbar">
        <button className="brand" onClick={() => setStage('landing')}>
          <span className="brand-mark">旅</span> tabi <span className="brand-sub">· japan trip planner</span>
        </button>
      </header>

      <main>
        <AnimatePresence mode="wait">
          {stage === 'landing' && (
            <motion.div key="landing" exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.4 }}>
              <Hero onStart={() => setStage('quiz')} />
            </motion.div>
          )}
          {stage === 'quiz' && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.4 }}
            >
              <Quiz
                onBack={() => setStage('landing')}
                onComplete={(plan) => {
                  setInput(plan);
                  setStage('results');
                  window.scrollTo({ top: 0 });
                }}
              />
            </motion.div>
          )}
          {stage === 'results' && itinerary && (
            <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Results
                itinerary={itinerary}
                onRestart={() => {
                  setInput(null);
                  setStage('landing');
                  window.scrollTo({ top: 0 });
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="site-footer">
        <p>
          <span className="brand-mark">旅</span> tabi — crafted with 🌸 for dreamers of Japan · Estimates in JPY,
          ≈¥150/$1
        </p>
      </footer>
    </div>
  );
}
