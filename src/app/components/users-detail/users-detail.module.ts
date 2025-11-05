import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TableModule } from 'primeng/table';
import { UsersDetailComponent } from './users-detail.component';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [
    UsersDetailComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    HttpClientModule,
    RouterModule.forChild([
      { path: '', component: UsersDetailComponent }
    ])
  ],
  exports: [
    UsersDetailComponent
  ]
})
export class UsersDetailModule { }
