
package com.eventbooking.eventbooking.repository;

import com.eventbooking.eventbooking.entity.Booking;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {

    // Find bookings by user ID
    List<Booking> findByUserId(Long userId);

    // Find bookings by event ID
    List<Booking> findByEventId(Long eventId);

    // Find booking by unique reference
    Optional<Booking> findByBookingReference(String bookingReference);

    // Find bookings by status
    List<Booking> findByStatus(String status);

    // Count bookings by status
    long countByStatus(String status);

    // Count bookings for a particular event
    long countByEventId(Long eventId);
}
