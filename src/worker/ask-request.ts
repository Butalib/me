import {
  ANSWER_LIMIT,
  HISTORY_LIMIT,
  QUESTION_LIMIT,
  type AnsweredQuestion,
  type AskRequest,
} from '../app/core/models/assistant/assistant';

/** Returns null when the body is not a question the assistant can take. */
export function readAskRequest(body: unknown): AskRequest | null {
  if (!isRecord(body)) {
    return null;
  }
  const question = readText(body['question'], QUESTION_LIMIT);
  const history = Array.isArray(body['history']) ? body['history'] : [];
  return question ? { question, history: history.slice(-HISTORY_LIMIT).flatMap(readAnsweredQuestion) } : null;
}

function readAnsweredQuestion(value: unknown): AnsweredQuestion[] {
  if (!isRecord(value)) {
    return [];
  }
  const question = readText(value['question'], QUESTION_LIMIT);
  const answer = readText(value['answer'], ANSWER_LIMIT);
  return question && answer ? [{ question, answer }] : [];
}

function readText(value: unknown, limit: number): string {
  return typeof value === 'string' && value.length <= limit ? value.trim() : '';
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}
