import { TestBed } from '@angular/core/testing';
import { SOUND_STORAGE_KEY } from '../models/sound/sound-cue';
import { AmbientMelodyService } from './ambient-melody.service';
import { SoundService } from './sound.service';

describe('SoundService', () => {
  const createContext = vi.fn();
  const melody = { play: vi.fn(), stop: vi.fn() };
  let isAllowed: boolean;

  class FakeAudioContext extends EventTarget {
    state = 'suspended';

    constructor() {
      super();
      createContext();
    }

    resume(): Promise<void> {
      return this.change(isAllowed ? 'running' : 'suspended');
    }

    suspend(): Promise<void> {
      return this.change('suspended');
    }

    private async change(state: string): Promise<void> {
      this.state = state;
      this.dispatchEvent(new Event('statechange'));
    }
  }

  const createSound = (): SoundService => {
    const sound = TestBed.inject(SoundService);
    vi.spyOn(sound as unknown as { playNote: () => void }, 'playNote').mockReturnValue();
    return sound;
  };

  beforeEach(() => {
    vi.clearAllMocks();
    isAllowed = true;
    vi.stubGlobal('AudioContext', FakeAudioContext);
    TestBed.configureTestingModule({ providers: [{ provide: AmbientMelodyService, useValue: melody }] });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    localStorage.clear();
  });

  it('plays the melody as soon as the site opens when the browser allows it', () => {
    const sound = createSound();
    sound.start();
    expect(sound.isPlaying()).toBe(true);
    expect(melody.play).toHaveBeenCalledTimes(1);
  });

  it('starts on the first press when the browser blocked it, with the same audio context', () => {
    const sound = createSound();
    isAllowed = false;
    sound.start();
    expect(sound.isPlaying()).toBe(false);
    expect(sound.isOn()).toBe(true);
    isAllowed = true;
    sound.start();
    expect(sound.isPlaying()).toBe(true);
    expect(createContext).toHaveBeenCalledTimes(1);
  });

  it('stays silent for a visitor who turned it off before', () => {
    localStorage.setItem(SOUND_STORAGE_KEY, 'false');
    const sound = createSound();
    sound.start();
    expect(sound.isPlaying()).toBe(false);
    expect(sound.isOn()).toBe(false);
    expect(createContext).not.toHaveBeenCalled();
  });

  it('stops the melody and remembers being turned off', () => {
    const sound = createSound();
    sound.start();
    sound.toggle();
    expect(sound.isPlaying()).toBe(false);
    expect(melody.stop).toHaveBeenCalledTimes(1);
    expect(localStorage.getItem(SOUND_STORAGE_KEY)).toBe('false');
  });

  it('turns on when the button is the first thing pressed', () => {
    isAllowed = false;
    const sound = createSound();
    sound.start();
    isAllowed = true;
    sound.toggle();
    expect(sound.isPlaying()).toBe(true);
  });
});
