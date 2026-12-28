import { ChangeDetectionStrategy, Component } from '@angular/core';
import { contactCopy } from '../../../core/models/contact/copy';
import { profile } from '../../../core/models/profile/profile';

@Component({
  selector: 'app-contact',
  standalone: false,
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  protected readonly copy = contactCopy;
  protected readonly profile = profile;
}
