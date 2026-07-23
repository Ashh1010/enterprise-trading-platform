import { Component, signal } from '@angular/core';
import { AuthService } from '../authentication/services/auth';
import { CanComponentDeactivate } from '../authentication/interfaces/candeactivate.interface';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { UserData } from '../authentication/interfaces/userData.interface';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements CanComponentDeactivate {
  hasUnsavedChanges = true;
  user: any = '';
  userType: any;
  constructor(public auth: AuthService, private route: ActivatedRoute) {}

  ngOnInit() {
    this.user = this.route.snapshot.data['data'];
    this.userType = this.auth.userRole();
  }

  canDeactivate(): boolean {
    return !this.hasUnsavedChanges || confirm('Discard Unsaved changes?')
  }

  logOut() {
    this.auth.logOut();
  }
}

