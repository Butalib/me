import { Injectable, inject, signal } from '@angular/core';
import { CUE_NOTES, SOUND_STORAGE_KEY, type Note, type SoundCue } from '../models/sound/sound-cue';
import { PreferenceStorageService } from './preference-storage.service';

const ATTACK_SECONDS = 0.004;
const SILENCE = 0.0001;
const OVERTONE_RATIO = 5.4;
const OVERTONE_GAIN = 0.18;
const OVERTONE_DECAY = 0.35;

/** Short sounds that answer a press. Nothing plays by itself. */
@Injectable({ providedIn: 'root' })
export class SoundService {
  private readonly storage = inject(PreferenceStorageService);
  private readonly isWanted = signal(this.storage.read(SOUND_STORAGE_KEY) !== 'false');
  private context: AudioContext | null = null;

  readonly isOn = this.isWanted.asReadonly();

  toggle(): void {
    if (this.isWanted()) {
      this.play('switchOff');
      this.setWanted(false);
    } else {
      this.setWanted(true);
      this.play('switchOn');
    }
  }

  /** The browser allows sound only after a press, so the audio opens with the first cue. */
  play(cue: SoundCue): void {
    if (!this.isWanted() || typeof AudioContext === 'undefined') {
      return;
    }
    this.context ??= new AudioContext();
    void this.context.resume();
    this.playNotes(CUE_NOTES[cue]);
  }

  private setWanted(isWanted: boolean): void {
    this.isWanted.set(isWanted);
    this.storage.write(SOUND_STORAGE_KEY, String(isWanted));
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
