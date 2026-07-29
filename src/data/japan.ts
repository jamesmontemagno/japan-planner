export type InterestId =
  | 'food'
  | 'culture'
  | 'history'
  | 'nature'
  | 'city'
  | 'anime'
  | 'shopping'
  | 'onsen'
  | 'art'
  | 'adventure';

export interface Interest {
  id: InterestId;
  label: string;
  emoji: string;
  blurb: string;
}

export const INTERESTS: Interest[] = [
  { id: 'food', label: 'Food & Drink', emoji: '🍜', blurb: 'Ramen, sushi, street food & sake' },
  { id: 'culture', label: 'Temples & Culture', emoji: '⛩️', blurb: 'Shrines, tea ceremony, tradition' },
  { id: 'history', label: 'History', emoji: '🏯', blurb: 'Castles, samurai & ancient stories' },
  { id: 'nature', label: 'Nature', emoji: '🌸', blurb: 'Gardens, mountains & coastlines' },
  { id: 'city', label: 'City & Nightlife', emoji: '🌃', blurb: 'Neon lights, skylines & bars' },
  { id: 'anime', label: 'Anime & Tech', emoji: '🎮', blurb: 'Akihabara, arcades & pop culture' },
  { id: 'shopping', label: 'Shopping', emoji: '🛍️', blurb: 'Markets, fashion & crafts' },
  { id: 'onsen', label: 'Onsen & Wellness', emoji: '♨️', blurb: 'Hot springs, ryokan & relaxation' },
  { id: 'art', label: 'Art & Museums', emoji: '🎨', blurb: 'Galleries, design & exhibitions' },
  { id: 'adventure', label: 'Adventure', emoji: '🥾', blurb: 'Hiking, road trips & thrills' },
];

export interface Activity {
  name: string;
  interest: InterestId;
  cost: number; // JPY per person
  hours: number;
  desc: string;
}

export interface City {
  id: string;
  name: string;
  jp: string;
  region: string;
  order: number; // position along the classic travel corridor
  x: number; // stylized map coordinates (viewBox 0 0 800 600)
  y: number;
  ldx?: number; // label offset for the map
  ldy?: number;
  mapName?: string; // shorter label for the map
  blurb: string;
  color: string; // accent hue for generative art
  interests: InterestId[];
  dayTripOnly?: boolean;
  airport?: string;
  hotelPerNight: Record<'budget' | 'moderate' | 'luxury', number>;
  activities: Activity[];
}

