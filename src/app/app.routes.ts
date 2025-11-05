import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', redirectTo: 'users', pathMatch: 'full' },
    { 
      path: 'users', 
      loadChildren: () => import('./components/user-lists/user-lists.module').then(m => m.UserListsModule)
    },
    { 
      path: 'user/:id', 
      loadChildren: () => import('./components/users-detail/users-detail.module').then(m => m.UsersDetailModule)
    },
  ];
