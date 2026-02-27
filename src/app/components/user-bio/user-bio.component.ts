import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-bio',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-bio.component.html',
  styleUrls: ['./user-bio.component.css']
})
export class UserBioComponent {
  @Input() bio: string = '';
  @Output() bioChanged = new EventEmitter<string>();

  localBio: string = '';

  ngOnChanges() {
    this.localBio = this.bio;
  }

  saveBio() {
    this.bioChanged.emit(this.localBio);
  }
}