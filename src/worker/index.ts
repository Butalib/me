import { ASK_PATH, type AskResponse } from '../app/core/models/assistant/assistant';
import { readAskRequest } from './ask-request';
import { answerQuestion, type TextModel } from './assistant';

const BODY_LIMIT = 8_000;
/** Workers AI answers with this code when the free allowance of the day is used up. */
const DAILY_ALLOWANCE_USED = /\b3036\b|daily free allocation/;

export interface Environment {
  ASSETS: { fetch(request: Request): Promise<Response> };
  AI: TextModel;
  VISITOR_LIMIT: { limit(options: { key: string }): Promise<{ success: boolean }> };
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
  if (!(await isWithinLimit(request, environment))) {
    return refuse(429);
  }
  const question = readAskRequest(await readJson(request));
  if (!question) {
    return refuse(400);
  }
  try {
    return respond({ answer: await answerQuestion(environment.AI, question) });
  } catch (error) {
    console.error('The assistant could not answer.', error);
    return refuse(DAILY_ALLOWANCE_USED.test(String(error)) ? 503 : 502);
  }
}

async function isWithinLimit(request: Request, { VISITOR_LIMIT }: Environment): Promise<boolean> {
  const { success } = await VISITOR_LIMIT.limit({ key: request.headers.get('CF-Connecting-IP') ?? 'unknown' });
  return success;
}

async function readJson(request: Request): Promise<unknown> {
  const body = await request.text();
  if (body.length > BODY_LIMIT) {
    return null;
  }
  try {
    return JSON.parse(body);
  } catch {
    return null;
  }
}

function respond(answer: AskResponse): Response {
  return Response.json(answer, { headers: { 'Cache-Control': 'no-store' } });
}

function refuse(status: number): Response {
  return new Response(null, { status, headers: { 'Cache-Control': 'no-store' } });
}
