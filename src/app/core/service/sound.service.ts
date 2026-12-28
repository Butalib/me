import { Injectable, computed, inject, signal } from '@angular/core';
import {
  CUE_NOTES,
  MOVEMENT_NOTE,
  PENTATONIC_SCALE,
  SOUND_STORAGE_KEY,
  type Note,
  type SoundCue,
} from '../models/sound/sound-cue';
import { AmbientMelodyService } from './ambient-melody.service';
import { PreferenceStorageService } from './preference-storage.service';

const ATTACK_SECONDS = 0.004;
const SILENCE = 0.0001;
const OVERTONE_RATIO = 5.4;
const OVERTONE_GAIN = 0.18;
const OVERTONE_DECAY = 0.35;

@Injectable({ providedIn: 'root' })
export class SoundService {
  private readonly storage = inject(PreferenceStorageService);
  private readonly melody = inject(AmbientMelodyService);
  private readonly isWanted = signal(this.storage.read(SOUND_STORAGE_KEY) !== 'false');
  private readonly isRunning = signal(false);
  private context: AudioContext | null = null;

  /** What the visitor chose. It stays on while the browser holds the sound back until the first press. */
  readonly isOn = this.isWanted.asReadonly();
  readonly isPlaying = computed(() => this.isWanted() && this.isRunning());

  /** Plays at once where the browser allows it. Where it does not, the next press or key calls this again. */
  start(): void {
    if (!this.isWanted() || typeof AudioContext === 'undefined') {
      return;
    }
    this.context ??= this.openContext();
    if (this.isRunning()) {
      this.melody.play(this.context);
    } else {
      void this.context.resume();
    }
  }

  pause(): void {
    void this.context?.suspend();
  }

  toggle(): void {
    if (this.isPlaying()) {
      this.turnOff();
    } else {
      this.turnOn();
    }
  }

  play(cue: SoundCue): void {
    if (this.isPlaying()) {
      this.playNotes(CUE_NOTES[cue]);
    }
  }

  playMovement(position: number): void {
    const step = Math.min(PENTATONIC_SCALE.length - 1, Math.floor(position * PENTATONIC_SCALE.length));
    if (this.isPlaying()) {
      this.playNote({ ...MOVEMENT_NOTE, frequency: PENTATONIC_SCALE[Math.max(0, step)] });
    }
  }

  private turnOn(): void {
    this.setWanted(true);
    this.start();
    this.playNotes(CUE_NOTES.switchOn);
  }

  private turnOff(): void {
    this.play('switchOff');
    if (this.context) {
      this.melody.stop(this.context);
    }
    this.setWanted(false);
  }

  private setWanted(isWanted: boolean): void {
    this.isWanted.set(isWanted);
    this.storage.write(SOUND_STORAGE_KEY, String(isWanted));
  }

  private openContext(): AudioContext {
    const context = new AudioContext();
    context.addEventListener('statechange', () => this.followState(context));
    return context;
  }

  private followState(context: AudioContext): void {
    this.isRunning.set(context.state === 'running');
    if (this.isPlaying()) {
      this.melody.play(context);
    }
  }

  private playNotes(notes: readonly Note[]): void {
    notes.forEach((note) => this.playNote(note));
  }

  private playNote(note: Note): void {
    if (!this.context) {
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
