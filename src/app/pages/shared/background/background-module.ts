import { NgModule } from '@angular/core';
import { Background } from './background';

/** Separate from SharedModule because only the layout shows it. */
@NgModule({ declarations: [Background], exports: [Background] })
export class BackgroundModule {}
