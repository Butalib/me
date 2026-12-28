import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../shared/shared-module';
import { Contact } from './contact/contact';

const routes: Routes = [{ path: '', component: Contact, title: 'Contact, Ahmed Kamal Abotalib' }];

@NgModule({
  declarations: [Contact],
  imports: [RouterModule.forChild(routes), SharedModule],
})
export class ContactModule {}
