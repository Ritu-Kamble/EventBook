
package com.eventbooking.eventbooking.controller;

import com.eventbooking.eventbooking.entity.Event;
import com.eventbooking.eventbooking.service.EventService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/events")
public class EventController {

        private final EventService eventService;

        public EventController(EventService eventService) {
                this.eventService = eventService;
        }

        // Get all events
        @GetMapping
        public ResponseEntity<List<Event>> getAllEvents() {
                return ResponseEntity.ok(eventService.getAllEvents());
        }

        // Get active events
        @GetMapping("/active")
        public ResponseEntity<List<Event>> getActiveEvents() {
                return ResponseEntity.ok(eventService.getActiveEvents());
        }

        // Get event by ID
        @GetMapping("/{id}")
        public ResponseEntity<Event> getEventById(@PathVariable Long id) {
                return ResponseEntity.ok(eventService.getEventById(id));
        }

        // Create event
        @PostMapping
        public ResponseEntity<Event> createEvent(
                        @RequestParam Long categoryId,
                        @RequestBody Event event) {

                Event savedEvent = eventService.createEvent(event, categoryId);

                return ResponseEntity.status(HttpStatus.CREATED)
                                .body(savedEvent);
        }

        // Update event
        @PutMapping("/{id}")
        public ResponseEntity<Event> updateEvent(
                        @PathVariable Long id,
                        @RequestParam Long categoryId,
                        @RequestBody Event event) {

                Event updatedEvent = eventService.updateEvent(
                                id, event, categoryId);

                return ResponseEntity.ok(updatedEvent);
        }

        // Delete event
        @DeleteMapping("/{id}")
        public ResponseEntity<String> deleteEvent(@PathVariable Long id) {

                eventService.deleteEvent(id);

                return ResponseEntity.ok("Event deleted successfully!");
        }

        // Search by title
        @GetMapping("/search")
        public ResponseEntity<List<Event>> searchEvents(
                        @RequestParam String title) {

                return ResponseEntity.ok(
                                eventService.searchEvents(title));
        }

        // Search by venue
        @GetMapping("/search/venue")
        public ResponseEntity<List<Event>> searchByVenue(
                        @RequestParam String venue) {

                return ResponseEntity.ok(
                                eventService.searchByVenue(venue));
        }

        // Filter by category
        @GetMapping("/category/{categoryId}")
        public ResponseEntity<List<Event>> filterByCategory(
                        @PathVariable Long categoryId) {

                return ResponseEntity.ok(
                                eventService.filterByCategory(categoryId));
        }

        // Filter by exact date
        @GetMapping("/date")
        public ResponseEntity<List<Event>> filterByDate(
                        @RequestParam LocalDate date) {

                return ResponseEntity.ok(
                                eventService.filterByDate(date));
        }

        // Filter by date range
        @GetMapping("/date-range")
        public ResponseEntity<List<Event>> filterByDateRange(
                        @RequestParam LocalDate startDate,
                        @RequestParam LocalDate endDate) {

                return ResponseEntity.ok(
                                eventService.filterByDateRange(startDate, endDate));
        }
}
