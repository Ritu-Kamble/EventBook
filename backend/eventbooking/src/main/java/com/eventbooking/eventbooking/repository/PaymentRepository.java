
package com.eventbooking.eventbooking.repository;

import com.eventbooking.eventbooking.entity.Payment;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.List;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {

    // Find payment using booking ID
    Optional<Payment> findByBookingId(Long bookingId);

    // Find payment using transaction reference
    Optional<Payment> findByTransactionReference(String transactionReference);

    // Find payments by status
    List<Payment> findByPaymentStatus(String paymentStatus);

    // Check whether payment already exists for booking
    boolean existsByBookingId(Long bookingId);

}
