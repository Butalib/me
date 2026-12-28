import { ChangeDetectionStrategy, Component, DOCUMENT, ElementRef, inject, signal, viewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { messageFormCopy } from '../../../../core/models/contact/copy';
import { profile } from '../../../../core/models/profile/profile';
import { LanguageService } from '../../../../core/service/language.service';
import { buildWhatsAppUrl } from '../../../../core/service/whatsapp-link';

const HAS_TEXT = Validators.pattern(/\S/);

@Component({
  selector: 'app-message-form',
  standalone: false,
  templateUrl: './message-form.html',
  styleUrl: './message-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MessageForm {
  private readonly document = inject(DOCUMENT);
  private readonly nameField = viewChild.required<ElementRef<HTMLInputElement>>('nameField');
  private readonly messageField = viewChild.required<ElementRef<HTMLTextAreaElement>>('messageField');

  protected readonly copy = inject(LanguageService).choose(messageFormCopy);
  protected readonly isChecked = signal(false);
  protected readonly form = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required, HAS_TEXT] }),
    message: new FormControl('', { nonNullable: true, validators: [Validators.required, HAS_TEXT] }),
  });

  protected openWhatsApp(): void {
    this.isChecked.set(true);
    if (this.form.invalid) {
      this.focusFirstMistake();
      return;
    }
    const { name, message } = this.form.getRawValue();
    const text = this.copy().compose(name.trim(), message.trim());
    this.document.defaultView?.open(buildWhatsAppUrl(profile.phone, text), '_blank', 'noopener');
  }

  private focusFirstMistake(): void {
    const field = this.form.controls.name.invalid ? this.nameField() : this.messageField();
    field.nativeElement.focus();
  }
}
