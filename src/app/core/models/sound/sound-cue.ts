export type SoundCue = 'hover' | 'press' | 'switchOn' | 'switchOff';

export interface Note {
  frequency: number;
  delay: number;
  gain: number;
  decay: number;
}

export const SOUND_STORAGE_KEY = 'portfolio-sound-enabled';

export const PENTATONIC_SCALE: readonly number[] = [
  293.66, 329.63, 369.99, 440, 493.88, 587.33, 659.26, 739.99, 880, 987.77,
];

export const MOVEMENT_NOTE = { delay: 0, gain: 0.018, decay: 0.16 } as const;

export const CUE_NOTES: Record<SoundCue, readonly Note[]> = {
  hover: [{ frequency: 880, delay: 0, gain: 0.02, decay: 0.12 }],
  press: [
    { frequency: 440, delay: 0, gain: 0.09, decay: 0.22 },
    { frequency: 659.26, delay: 0.045, gain: 0.05, decay: 0.28 },
  ],
  switchOn: [
    { frequency: 440, delay: 0, gain: 0.07, decay: 0.2 },
    { frequency: 587.33, delay: 0.07, gain: 0.07, decay: 0.3 },
  ],
  switchOff: [
    { frequency: 587.33, delay: 0, gain: 0.07, decay: 0.2 },
    { frequency: 440, delay: 0.07, gain: 0.06, decay: 0.3 },
  ],
};
