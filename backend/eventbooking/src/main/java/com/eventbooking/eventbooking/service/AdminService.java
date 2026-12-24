
package com.eventbooking.eventbooking.service;

import com.eventbooking.eventbooking.dto.AdminDashboardResponse;
import com.eventbooking.eventbooking.dto.EventStatisticsResponse;

import com.eventbooking.eventbooking.entity.Event;
import com.eventbooking.eventbooking.entity.Booking;

import com.eventbooking.eventbooking.repository.UserRepository;
import com.eventbooking.eventbooking.repository.EventRepository;
import com.eventbooking.eventbooking.repository.BookingRepository;

import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.ArrayList;

@Service
public class AdminService {

    private final UserRepository userRepository;
    private final EventRepository eventRepository;
    private final BookingRepository bookingRepository;

    public AdminService(
            UserRepository userRepository,
            EventRepository eventRepository,
            BookingRepository bookingRepository) {

        this.userRepository = userRepository;
        this.eventRepository = eventRepository;
        this.bookingRepository = bookingRepository;
    }

    // 1. Admin Dashboard Summary
    public AdminDashboardResponse getDashboard() {

        long totalUsers = userRepository.count();

        long totalEvents = eventRepository.count();

        long activeEvents = eventRepository.countByStatus("ACTIVE");

        long totalBookings = bookingRepository.count();

        long confirmedBookings = bookingRepository.countByStatus("CONFIRMED");

        long cancelledBookings = bookingRepository.countByStatus("CANCELLED");

        long upcomingEvents = getUpcomingEvents().size();

        return new AdminDashboardResponse(
                totalUsers,
                totalEvents,
                activeEvents,
                totalBookings,
                confirmedBookings,
                cancelledBookings,
                upcomingEvents);
    }

    // 2. Event-wise Statistics
    public List<EventStatisticsResponse> getEventStatistics() {

        List<Event> events = eventRepository.findAll();

        List<EventStatisticsResponse> statistics = new ArrayList<>();

        for (Event event : events) {

            List<Booking> bookings = bookingRepository.findByEventId(event.getId());

            long totalBookings = bookings.size();

            long confirmedBookings = 0;
            long cancelledBookings = 0;
            int ticketsBooked = 0;

            for (Booking booking : bookings) {

                if ("CONFIRMED".equals(booking.getStatus())) {

                    confirmedBookings++;

                    ticketsBooked += booking.getQuantity();

                } else if ("CANCELLED".equals(booking.getStatus())) {

                    cancelledBookings++;
                }
            }

            EventStatisticsResponse response = new EventStatisticsResponse(
                    event.getId(),
                    event.getTitle(),
                    totalBookings,
                    confirmedBookings,
                    cancelledBookings,
                    ticketsBooked,
                    event.getAvailableTickets());

            statistics.add(response);
        }

        return statistics;
    }

    // 3. Upcoming Active Events
    public List<Event> getUpcomingEvents() {

        return eventRepository
                .findByEventDateGreaterThanEqualAndStatusOrderByEventDateAsc(
                        LocalDate.now(),
                        "ACTIVE");
    }

    // 4. Get All User Bookings (Admin Only)
    public List<Booking> getAllBookings() {

        return bookingRepository.findAll();
    }
}
