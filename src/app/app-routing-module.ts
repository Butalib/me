import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { IdlePreloadService } from './core/service/idle-preload.service';

const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./pages/layout/layout-module').then((module) => module.LayoutModule),
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      scrollPositionRestoration: 'enabled',
      preloadingStrategy: IdlePreloadService,
    }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
