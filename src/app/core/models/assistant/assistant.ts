export const ASK_PATH = '/api/ask';
export const QUESTION_LIMIT = 300;
/** Earlier questions sent along, so a follow-up question makes sense. */
export const HISTORY_LIMIT = 3;

export interface AnsweredQuestion {
  question: string;
  answer: string;
}

export interface AskRequest {
  question: string;
  /** Questions only. A visitor could rewrite the old answers and make them say anything. */
  history: readonly string[];
}

export interface AskResponse {
  answer: string;
}

/** `resting` means the free answers of the day are used up. */
export type AskStatus = 'idle' | 'asking' | 'failed' | 'resting';
