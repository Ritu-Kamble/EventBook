
package com.eventbooking.eventbooking.service;

import com.eventbooking.eventbooking.dto.PaymentResponse;
import com.eventbooking.eventbooking.entity.Booking;
import com.eventbooking.eventbooking.entity.Payment;
import com.eventbooking.eventbooking.repository.BookingRepository;
import com.eventbooking.eventbooking.repository.PaymentRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class PaymentService {

        private final PaymentRepository paymentRepository;
        private final BookingRepository bookingRepository;

        public PaymentService(
                        PaymentRepository paymentRepository,
                        BookingRepository bookingRepository) {

                this.paymentRepository = paymentRepository;
                this.bookingRepository = bookingRepository;
        }

        // Process Payment with Retry Support
        @Transactional
        public PaymentResponse processPayment(
                        Long bookingId,
                        String paymentStatus,
                        String userEmail) {

                // Find booking
                Booking booking = bookingRepository.findById(bookingId)
                                .orElseThrow(() -> new ResponseStatusException(
                                                HttpStatus.NOT_FOUND,
                                                "Booking not found!"));

                // Check booking ownership
                if (!booking.getUser().getEmail().equals(userEmail)) {
                        throw new ResponseStatusException(
                                        HttpStatus.FORBIDDEN,
                                        "You are not allowed to pay for this booking!");
                }

                // Check booking status
                if (!"CONFIRMED".equals(booking.getStatus())) {
                        throw new ResponseStatusException(
                                        HttpStatus.BAD_REQUEST,
                                        "Only confirmed bookings can be paid!");
                }

                // Validate payment status
                if (paymentStatus == null ||
                                (!paymentStatus.equals("SUCCESS")
                                                && !paymentStatus.equals("FAILED"))) {

                        throw new ResponseStatusException(
                                        HttpStatus.BAD_REQUEST,
                                        "Payment status must be SUCCESS or FAILED!");
                }

                // Check existing payment
                Payment payment = paymentRepository.findByBookingId(bookingId)
                                .orElse(null);

                if (payment != null) {

                        // Successful payment cannot be repeated
                        if ("SUCCESS".equals(payment.getPaymentStatus())) {
                                throw new ResponseStatusException(
                                                HttpStatus.BAD_REQUEST,
                                                "Payment already completed for this booking!");
                        }

                        // Retry only if previous payment failed
                        if (!"FAILED".equals(payment.getPaymentStatus())) {
                                throw new ResponseStatusException(
                                                HttpStatus.BAD_REQUEST,
                                                "Payment cannot be retried!");
                        }

                        // Update existing failed payment
                        payment.setPaymentStatus(paymentStatus);
                        payment.setTransactionReference(generateTransactionReference());
                        payment.setPaymentDate(LocalDateTime.now());

                } else {

                        // Create new payment if no previous payment exists
                        payment = new Payment();
                        payment.setBooking(booking);
                        payment.setAmount(booking.getTotalAmount());
                        payment.setPaymentStatus(paymentStatus);
                        payment.setTransactionReference(generateTransactionReference());
                        payment.setPaymentDate(LocalDateTime.now());
                }

                // Save payment
                Payment savedPayment = paymentRepository.save(payment);

                String message = paymentStatus.equals("SUCCESS")
                                ? "Payment successful!"
                                : "Payment failed!";

                return new PaymentResponse(
                                savedPayment.getId(),
                                booking.getId(),
                                savedPayment.getAmount(),
                                savedPayment.getPaymentStatus(),
                                savedPayment.getTransactionReference(),
                                savedPayment.getPaymentDate(),
                                message);
        }

        // Generate unique transaction reference
        private String generateTransactionReference() {
                return "TXN-" + UUID.randomUUID()
                                .toString()
                                .replace("-", "")
                                .substring(0, 12)
                                .toUpperCase();
        }

        // Get payment status for a booking owned by the user
        public String getPaymentStatus(Long bookingId, String userEmail) {

                Booking booking = bookingRepository.findById(bookingId)
                                .orElseThrow(() -> new ResponseStatusException(
                                                HttpStatus.NOT_FOUND,
                                                "Booking not found!"));

                // Check booking ownership
                if (!booking.getUser().getEmail().equals(userEmail)) {
                        throw new ResponseStatusException(
                                        HttpStatus.FORBIDDEN,
                                        "You are not allowed to view this payment!");
                }

                return paymentRepository.findByBookingId(bookingId)
                                .map(Payment::getPaymentStatus)
                                .orElse("NOT_PAID");
        }

}
