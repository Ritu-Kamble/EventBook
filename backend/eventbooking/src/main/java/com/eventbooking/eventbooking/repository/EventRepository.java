
package com.eventbooking.eventbooking.repository;

import com.eventbooking.eventbooking.entity.Event;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface EventRepository extends JpaRepository<Event, Long> {

    // Search events by title
    List<Event> findByTitleContainingIgnoreCase(String title);

    // Search events by venue
    List<Event> findByVenueContainingIgnoreCase(String venue);

    // Find events by status
    List<Event> findByStatus(String status);

    // Filter events by category
    List<Event> findByCategoryId(Long categoryId);

    // Filter events by exact date
    List<Event> findByEventDate(LocalDate eventDate);

    // Filter events between two dates
    List<Event> findByEventDateBetween(
            LocalDate startDate,
            LocalDate endDate);

    // Count events by status
    long countByStatus(String status);

    // Find upcoming active events
    List<Event> findByEventDateGreaterThanEqualAndStatusOrderByEventDateAsc(
            LocalDate date,
            String status);
}
