
package com.eventbooking.eventbooking.controller;

import com.eventbooking.eventbooking.dto.RegisterRequest;
import com.eventbooking.eventbooking.dto.RegisterResponse;
import com.eventbooking.eventbooking.dto.LoginRequest;
import com.eventbooking.eventbooking.dto.LoginResponse;
import com.eventbooking.eventbooking.dto.UserProfileResponse;
import com.eventbooking.eventbooking.dto.LogoutResponse;

import com.eventbooking.eventbooking.service.AuthService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    // USER REGISTRATION API
    @PostMapping("/register")
    public ResponseEntity<RegisterResponse> register(
            @Valid @RequestBody RegisterRequest request) {

        RegisterResponse response = authService.register(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    // USER LOGIN API
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(
            @Valid @RequestBody LoginRequest request) {

        LoginResponse response = authService.login(request);

        return ResponseEntity.ok(response);
    }

    // GET USER PROFILE
    @GetMapping("/profile")
    public ResponseEntity<UserProfileResponse> getUserProfile(
            Authentication authentication) {

        String email = authentication.getName();

        UserProfileResponse response = authService.getUserProfile(email);

        return ResponseEntity.ok(response);
    }

    // USER LOGOUT API
    @PostMapping("/logout")
    public ResponseEntity<LogoutResponse> logout(
            @RequestHeader("Authorization") String authHeader) {

        String token = authHeader.substring(7);

        authService.logout(token);

        LogoutResponse response = new LogoutResponse("Logout successful!");

        return ResponseEntity.ok(response);
    }
}
