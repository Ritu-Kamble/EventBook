
package com.eventbooking.eventbooking.controller;

import com.eventbooking.eventbooking.entity.Booking;
import com.eventbooking.eventbooking.service.BookingService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {

        private final BookingService bookingService;

        public BookingController(BookingService bookingService) {
                this.bookingService = bookingService;
        }

        // CREATE BOOKING
        @PostMapping
        public ResponseEntity<Booking> createBooking(
                        @RequestParam Long eventId,
                        @RequestParam Integer quantity,
                        Authentication authentication) {

                String email = authentication.getName();

                Booking booking = bookingService.createBooking(
                                email, eventId, quantity);

                return ResponseEntity
                                .status(HttpStatus.CREATED)
                                .body(booking);
        }

        // GET MY BOOKING HISTORY
        @GetMapping("/my")
        public ResponseEntity<List<Booking>> getMyBookings(
                        Authentication authentication) {

                String email = authentication.getName();

                return ResponseEntity.ok(
                                bookingService.getMyBookings(email));
        }

        // GET MY BOOKING DETAILS
        @GetMapping("/{bookingId}")
        public ResponseEntity<Booking> getMyBookingById(
                        @PathVariable Long bookingId,
                        Authentication authentication) {

                String email = authentication.getName();

                return ResponseEntity.ok(
                                bookingService.getMyBookingById(
                                                bookingId, email));
        }

        // CANCEL BOOKING
        @PutMapping("/{bookingId}/cancel")
        public ResponseEntity<Booking> cancelBooking(
                        @PathVariable Long bookingId,
                        Authentication authentication) {

                String email = authentication.getName();

                Booking cancelledBooking = bookingService.cancelBooking(
                                bookingId, email);

                return ResponseEntity.ok(cancelledBooking);
        }
}
