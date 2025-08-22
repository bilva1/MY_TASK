package com.example.contactmanager.service;

import com.example.contactmanager.model.Contact;
import com.example.contactmanager.repository.ContactRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ContactService {

    @Autowired
    private ContactRepository repository;

    public List<Contact> getAllContacts() {
        return repository.findAll();
    }

    public Contact addContact(Contact contact) {
        return repository.save(contact);
    }

    public Contact updateContact(Long id, Contact updatedContact) {
        Optional<Contact> existing = repository.findById(id);
        if (existing.isPresent()) {
            Contact contact = existing.get();
            contact.setName(updatedContact.getName());
            contact.setEmail(updatedContact.getEmail());
            contact.setPhone(updatedContact.getPhone());
            return repository.save(contact);
        } else {
            throw new RuntimeException("Contact not found with id " + id);
        }
    }

    public void deleteContact(Long id) {
        repository.deleteById(id);
    }
}
