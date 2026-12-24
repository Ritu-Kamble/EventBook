
package com.eventbooking.eventbooking.controller;

import com.eventbooking.eventbooking.entity.ContactMessage;
import com.eventbooking.eventbooking.repository.ContactMessageRepository;

import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/contact-messages")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminContactMessageController {

    private final ContactMessageRepository contactMessageRepository;

    public AdminContactMessageController(
            ContactMessageRepository contactMessageRepository) {
        this.contactMessageRepository = contactMessageRepository;
    }

    // Get all contact messages
    @GetMapping
    public List<ContactMessage> getAllContactMessages() {

        return contactMessageRepository.findAll(
                Sort.by(Sort.Direction.DESC, "submittedAt")
        );
    }

    // Delete contact message by ID
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteContactMessage(@PathVariable Long id) {

        if (!contactMessageRepository.existsById(id)) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body("Contact message not found with ID: " + id);
        }

        contactMessageRepository.deleteById(id);

        return ResponseEntity.ok("Contact message deleted successfully.");
    }
}
