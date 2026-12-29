import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { LayoutModule } from '../../layout-module';
import { Assistant } from './assistant';

describe('Assistant', () => {
  let fixture: ComponentFixture<Assistant>;
  const send = vi.fn<typeof fetch>();

  beforeEach(async () => {
    send.mockReset();
    vi.stubGlobal('fetch', send);
    await TestBed.configureTestingModule({ imports: [LayoutModule], providers: [provideRouter([])] }).compileComponents();
    fixture = TestBed.createComponent(Assistant);
    await fixture.whenStable();
  });

  afterEach(() => vi.unstubAllGlobals());

  const find = <Found extends HTMLElement>(selector: string): Found => fixture.nativeElement.querySelector(selector);
  const readConversation = (): string => find('.conversation').textContent ?? '';
  const settle = async (): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve));
    await fixture.whenStable();
  };

  async function ask(question: string): Promise<void> {
    find<HTMLInputElement>('input').value = question;
    find('.assistant__ask').click();
    await settle();
  }

  it('shows the answer, and sends it along with the next question', async () => {
    send.mockImplementation(async () => Response.json({ answer: 'He built one.' }));
    await ask(' A pharmacy system? ');
    expect(readConversation()).toContain('He built one.');
    expect(find<HTMLInputElement>('input').value).toBe('');

    await ask('Is it live?');
    expect(JSON.parse(send.mock.calls[1][1]?.body as string)).toEqual({
      question: 'Is it live?',
      history: [{ question: 'A pharmacy system?', answer: 'He built one.' }],
    });
  });

  it('asks a starter question with one press', async () => {
    send.mockImplementation(async () => Response.json({ answer: 'A lot.' }));
    find('.conversation__action').click();
    await settle();
    expect(readConversation()).toContain('What can Ahmed build for my business?');
    expect(readConversation()).toContain('A lot.');
  });

  it('ignores an empty question', async () => {
    await ask('   ');
    expect(send).not.toHaveBeenCalled();
  });

  it('offers another try after a failure, and the question on WhatsApp', async () => {
    send.mockResolvedValueOnce(new Response(null, { status: 502 }));
    await ask('Is it live?');
    expect(readConversation()).toContain('did not arrive');
    expect(find<HTMLAnchorElement>('.assistant__whatsapp').href).toContain('text=Is%20it%20live');

    send.mockResolvedValueOnce(Response.json({ answer: 'Yes.' }));
    find('.conversation__action').click();
    await settle();
    expect(readConversation()).toContain('Yes.');
    expect(readConversation()).not.toContain('did not arrive');
  });

  it('says when the answers of the day are used up', async () => {
    send.mockResolvedValue(new Response(null, { status: 503 }));
    await ask('Is it live?');
    expect(readConversation()).toContain('for today');
    expect(find('.conversation__action')).toBeNull();
  });
});
