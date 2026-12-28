import { TestBed } from '@angular/core/testing';
import { SOUND_STORAGE_KEY } from '../models/sound/sound-cue';
import { SoundService } from './sound.service';

describe('SoundService', () => {
  const createContext = vi.fn();

  beforeEach(() => {
    createContext.mockClear();
    vi.stubGlobal('AudioContext', class {
      constructor() {
        createContext();
      }
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    localStorage.clear();
  });

  it('is on by default and stays silent before a gesture', () => {
    const sound = TestBed.inject(SoundService);
    sound.play('press');
    expect(sound.isEnabled()).toBe(true);
    expect(createContext).not.toHaveBeenCalled();
  });

  it('opens one audio context however often it is unlocked', () => {
    const sound = TestBed.inject(SoundService);
    sound.unlock();
    sound.unlock();
    expect(createContext).toHaveBeenCalledTimes(1);
  });

  it('respects a remembered off preference', () => {
    localStorage.setItem(SOUND_STORAGE_KEY, 'false');
    const sound = TestBed.inject(SoundService);
    sound.unlock();
    expect(sound.isEnabled()).toBe(false);
    expect(createContext).not.toHaveBeenCalled();
  });

  it('remembers being turned off', () => {
    TestBed.inject(SoundService).toggle();
    expect(localStorage.getItem(SOUND_STORAGE_KEY)).toBe('false');
  });
});
