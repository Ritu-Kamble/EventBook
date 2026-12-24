
package com.eventbooking.eventbooking.controller;

import com.eventbooking.eventbooking.dto.PaymentRequest;
import com.eventbooking.eventbooking.dto.PaymentResponse;
import com.eventbooking.eventbooking.service.PaymentService;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    // Process Payment
    @PostMapping("/process")
    public ResponseEntity<PaymentResponse> processPayment(
            @Valid @RequestBody PaymentRequest request,
            Authentication authentication) {

        PaymentResponse response = paymentService.processPayment(
                request.getBookingId(),
                request.getPaymentStatus(),
                authentication.getName());

        return ResponseEntity.ok(response);
    }

    // Get Payment Status
    @GetMapping("/status/{bookingId}")
    public ResponseEntity<String> getPaymentStatus(
            @PathVariable Long bookingId,
            Authentication authentication) {

        String status = paymentService.getPaymentStatus(
                bookingId,
                authentication.getName());

        return ResponseEntity.ok(status);
    }
}
