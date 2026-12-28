import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { layoutCopy } from '../../../../core/models/layout/copy';
import { SoundService } from '../../../../core/service/sound.service';
import { ThemeService } from '../../../../core/service/theme.service';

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

  protected readonly copy = layoutCopy;
  protected readonly isSoundPlaying = this.sound.isPlaying;
  protected readonly soundLabel = computed(() =>
    this.isSoundPlaying() ? this.copy.soundOn : this.copy.soundOff,
  );
  protected readonly isLight = computed(() => this.theme.theme() === 'light');
  protected readonly themeLabel = computed(() => (this.isLight() ? this.copy.useDark : this.copy.useLight));

  protected toggleTheme(): void {
    this.theme.toggle();
  }

  protected toggleSound(): void {
    this.sound.toggle();
  }
}
