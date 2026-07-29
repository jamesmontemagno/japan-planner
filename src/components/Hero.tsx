import { motion } from 'framer-motion';

export default function Hero({ onStart }: { onStart: () => void }) {
  return (
    <section className="hero">
      {/* rising sun */}
      <motion.div
        className="hero-sun"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
      />
      {/* Mt Fuji silhouette */}
      <svg className="hero-fuji" viewBox="0 0 1200 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path
          d="M0 320 L380 120 Q420 96 460 104 L520 60 Q560 30 600 30 Q640 30 680 60 L740 104 Q780 96 820 120 L1200 320 Z"
          fill="#171126"
        />
        <path
          d="M520 60 Q560 30 600 30 Q640 30 680 60 L700 72 Q660 58 640 74 Q620 88 600 78 Q580 88 560 74 Q540 58 500 72 Z"
          fill="#f5efe6"
          opacity="0.9"
        />
        <path d="M0 320 L1200 320 L1200 260 Q900 300 600 285 Q300 300 0 260 Z" fill="#120d20" />
      </svg>

      <div className="hero-content">
        <motion.p
          className="hero-kicker"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          日本旅行 · a journey through Japan
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.7 }}
        >
          Plan your perfect
          <br />
          <span className="hero-accent">Japan adventure</span>
        </motion.h1>
        <motion.p
          className="hero-sub"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
        >
          Tell us how long you have and what you love. We'll craft a day-by-day itinerary with
          bullet trains, flights, road trips — and every cost estimated.
        </motion.p>
        <motion.button
          className="btn btn-primary btn-lg"
          onClick={onStart}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          Start planning <span aria-hidden="true">→</span>
        </motion.button>
        <motion.div
          className="hero-stats"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
        >
          <span><strong>10</strong> destinations</span>
          <i />
          <span><strong>60+</strong> experiences</span>
          <i />
          <span><strong>4</strong> travel styles</span>
        </motion.div>
      </div>
    </section>
  );
}
