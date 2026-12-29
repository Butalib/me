import { ASK_PATH, type AskResponse } from '../app/core/models/assistant/assistant';
import { readAskRequest } from './ask-request';
import { answerQuestion, type TextModel } from './assistant';
import { nameVisitor } from './visitor-day';

export { VisitorDay } from './visitor-day';

const BODY_LIMIT = 8_000;
const DAY_USED = 503;
/** Workers AI answers with this code when the free allowance of the day is used up. */
const DAILY_ALLOWANCE_USED = /\b3036\b|daily free allocation/;

export interface Environment {
  ASSETS: { fetch(request: Request): Promise<Response> };
  AI: TextModel;
  VISITOR_LIMIT: { limit(options: { key: string }): Promise<{ success: boolean }> };
  VISITOR_DAY: { getByName(name: string): { fetch(address: string): Promise<Response> } };
}

export default {
  fetch(request: Request, environment: Environment): Promise<Response> {
    const isQuestion = new URL(request.url).pathname === ASK_PATH;
    return isQuestion ? handleQuestion(request, environment) : environment.ASSETS.fetch(request);
  },
};

async function handleQuestion(request: Request, environment: Environment): Promise<Response> {
  if (request.method !== 'POST') {
    return new Response(null, { status: 405, headers: { Allow: 'POST' } });
  }
  if (request.headers.get('Origin') !== new URL(request.url).origin) {
    return refuse(403);
  }
  const visitor = nameVisitor(request.headers.get('CF-Connecting-IP'));
  if (!(await environment.VISITOR_LIMIT.limit({ key: visitor })).success) {
    return refuse(429);
  }
  const question = readAskRequest(await readJson(request));
  if (!question) {
    return refuse(400);
  }
  try {
    if (!(await environment.VISITOR_DAY.getByName(visitor).fetch('https://visitor/')).ok) {
      return refuse(DAY_USED);
    }
    return respond({ answer: await answerQuestion(environment.AI, question) });
  } catch (error) {
    console.error('The assistant could not answer.', error);
    return refuse(DAILY_ALLOWANCE_USED.test(String(error)) ? DAY_USED : 502);
  }
}

async function readJson(request: Request): Promise<unknown> {
  try {
    return JSON.parse(await readText(request));
  } catch {
    return null;
  }
}

/** Stops at the limit, so a huge body is never held in memory. */
async function readText(request: Request): Promise<string> {
  const reader = request.body?.pipeThrough(new TextDecoderStream()).getReader();
  let text = '';
  for (let part = await reader?.read(); part?.value !== undefined; part = await reader?.read()) {
    text += part.value;
    if (text.length > BODY_LIMIT) {
      await reader?.cancel();
      return '';
    }
  }
  return text;
}

function respond(answer: AskResponse): Response {
  return Response.json(answer, { headers: { 'Cache-Control': 'no-store' } });
}

function refuse(status: number): Response {
  return new Response(null, { status, headers: { 'Cache-Control': 'no-store' } });
}
