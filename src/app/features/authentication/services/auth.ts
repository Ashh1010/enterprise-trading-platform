import { inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { delay, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  route = inject(Router)
  private loggedIn = signal(false);
  userRole = signal('guest');

  login(role: 'admin' | 'user') {
    this.loggedIn.set(true);
    this.userRole.set(role);
    localStorage.setItem('token', 'Aqwerty');
    localStorage.setItem('role', role);
  }

  logOut() {
    this.loggedIn.set(false);
    this.userRole.set('guest');
    localStorage.clear();
    this.route.navigate(['/']);
  }

  isAuthenticated() {
    return !!localStorage.getItem('token');
  }

  getRole() {
    return localStorage.getItem('role');
  }

  getUserData(): Observable<any> {
    return of({
      id: 235,
      name: 'Aftab',
      email: 'aftab@gmail.com',
      role: this.userRole()
    }).pipe(delay(2000));
  }
}
