import { Location } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NAVIGATION_ITEMS } from '../../../../core/models/layout/navigation';
import { profile } from '../../../../core/models/profile/profile';
import { LayoutModule } from '../../layout-module';
import { Footer } from './footer';

describe('Footer', () => {
  async function openAt(path: string): Promise<HTMLElement> {
    await TestBed.configureTestingModule({
      imports: [LayoutModule],
      providers: [provideRouter([])],
    }).compileComponents();
    TestBed.inject(Location).go(path);
    const fixture = TestBed.createComponent(Footer);
    await fixture.whenStable();
    return fixture.nativeElement;
  }

  it('leads to every page in the open language, and to WhatsApp', async () => {
    const footer = await openAt('/ar/about');
    const links = [...footer.querySelectorAll('nav a')].map((link) => link.getAttribute('href'));
    expect(links).toHaveLength(NAVIGATION_ITEMS.length);
    expect(links.every((link) => link?.startsWith('/ar'))).toBe(true);
    expect(footer.querySelector<HTMLAnchorElement>('.footer__action')?.href).toContain(
      profile.phone.replace('+', ''),
    );
  });

  it.each(['/contact', '/ar/contact'])('does not repeat the message form on %s', async (path) => {
    const footer = await openAt(path);
    expect(footer.querySelector('.footer__action')).toBeNull();
    expect(footer.textContent).toContain(profile.email);
  });
});
