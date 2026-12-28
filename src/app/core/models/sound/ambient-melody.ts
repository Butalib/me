export interface MelodyNote {
  frequency: number;
  /** Seconds from the start of the loop. */
  start: number;
  gain: number;
}

/** The tune is computed on the device, so nothing is downloaded. A low rate is enough for soft notes. */
export const MELODY_SAMPLE_RATE = 12000;
export const MELODY_SECONDS = 8;
export const MELODY_VOLUME = 0.05;

export const MELODY_NOTES: readonly MelodyNote[] = [
  { frequency: 146.83, start: 0, gain: 0.3 },
  { frequency: 440, start: 0, gain: 0.2 },
  { frequency: 369.99, start: 1, gain: 0.16 },
  { frequency: 587.33, start: 2, gain: 0.14 },
  { frequency: 493.88, start: 3, gain: 0.14 },
  { frequency: 110, start: 4, gain: 0.3 },
  { frequency: 329.63, start: 4, gain: 0.18 },
  { frequency: 440, start: 5, gain: 0.14 },
  { frequency: 369.99, start: 6, gain: 0.14 },
];
