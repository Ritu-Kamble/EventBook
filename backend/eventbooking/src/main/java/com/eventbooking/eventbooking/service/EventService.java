
package com.eventbooking.eventbooking.service;

import com.eventbooking.eventbooking.entity.Event;
import com.eventbooking.eventbooking.entity.EventCategory;
import com.eventbooking.eventbooking.repository.EventRepository;
import com.eventbooking.eventbooking.repository.EventCategoryRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
public class EventService {

    private final EventRepository eventRepository;
    private final EventCategoryRepository categoryRepository;

    public EventService(
            EventRepository eventRepository,
            EventCategoryRepository categoryRepository) {
        this.eventRepository = eventRepository;
        this.categoryRepository = categoryRepository;
    }

    // Get all events
    public List<Event> getAllEvents() {
        return eventRepository.findAll();
    }

    // Get active events
    public List<Event> getActiveEvents() {
        return eventRepository.findByStatus("ACTIVE");
    }

    // Get event by ID
    public Event getEventById(Long id) {
        return eventRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Event not found!"));
    }

    // Create event
    @Transactional
    public Event createEvent(Event event, Long categoryId) {
        validateEvent(event);

        EventCategory category = categoryRepository.findById(categoryId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Category not found!"));

        event.setCategory(category);
        event.setAvailableTickets(event.getTotalTickets());
        event.setStatus("ACTIVE");

        return eventRepository.save(event);
    }

    // Update event
    @Transactional
    public Event updateEvent(Long id, Event request, Long categoryId) {
        Event existingEvent = getEventById(id);

        validateEvent(request);

        EventCategory category = categoryRepository.findById(categoryId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Category not found!"));

        int bookedTickets = existingEvent.getTotalTickets()
                - existingEvent.getAvailableTickets();

        if (request.getTotalTickets() < bookedTickets) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Total tickets cannot be less than already booked tickets!");
        }

        existingEvent.setCategory(category);
        existingEvent.setTitle(request.getTitle());
        existingEvent.setDescription(request.getDescription());
        existingEvent.setEventDate(request.getEventDate());
        existingEvent.setEventTime(request.getEventTime());
        existingEvent.setVenue(request.getVenue());
        existingEvent.setPrice(request.getPrice());
        existingEvent.setTotalTickets(request.getTotalTickets());
        existingEvent.setAvailableTickets(
                request.getTotalTickets() - bookedTickets);

        return eventRepository.save(existingEvent);
    }

    // Delete event
    @Transactional
    public void deleteEvent(Long id) {
        Event event = getEventById(id);
        eventRepository.delete(event);
    }

    // Search by event title
    public List<Event> searchEvents(String title) {
        return eventRepository.findByTitleContainingIgnoreCase(title);
    }

    // Search by venue
    public List<Event> searchByVenue(String venue) {
        return eventRepository.findByVenueContainingIgnoreCase(venue);
    }

    // Filter by category
    public List<Event> filterByCategory(Long categoryId) {
        return eventRepository.findByCategoryId(categoryId);
    }

    // Filter by exact date
    public List<Event> filterByDate(LocalDate date) {
        return eventRepository.findByEventDate(date);
    }

    // Filter by date range
    public List<Event> filterByDateRange(
            LocalDate startDate,
            LocalDate endDate) {

        if (startDate == null || endDate == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Start date and end date are required!");
        }

        if (startDate.isAfter(endDate)) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Start date cannot be after end date!");
        }

        return eventRepository.findByEventDateBetween(
                startDate, endDate);
    }

    // Validate event
    private void validateEvent(Event event) {

        if (event.getTitle() == null || event.getTitle().isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Event title is required!");
        }

        if (event.getEventDate() == null
                || event.getEventDate().isBefore(LocalDate.now())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Event date cannot be in the past!");
        }

        if (event.getEventTime() == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Event time is required!");
        }

        if (event.getVenue() == null || event.getVenue().isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Event venue is required!");
        }

        if (event.getPrice() == null
                || event.getPrice().compareTo(BigDecimal.ZERO) < 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Event price cannot be negative!");
        }

        if (event.getTotalTickets() == null
                || event.getTotalTickets() < 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Total tickets cannot be negative!");
        }
    }
}
