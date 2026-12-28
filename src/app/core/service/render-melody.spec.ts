import { MELODY_NOTES, MELODY_SAMPLE_RATE, MELODY_SECONDS } from '../models/sound/ambient-melody';
import { renderMelody } from './render-melody';

describe('renderMelody', () => {
  const samples = renderMelody(MELODY_NOTES, MELODY_SAMPLE_RATE, MELODY_SECONDS);

  it('stays under half a megabyte and never clips', () => {
    expect(samples.byteLength).toBeLessThan(500_000);
    expect(samples.every((sample) => Math.abs(sample) < 1)).toBe(true);
  });

  it('joins its end to its beginning without a jump', () => {
    const steps = samples.slice(1).map((sample, index) => Math.abs(sample - samples[index]));
    const largestStep = steps.reduce((largest, step) => Math.max(largest, step), 0);
    expect(Math.abs(samples[0] - samples[samples.length - 1])).toBeLessThanOrEqual(largestStep);
  });

  it('carries a late note over to the beginning', () => {
    const looped = renderMelody([{ frequency: 440, start: 7, gain: 1 }], 1000, 8);
    expect(looped.slice(0, 1000).some((sample) => Math.abs(sample) > 0.01)).toBe(true);
  });
});
