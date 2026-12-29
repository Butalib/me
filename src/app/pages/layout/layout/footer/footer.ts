import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { contactCopy } from '../../../../core/models/contact/copy';
import { footerCopy } from '../../../../core/models/layout/copy';
import { NAVIGATION_ITEMS } from '../../../../core/models/layout/navigation';
import { profile } from '../../../../core/models/profile/profile';
import { LanguageService } from '../../../../core/service/language.service';
import { buildWhatsAppUrl } from '../../../../core/service/whatsapp-link';

@Component({
  selector: 'app-footer',
  standalone: false,
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  private readonly languageService = inject(LanguageService);

  protected readonly language = this.languageService.language;
  protected readonly copy = this.languageService.choose(footerCopy);
  protected readonly contact = this.languageService.choose(contactCopy);
  protected readonly pages = NAVIGATION_ITEMS;
  protected readonly profile = profile;
  protected readonly year = new Date().getFullYear();
  /** The contact page ends with its own message form. */
  protected readonly isInviting = computed(() => this.languageService.pagePath() !== '/contact');
  protected readonly whatsAppUrl = computed(() =>
    buildWhatsAppUrl(profile.phone, this.copy().greeting),
  );
}
