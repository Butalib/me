import { Injectable, inject, signal } from '@angular/core';
import {
  CUE_NOTES,
  MOVEMENT_NOTE,
  PENTATONIC_SCALE,
  SOUND_STORAGE_KEY,
  type Note,
  type SoundCue,
} from '../models/sound/sound-cue';
import { PreferenceStorageService } from './preference-storage.service';

const ATTACK_SECONDS = 0.004;
const SILENCE = 0.0001;
const OVERTONE_RATIO = 5.4;
const OVERTONE_GAIN = 0.18;
const OVERTONE_DECAY = 0.35;

@Injectable({ providedIn: 'root' })
export class SoundService {
  private readonly storage = inject(PreferenceStorageService);
  private readonly enabled = signal(this.storage.read(SOUND_STORAGE_KEY) !== 'false');
  private context: AudioContext | null = null;

  readonly isEnabled = this.enabled.asReadonly();

  /** Browsers allow audio only after a gesture, so call this from a press or key handler. */
  unlock(): void {
    if (this.enabled() && !this.context && typeof AudioContext !== 'undefined') {
      this.context = new AudioContext();
    }
  }

  toggle(): void {
    if (this.enabled()) {
      this.turnOff();
    } else {
      this.turnOn();
    }
  }

  play(cue: SoundCue): void {
    CUE_NOTES[cue].forEach((note) => this.playNote(note));
  }

  playMovement(position: number): void {
    const step = Math.min(PENTATONIC_SCALE.length - 1, Math.floor(position * PENTATONIC_SCALE.length));
    this.playNote({ ...MOVEMENT_NOTE, frequency: PENTATONIC_SCALE[Math.max(0, step)] });
  }

  private turnOn(): void {
    this.setEnabled(true);
    this.unlock();
    this.play('switchOn');
  }

  private turnOff(): void {
    this.play('switchOff');
    this.setEnabled(false);
  }

  private setEnabled(isEnabled: boolean): void {
    this.enabled.set(isEnabled);
    this.storage.write(SOUND_STORAGE_KEY, String(isEnabled));
  }

  private playNote(note: Note): void {
    if (!this.enabled() || !this.context) {
      return;
    }
    this.playPartial(this.context, note);
    this.playPartial(this.context, {
      ...note,
      frequency: note.frequency * OVERTONE_RATIO,
      gain: note.gain * OVERTONE_GAIN,
      decay: note.decay * OVERTONE_DECAY,
    });
  }

  private playPartial(context: AudioContext, note: Note): void {
    const start = context.currentTime + note.delay;
    const end = start + note.decay;
    const envelope = new GainNode(context, { gain: SILENCE });
    envelope.gain.setValueAtTime(SILENCE, start);
    envelope.gain.exponentialRampToValueAtTime(note.gain, start + ATTACK_SECONDS);
    envelope.gain.exponentialRampToValueAtTime(SILENCE, end);

    const oscillator = new OscillatorNode(context, { frequency: note.frequency });
    oscillator.connect(envelope).connect(context.destination);
    oscillator.start(start);
    oscillator.stop(end);
  }
}
