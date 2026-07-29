import {
  CITIES,
  CITY_MAP,
  FOOD_PER_DAY,
  LOCAL_TRANSIT_PER_DAY,
  legBetween,
  type Activity,
  type City,
  type InterestId,
  type TransportMode,
} from '../data/japan';

export type Pace = 'relaxed' | 'balanced' | 'packed';
export type Budget = 'budget' | 'moderate' | 'luxury';

export interface PlanInput {
  days: number;
  interests: InterestId[];
  pace: Pace;
  budget: Budget;
}

export interface TransportLeg {
  from: string;
  to: string;
  mode: TransportMode;
  name: string;
  hours: number;
  cost: number;
  day: number;
  note?: string;
}

export interface DayPlan {
  day: number;
  cityId: string;
  title: string;
  activities: Activity[];
  travel?: TransportLeg;
  note?: string;
}

export interface CostBreakdown {
  transport: number;
  lodging: number;
  food: number;
  activities: number;
  total: number;
  perDay: number;
}

export interface Itinerary {
  input: PlanInput;
  days: DayPlan[];
  legs: TransportLeg[];
  routeCities: City[];
  costs: CostBreakdown;
  nightsPerCity: { city: City; nights: number }[];
}

const DAY_TRIP_BASE: Record<string, string> = { nikko: 'tokyo', nara: 'kyoto' };
const DAY_TRIP_ROUNDTRIP: Record<string, { name: string; hours: number; cost: number }> = {
  nikko: { name: 'Tobu Limited Express (round trip)', hours: 3.8, cost: 4100 },
  nara: { name: 'JR Nara Line (round trip)', hours: 1.5, cost: 1440 },
};

const TITLE_BY_INTEREST: Record<InterestId, string> = {
  culture: 'Temples & tradition',
  food: 'A day for the tastebuds',
  nature: 'Into the wild',
  city: 'Neon & skylines',
  anime: 'Pop culture deep dive',
  shopping: 'Retail therapy',
  onsen: 'Soak & unwind',
  art: 'Art & aesthetics',
  history: 'Echoes of the past',
  adventure: 'Adventure day',
};

function scoreCity(city: City, interests: InterestId[]): number {
  let score = 0;
  for (const i of interests) {
    if (city.interests.includes(i)) score += 10;
  }
  const activityMatches = city.activities.filter((a) => interests.includes(a.interest)).length;
  score += Math.min(activityMatches * 2, 20);
  if (city.id === 'tokyo') score += 100; // arrival hub, always first
  if (city.id === 'kyoto') score += 15;
  if (city.id === 'osaka') score += 8;
  return score;
}

function poolForDays(days: number): City[] {
  const overnight = CITIES.filter((c) => !c.dayTripOnly);
  if (days <= 5) return overnight.filter((c) => ['tokyo', 'hakone'].includes(c.id));
  if (days <= 9) return overnight.filter((c) => ['tokyo', 'hakone', 'kyoto', 'osaka'].includes(c.id));
  if (days <= 16) return overnight.filter((c) => !['fukuoka', 'sapporo'].includes(c.id));
  return overnight;
}

function pickCities(input: PlanInput): City[] {
  const pool = poolForDays(input.days);
  const perCity = input.pace === 'relaxed' ? 3.5 : input.pace === 'balanced' ? 2.8 : 2.2;
  const target = Math.max(1, Math.min(pool.length, Math.round((input.days - 1) / perCity)));
  const scored = pool
    .map((c) => ({ c, s: scoreCity(c, input.interests) }))
    .sort((a, b) => b.s - a.s);
  const picked = scored.slice(0, target).map((x) => x.c);
  if (!picked.some((c) => c.id === 'tokyo')) {
    picked[picked.length - 1] = CITY_MAP.tokyo;
  }
  return picked.sort((a, b) => a.order - b.order);
}

function allocateNights(cities: City[], input: PlanInput): Map<string, number> {
  const nights = input.days - 1;
  const alloc = new Map<string, number>();
  cities.forEach((c) => alloc.set(c.id, 1));
  let remaining = nights - cities.length;
  const weights = cities.map((c) => ({ id: c.id, s: scoreCity(c, input.interests) }));
  const total = weights.reduce((a, w) => a + w.s, 0);
  // First pass: proportional distribution
  const extra = weights.map((w) => ({ id: w.id, share: (w.s / total) * remaining }));
  const caps: Record<string, number> = { hakone: 2, kanazawa: 3, hiroshima: 3, fukuoka: 3, sapporo: 4 };
  for (const e of extra) {
    const give = Math.floor(e.share);
    const cap = caps[e.id] ?? 99;
    const cur = alloc.get(e.id)!;
    const add = Math.min(give, Math.max(0, cap - cur));
    alloc.set(e.id, cur + add);
    remaining -= add;
  }
  // Second pass: hand out leftovers round-robin by score
  const byScore = [...weights].sort((a, b) => b.s - a.s);
  let i = 0;
  while (remaining > 0 && byScore.length > 0) {
    const id = byScore[i % byScore.length].id;
    const cap = caps[id] ?? 99;
    if (alloc.get(id)! < cap) {
      alloc.set(id, alloc.get(id)! + 1);
      remaining--;
    }
    i++;
    if (i > 200) break;
  }
  return alloc;
}

