import type { MelodyNote } from '../models/sound/ambient-melody';

const ATTACK_SECONDS = 0.08;
const NOTE_SECONDS = 3.2;
const FADE_SPEED = 1.6;

/** Notes that pass the end continue at the beginning, so the loop has no gap or click. */
export function renderMelody(
  notes: readonly MelodyNote[],
  sampleRate: number,
  seconds: number,
): Float32Array<ArrayBuffer> {
  const samples = new Float32Array(sampleRate * seconds);
  notes.forEach((note) => addNote(samples, note, sampleRate));
  return samples;
}

function addNote(samples: Float32Array, { frequency, start, gain }: MelodyNote, sampleRate: number): void {
  const firstSample = Math.round(start * sampleRate);
  const phaseStep = (2 * Math.PI * frequency) / sampleRate;
  for (let index = 0; index < NOTE_SECONDS * sampleRate; index++) {
    const volume = gain * readEnvelope(index / sampleRate);
    samples[(firstSample + index) % samples.length] += volume * Math.sin(index * phaseStep);
  }
}

function readEnvelope(time: number): number {
  const attack = Math.min(1, time / ATTACK_SECONDS);
  const release = 1 - time / NOTE_SECONDS;
  return attack * release * Math.exp(-FADE_SPEED * time);
}
