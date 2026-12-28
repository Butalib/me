import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { skillFilesCopy } from '../../../../../core/models/ai-work/copy';
import type { MarkdownBlock } from '../../../../../core/models/ai-work/markdown';
import { buildSkillFileUrl, type SkillFileId } from '../../../../../core/models/ai-work/skill-files';
import type { LoadView } from '../../../../../core/models/shared/load-view';
import { LanguageService } from '../../../../../core/service/language.service';
import { SkillFilesService } from '../../../../../core/service/skill-files.service';

@Component({
  selector: 'app-skill-file',
  standalone: false,
  templateUrl: './skill-file.html',
  styleUrl: './skill-file.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkillFile {
  readonly fileId = input.required<SkillFileId>();

  private readonly skillFilesService = inject(SkillFilesService);

  protected readonly copy = inject(LanguageService).choose(skillFilesCopy);
  protected readonly text = computed(() => this.copy().files[this.fileId()]);
  protected readonly url = computed(() => buildSkillFileUrl(this.fileId()));
  protected readonly view = signal<LoadView>('idle');
  protected readonly blocks = signal<readonly MarkdownBlock[]>([]);

  protected async loadWhenOpened(event: Event): Promise<void> {
    const isOpen = (event.target as HTMLDetailsElement).open;
    if (!isOpen || this.view() === 'loading' || this.view() === 'content') {
      return;
    }
    this.view.set('loading');
    try {
      this.blocks.set(await this.skillFilesService.load(this.fileId()));
      this.view.set('content');
    } catch {
      this.view.set('error');
    }
  }
}
