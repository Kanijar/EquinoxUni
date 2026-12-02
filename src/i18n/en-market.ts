// Market day texts in English. Finnish: i18n/fi-market.ts.
// Kommentit suomeksi: markkinat data/market.ts, tavarat data/market-items.ts.

/** Aika muodossa minuutit:sekunnit, esim. 4:05. */
function clock(ms: number): string {
  const seconds = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

export const EN_MARKET = {
  mapLabel: 'Market Square',
  openFor: (ms: number): string => `Open for ${clock(ms)}`,
  opensIn: (ms: number): string => `Closed, opens in ${clock(ms)}`,
  button: 'MARKET',
  opened: 'Market day has begun! Every merchant is selling\nnew things at the Market Square.',
  closed: (ms: number): string => `Market day is over.\nThe next one starts in ${clock(ms)}.`,
  arriveOpen: (ms: number): string =>
    `Welcome to the market!\nThe stalls are open for ${clock(ms)}.`,
  arriveClosed: (ms: number): string =>
    `The market is closed.\nThe next market day starts in ${clock(ms)}.`,
  tooFar: (name: string): string => `Walk to the square and ${name} will show you the goods.`,
  title: 'Market Days',
  leave: 'LEAVE',
  pickStall: (ms: number): string => `Tap a stall to see what it sells. Open for ${clock(ms)}.`,
  stallTitle: (name: string): string => name,
  stallGreet: {
    'market-jussi':
      "Jussi Ketola: Granny's pies and my own pitchfork! Brother Ossi is stuck in the crater again.",
    'market-kaapo': 'Kaapo: At the market I sell only the best! Gold and sausages!',
    'market-veikko': 'Veikko: Sailor stuff! A life vest keeps you afloat.',
    'market-witch': 'Nokkonen: Hee hee! Magic potions and star power, my dear.',
    'market-kalle': 'Kalle Kompassi: Treasures from Palm Isle! The parrot knows the way.',
    'market-veera': 'Veera Varjo: Shh... the ghosts of Mist Isle sent these.',
    'market-pekka': 'Pekka Pakkanen: Brrr! Ice cream and icicles that never melt.',
    'market-matti': 'Matti Myrsky: The power of thunder! Only for the bravest heroes.',
  } as Readonly<Record<string, string>>,
};

/** Markkinatavaroiden nimet ja kuvaukset englanniksi (data/market-items.ts). */
export const MARKET_ITEM_TEXTS_EN: Readonly<
  Record<string, { readonly name: string; readonly description: string }>
> = {
  'blueberry-pie': { name: 'Blueberry Pie', description: "Granny's recipe. Restores 25 HP." },
  pitchfork: { name: 'Ketola Pitchfork', description: 'A hay fork that pokes hard!' },
  'horseshoe-charm': {
    name: 'Lucky Horseshoe',
    description: 'Brings luck: you hit more accurately.',
  },
  'market-sausage': { name: 'Market Sausage', description: 'Grilled and juicy. Restores 60 HP.' },
  'coin-charm': { name: 'Gold Coin Charm', description: "Kaapo's lucky coin on a gold chain." },
  'merchant-coat': {
    name: "Merchant's Gold Coat",
    description: 'Shiny gold buttons. Stylish and sturdy!',
  },
  'sea-breeze-potion': {
    name: 'Sea Breeze Potion',
    description: 'Fresh as the sea. Restores 80 HP.',
  },
  'anchor-hammer': { name: 'Anchor Hammer', description: "Heavy as a ship's anchor. Crash!" },
  'life-vest': { name: 'Life Vest', description: 'Bright orange. Keeps you afloat!' },
  'bubble-potion': { name: 'Bubble Potion', description: 'Bubbly and fizzy. Restores 150 HP.' },
  'star-wand': { name: 'Star Wand', description: 'Star magic: your fire burns hotter.' },
  'star-cloak': { name: 'Star Cloak', description: 'Sparkles like the night sky. Strong magic!' },
  'coconut-drink': {
    name: 'Coconut Drink',
    description: 'Straight from the nut. Restores 200 HP.',
  },
  'gold-cutlass': { name: 'Gold Cutlass', description: "The pirate king's saber. Pure gold!" },
  'parrot-charm': { name: 'Parrot Charm', description: 'A tiny parrot tells you where to strike.' },
  'ghost-candy': { name: 'Ghost Candy', description: 'Glows in the dark. Restores 250 HP.' },
  'phantom-blade': {
    name: 'Phantom Blade',
    description: 'A see-through blade. Strikes like a ghost!',
  },
  'twilight-veil': { name: 'Twilight Veil', description: 'Woven from dusk. Blows miss you.' },
  'ice-cream': { name: 'Ice Cream Cone', description: 'A Frost Isle treat. Restores 320 HP.' },
  'icicle-sword': { name: 'Icicle Sword', description: 'Never melts. Freezing sharp!' },
  'aurora-charm': {
    name: 'Aurora Charm',
    description: 'Northern lights glow: toughness and magic.',
  },
  'thunder-potion': {
    name: 'Thunder Potion',
    description: 'It crackles in your mouth! Restores 400 HP.',
  },
  'thunder-hammer': {
    name: 'Thunder Hammer',
    description: 'The hammer of the storm. Lightning flies!',
  },
  'tempest-armor': {
    name: 'Tempest Armor',
    description: 'Forged from storm clouds. Stops lightning!',
  },
};
