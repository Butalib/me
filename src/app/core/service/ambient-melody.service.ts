import { Injectable } from '@angular/core';
import { MELODY_NOTES, MELODY_SAMPLE_RATE, MELODY_SECONDS, MELODY_VOLUME } from '../models/sound/ambient-melody';
import { renderMelody } from './render-melody';

const FADE_IN_SECONDS = 0.8;
const FADE_OUT_SECONDS = 0.15;
const STOP_AFTER_SECONDS = 1;

/** One short buffer that the audio thread repeats, with no timers. */
@Injectable({ providedIn: 'root' })
export class AmbientMelodyService {
  private buffer: AudioBuffer | null = null;
  private source: AudioBufferSourceNode | null = null;
  private volume: GainNode | null = null;

  play(context: AudioContext): void {
    if (this.source) {
      return;
    }
    this.buffer ??= this.createBuffer(context);
    this.volume = new GainNode(context, { gain: 0 });
    this.volume.gain.setTargetAtTime(MELODY_VOLUME, context.currentTime, FADE_IN_SECONDS);
    this.source = new AudioBufferSourceNode(context, { buffer: this.buffer, loop: true });
    this.source.connect(this.volume).connect(context.destination);
    this.source.start();
  }

  stop(context: AudioContext): void {
    this.volume?.gain.setTargetAtTime(0, context.currentTime, FADE_OUT_SECONDS);
    this.source?.stop(context.currentTime + STOP_AFTER_SECONDS);
    this.source = null;
  }

  private createBuffer(context: AudioContext): AudioBuffer {
    const samples = renderMelody(MELODY_NOTES, MELODY_SAMPLE_RATE, MELODY_SECONDS);
    const buffer = context.createBuffer(1, samples.length, MELODY_SAMPLE_RATE);
    buffer.copyToChannel(samples, 0);
    return buffer;
  }
}
