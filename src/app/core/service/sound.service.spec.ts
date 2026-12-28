import { TestBed } from '@angular/core/testing';
import { CUE_NOTES, SOUND_STORAGE_KEY } from '../models/sound/sound-cue';
import { SoundService } from './sound.service';

describe('SoundService', () => {
  const createContext = vi.fn();
  const resume = vi.fn(() => Promise.resolve());
  const playNote = vi.fn<() => void>();

  class FakeAudioContext {
    readonly resume = resume;

    constructor() {
      createContext();
    }
  }

  const createSound = (): SoundService => {
    const sound = TestBed.inject(SoundService);
    vi.spyOn(sound as unknown as { playNote: () => void }, 'playNote').mockImplementation(playNote);
    return sound;
  };

  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubGlobal('AudioContext', FakeAudioContext);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    localStorage.clear();
  });

  it('opens no audio before the first press', () => {
    expect(createSound().isOn()).toBe(true);
    expect(createContext).not.toHaveBeenCalled();
  });

  it('plays only the notes of a press, on one audio context', () => {
    const sound = createSound();
    sound.play('press');
    sound.play('press');
    expect(playNote).toHaveBeenCalledTimes(CUE_NOTES.press.length * 2);
    expect(createContext).toHaveBeenCalledOnce();
  });

  it('stays silent for a visitor who turned it off before', () => {
    localStorage.setItem(SOUND_STORAGE_KEY, 'false');
    const sound = createSound();
    sound.play('press');
    expect(sound.isOn()).toBe(false);
    expect(createContext).not.toHaveBeenCalled();
  });

  it('remembers being turned off and on', () => {
    const sound = createSound();
    sound.toggle();
    expect(sound.isOn()).toBe(false);
    expect(localStorage.getItem(SOUND_STORAGE_KEY)).toBe('false');
    sound.toggle();
    expect(sound.isOn()).toBe(true);
    expect(localStorage.getItem(SOUND_STORAGE_KEY)).toBe('true');
  });
});
