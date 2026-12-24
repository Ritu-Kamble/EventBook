
package com.eventbooking.eventbooking.service;

import com.eventbooking.eventbooking.dto.RegisterRequest;
import com.eventbooking.eventbooking.dto.RegisterResponse;
import com.eventbooking.eventbooking.dto.LoginRequest;
import com.eventbooking.eventbooking.dto.LoginResponse;
import com.eventbooking.eventbooking.dto.UserProfileResponse;

import com.eventbooking.eventbooking.entity.User;
import com.eventbooking.eventbooking.repository.UserRepository;
import com.eventbooking.eventbooking.security.JwtService;
import com.eventbooking.eventbooking.security.JwtBlacklistService;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final JwtBlacklistService jwtBlacklistService;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService,
            JwtBlacklistService jwtBlacklistService) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.jwtBlacklistService = jwtBlacklistService;
    }

    // USER REGISTRATION
    public RegisterResponse register(RegisterRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Email is already registered!");
        }

        User user = new User();

        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setPassword(
                passwordEncoder.encode(request.getPassword()));
        user.setPhone(request.getPhone());
        user.setRole("USER");

        User savedUser = userRepository.save(user);

        return new RegisterResponse(
                "Registration successful!",
                savedUser.getId(),
                savedUser.getFullName(),
                savedUser.getEmail(),
                savedUser.getRole());
    }

    // USER LOGIN
    public LoginResponse login(LoginRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED,
                        "Invalid email or password!"));

        if (!passwordEncoder.matches(
                request.getPassword(),
                user.getPassword())) {

            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Invalid email or password!");
        }

        String token = jwtService.generateToken(user.getEmail());

        return new LoginResponse(
                "Login successful!",
                token,
                "Bearer",
                user.getEmail(),
                user.getRole());
    }

    // GET USER PROFILE
    public UserProfileResponse getUserProfile(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found!"));

        return new UserProfileResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getPhone(),
                user.getRole());
    }

    // USER LOGOUT
    public void logout(String token) {
        jwtBlacklistService.blacklistToken(token);
    }
}
