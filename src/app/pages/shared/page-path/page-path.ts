import { Pipe, inject, type PipeTransform } from '@angular/core';
import { LanguageService } from '../../../core/service/language.service';

/** Keeps a link in the language of the open page. Impure, because the language can change while the link stays. */
@Pipe({ name: 'pagePath', standalone: false, pure: false })
export class PagePath implements PipeTransform {
  private readonly language = inject(LanguageService);

  transform(path: string): string {
    return this.language.buildLink(path);
  }
}
