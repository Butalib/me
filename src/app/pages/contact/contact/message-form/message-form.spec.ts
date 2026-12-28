import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ContactModule } from '../../contact-module';
import { MessageForm } from './message-form';

describe('MessageForm', () => {
  let fixture: ComponentFixture<MessageForm>;
  let open: ReturnType<typeof vi.spyOn>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ContactModule], providers: [provideRouter([])] }).compileComponents();
    open = vi.spyOn(window, 'open').mockReturnValue(null);
    fixture = TestBed.createComponent(MessageForm);
    await fixture.whenStable();
  });

  afterEach(() => open.mockRestore());

  function find<Field extends HTMLElement>(selector: string): Field {
    return fixture.nativeElement.querySelector(selector);
  }

  async function submit(name: string, message: string): Promise<void> {
    const values: [string, string][] = [['#message-name', name], ['#message-text', message]];
    for (const [selector, value] of values) {
      const field = find<HTMLInputElement>(selector);
      field.value = value;
      field.dispatchEvent(new Event('input'));
    }
    find('button').click();
    await fixture.whenStable();
  }

  it('opens WhatsApp with the name and the message written', async () => {
    await submit(' Sara ', 'A system & a site?');
    const url = new URL(open.mock.calls[0][0] as string);

    expect(url.origin + url.pathname).toBe('https://wa.me/201550806171');
    expect(url.searchParams.get('text')).toBe('Hello Ahmed, I am Sara.\n\nA system & a site?');
  });

  it('asks for what is missing instead of opening an empty chat', async () => {
    await submit('Sara', '   ');

    expect(open).not.toHaveBeenCalled();
    expect(find('#message-text-error').textContent).toContain('Write a line');
    expect(find('#message-name-error').textContent?.trim()).toBe('');
  });
});
