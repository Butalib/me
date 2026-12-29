import { Injectable } from '@angular/core';
import { ASK_PATH, type AskRequest, type AskResponse } from '../models/assistant/assistant';

const DAILY_ALLOWANCE_USED = 503;

export class AssistantRestingError extends Error {}

@Injectable({ providedIn: 'root' })
export class AssistantApi {
  async ask(request: AskRequest): Promise<string> {
    const response = await fetch(ASK_PATH, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
    });
    if (response.status === DAILY_ALLOWANCE_USED) {
      throw new AssistantRestingError('The free answers of the day are used up.');
    }
    if (!response.ok) {
      throw new Error(`The assistant replied with status ${response.status}.`);
    }
    const { answer }: AskResponse = await response.json();
    return answer;
  }
}
