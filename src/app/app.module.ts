import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppRoutingModule } from './app-routing.module';
import { UserListsModule } from './components/user-lists/user-lists.module';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    AppRoutingModule,
    UserListsModule
  ],
  providers: [],
})
export class AppModule { }
