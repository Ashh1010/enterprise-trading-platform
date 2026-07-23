import { Component } from '@angular/core';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  constructor(private auth: AuthService, private router: Router) {}

  loginWithUserType(type: any) {
    this.auth.login(type);
    type == 'admin' ? this.router.navigate(['/dashboard']) : this.router.navigate(['/shell']);
  }

  logout() {
    this.auth.logOut();
  }
}
