import { FormsModule } from '@angular/forms';
import { UserBioComponent } from '../user-bio/user-bio.component';
import { Component } from '@angular/core';
import { User } from '../../models/user';

import { UserCardComponent } from '../user-card/user-card.component';
import { UserStatusComponent } from '../user-status/user-status.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,

  imports: [
  UserCardComponent,
  UserStatusComponent,
  UserBioComponent,
  FormsModule
],  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {

  user: User = {
    name: 'John Doe',
    age: 25,
    photoUrl: 'https://i.pravatar.cc/150?img=12',
    isOnline: true,
    bio: 'I am learning Angular and TypeScript.'
  };

  onStatusChanged(newStatus: boolean) {
    this.user.isOnline = newStatus;
  }

onBioChanged(event: any) {
  const value = event?.target?.value ?? event;
  this.user.bio = value;
}
}