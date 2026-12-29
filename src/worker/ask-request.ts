import {
  HISTORY_LIMIT,
  QUESTION_LIMIT,
  type AskRequest,
} from '../app/core/models/assistant/assistant';

/** Angle brackets could close our own tags or fake a turn of the model. The rest is invisible text. */
const HIDDEN_OR_MARKUP = /[<>\p{Cc}\p{Cf}\p{Co}]+/gu;

/** Returns null when the body is not a question the assistant can take. */
export function readAskRequest(body: unknown): AskRequest | null {
  if (!isRecord(body)) {
    return null;
  }
  const question = readQuestion(body['question']);
  const history = Array.isArray(body['history']) ? body['history'] : [];
  return question
    ? { question, history: history.slice(-HISTORY_LIMIT).map(readQuestion).filter(Boolean) }
    : null;
}

function readQuestion(value: unknown): string {
  return typeof value === 'string' && value.length <= QUESTION_LIMIT
    ? value.normalize('NFKC').replace(HIDDEN_OR_MARKUP, ' ').trim()
    : '';
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}
