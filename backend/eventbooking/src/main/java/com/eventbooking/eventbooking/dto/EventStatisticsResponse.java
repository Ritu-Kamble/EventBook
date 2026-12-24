
package com.eventbooking.eventbooking.dto;

public class EventStatisticsResponse {

    private Long eventId;
    private String eventTitle;
    private long totalBookings;
    private long confirmedBookings;
    private long cancelledBookings;
    private int ticketsBooked;
    private int availableTickets;

    public EventStatisticsResponse(
            Long eventId,
            String eventTitle,
            long totalBookings,
            long confirmedBookings,
            long cancelledBookings,
            int ticketsBooked,
            int availableTickets) {

        this.eventId = eventId;
        this.eventTitle = eventTitle;
        this.totalBookings = totalBookings;
        this.confirmedBookings = confirmedBookings;
        this.cancelledBookings = cancelledBookings;
        this.ticketsBooked = ticketsBooked;
        this.availableTickets = availableTickets;
    }

    public Long getEventId() {
        return eventId;
    }

    public String getEventTitle() {
        return eventTitle;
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

    public int getTicketsBooked() {
        return ticketsBooked;
    }

    public int getAvailableTickets() {
        return availableTickets;
    }
}
