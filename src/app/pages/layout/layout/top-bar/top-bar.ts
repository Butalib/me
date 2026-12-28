import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { layoutCopy } from '../../../../core/models/layout/copy';
import { SoundService } from '../../../../core/service/sound.service';
import { ThemeService } from '../../../../core/service/theme.service';
import { LanguageService } from '../../../../core/service/language.service';

@Component({
  selector: 'app-top-bar',
  standalone: false,
  templateUrl: './top-bar.html',
  styleUrl: './top-bar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TopBar {
  private readonly sound = inject(SoundService);
  private readonly theme = inject(ThemeService);
  private readonly language = inject(LanguageService);

  protected readonly copy = this.language.choose(layoutCopy);
  protected readonly otherLanguage = this.language.otherLanguage;
  protected readonly otherLanguagePath = this.language.otherLanguagePath;
  protected readonly isSoundOn = this.sound.isOn;
  protected readonly soundLabel = computed(() => (this.isSoundOn() ? this.copy().soundOn : this.copy().soundOff));
  protected readonly isLight = computed(() => this.theme.theme() === 'light');
  protected readonly themeLabel = computed(() => (this.isLight() ? this.copy().useDark : this.copy().useLight));

  protected toggleTheme(): void {
    this.theme.toggle();
  }

  protected toggleSound(): void {
    this.sound.toggle();
  }
}
