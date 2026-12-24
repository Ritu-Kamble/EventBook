
package com.eventbooking.eventbooking.controller;

import com.eventbooking.eventbooking.dto.AdminDashboardResponse;
import com.eventbooking.eventbooking.dto.EventStatisticsResponse;
import com.eventbooking.eventbooking.entity.Event;
import com.eventbooking.eventbooking.entity.Booking;
import com.eventbooking.eventbooking.service.AdminService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    // 1. Admin Dashboard Summary
    @GetMapping("/dashboard")
    public ResponseEntity<AdminDashboardResponse> getDashboard() {
        return ResponseEntity.ok(
                adminService.getDashboard());
    }

    // 2. Event-wise Statistics
    @GetMapping("/event-statistics")
    public ResponseEntity<List<EventStatisticsResponse>> getEventStatistics() {
        return ResponseEntity.ok(
                adminService.getEventStatistics());
    }

    // 3. Upcoming Events
    @GetMapping("/upcoming-events")
    public ResponseEntity<List<Event>> getUpcomingEvents() {
        return ResponseEntity.ok(
                adminService.getUpcomingEvents());
    }

    // 4. View All User Bookings (Admin Only)
    @GetMapping("/bookings")
    public ResponseEntity<List<Booking>> getAllBookings() {
        return ResponseEntity.ok(
                adminService.getAllBookings());
    }
}
