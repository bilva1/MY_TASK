import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AddContactComponent } from './add-contact/add-contact.component';
import { ContactListComponent } from './contact-list/contact-list.component';
import { ContactStateService } from './contact-state.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, AddContactComponent, ContactListComponent],
  template: `
    <h1>📇 Contact Manager</h1>
    <div style="margin-bottom: 20px;">
      <button (click)="view = 'list'">📒 View Contacts</button>
      <button (click)="addNew()">➕ Add Contact</button>
    </div>

    <contact-list *ngIf="view === 'list'" (switchToEdit)="switchToEdit()"></contact-list>
    <add-contact *ngIf="view === 'add'" (saved)="onSaved()"></add-contact>
  `
})
export class AppComponent implements OnInit {
  view: 'list' | 'add' = 'list';

  constructor(private contactState: ContactStateService) {}

  ngOnInit() {
    this.contactState.selectedContact$.subscribe(contact => {
      if (contact) this.view = 'add';
    });
  }

  switchToEdit() {
    this.view = 'add';
  }

  addNew() {
    this.contactState.clearSelectedContact();
    this.view = 'add';
  }

  onSaved() {
    this.view = 'list';
  }
}
