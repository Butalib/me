import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterRenderEffect,
  computed,
  inject,
  viewChild,
} from '@angular/core';
import { assistantCopy } from '../../../../../core/models/assistant/copy';
import { AssistantService } from '../../../../../core/service/assistant.service';
import { LanguageService } from '../../../../../core/service/language.service';

@Component({
  selector: 'app-conversation',
  standalone: false,
  templateUrl: './conversation.html',
  styleUrl: './conversation.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Conversation {
  private readonly assistant = inject(AssistantService);
  private readonly list = viewChild.required<ElementRef<HTMLElement>>('conversation');

  protected readonly copy = inject(LanguageService).choose(assistantCopy);
  protected readonly answered = this.assistant.answered;
  protected readonly openQuestion = this.assistant.openQuestion;
  protected readonly status = this.assistant.status;
  protected readonly isEmpty = computed(() => !this.answered().length && !this.openQuestion());

  constructor() {
    afterRenderEffect(() => {
      this.answered();
      this.status();
      this.showLatest();
    });
  }

  /** The newest question goes to the top, with its answer under it. */
  showLatest(): void {
    const list = this.list().nativeElement;
    const latest = list.querySelector<HTMLElement>('.conversation__exchange:last-of-type');
    list.scrollTop = latest?.offsetTop ?? 0;
  }

  /** The pressed button disappears, so the focus moves to the conversation. */
  protected ask(question: string): void {
    this.list().nativeElement.focus();
    void this.assistant.ask(question);
  }
}
