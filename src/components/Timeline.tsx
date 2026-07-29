import { motion } from 'framer-motion';
import { CITY_MAP, fmtJpy, MODE_ICON } from '../data/japan';
import type { Itinerary, TransportLeg } from '../lib/planner';
import CityArt from './CityArt';

export function LegBadge({ leg }: { leg: TransportLeg }) {
  return (
    <div className={`leg-badge leg-${leg.mode}`}>
      <span className="leg-icon">{MODE_ICON[leg.mode]}</span>
      <div className="leg-info">
        <strong>{leg.name}</strong>
        <span>
          {leg.from} → {leg.to}
          {leg.hours > 0 && ` · ${leg.hours}h`}
        </span>
        {leg.note && <em>{leg.note}</em>}
      </div>
      <span className="leg-cost">{leg.cost > 0 ? fmtJpy(leg.cost) : 'included'}</span>
    </div>
  );
}

export default function Timeline({ itinerary }: { itinerary: Itinerary }) {
  let lastCity = '';
  return (
    <div className="timeline">
      {itinerary.days.map((day, i) => {
        const city = CITY_MAP[day.cityId];
        const showCityHeader = day.cityId !== lastCity;
        lastCity = day.cityId;
        return (
          <div key={day.day}>
            {showCityHeader && (
              <motion.div
                className="timeline-city"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5 }}
              >
                <CityArt city={city} />
                <div className="timeline-city-info">
                  <h3>{city.name}</h3>
                  <p>{city.blurb}</p>
                  <span className="chip chip-region">{city.region}</span>
                </div>
              </motion.div>
            )}
            <motion.div
              className="day-card card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: 0.05 * (i % 3) }}
            >
              <div className="day-head">
                <span className="day-num" style={{ borderColor: city.color, color: city.color }}>
                  Day {day.day}
                </span>
                <h4>{day.title}</h4>
              </div>
              {day.travel && <LegBadge leg={day.travel} />}
              {day.note && <p className="day-note">{day.note}</p>}
              <ul className="activity-list">
                {day.activities.map((a) => (
                  <li key={a.name}>
                    <div className="activity-main">
                      <strong>{a.name}</strong>
                      <span className="activity-desc">{a.desc}</span>
                    </div>
                    <div className="activity-meta">
                      <span>{a.hours}h</span>
                      <span>{a.cost > 0 ? fmtJpy(a.cost) : 'Free'}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
