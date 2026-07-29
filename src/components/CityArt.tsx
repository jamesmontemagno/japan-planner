import type { City } from '../data/japan';

const MOTIF: Record<string, string> = {
  tokyo: '🗼',
  nikko: '⛩️',
  hakone: '🗻',
  kanazawa: '🏯',
  kyoto: '🌸',
  nara: '🦌',
  osaka: '🏮',
  hiroshima: '🕊️',
  fukuoka: '🍜',
  sapporo: '❄️',
};

export default function CityArt({ city, large = false }: { city: City; large?: boolean }) {
  return (
    <div
      className={large ? 'city-art city-art-lg' : 'city-art'}
      style={{
        background: `radial-gradient(120% 140% at 20% 0%, ${city.color}33 0%, transparent 55%), linear-gradient(135deg, #1c1530 0%, #120d20 100%)`,
      }}
    >
      <span className="city-art-jp" style={{ color: city.color }}>
        {city.jp}
      </span>
      <span className="city-art-motif" aria-hidden="true">
        {MOTIF[city.id] ?? '🗾'}
      </span>
    </div>
  );
}