export const CITIES: City[] = [
  {
    id: 'tokyo',
    name: 'Tokyo',
    jp: '東京',
    region: 'Kanto',
    order: 0,
    x: 600,
    y: 380,
    blurb: 'A dazzling metropolis where neon-lit skyscrapers stand beside silent shrines.',
    color: '#ff5d73',
    interests: ['city', 'anime', 'shopping', 'food', 'art'],
    airport: 'NRT',
    hotelPerNight: { budget: 8000, moderate: 16000, luxury: 35000 },
    activities: [
      { name: 'Senso-ji at dawn', interest: 'culture', cost: 0, hours: 2, desc: 'Beat the crowds to Tokyo\'s oldest temple in Asakusa.' },
      { name: 'Tsukiji outer market crawl', interest: 'food', cost: 3500, hours: 3, desc: 'Graze through tamagoyaki, uni bowls and knife shops.' },
      { name: 'Shibuya Crossing & Hachiko', interest: 'city', cost: 0, hours: 1.5, desc: 'The world\'s busiest scramble, best seen from above.' },
      { name: 'teamLab Planets', interest: 'art', cost: 3800, hours: 2, desc: 'Wade barefoot through immersive digital art.' },
      { name: 'Akihabara electric town', interest: 'anime', cost: 2000, hours: 3, desc: 'Arcades, retro game stores and anime emporiums.' },
      { name: 'Meiji Shrine forest walk', interest: 'nature', cost: 0, hours: 2, desc: 'A cedar forest sanctuary in the heart of the city.' },
      { name: 'Shinjuku Gyoen gardens', interest: 'nature', cost: 500, hours: 2, desc: 'Three gardens in one — French, English and Japanese.' },
      { name: 'Harajuku & Omotesando', interest: 'shopping', cost: 5000, hours: 2.5, desc: 'Street fashion on Takeshita St, flagship stores next door.' },
      { name: 'Shibuya Sky at sunset', interest: 'city', cost: 2500, hours: 2, desc: 'Open-air rooftop 229m above the scramble.' },
      { name: 'Ramen alley tasting', interest: 'food', cost: 2400, hours: 1.5, desc: 'Slurp through Tokyo Ramen Street\'s famous shops.' },
      { name: 'Ghibli Museum', interest: 'anime', cost: 1000, hours: 2.5, desc: 'Miyazaki\'s whimsical museum in Mitaka (book ahead!).' },
      { name: 'Golden Gai bar hop', interest: 'city', cost: 4000, hours: 2.5, desc: 'Six-seat bars stacked in post-war alleyways.' },
    ],
  },
  {
    id: 'nikko',
    name: 'Nikko',
    jp: '日光',
    region: 'Kanto',
    order: 1,
    x: 588,
    y: 336,
    blurb: 'Lavish shrines and waterfall gorges in the mountains north of Tokyo.',
    color: '#5fd4c4',
    interests: ['culture', 'history', 'nature'],
    dayTripOnly: true,
    hotelPerNight: { budget: 7000, moderate: 14000, luxury: 30000 },
    activities: [
      { name: 'Toshogu Shrine', interest: 'history', cost: 1300, hours: 3, desc: 'Gold-leafed mausoleum of shogun Tokugawa Ieyasu.' },
      { name: 'Kanmangafuchi Abyss', interest: 'nature', cost: 0, hours: 1.5, desc: 'A riverside path lined with 70 stone Jizo statues.' },
      { name: 'Kegon Falls & Lake Chuzenji', interest: 'nature', cost: 570, hours: 2.5, desc: 'A 97m waterfall plunging into a volcanic lake.' },
      { name: 'Shinkyo Bridge', interest: 'culture', cost: 300, hours: 0.5, desc: 'The vermilion "snake bridge" at Nikko\'s gateway.' },
    ],
  },
  {
    id: 'hakone',
    name: 'Hakone & Mt Fuji',
    jp: '箱根',
    region: 'Kanto',
    order: 2,
    x: 556,
    y: 402,
    ldx: -64,
    ldy: 26,
    mapName: 'Hakone',
    blurb: 'Hot springs, volcanic valleys and Japan\'s most iconic mountain view.',
    color: '#6c7bff',
    interests: ['nature', 'onsen', 'adventure', 'art'],
    hotelPerNight: { budget: 10000, moderate: 22000, luxury: 45000 },
    activities: [
      { name: 'Hakone Open-Air Museum', interest: 'art', cost: 1600, hours: 2.5, desc: 'Sculptures scattered across mountain lawns, plus a Picasso hall.' },
      { name: 'Lake Ashi cruise', interest: 'nature', cost: 1200, hours: 1, desc: 'A pirate ship across a caldera lake with Fuji views.' },
      { name: 'Owakudani volcanic valley', interest: 'adventure', cost: 1500, hours: 2, desc: 'Sulfur vents and black eggs boiled in hot springs.' },
      { name: 'Onsen ryokan soak', interest: 'onsen', cost: 2000, hours: 2, desc: 'Steam away the miles in a milky outdoor bath.' },
      { name: 'Hakone Ropeway', interest: 'nature', cost: 1500, hours: 1, desc: 'Gondolas gliding over the smoking valley.' },
      { name: 'Fuji viewpoint at Moto-Hakone', interest: 'nature', cost: 0, hours: 1, desc: 'The classic postcard shot across Lake Ashi.' },
    ],
  },
  {
    id: 'kanazawa',
    name: 'Kanazawa',
    jp: '金沢',
    region: 'Hokuriku',
    order: 3,
    x: 478,
    y: 328,
    blurb: 'A beautifully preserved samurai and geisha town on the Sea of Japan.',
    color: '#e8b45a',
    interests: ['history', 'art', 'food', 'culture'],
    hotelPerNight: { budget: 6000, moderate: 12000, luxury: 25000 },
    activities: [
      { name: 'Kenrokuen Garden', interest: 'nature', cost: 320, hours: 2, desc: 'One of Japan\'s three great landscape gardens.' },
      { name: 'Higashi Chaya geisha district', interest: 'history', cost: 0, hours: 2, desc: 'Lattice-fronted teahouses from the 1820s.' },
      { name: 'Omicho Market seafood', interest: 'food', cost: 2500, hours: 2, desc: 'Snow crab and sea urchin rice bowls, straight off the boats.' },
      { name: '21st Century Museum', interest: 'art', cost: 450, hours: 2, desc: 'Contemporary art in a circular glass landmark.' },
      { name: 'Nagamachi samurai district', interest: 'history', cost: 500, hours: 1.5, desc: 'Earthen-walled lanes and a restored samurai house.' },
      { name: 'Gold leaf workshop', interest: 'art', cost: 1500, hours: 1.5, desc: 'Gild your own chopsticks in the city that makes 99% of Japan\'s gold leaf.' },
    ],
  },
  {
    id: 'kyoto',
    name: 'Kyoto',
    jp: '京都',
    region: 'Kansai',
    order: 4,
    x: 438,
    y: 378,
    ldx: -34,
    ldy: -8,
    blurb: 'Seventeen UNESCO sites, vermilion gates and the heart of old Japan.',
    color: '#ffb7c5',
    interests: ['culture', 'history', 'food', 'nature', 'art'],
    hotelPerNight: { budget: 7000, moderate: 15000, luxury: 32000 },
    activities: [
      { name: 'Fushimi Inari at sunrise', interest: 'culture', cost: 0, hours: 3, desc: 'Ten thousand vermilion torii gates winding up the mountain.' },
      { name: 'Arashiyama bamboo grove', interest: 'nature', cost: 0, hours: 2, desc: 'Towering green stalks swaying over the path.' },
      { name: 'Kinkaku-ji Golden Pavilion', interest: 'culture', cost: 500, hours: 1.5, desc: 'A gold-leafed Zen temple mirrored in its pond.' },
      { name: 'Gion evening walk', interest: 'history', cost: 0, hours: 2, desc: 'Lantern-lit lanes where geiko hurry to appointments.' },
      { name: 'Kiyomizu-dera', interest: 'culture', cost: 400, hours: 2, desc: 'The famous wooden stage above a sea of maples.' },
      { name: 'Nishiki Market', interest: 'food', cost: 2500, hours: 2, desc: '"Kyoto\'s kitchen" — 400 years of pickles, tofu and skewers.' },
      { name: 'Tea ceremony experience', interest: 'culture', cost: 3000, hours: 1.5, desc: 'Whisk matcha with a tea master in a machiya townhouse.' },
      { name: 'Ryoan-ji zen garden', interest: 'culture', cost: 500, hours: 1, desc: 'Fifteen stones in raked gravel — the ultimate zen puzzle.' },
      { name: 'Philosopher\'s Path', interest: 'nature', cost: 0, hours: 1.5, desc: 'A canal-side stroll under cherry trees.' },
      { name: 'Kimono stroll', interest: 'culture', cost: 3500, hours: 3, desc: 'Rent a kimono and wander the old streets in style.' },
      { name: 'Nijo Castle', interest: 'history', cost: 1030, hours: 2, desc: 'Nightingale floors and shogun-era painted screens.' },
    ],
  },
  {
    id: 'nara',
    name: 'Nara',
    jp: '奈良',
    region: 'Kansai',
    order: 5,
    x: 462,
    y: 404,
    ldx: 30,
    ldy: -4,
    blurb: 'Japan\'s first capital, where sacred deer roam among giant temples.',
    color: '#8fd14f',
    interests: ['culture', 'history', 'nature'],
    dayTripOnly: true,
    hotelPerNight: { budget: 6000, moderate: 12000, luxury: 24000 },
    activities: [
      { name: 'Todai-ji Great Buddha', interest: 'history', cost: 600, hours: 2, desc: 'A 15m bronze Buddha inside the world\'s largest wooden hall.' },
      { name: 'Nara deer park', interest: 'nature', cost: 200, hours: 1.5, desc: 'Bow to 1,200 free-roaming deer (they bow back).' },
      { name: 'Kasuga Taisha lanterns', interest: 'culture', cost: 500, hours: 1.5, desc: 'A shrine path hung with 3,000 bronze lanterns.' },
      { name: 'Mochi pounding show', interest: 'food', cost: 400, hours: 0.5, desc: 'Lightning-fast mochi pounding at Nakatanidou.' },
    ],
  },
  {
    id: 'osaka',
    name: 'Osaka',
    jp: '大阪',
    region: 'Kansai',
    order: 6,
    x: 396,
    y: 410,
    ldx: -10,
    ldy: 34,
    blurb: 'Japan\'s kitchen — loud, friendly and gloriously food-obsessed.',
    color: '#ff9f43',
    interests: ['food', 'city', 'shopping', 'anime'],
    airport: 'KIX',
    hotelPerNight: { budget: 6000, moderate: 12000, luxury: 26000 },
    activities: [
      { name: 'Dotonbori street food tour', interest: 'food', cost: 3500, hours: 3, desc: 'Takoyaki, kushikatsu and crab under the Glico sign.' },
      { name: 'Osaka Castle', interest: 'history', cost: 600, hours: 2, desc: 'The reconstructed keep of Toyotomi Hideyoshi.' },
      { name: 'Kuromon Ichiba market', interest: 'food', cost: 2000, hours: 2, desc: 'Grilled scallops and wagyu skewers at the counter.' },
      { name: 'Umeda Sky Building', interest: 'city', cost: 1500, hours: 1.5, desc: 'A floating garden observatory between two towers.' },
      { name: 'Shinsekai & Tsutenkaku', interest: 'city', cost: 1000, hours: 2, desc: 'Retro Osaka — neon, pachinko and Billiken statues.' },
      { name: 'Den Den Town', interest: 'anime', cost: 1500, hours: 2, desc: 'Osaka\'s answer to Akihabara.' },
      { name: 'Sumiyoshi Taisha', interest: 'culture', cost: 0, hours: 1, desc: 'One of Japan\'s oldest shrines, with a drum bridge.' },
      { name: 'Takoyaki cooking class', interest: 'food', cost: 2500, hours: 2, desc: 'Master the octopus ball flip yourself.' },
    ],
  },
  {
    id: 'hiroshima',
    name: 'Hiroshima & Miyajima',
    jp: '広島',
    region: 'Chugoku',
    order: 7,
    x: 318,
    y: 420,
    ldx: 0,
    ldy: -10,
    mapName: 'Hiroshima',
    blurb: 'A city of peace and remembrance, gateway to the floating torii.',
    color: '#c084fc',
    interests: ['history', 'nature', 'food', 'culture'],
    airport: 'HIJ',
    hotelPerNight: { budget: 5500, moderate: 11000, luxury: 22000 },
    activities: [
      { name: 'Peace Memorial Park & Museum', interest: 'history', cost: 200, hours: 3, desc: 'A sobering, essential visit ending at the A-Bomb Dome.' },
      { name: 'Miyajima floating torii', interest: 'culture', cost: 300, hours: 4, desc: 'Itsukushima Shrine rising from the tide, deer included.' },
      { name: 'Okonomimura village', interest: 'food', cost: 1500, hours: 1.5, desc: 'Three floors of Hiroshima-style okonomiyaki griddles.' },
      { name: 'Shukkeien Garden', interest: 'nature', cost: 260, hours: 1.5, desc: 'A 400-year-old miniature landscape garden.' },
      { name: 'Mt Misen ropeway & hike', interest: 'adventure', cost: 2000, hours: 3, desc: 'Summit views over the Seto Inland Sea.' },
    ],
  },
  {
    id: 'fukuoka',
    name: 'Fukuoka',
    jp: '福岡',
    region: 'Kyushu',
    order: 8,
    x: 208,
    y: 452,
    blurb: 'Kyushu\'s laid-back ramen capital with legendary yatai stalls.',
    color: '#4ecdc4',
    interests: ['food', 'city', 'culture'],
    airport: 'FUK',
    hotelPerNight: { budget: 5500, moderate: 11000, luxury: 22000 },
    activities: [
      { name: 'Yatai street food stalls', interest: 'food', cost: 2500, hours: 2, desc: 'Nakasu riverbank stalls serving tonkotsu ramen till late.' },
      { name: 'Ohori Park', interest: 'nature', cost: 0, hours: 1.5, desc: 'A lake loop inspired by West Lake in Hangzhou.' },
      { name: 'Dazaifu Tenmangu', interest: 'culture', cost: 400, hours: 2.5, desc: 'The shrine of scholars, plum trees and umegae mochi.' },
      { name: 'Canal City Hakata', interest: 'shopping', cost: 2000, hours: 2, desc: 'A canal-threaded mall with fountain shows.' },
      { name: 'Hakata ramen pilgrimage', interest: 'food', cost: 1200, hours: 1, desc: 'The birthplace of tonkotsu — order it barikata.' },
    ],
  },
  {
    id: 'sapporo',
    name: 'Sapporo & Hokkaido',
    jp: '札幌',
    region: 'Hokkaido',
    order: 9,
    x: 622,
    y: 72,
    mapName: 'Sapporo',
    blurb: 'Northern frontier of powder snow, lavender fields and miso ramen.',
    color: '#7dd3fc',
    interests: ['nature', 'food', 'adventure', 'onsen'],
    airport: 'CTS',
    hotelPerNight: { budget: 6000, moderate: 12000, luxury: 25000 },
    activities: [
      { name: 'Sapporo Beer Museum', interest: 'food', cost: 1000, hours: 2, desc: 'Tastings in a red-brick 1876 brewery, plus jingisukan BBQ.' },
      { name: 'Nijo Market seafood', interest: 'food', cost: 3000, hours: 2, desc: 'Kaisendon bowls piled with crab, uni and ikura.' },
      { name: 'Odori Park & TV Tower', interest: 'city', cost: 1000, hours: 1.5, desc: 'The city\'s green spine, best from 90m up.' },
      { name: 'Otaru canal day trip', interest: 'culture', cost: 1500, hours: 4, desc: 'Gas-lamp canals, glassworks and sushi street.' },
      { name: 'Jozankei onsen escape', interest: 'onsen', cost: 2500, hours: 3, desc: 'Riverside hot springs in a forested gorge.' },
      { name: 'Shikotsu-Toya National Park', interest: 'nature', cost: 0, hours: 5, desc: 'Caldera lakes and a steaming "Hell Valley".' },
    ],
  },
];

