import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../shared/shared-module';
import { Contact } from './contact/contact';
import { MessageForm } from './contact/message-form/message-form';

const routes: Routes = [{ path: '', component: Contact }];

@NgModule({
  declarations: [Contact, MessageForm],
  imports: [RouterModule.forChild(routes), ReactiveFormsModule, SharedModule],
})
export class ContactModule {}