function pickActivities(city: City, interests: InterestId[], count: number, used: Set<string>): Activity[] {
  const ranked = [...city.activities].sort((a, b) => {
    const am = interests.includes(a.interest) ? 1 : 0;
    const bm = interests.includes(b.interest) ? 1 : 0;
    if (am !== bm) return bm - am;
    return a.cost - b.cost;
  });
  const fresh = ranked.filter((a) => !used.has(a.name));
  const chosen = (fresh.length >= count ? fresh : ranked).slice(0, count);
  chosen.forEach((a) => used.add(a.name));
  return chosen;
}

export function buildItinerary(input: PlanInput): Itinerary {
  const cities = pickCities(input);
  const alloc = allocateNights(cities, input);
  const actsPerDay = input.pace === 'relaxed' ? 2 : input.pace === 'balanced' ? 3 : 4;

  const days: DayPlan[] = [];
  const legs: TransportLeg[] = [];
  const usedByCity = new Map<string, Set<string>>();
  const usedFor = (id: string) => {
    if (!usedByCity.has(id)) usedByCity.set(id, new Set());
    return usedByCity.get(id)!;
  };

  let dayNum = 1;
  let lodging = 0;

  // Arrival transfer
  legs.push({
    from: 'Narita Airport',
    to: 'Tokyo',
    mode: 'train',
    name: 'Narita Express (N\'EX)',
    hours: 1,
    cost: 3070,
    day: 1,
    note: 'Airport express into the city — grab a Suica card at the station.',
  });

  cities.forEach((city, idx) => {
    const nights = alloc.get(city.id)!;
    lodging += nights * city.hotelPerNight[input.budget];
    const isFirst = idx === 0;
    const isLast = idx === cities.length - 1;
    let slots = nights + (isLast ? 1 : 0); // final city also hosts departure day

    // Travel leg into this city (except the first)
    if (!isFirst) {
      const prev = cities[idx - 1];
      const def = legBetween(prev.id, city.id);
      const leg: TransportLeg = {
        from: prev.name,
        to: city.name,
        mode: def.mode,
        name: def.name,
        hours: def.hours,
        cost: def.cost,
        day: dayNum,
        note: def.name.includes('Tokaido')
          ? 'Reserve a seat on the Mt Fuji side (right side heading west).'
          : undefined,
      };
      legs.push(leg);
      const acts = pickActivities(city, input.interests, Math.max(1, actsPerDay - 1), usedFor(city.id));
      days.push({
        day: dayNum,
        cityId: city.id,
        title: `Bound for ${city.name}`,
        activities: acts,
        travel: leg,
      });
      dayNum++;
      slots--;
    }

    // Day trip from this base (Tokyo→Nikko, Kyoto→Nara)
    const tripId = Object.keys(DAY_TRIP_BASE).find((t) => DAY_TRIP_BASE[t] === city.id);
    const wantsTrip =
      tripId &&
      slots >= 2 &&
      input.days >= 4 &&
      (input.interests.some((i) => CITY_MAP[tripId].interests.includes(i)) || input.days >= 10);

    while (slots > 0) {
      const isDepartureDay = isLast && slots === 1;
      if (isDepartureDay) break; // handled after loop

      if (wantsTrip && slots === 2 && tripId) {
        const tripCity = CITY_MAP[tripId];
        const rt = DAY_TRIP_ROUNDTRIP[tripId];
        const leg: TransportLeg = {
          from: city.name,
          to: tripCity.name,
          mode: 'train',
          name: rt.name,
          hours: rt.hours,
          cost: rt.cost,
          day: dayNum,
          note: `Day trip — return to ${city.name} tonight.`,
        };
        legs.push(leg);
        days.push({
          day: dayNum,
          cityId: tripCity.id,
          title: `Day trip to ${tripCity.name}`,
          activities: pickActivities(tripCity, input.interests, actsPerDay, usedFor(tripCity.id)),
          travel: leg,
        });
      } else if (isFirst && dayNum === 1) {
        days.push({
          day: dayNum,
          cityId: city.id,
          title: 'Konnichiwa, Japan!',
          activities: pickActivities(city, input.interests, Math.max(1, actsPerDay - 1), usedFor(city.id)),
          note: 'Arrival day — check in, freshen up, and ease into the rhythm.',
        });
      } else {
        const acts = pickActivities(city, input.interests, actsPerDay, usedFor(city.id));
        const topInterest = acts[0]?.interest ?? 'culture';
        days.push({
          day: dayNum,
          cityId: city.id,
          title: TITLE_BY_INTEREST[topInterest],
          activities: acts,
        });
      }
      dayNum++;
      slots--;
    }
  });

  // Optional scenic rental-car day for nature/adventure lovers
  const carCity = cities.find((c) => c.id === 'hakone') ?? cities.find((c) => c.id === 'sapporo');
  if (
    carCity &&
    input.days >= 6 &&
    (input.interests.includes('nature') || input.interests.includes('adventure'))
  ) {
    const target =
      days.find((d) => d.cityId === carCity.id && !d.travel) ?? days.find((d) => d.cityId === carCity.id);
    if (target) {
      const driveName =
        carCity.id === 'hakone' ? 'Rental car — Fuji Five Lakes loop' : 'Rental car — Furano & Biei countryside drive';
      // If the only day in this city is the travel-in day, swap the train leg for the drive
      const swapped = Boolean(target.travel);
      if (target.travel) {
        const idx = legs.indexOf(target.travel);
        if (idx >= 0) legs.splice(idx, 1);
      }
      const leg: TransportLeg = {
        from: target.travel?.from ?? carCity.name,
        to: swapped ? carCity.name : carCity.id === 'hakone' ? 'Fuji Five Lakes' : 'Furano & Biei',
        mode: 'car',
        name: driveName,
        hours: 6,
        cost: 11000,
        day: target.day,
        note: 'Compact car rental incl. fuel & tolls. Bring an International Driving Permit.',
      };
      legs.push(leg);
      target.travel = leg;
      target.title = 'Scenic drive day';
      target.activities = [
        {
          name: driveName,
          interest: 'adventure',
          cost: 0,
          hours: 6,
          desc:
            carCity.id === 'hakone'
              ? 'Pick up a car and wind around lakes Kawaguchi and Saiko for the best Fuji viewpoints at your own pace.'
              : 'Roll through patchwork flower fields and the famous Blue Pond.',
        },
        ...target.activities.slice(0, 2),
      ];
    }
  }

  // Departure day
  const lastCity = cities[cities.length - 1];
  const roundTrip = input.days <= 10 && lastCity.id !== 'tokyo';
  if (lastCity.id !== 'tokyo' && roundTrip) {
    const def = legBetween(lastCity.id, 'tokyo');
    legs.push({
      from: lastCity.name,
      to: 'Tokyo',
      mode: def.mode,
      name: def.name,
      hours: def.hours,
      cost: def.cost,
      day: dayNum,
      note: 'Return to Tokyo for your flight home.',
    });
    legs.push({
      from: 'Tokyo',
      to: 'Narita Airport',
      mode: 'train',
      name: 'Narita Express (N\'EX)',
      hours: 1,
      cost: 3070,
      day: dayNum,
    });
  } else if (lastCity.id === 'tokyo') {
    legs.push({
      from: 'Tokyo',
      to: 'Narita Airport',
      mode: 'train',
      name: 'Narita Express (N\'EX)',
      hours: 1,
      cost: 3070,
      day: dayNum,
    });
  } else {
    legs.push({
      from: lastCity.name,
      to: `${lastCity.airport ?? lastCity.name} Airport`,
      mode: 'flight',
      name: `Open-jaw departure from ${lastCity.airport ?? lastCity.name}`,
      hours: 0.5,
      cost: 0,
      day: dayNum,
      note: 'Fly home directly — no backtracking to Tokyo needed. Book an open-jaw ticket.',
    });
  }
  days.push({
    day: dayNum,
    cityId: lastCity.id,
    title: 'Sayonara — until next time',
    activities: pickActivities(lastCity, input.interests, 1, usedFor(lastCity.id)),
    note: roundTrip
      ? 'Morning exploring, then ride the rails back to Tokyo for your evening flight.'
      : lastCity.id === 'tokyo'
        ? 'Last-minute souvenir run, then the airport express.'
        : 'One last taste of Japan before heading to the airport.',
  });

  // Local transit pseudo-leg for the cost summary
  legs.push({
    from: 'Within cities',
    to: 'Metro & buses',
    mode: 'train',
    name: 'Metro & IC card top-ups',
    hours: 0,
    cost: LOCAL_TRANSIT_PER_DAY * input.days,
    day: 0,
    note: 'Suica/ICOCA taps for subways, buses and konbini runs.',
  });

  const transport = legs.reduce((a, l) => a + l.cost, 0);
  const food = FOOD_PER_DAY[input.budget] * input.days;
  const activities = days.reduce((a, d) => a + d.activities.reduce((x, act) => x + act.cost, 0), 0);
  const total = transport + lodging + food + activities;

  return {
    input,
    days,
    legs,
    routeCities: cities,
    costs: { transport, lodging, food, activities, total, perDay: total / input.days },
    nightsPerCity: cities.map((c) => ({ city: c, nights: alloc.get(c.id)! })),
  };
}
