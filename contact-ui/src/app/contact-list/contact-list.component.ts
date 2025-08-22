import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContactService, Contact } from '../contact.service';
import { ContactStateService } from '../contact-state.service';

@Component({
  selector: 'contact-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Contact List</h2>
    <ul>
      <li *ngFor="let contact of contacts">
        {{ contact.name }} - {{ contact.email }} - {{ contact.phone }}
        <button (click)="editContact(contact)">✏️</button>
        <button (click)="deleteContact(contact.id!)">🗑️</button>
      </li>
    </ul>
  `
})
export class ContactListComponent implements OnInit {
  @Output() switchToEdit = new EventEmitter<void>();
  contacts: Contact[] = [];

  constructor(
    private contactService: ContactService,
    private contactState: ContactStateService
  ) {}

  ngOnInit() {
    this.loadContacts();
  }

  loadContacts() {
    this.contactService.getContacts().subscribe(data => {
      this.contacts = data;
    });
  }

  deleteContact(id: number) {
    if (confirm('Delete this contact?')) {
      this.contactService.deleteContact(id).subscribe(() => {
        this.loadContacts();
      });
    }
  }

  editContact(contact: Contact) {
    this.contactState.selectContact(contact);
    this.switchToEdit.emit();
  }
}
