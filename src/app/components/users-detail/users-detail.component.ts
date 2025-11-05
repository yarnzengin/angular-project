import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-users-detail',
  templateUrl: './users-detail.component.html',
  styleUrl: './users-detail.component.scss'
})
export class UsersDetailComponent implements OnInit {
  userId: number | null = null;
  user: any = null;
  loading: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient
  ) {}

  ngOnInit() {
    this.userId = +this.route.snapshot.paramMap.get('id')!;
    this.loadUserDetails();
  }

  loadUserDetails() {
    this.loading = true;
    this.http.get(`https://jsonplaceholder.typicode.com/users/${this.userId}`)
      .subscribe({
        next: (data: any) => {
          this.user = data;
          this.loading = false;
        },
        error: (error) => {
          console.error('Kullanıcı bilgileri yüklenirken hata:', error);
          this.loading = false;
        }
      });
  }

  goBack() {
    this.router.navigate(['/users']);
  }
}
