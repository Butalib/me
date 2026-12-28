export type SoundCue = 'press' | 'switchOn' | 'switchOff';

export interface Note {
  frequency: number;
  delay: number;
  gain: number;
  decay: number;
}

export const SOUND_STORAGE_KEY = 'portfolio-sound-enabled';

export const CUE_NOTES: Record<SoundCue, readonly Note[]> = {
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
