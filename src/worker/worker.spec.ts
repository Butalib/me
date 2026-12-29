import worker, { type Environment } from './index';
import { describeSite } from './knowledge';
import { PROJECTS } from '../app/core/models/projects/projects';

const SITE = 'https://site.example';

describe('worker', () => {
  const run = vi.fn();
  const limit = vi.fn();
  const fetchAsset = vi.fn();
  const environment: Environment = { AI: { run }, VISITOR_LIMIT: { limit }, ASSETS: { fetch: fetchAsset } };

  beforeEach(() => {
    vi.resetAllMocks();
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    limit.mockResolvedValue({ success: true });
    run.mockResolvedValue({ choices: [{ message: { content: ' **Yes**, he built one. ' } }] });
  });

  function ask(body: unknown, origin = SITE): Promise<Response> {
    const init = { method: 'POST', headers: { Origin: origin }, body: JSON.stringify(body) };
    return worker.fetch(new Request(`${SITE}/api/ask`, init), environment);
  }

  it('answers from the text of the site, with the earlier questions', async () => {
    const response = await ask({ question: ' Is it live? ', history: [{ question: 'A pharmacy?', answer: 'Yes.' }] });
    const { messages } = run.mock.calls[0][1];

    expect(await response.json()).toEqual({ answer: 'Yes, he built one.' });
    expect(messages[0].content).toContain(describeSite());
    expect(messages.slice(1)).toEqual([
      { role: 'user', content: 'A pharmacy?' },
      { role: 'assistant', content: 'Yes.' },
      { role: 'user', content: 'Is it live?' },
    ]);
  });

  it('knows every project', () => {
    const site = describeSite();
    expect(PROJECTS.filter(({ title }) => !site.includes(title))).toEqual([]);
  });

  it.each([
    ['an empty question', { question: '  ' }],
    ['a question that is too long', { question: 'a'.repeat(301) }],
    ['something else', 'hello'],
  ])('refuses %s without using the model', async (_name, body) => {
    expect((await ask(body)).status).toBe(400);
    expect(run).not.toHaveBeenCalled();
  });

  it('refuses other sites and visitors who ask too often', async () => {
    expect((await ask({ question: 'Hi' }, 'https://other.example')).status).toBe(403);
    limit.mockResolvedValue({ success: false });
    expect((await ask({ question: 'Hi' })).status).toBe(429);
    expect(run).not.toHaveBeenCalled();
  });

  it('tells a finished daily allowance apart from a failure', async () => {
    run.mockRejectedValueOnce(new Error('3036: You have used up your daily free allocation of 10,000 neurons.'));
    expect((await ask({ question: 'Hi' })).status).toBe(503);
    run.mockResolvedValueOnce({ choices: [{ message: { content: '' } }] });
    expect((await ask({ question: 'Hi' })).status).toBe(502);
  });

  it('serves the pages for every other address', async () => {
    const request = new Request(`${SITE}/about`);
    await worker.fetch(request, environment);
    expect(fetchAsset).toHaveBeenCalledWith(request);
  });
});
