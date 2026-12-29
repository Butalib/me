import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  viewChild,
} from '@angular/core';
import { QUESTION_LIMIT } from '../../../../core/models/assistant/assistant';
import { assistantCopy } from '../../../../core/models/assistant/copy';
import { profile } from '../../../../core/models/profile/profile';
import { AssistantService } from '../../../../core/service/assistant.service';
import { LanguageService } from '../../../../core/service/language.service';
import { buildWhatsAppUrl } from '../../../../core/service/whatsapp-link';
import { Conversation } from './conversation/conversation';

@Component({
  selector: 'app-assistant',
  standalone: false,
  templateUrl: './assistant.html',
  styleUrl: './assistant.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Assistant {
  private readonly assistant = inject(AssistantService);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private readonly conversation = viewChild.required(Conversation);

  protected readonly copy = inject(LanguageService).choose(assistantCopy);
  protected readonly questionLimit = QUESTION_LIMIT;
  protected readonly status = this.assistant.status;
  /** A question without an answer goes to WhatsApp, so it is not typed twice. */
  protected readonly whatsAppUrl = computed(() =>
    buildWhatsAppUrl(profile.phone, this.assistant.openQuestion() ?? this.copy().greeting),
  );

  protected open(): void {
    this.dialog().nativeElement.showModal();
    this.conversation().showLatest();
  }

  protected close(): void {
    this.dialog().nativeElement.close();
  }

  /** The panel fills the dialog, so a press on the dialog itself is a press around the panel. */
  protected closeOutside(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) {
      this.close();
    }
  }

  protected submit(event: Event, field: HTMLInputElement): void {
    event.preventDefault();
    if (this.status() !== 'asking') {
      void this.assistant.ask(field.value);
      field.value = '';
    }
  }
}
