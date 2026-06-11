export const BRAND = {
  name: 'VANTA',
  suffix: 'ARENA',
  tagline: 'Where legends go dark.',
} as const

export type Game = {
  id: string
  title: string
  genre: string
  rating: number
  platforms: string[]
  description: string
  accent: 'pulse' | 'arc' | 'ember'
  /** Asset slot ID — see ASSETS.md for the matching AI prompt */
  thumbSlot: string
}

export const GAMES: Game[] = [
  {
    id: 'eclipse-protocol',
    title: 'Eclipse Protocol',
    genre: 'Tactical FPS',
    rating: 4.9,
    platforms: ['PC', 'PS5', 'XSX'],
    description: 'A 5v5 tactical shooter set in a city that only exists at night.',
    accent: 'pulse',
    thumbSlot: 'GAME_THUMB_01',
  },
  {
    id: 'ashfall',
    title: 'Ashfall',
    genre: 'Open World RPG',
    rating: 4.8,
    platforms: ['PC', 'PS5'],
    description: 'Survive a kingdom buried under volcanic winter. Every ember matters.',
    accent: 'ember',
    thumbSlot: 'GAME_THUMB_02',
  },
  {
    id: 'neon-drift',
    title: 'Neon Drift Zero',
    genre: 'Arcade Racing',
    rating: 4.7,
    platforms: ['PC', 'XSX', 'Switch'],
    description: 'Anti-gravity racing through impossible megacity architecture.',
    accent: 'arc',
    thumbSlot: 'GAME_THUMB_03',
  },
  {
    id: 'voidborne',
    title: 'Voidborne',
    genre: 'Action Roguelike',
    rating: 4.9,
    platforms: ['PC', 'PS5', 'XSX'],
    description: 'Descend a living dungeon that rebuilds itself around your playstyle.',
    accent: 'pulse',
    thumbSlot: 'GAME_THUMB_04',
  },
  {
    id: 'iron-choir',
    title: 'Iron Choir',
    genre: 'Mech Strategy',
    rating: 4.6,
    platforms: ['PC'],
    description: 'Command a squadron of cathedral-class mechs in orbital warfare.',
    accent: 'arc',
    thumbSlot: 'GAME_THUMB_05',
  },
]

export const STATS = [
  { label: 'Active players', value: 2_400_000, suffix: '+' },
  { label: 'Tournaments hosted', value: 1_850, suffix: '' },
  { label: 'Prize pool paid', value: 12, suffix: 'M$' },
  { label: 'Squads formed', value: 96_000, suffix: '+' },
] as const

export const LEADERBOARD = [
  { rank: 1, player: 'KIRA_VX', squad: 'Nightfall', points: 9_842, trend: 'up' },
  { rank: 2, player: 'Obsidian', squad: 'Hex Order', points: 9_710, trend: 'up' },
  { rank: 3, player: 'Mara.exe', squad: 'Nightfall', points: 9_488, trend: 'down' },
  { rank: 4, player: 'DUSKRUNNER', squad: 'Last Signal', points: 9_201, trend: 'up' },
  { rank: 5, player: 'Helios', squad: 'Hex Order', points: 8_975, trend: 'down' },
] as const

export const LIVE_MATCH = {
  tournament: 'Vanta Masters — Grand Final',
  game: 'Eclipse Protocol',
  teamA: { name: 'Nightfall', score: 11 },
  teamB: { name: 'Hex Order', score: 9 },
  viewers: '184K',
  map: 'Map 4 — Blacksite',
} as const

export type StoreItem = {
  id: string
  name: string
  category: string
  price: string
  rarity: 'Legendary' | 'Epic' | 'Rare'
  accent: 'pulse' | 'arc' | 'ember'
  thumbSlot: string
}

export const STORE_ITEMS: StoreItem[] = [
  {
    id: 'obsidian-wraith',
    name: 'Obsidian Wraith Skin',
    category: 'Character Skin',
    price: '2,400 VC',
    rarity: 'Legendary',
    accent: 'ember',
    thumbSlot: 'STORE_THUMB_01',
  },
  {
    id: 'pulse-katana',
    name: 'Pulse Katana',
    category: 'Weapon Finish',
    price: '1,800 VC',
    rarity: 'Epic',
    accent: 'pulse',
    thumbSlot: 'STORE_THUMB_02',
  },
  {
    id: 'arc-bundle',
    name: 'Arclight Bundle',
    category: 'Bundle — 6 items',
    price: '3,200 VC',
    rarity: 'Epic',
    accent: 'arc',
    thumbSlot: 'STORE_THUMB_03',
  },
] as const

export const BATTLE_PASS = {
  season: 'Season 09 — Blackout',
  tiers: 120,
  rewardsPreview: ['Mythic skin line', 'Animated banners', 'Arena finishers', 'VC rebates'],
  price: '950 VC',
  endsIn: 'Ends in 23 days',
} as const
