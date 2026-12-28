import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PROJECTS } from '../../../../core/models/projects/projects';
import type { LoadView } from '../../../../core/models/shared/load-view';
import { HomeModule } from '../../home-module';
import { Featured } from './featured';

describe('Featured', () => {
  async function render(view: LoadView): Promise<HTMLElement> {
    await TestBed.configureTestingModule({ imports: [HomeModule], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(Featured);
    fixture.componentRef.setInput('view', view);
    fixture.componentRef.setInput('projects', PROJECTS);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('links every project to its own page', async () => {
    const element = await render('content');
    const links = Array.from(element.querySelectorAll('article a'), (link) => link.getAttribute('href'));
    expect(links).toEqual(PROJECTS.map(({ id }) => `/projects/${id}`));
  });

  it('shows placeholders while loading', async () => {
    const element = await render('loading');
    expect(element.querySelectorAll('app-skeleton').length).toBeGreaterThan(0);
    expect(element.querySelector('section')?.getAttribute('aria-busy')).toBe('true');
  });
});
