import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { layoutCopy } from '../../../../../core/models/layout/copy';
import { NAVIGATION_ITEMS, type NavigationItem } from '../../../../../core/models/layout/navigation';
import { ActiveNavigationService } from '../../../../../core/service/active-navigation.service';
import { LanguageService } from '../../../../../core/service/language.service';
import { PageScrollService } from '../../../../../core/service/page-scroll.service';

/** Tabs at the bottom on phones and tablets, a row of links in the top bar on desktop. */
@Component({
  selector: 'app-navigation',
  standalone: false,
  templateUrl: './navigation.html',
  styleUrl: './navigation.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Navigation {
  private readonly languageService = inject(LanguageService);
  private readonly pageScroll = inject(PageScrollService);

  protected readonly language = this.languageService.language;
  protected readonly copy = this.languageService.choose(layoutCopy);
  protected readonly navigationItems = NAVIGATION_ITEMS;
  protected readonly activeItem = inject(ActiveNavigationService).activeItem;
  protected readonly activeIndex = computed(() =>
    NAVIGATION_ITEMS.findIndex((item) => item === this.activeItem()),
  );

  /** The router ignores a link to the open page, so pressing it goes back to the top as in phone apps. */
  protected scrollIfOpen(item: NavigationItem): void {
    if (item.path === this.languageService.pagePath()) {
      this.pageScroll.scrollToTop();
    }
  }
}
