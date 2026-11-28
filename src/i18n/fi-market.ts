// Markkinapäivien tekstit suomeksi (TEXT.market, data/market.ts). Hahmojen nimet ovat samat
// molemmilla kielillä. Sama englanniksi: i18n/en-market.ts.

/** Aika muodossa minuutit:sekunnit, esim. 4:05. */
function clock(ms: number): string {
  const seconds = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

export const FI_MARKET = {
  /** Torin nimi kartalla ja isossa kartassa. */
  mapLabel: 'Markkinatori',
  /** Torin tila nimen alla kartalla. */
  openFor: (ms: number): string => `Auki vielä ${clock(ms)}`,
  opensIn: (ms: number): string => `Kiinni, avautuu ${clock(ms)}`,
  /** Kartan nappi torilla. */
  button: 'MARKKINAT',
  /** Ilmoitukset kartalla. */
  opened: 'Markkinapäivä alkoi! Kaikki kauppiaat\nmyyvät uusia tavaroita Markkinatorilla.',
  closed: (ms: number): string => `Markkinapäivä päättyi.\nSeuraava alkaa ${clock(ms)} päästä.`,
  arriveOpen: (ms: number): string =>
    `Tervetuloa markkinoille!\nKojut ovat auki vielä ${clock(ms)}.`,
  arriveClosed: (ms: number): string =>
    `Markkinat ovat kiinni.\nSeuraava markkinapäivä alkaa ${clock(ms)} päästä.`,
  tooFar: (name: string): string => `Kävele torille, niin ${name} näyttää tavaransa.`,
  /** Markkinanäkymä (scenes/market-scene.ts). */
  title: 'Markkinapäivät',
  leave: 'POISTU',
  pickStall: (ms: number): string =>
    `Napauta kojua, niin näet sen tavarat. Auki vielä ${clock(ms)}.`,
  /** Kojun kaupan otsikko (scenes/shop-scene.ts): myyjän nimi, koska pitkä otsikko ei mahdu. */
  stallTitle: (name: string): string => name,
  /** Myyjän tervehdys kojun ostopuolella (kojun tunniste, data/market.ts). */
  stallGreet: {
    'market-jussi':
      'Jussi Ketola: Mummon piirakoita ja oma talikkoni! Ossi-veli jäi taas kraatteriin.',
    'market-kaapo': 'Kaapo: Markkinoilla myyn vain parasta! Kultaa ja makkaraa!',
    'market-veikko': 'Veikko: Merimiehen tavaraa! Pelastusliivi pitää pinnalla.',
    'market-witch': 'Nokkonen: Hee hee! Taikajuomia ja tähtien voimaa, kultaseni.',
    'market-kalle': 'Kalle Kompassi: Aarteita Palmusaarelta! Papukaija tietää suunnan.',
    'market-veera': 'Veera Varjo: Ssh... Sumusaaren aaveet lähettivät nämä.',
    'market-pekka': 'Pekka Pakkanen: Brrr! Jäätelöä ja jääpuikkoja, jotka eivät sula.',
    'market-matti': 'Matti Myrsky: Ukkosen voimaa! Vain rohkeimmille sankareille.',
  } as Readonly<Record<string, string>>,
};
