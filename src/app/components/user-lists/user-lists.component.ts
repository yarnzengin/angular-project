import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-lists',
  templateUrl: './user-lists.component.html',
  styleUrl: './user-lists.component.scss'
})
export class UserListsComponent implements OnInit {
  users: any[] = [];
  filteredUsers: any[] = [];
  searchTerm: string = '';

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit() {
    this.http.get('https://jsonplaceholder.typicode.com/users')   .subscribe({
      next: (data: any) => {
        this.users = data;
        this.filteredUsers = data;
      },
      error: (error) => {
        console.error('Kullanıcı bilgileri yüklenemedi:', error);
      }
    });
  }

  onSearchChange() {
    if (!this.searchTerm || this.searchTerm.trim() === '') {
      this.filteredUsers = this.users;
    } else {
      const search = this.searchTerm.toLowerCase().trim();
      this.filteredUsers = this.users.filter(user => 
        user.name.toLowerCase().includes(search)
      );
    }
  }

  onRowClick(userId: number) {
    this.router.navigate(['/user', userId]);
  }
}
