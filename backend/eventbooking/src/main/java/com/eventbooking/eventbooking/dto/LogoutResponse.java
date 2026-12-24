
package com.eventbooking.eventbooking.dto;

public class LogoutResponse {

    private String message;

    public LogoutResponse() {
    }

    public LogoutResponse(String message) {
        this.message = message;
    }

    public String getMessage() {
        return message;
    }
}
