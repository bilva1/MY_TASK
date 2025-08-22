import { Injectable } from '@angular/core';
import { Contact } from './contact.service';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ContactStateService {
  private selectedContactSubject = new BehaviorSubject<Contact | null>(null);
  selectedContact$ = this.selectedContactSubject.asObservable();

  selectContact(contact: Contact) {
    this.selectedContactSubject.next(contact);
  }

  clearSelectedContact() {
    this.selectedContactSubject.next(null);
  }
}
