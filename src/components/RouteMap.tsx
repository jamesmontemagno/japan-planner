import { motion } from 'framer-motion';
import { CITY_MAP, type City } from '../data/japan';
import type { Itinerary } from '../lib/planner';

const MODE_COLOR: Record<string, string> = {
  shinkansen: '#ff5d73',
  train: '#5fd4c4',
  flight: '#7dd3fc',
  car: '#e8b45a',
  bus: '#c084fc',
};

function segmentPath(a: City, b: City, mode: string): string {
  if (mode === 'flight') {
    const mx = (a.x + b.x) / 2;
    const my = (a.y + b.y) / 2;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.hypot(dx, dy) || 1;
    // perpendicular offset for a graceful arc
    const ox = (-dy / len) * Math.min(90, len * 0.25);
    const oy = (dx / len) * Math.min(90, len * 0.25);
    return `M ${a.x} ${a.y} Q ${mx + ox} ${my + oy - 30} ${b.x} ${b.y}`;
  }
  return `M ${a.x} ${a.y} L ${b.x} ${b.y}`;
}

export default function RouteMap({ itinerary }: { itinerary: Itinerary }) {
  const { routeCities, legs, nightsPerCity } = itinerary;
  const nightsOf = (id: string) => nightsPerCity.find((n) => n.city.id === id)?.nights ?? 0;

  // segments between consecutive overnight cities
  const segments = routeCities.slice(1).map((city, i) => {
    const prev = routeCities[i];
    const leg = legs.find((l) => l.from === prev.name && l.to === city.name);
    const mode = leg?.mode ?? 'shinkansen';
    return { a: prev, b: city, mode, d: segmentPath(prev, city, mode) };
  });

  // day-trip spurs
  const dayTripIds = itinerary.days
    .filter((d) => CITY_MAP[d.cityId]?.dayTripOnly)
    .map((d) => d.cityId);
  const spurs = [...new Set(dayTripIds)].map((tripId) => {
    const trip = CITY_MAP[tripId];
    const base =
      routeCities.find((c) => (tripId === 'nikko' ? c.id === 'tokyo' : c.id === 'kyoto' || c.id === 'osaka')) ??
      routeCities[0];
    return { trip, base };
  });

  const modesUsed = [...new Set(legs.map((l) => l.mode))];

  return (
    <div className="routemap card">
      <div className="routemap-head">
        <h3>Your route</h3>
        <div className="routemap-legend">
          {modesUsed.map((m) => (
            <span key={m} className="legend-item">
              <i style={{ background: MODE_COLOR[m] }} /> {m === 'shinkansen' ? 'Shinkansen' : m === 'train' ? 'Local rail' : m === 'flight' ? 'Flight' : m === 'car' ? 'Rental car' : 'Bus'}
            </span>
          ))}
        </div>
      </div>
      <svg viewBox="0 0 800 600" className="routemap-svg" role="img" aria-label="Stylized map of Japan showing your route">
        <defs>
          <radialGradient id="island" cx="40%" cy="30%" r="90%">
            <stop offset="0%" stopColor="#2c2344" />
            <stop offset="100%" stopColor="#1a1428" />
          </radialGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* stylized archipelago */}
        <g fill="url(#island)" stroke="#3d3159" strokeWidth="2">
          <path d="M 592 38 Q 645 12 695 34 Q 732 56 722 96 Q 714 138 668 148 Q 618 158 584 130 Q 556 104 566 68 Q 572 48 592 38 Z" />
          <path d="M 356 458 Q 398 446 432 462 Q 424 492 382 492 Q 348 482 356 458 Z" />
          <path d="M 192 438 Q 232 428 252 460 Q 258 502 220 522 Q 184 516 176 480 Q 172 454 192 438 Z" />
        </g>
        {/* Honshu as a thick brushstroke following the city corridor */}
        <path
          d="M 668 178 Q 630 260 606 330 Q 596 372 566 396 Q 528 420 494 382 Q 466 350 446 384 Q 424 408 396 410 Q 340 420 284 416"
          fill="none"
          stroke="#3d3159"
          strokeWidth="96"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 668 178 Q 630 260 606 330 Q 596 372 566 396 Q 528 420 494 382 Q 466 350 446 384 Q 424 408 396 410 Q 340 420 284 416"
          fill="none"
          stroke="#231b3a"
          strokeWidth="86"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* day trip spurs */}
        {spurs.map(({ trip, base }) => (
          <g key={trip.id}>
            <line x1={base.x} y1={base.y} x2={trip.x} y2={trip.y} stroke="#5fd4c4" strokeWidth="2" strokeDasharray="3 6" opacity="0.7" />
            <circle cx={trip.x} cy={trip.y} r="6" fill="#120d20" stroke="#5fd4c4" strokeWidth="2" />
            <text x={trip.x + (trip.ldx ?? 0)} y={trip.y - 12 + (trip.ldy ?? 0)} textAnchor="middle" className="map-label-sm">
              {trip.name}
            </text>
          </g>
        ))}

        {/* route segments */}
        {segments.map((s, i) => (
          <motion.path
            key={s.b.id}
            d={s.d}
            fill="none"
            stroke={MODE_COLOR[s.mode]}
            strokeWidth={s.mode === 'flight' ? 3 : 4}
            strokeDasharray={s.mode === 'flight' ? '8 8' : s.mode === 'car' ? '2 7' : undefined}
            strokeLinecap="round"
            filter="url(#glow)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.4 + i * 0.35, ease: 'easeInOut' }}
          />
        ))}

        {/* city nodes */}
        {routeCities.map((city, i) => (
          <motion.g
            key={city.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.25 + i * 0.35, type: 'spring', stiffness: 260, damping: 18 }}
            style={{ transformOrigin: `${city.x}px ${city.y}px` }}
          >
            <circle cx={city.x} cy={city.y} r="14" fill={city.color} opacity="0.18" />
            <circle cx={city.x} cy={city.y} r="7" fill={city.color} stroke="#120d20" strokeWidth="2.5" />
            <text x={city.x + (city.ldx ?? 0)} y={city.y - 22 + (city.ldy ?? 0)} textAnchor="middle" className="map-label">
              {city.mapName ?? city.name}
            </text>
            <text x={city.x + (city.ldx ?? 0)} y={city.y + 30 + (city.ldy ?? 0)} textAnchor="middle" className="map-label-sm">
              {nightsOf(city.id)} {nightsOf(city.id) === 1 ? 'night' : 'nights'}
            </text>
          </motion.g>
        ))}
      </svg>
      <p className="routemap-caption">Stylized map — distances not to scale. Day trips shown as dotted spurs.</p>
    </div>
  );
}