export const CITY_MAP: Record<string, City> = Object.fromEntries(CITIES.map((c) => [c.id, c]));

export type TransportMode = 'shinkansen' | 'train' | 'flight' | 'bus' | 'car';

export const MODE_ICON: Record<TransportMode, string> = {
  shinkansen: '🚄',
  train: '🚃',
  flight: '✈️',
  car: '🚗',
  bus: '🚌',
};

export interface LegDef {
  mode: TransportMode;
  name: string;
  hours: number;
  cost: number; // JPY per person, one way
}

// Key: "cityA|cityB" with lower corridor order first.
export const LEGS: Record<string, LegDef> = {
  'tokyo|nikko': { mode: 'train', name: 'Tobu Limited Express', hours: 1.9, cost: 4100 },
  'tokyo|hakone': { mode: 'train', name: 'Odakyu Romancecar', hours: 1.5, cost: 2470 },
  'tokyo|kanazawa': { mode: 'shinkansen', name: 'Hokuriku Shinkansen "Kagayaki"', hours: 2.5, cost: 14180 },
  'tokyo|kyoto': { mode: 'shinkansen', name: 'Tokaido Shinkansen "Nozomi"', hours: 2.2, cost: 14170 },
  'tokyo|osaka': { mode: 'shinkansen', name: 'Tokaido Shinkansen "Nozomi"', hours: 2.5, cost: 14720 },
  'tokyo|hiroshima': { mode: 'shinkansen', name: 'Tokaido–Sanyo Shinkansen', hours: 4, cost: 19040 },
  'tokyo|fukuoka': { mode: 'flight', name: 'Flight HND → FUK', hours: 1.9, cost: 16000 },
  'tokyo|sapporo': { mode: 'flight', name: 'Flight HND → CTS', hours: 1.6, cost: 15000 },
  'nikko|hakone': { mode: 'train', name: 'Tobu + JR via Tokyo', hours: 3.5, cost: 6000 },
  'nikko|kanazawa': { mode: 'shinkansen', name: 'Hokuriku Shinkansen via Tokyo', hours: 4.5, cost: 18000 },
  'nikko|kyoto': { mode: 'shinkansen', name: 'Tokaido Shinkansen via Tokyo', hours: 4, cost: 15000 },
  'nikko|osaka': { mode: 'shinkansen', name: 'Tokaido Shinkansen via Tokyo', hours: 4.5, cost: 16000 },
  'hakone|kanazawa': { mode: 'shinkansen', name: 'Shinkansen via Tokyo', hours: 4, cost: 16500 },
  'hakone|kyoto': { mode: 'shinkansen', name: 'Tokaido Shinkansen from Odawara', hours: 2, cost: 12040 },
  'hakone|osaka': { mode: 'shinkansen', name: 'Tokaido Shinkansen from Odawara', hours: 2.5, cost: 13000 },
  'hakone|hiroshima': { mode: 'shinkansen', name: 'Sanyo Shinkansen from Odawara', hours: 3.5, cost: 15000 },
  'kanazawa|kyoto': { mode: 'train', name: 'Ltd. Express "Thunderbird"', hours: 2.2, cost: 7700 },
  'kanazawa|osaka': { mode: 'train', name: 'Ltd. Express "Thunderbird"', hours: 2.7, cost: 8000 },
  'kanazawa|nara': { mode: 'train', name: 'Thunderbird + JR Nara line', hours: 3, cost: 8600 },
  'kyoto|nara': { mode: 'train', name: 'JR Nara Line rapid', hours: 0.75, cost: 720 },
  'kyoto|osaka': { mode: 'train', name: 'JR Special Rapid', hours: 0.5, cost: 580 },
  'kyoto|hiroshima': { mode: 'shinkansen', name: 'Sanyo Shinkansen "Sakura"', hours: 1.7, cost: 11590 },
  'kyoto|fukuoka': { mode: 'shinkansen', name: 'Sanyo Shinkansen "Nozomi"', hours: 2.8, cost: 16200 },
  'nara|osaka': { mode: 'train', name: 'JR Yamatoji rapid', hours: 0.75, cost: 680 },
  'nara|hiroshima': { mode: 'shinkansen', name: 'Sanyo Shinkansen via Osaka', hours: 2.2, cost: 12000 },
  'osaka|hiroshima': { mode: 'shinkansen', name: 'Sanyo Shinkansen "Sakura"', hours: 1.5, cost: 10890 },
  'osaka|fukuoka': { mode: 'shinkansen', name: 'Sanyo Shinkansen "Nozomi"', hours: 2.5, cost: 15600 },
  'osaka|sapporo': { mode: 'flight', name: 'Flight KIX → CTS', hours: 1.9, cost: 16000 },
  'hiroshima|fukuoka': { mode: 'shinkansen', name: 'Sanyo Shinkansen "Sakura"', hours: 1.1, cost: 9220 },
  'hiroshima|sapporo': { mode: 'flight', name: 'Flight HIJ → CTS', hours: 2, cost: 18000 },
  'fukuoka|sapporo': { mode: 'flight', name: 'Flight FUK → CTS', hours: 2.2, cost: 20000 },
};

export function legBetween(a: string, b: string): LegDef {
  const ca = CITY_MAP[a];
  const cb = CITY_MAP[b];
  const key = ca.order <= cb.order ? `${a}|${b}` : `${b}|${a}`;
  const leg = LEGS[key];
  if (leg) return leg;
  // Fallback estimate for unusual pairs
  const hops = Math.abs(ca.order - cb.order);
  const far = hops >= 8;
  return far
    ? { mode: 'flight', name: `Domestic flight ${ca.airport ?? 'HND'} → ${cb.airport ?? 'HND'}`, hours: 1.5 + hops * 0.1, cost: 14000 + hops * 800 }
    : { mode: 'shinkansen', name: 'Shinkansen (via major hub)', hours: 1 + hops * 0.6, cost: 5000 + hops * 2200 };
}

export const FOOD_PER_DAY = { budget: 2500, moderate: 5000, luxury: 10000 };
export const LOCAL_TRANSIT_PER_DAY = 900;
export const JPY_PER_USD = 150;

export function fmtJpy(n: number): string {
  return '¥' + Math.round(n).toLocaleString('en-US');
}

export function fmtUsd(n: number): string {
  return '$' + Math.round(n / JPY_PER_USD).toLocaleString('en-US');
}
