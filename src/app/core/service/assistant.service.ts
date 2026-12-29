import { Injectable, inject, signal } from '@angular/core';
import { AssistantApi, AssistantRestingError } from '../https/assistant.api';
import {
  HISTORY_LIMIT,
  type AnsweredQuestion,
  type AskStatus,
} from '../models/assistant/assistant';

/** Keeps the conversation while the visitor moves between pages. A reload starts a new one. */
@Injectable({ providedIn: 'root' })
export class AssistantService {
  private readonly api = inject(AssistantApi);
  private readonly answeredState = signal<readonly AnsweredQuestion[]>([]);
  private readonly openQuestionState = signal<string | null>(null);
  private readonly statusState = signal<AskStatus>('idle');

  readonly answered = this.answeredState.asReadonly();
  /** The question still without an answer. */
  readonly openQuestion = this.openQuestionState.asReadonly();
  readonly status = this.statusState.asReadonly();

  async ask(text: string): Promise<void> {
    const question = text.trim();
    if (!question || this.status() === 'asking') {
      return;
    }
    this.openQuestionState.set(question);
    this.statusState.set('asking');
    try {
      const answer = await this.api.ask({
        question,
        history: this.answered()
          .slice(-HISTORY_LIMIT)
          .map((past) => past.question),
      });
      this.answeredState.update((answered) => [...answered, { question, answer }]);
      this.openQuestionState.set(null);
      this.statusState.set('idle');
    } catch (error) {
      this.statusState.set(error instanceof AssistantRestingError ? 'resting' : 'failed');
    }
  }
}
