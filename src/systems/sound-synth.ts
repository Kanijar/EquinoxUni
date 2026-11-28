import { NOISE, RING_FLOOR_GAIN } from '../config/sound-config';
import type { SoundDef, SoundNote } from '../data/types';

// Koodilla tehdyt äänet Web Audiolla (data/sounds.ts). Sävelet soivat peräkkäin.
// Tavallinen sävel on oskillaattori (square, triangle, sawtooth, sine). Kohina ('noise')
// on satunnaista suhinaa, joka kulkee suodattimen läpi: freq ja slideTo säätävät,
// kuinka kirkkaalta se kuulostaa (läiske, sihinä, rytinä). Värinä (wobble) huojuttaa
// sävelkorkeutta tai kohinan kirkkautta. Tässä ei käytetä Phaseria, joten äänet voi
// tehdä myös ilman peliä (esim. kuunneltaviksi tiedostoiksi).

/** Lyhyt häivytys sävelen alkuun ja loppuun, ettei kuulu napsahdusta. */
const FADE_S = 0.01;

const noiseBuffers = new WeakMap<BaseAudioContext, AudioBuffer>();

/** Mihin ääni soitetaan: äänikonteksti ja sen ulostulo (esim. Phaserin äänenvoimakkuus). */
export interface SynthOutput {
  readonly context: BaseAudioContext;
  readonly destination: AudioNode;
}

/** Soittaa äänen alkaen ajasta start (sekunteina). Palauttaa ajan, jolloin ääni loppuu. */
export function synthSound(output: SynthOutput, sound: SoundDef, start: number): number {
  let at = start;
  for (const note of sound.notes) {
    playNote(output, sound, note, at);
    at += note.ms / 1000;
  }
  return at;
}

interface NoteTime {
  readonly start: number;
  readonly end: number;
}

function playNote(
  { context, destination }: SynthOutput,
  sound: SoundDef,
  note: SoundNote,
  start: number,
): void {
  const time: NoteTime = { start, end: start + note.ms / 1000 };
  const envelope = context.createGain();
  shapeEnvelope(envelope.gain, sound, note, start);
  envelope.connect(destination);
  const wave = note.wave ?? sound.wave;
  // Kohinalla "sävelkorkeus" on suodattimen raja, oskillaattorilla sen oma taajuus.
  const pitch =
    wave === 'noise'
      ? noiseVoice(context, envelope, time)
      : toneVoice(context, envelope, wave, time);
  pitch.setValueAtTime(note.freq, time.start);
  if (note.slideTo !== undefined) {
    pitch.linearRampToValueAtTime(note.slideTo, time.end);
  }
  if (note.wobble) {
    addWobble(context, pitch, note.wobble, time);
  }
}

/** Oskillaattorin sävel. Palauttaa taajuuden, jota liu'utetaan ja huojutetaan. */
function toneVoice(
  context: BaseAudioContext,
  output: AudioNode,
  wave: OscillatorType,
  time: NoteTime,
): AudioParam {
  const oscillator = context.createOscillator();
  oscillator.type = wave;
  oscillator.connect(output);
  oscillator.start(time.start);
  oscillator.stop(time.end);
  return oscillator.frequency;
}

/** Suodatettu kohina. Palauttaa suodattimen rajan, jota liu'utetaan ja huojutetaan. */
function noiseVoice(context: BaseAudioContext, output: AudioNode, time: NoteTime): AudioParam {
  const source = noiseSource(context);
  const filter = context.createBiquadFilter();
  filter.type = 'lowpass';
  filter.Q.value = NOISE.filterQ;
  source.connect(filter).connect(output);
  source.start(time.start);
  source.stop(time.end);
  return filter.frequency;
}

/** Voimakkuus: nopea nousu, ja loppu joko kellon tavoin hiipuen tai lyhyesti häivyttäen. */
function shapeEnvelope(gain: AudioParam, sound: SoundDef, note: SoundNote, start: number): void {
  const end = start + note.ms / 1000;
  const level = note.gain ?? sound.gain;
  gain.setValueAtTime(0, start);
  gain.linearRampToValueAtTime(level, start + FADE_S);
  if (sound.ring) {
    // Kello: kova kilahdus, joka hiipuu tasaisesti sävelen loppuun asti.
    gain.exponentialRampToValueAtTime(RING_FLOOR_GAIN, end);
  } else {
    gain.setValueAtTime(level, end - FADE_S);
    gain.linearRampToValueAtTime(0, end);
  }
}

/** Värinä: hidas apuoskillaattori lisää taajuuteen ±depth hertsiä hz kertaa sekunnissa. */
function addWobble(
  context: BaseAudioContext,
  target: AudioParam,
  wobble: NonNullable<SoundNote['wobble']>,
  time: NoteTime,
): void {
  const lfo = context.createOscillator();
  const depth = context.createGain();
  lfo.frequency.value = wobble.hz;
  depth.gain.value = wobble.depth;
  lfo.connect(depth).connect(target);
  lfo.start(time.start);
  lfo.stop(time.end);
}

/** Valkoinen kohina silmukkana. Puskuri tehdään kerran ja käytetään uudelleen. */
function noiseSource(context: BaseAudioContext): AudioBufferSourceNode {
  let buffer = noiseBuffers.get(context);
  if (!buffer) {
    const length = Math.floor(context.sampleRate * NOISE.bufferS);
    buffer = context.createBuffer(1, length, context.sampleRate);
    const samples = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      samples[i] = Math.random() * 2 - 1;
    }
    noiseBuffers.set(context, buffer);
  }
  const source = context.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  return source;
}
