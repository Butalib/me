import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { layoutCopy } from '../../../../../core/models/layout/copy';
import { NAVIGATION_ITEMS } from '../../../../../core/models/layout/navigation';
import { ActiveNavigationService } from '../../../../../core/service/active-navigation.service';
import { LanguageService } from '../../../../../core/service/language.service';

/** Tabs at the bottom on phones and tablets, a row of links in the top bar on desktop. */
@Component({
  selector: 'app-navigation',
  standalone: false,
  templateUrl: './navigation.html',
  styleUrl: './navigation.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Navigation {
  protected readonly language = inject(LanguageService).language;
  protected readonly copy = inject(LanguageService).choose(layoutCopy);
  protected readonly navigationItems = NAVIGATION_ITEMS;
  protected readonly activeItem = inject(ActiveNavigationService).activeItem;
  protected readonly activeIndex = computed(() =>
    NAVIGATION_ITEMS.findIndex((item) => item === this.activeItem()),
  );
}
