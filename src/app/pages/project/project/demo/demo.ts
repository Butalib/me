import { ChangeDetectionStrategy, Component, computed, inject, input, linkedSignal } from '@angular/core';
import { projectCopy } from '../../../../core/models/projects/copy';
import type { DemoStep } from '../../../../core/models/projects/project';
import { LanguageService } from '../../../../core/service/language.service';

@Component({
  selector: 'app-demo',
  standalone: false,
  templateUrl: './demo.html',
  styleUrl: './demo.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Demo {
  readonly steps = input.required<readonly DemoStep[]>();

  protected readonly copy = inject(LanguageService).choose(projectCopy);
  protected readonly activeIndex = linkedSignal({ source: this.steps, computation: () => 0 });
  protected readonly activeStep = computed(() => this.steps()[this.activeIndex()]);

  protected show(index: number): void {
    this.activeIndex.set(index);
  }

  protected move(distance: number): void {
    const stepCount = this.steps().length;
    this.activeIndex.update((index) => (index + distance + stepCount) % stepCount);
  }
}
