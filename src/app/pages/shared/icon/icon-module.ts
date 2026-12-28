import { NgModule } from '@angular/core';
import { Icon } from './icon';

/** Separate from SharedModule because the top bar needs icons and nothing else. */
@NgModule({ declarations: [Icon], exports: [Icon] })
export class IconModule {}
