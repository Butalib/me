import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { TitleStrategy } from '@angular/router';
import { PageMetaService } from './core/service/page-meta.service';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';

@NgModule({
  declarations: [
    App
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(),
    { provide: TitleStrategy, useExisting: PageMetaService },
  ],
  bootstrap: [App]
})
export class AppModule { }
