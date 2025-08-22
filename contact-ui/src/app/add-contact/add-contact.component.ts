import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContactService, Contact } from '../contact.service';
import { ContactStateService } from '../contact-state.service';

@Component({
  selector: 'add-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2>{{ contact.id ? 'Edit' : 'Add' }} Contact</h2>
    <form (ngSubmit)="save()">
      <label>Name: <input [(ngModel)]="contact.name" name="name" required /></label><br />
      <label>Email: <input [(ngModel)]="contact.email" name="email" required /></label><br />
      <label>Phone: <input [(ngModel)]="contact.phone" name="phone" required /></label><br />
      <button type="submit">{{ contact.id ? 'Update' : 'Save' }}</button>
      <button type="button" (click)="reset()">Cancel</button>
    </form>
  `
})
export class AddContactComponent implements OnInit {
  contact: Contact = { name: '', email: '', phone: '' };

  @Output() saved = new EventEmitter<void>();

  constructor(
    private contactService: ContactService,
    private contactState: ContactStateService
  ) {}

  ngOnInit() {
    this.contactState.selectedContact$.subscribe(contact => {
      if (contact) {
        this.contact = { ...contact }; // shallow copy
      }
    });
  }

  save() {
    const op = this.contact.id
      ? this.contactService.updateContact(this.contact.id, this.contact)
      : this.contactService.addContact(this.contact);

    op.subscribe(() => {
      alert(this.contact.id ? 'Updated!' : 'Saved!');
      this.reset();
      this.saved.emit();
    });
  }

  reset() {
    this.contact = { name: '', email: '', phone: '' };
    this.contactState.clearSelectedContact();
  }
}
