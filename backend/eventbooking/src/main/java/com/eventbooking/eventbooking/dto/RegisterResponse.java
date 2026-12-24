
package com.eventbooking.eventbooking.dto;

public class RegisterResponse {

    private String message;
    private Long id;
    private String fullName;
    private String email;
    private String role;

    public RegisterResponse() {
    }

    public RegisterResponse(String message, Long id,
            String fullName, String email, String role) {
        this.message = message;
        this.id = id;
        this.fullName = fullName;
        this.email = email;
        this.role = role;
    }

    public String getMessage() {
        return message;
    }

    public Long getId() {
        return id;
    }

    public String getFullName() {
        return fullName;
    }

    public String getEmail() {
        return email;
    }

    public String getRole() {
        return role;
    }
}
