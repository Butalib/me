import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { ActiveNavigationService } from './active-navigation.service';

describe('ActiveNavigationService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([{ path: '**', children: [] }])] });
  });

  async function openPage(url: string): Promise<string | undefined> {
    const navigation = TestBed.inject(ActiveNavigationService);
    await TestBed.inject(Router).navigateByUrl(url);
    return navigation.activeItem()?.label.en;
  }

  it('points at the open page', async () => {
    expect(await openPage('/skills')).toBe('Skills');
    expect(await openPage('/')).toBe('Home');
  });

  it('keeps Projects marked while one project is open', async () => {
    expect(await openPage('/projects/zubair')).toBe('Projects');
  });

  it('keeps Skills marked on the page about working with AI', async () => {
    expect(await openPage('/skills/ai')).toBe('Skills');
  });

  it('marks the same tab on the Arabic pages', async () => {
    expect(await openPage('/ar')).toBe('Home');
    expect(await openPage('/ar/projects/zubair')).toBe('Projects');
  });

  it('marks nothing on an unknown page', async () => {
    expect(await openPage('/missing')).toBeUndefined();
  });
});
