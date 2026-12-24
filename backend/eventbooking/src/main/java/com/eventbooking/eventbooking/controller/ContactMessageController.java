
package com.eventbooking.eventbooking.controller;

import com.eventbooking.eventbooking.entity.ContactMessage;
import com.eventbooking.eventbooking.service.ContactMessageService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = "http://localhost:5173")
public class ContactMessageController {

    private final ContactMessageService contactMessageService;

    public ContactMessageController(
            ContactMessageService contactMessageService) {
        this.contactMessageService = contactMessageService;
    }

    @PostMapping
    public ResponseEntity<?> submitMessage(
            @RequestBody ContactMessage contactMessage) {

        if (contactMessage.getName() == null ||
            contactMessage.getName().isBlank() ||
            contactMessage.getEmail() == null ||
            contactMessage.getEmail().isBlank() ||
            contactMessage.getSubject() == null ||
            contactMessage.getSubject().isBlank() ||
            contactMessage.getMessage() == null ||
            contactMessage.getMessage().isBlank()) {

            return ResponseEntity.badRequest()
                    .body("All fields are required.");
        }

        ContactMessage savedMessage =
                contactMessageService.saveMessage(contactMessage);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savedMessage);
    }
}

