
package com.eventbooking.eventbooking.dto;

public class AdminDashboardResponse {

    private long totalUsers;
    private long totalEvents;
    private long activeEvents;
    private long totalBookings;
    private long confirmedBookings;
    private long cancelledBookings;
    private long upcomingEvents;

    public AdminDashboardResponse(
            long totalUsers,
            long totalEvents,
            long activeEvents,
            long totalBookings,
            long confirmedBookings,
            long cancelledBookings,
            long upcomingEvents) {

        this.totalUsers = totalUsers;
        this.totalEvents = totalEvents;
        this.activeEvents = activeEvents;
        this.totalBookings = totalBookings;
        this.confirmedBookings = confirmedBookings;
        this.cancelledBookings = cancelledBookings;
        this.upcomingEvents = upcomingEvents;
    }

    public long getTotalUsers() {
        return totalUsers;
    }

    public long getTotalEvents() {
        return totalEvents;
    }

    public long getActiveEvents() {
        return activeEvents;
    }

    public long getTotalBookings() {
        return totalBookings;
    }

    public long getConfirmedBookings() {
        return confirmedBookings;
    }

    public long getCancelledBookings() {
        return cancelledBookings;
    }

    public long getUpcomingEvents() {
        return upcomingEvents;
    }
}
