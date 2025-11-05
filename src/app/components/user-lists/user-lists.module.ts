import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { TableModule } from 'primeng/table';
import { UserListsComponent } from './user-lists.component';

@NgModule({
  declarations: [
    UserListsComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    HttpClientModule,
    RouterModule.forChild([
      { path: '', component: UserListsComponent }
    ])
  ],
  exports: [
    UserListsComponent
  ]
})
export class UserListsModule { }
