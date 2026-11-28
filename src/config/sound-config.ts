// Omien nauhoitettujen äänitiedostojen asetukset (data/sounds.ts: file, ohje docs/AANET.md).

export const SOUND_FILES = {
  /** Phaserin äänivälimuistin avaimen alku, esim. 'sound-file-shop-bell'. */
  keyPrefix: 'sound-file-',
  /** Tiedostomuodot, jotka Androidin selaimet osaavat soittaa. MP3 toimii kaikkialla. */
  formats: ['.mp3', '.ogg', '.wav', '.m4a'],
} as const;

/** Kellon tavoin hiipuva sävel (SoundDef.ring) vaimenee lopussa tähän voimakkuuteen. */
export const RING_FLOOR_GAIN = 0.001;

/** Kohinaäänten (wave: 'noise') asetukset (systems/sound-synth.ts). */
export const NOISE = {
  /** Kohinapuskurin pituus sekunteina. Puskuria toistetaan silmukassa. */
  bufferS: 1,
  /** Suodattimen resonanssi: vähän korkeampi arvo kuulostaa märältä ja läiskivältä. */
  filterQ: 3,
} as const;
