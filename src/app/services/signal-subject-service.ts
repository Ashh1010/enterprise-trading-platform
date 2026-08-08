import { Injectable, signal, WritableSignal } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';

export interface User{
  id: number,
  name: string,
  email: string
}

@Injectable({
  providedIn: 'root',
})
export class SignalSubjectService {
  private userSignal: WritableSignal<User | null> = signal(null)
  readonly user = this.userSignal.asReadonly()



  private notificationSubject = new Subject<string>();
  notification$ = this.notificationSubject.asObservable();

  private bSubject = new BehaviorSubject<'light' | 'dark'>('dark');
  bUser$ = this.bSubject.asObservable();

  showUser(message: string) {
    this.notificationSubject.next(message);
  }

  login(user: User) {
    this.userSignal.set(user)
  }

  logout() {
    this.userSignal.set(null)
  }

  themeChange() {
    const currentTheme = this.bSubject.value === 'dark' ? 'light' : 'dark';
    this.bSubject.next(currentTheme);
  }

}
