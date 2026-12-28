import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { contactCopy } from '../../../core/models/contact/copy';
import { profile } from '../../../core/models/profile/profile';
import { LanguageService } from '../../../core/service/language.service';

@Component({
  selector: 'app-contact',
  standalone: false,
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  protected readonly copy = inject(LanguageService).choose(contactCopy);
  protected readonly profile = profile;
}
