import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class PreferenceStorageService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  read(key: string): string | null {
    try {
      return this.isBrowser ? localStorage.getItem(key) : null;
    } catch {
      return null;
    }
  }

  /** Blocked storage only loses the preference, so the failure is ignored on purpose. */
  write(key: string, value: string): void {
    try {
      localStorage.setItem(key, value);
    } catch {
      return;
    }
  }
}
