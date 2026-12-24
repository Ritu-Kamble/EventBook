
package com.eventbooking.eventbooking.service;

import com.eventbooking.eventbooking.entity.Booking;
import com.eventbooking.eventbooking.entity.Event;
import com.eventbooking.eventbooking.entity.User;

import com.eventbooking.eventbooking.repository.BookingRepository;
import com.eventbooking.eventbooking.repository.EventRepository;
import com.eventbooking.eventbooking.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final EventRepository eventRepository;
    private final UserRepository userRepository;

    public BookingService(
            BookingRepository bookingRepository,
            EventRepository eventRepository,
            UserRepository userRepository) {

        this.bookingRepository = bookingRepository;
        this.eventRepository = eventRepository;
        this.userRepository = userRepository;
    }

    // CREATE BOOKING
    @Transactional
    public Booking createBooking(
            String email,
            Long eventId,
            Integer quantity) {

        if (quantity == null || quantity <= 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Ticket quantity must be greater than zero!");
        }

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found!"));

        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Event not found!"));

        if (!"ACTIVE".equals(event.getStatus())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "This event is not active!");
        }

        if (event.getEventDate().isBefore(LocalDate.now())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Cannot book a past event!");
        }

        if (event.getAvailableTickets() < quantity) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Not enough tickets available!");
        }

        BigDecimal totalAmount = event.getPrice()
                .multiply(BigDecimal.valueOf(quantity));

        Booking booking = new Booking();

        booking.setBookingReference(
                "EVT-" + UUID.randomUUID()
                        .toString().substring(0, 8).toUpperCase());

        booking.setUser(user);
        booking.setEvent(event);
        booking.setQuantity(quantity);
        booking.setTotalAmount(totalAmount);
        booking.setStatus("CONFIRMED");

        event.setAvailableTickets(
                event.getAvailableTickets() - quantity);

        eventRepository.save(event);

        return bookingRepository.save(booking);
    }

    // GET MY BOOKING HISTORY
    public List<Booking> getMyBookings(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found!"));

        return bookingRepository.findByUserId(user.getId());
    }

    // GET MY BOOKING DETAILS
    public Booking getMyBookingById(
            Long bookingId,
            String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found!"));

        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Booking not found!"));

        if (!booking.getUser().getId().equals(user.getId())) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "You are not allowed to view this booking!");
        }

        return booking;
    }

    // CANCEL BOOKING
    @Transactional
    public Booking cancelBooking(
            Long bookingId,
            String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found!"));

        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Booking not found!"));

        // Check booking ownership
        if (!booking.getUser().getId().equals(user.getId())) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "You are not allowed to cancel this booking!");
        }

        // Check booking status
        if ("CANCELLED".equals(booking.getStatus())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Booking is already cancelled!");
        }

        // Restore available tickets
        Event event = booking.getEvent();

        event.setAvailableTickets(
                event.getAvailableTickets() + booking.getQuantity());

        eventRepository.save(event);

        // Update booking status
        booking.setStatus("CANCELLED");

        return bookingRepository.save(booking);
    }
}
