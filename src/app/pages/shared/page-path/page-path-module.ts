import { NgModule } from '@angular/core';
import { PagePath } from './page-path';

/** Separate from SharedModule because the top bar needs links and nothing else. */
@NgModule({ declarations: [PagePath], exports: [PagePath] })
export class PagePathModule {}
