# SOFTWARE REQUIREMENT SPECIFICATION (SRS)

## Project Name
Event Booking & Management System

## 1. Introduction
The Event Booking & Management System is a full-stack web application that allows users to explore upcoming events, view event details, book tickets, and manage their bookings online.

Administrators can create, update, delete, and manage events and monitor booking information.

## 2. Objectives
- Provide an online event booking platform.
- Allow secure user registration and login.
- Display upcoming events.
- Allow users to book tickets online.
- Manage ticket availability.
- Allow users to view and cancel eligible bookings.
- Provide an admin dashboard.

## 3. User Roles

### Admin
- Login securely.
- Add new events.
- Update event details.
- Delete or deactivate events.
- View registered users.
- Manage bookings.
- Monitor ticket availability.
- View dashboard statistics.

### User
- Register and login.
- Browse available events.
- Search and filter events.
- View event details.
- Book tickets.
- View booking history.
- Cancel eligible bookings.

### Organizer (Optional)
- Manage assigned events.
- Monitor event bookings and availability.

## 4. Technology Stack

Frontend:
- React.js
- HTML
- CSS
- JavaScript

Backend:
- Java
- Spring Boot
- Spring Data JPA
- Hibernate

Database:
- MySQL

Security:
- Spring Security
- JWT Authentication

Testing:
- Postman

Documentation:
- Swagger / OpenAPI

Version Control:
- Git and GitHub

## 5. Functional Requirements

1. User Registration
2. User Login and Logout
3. User Profile Management
4. Event Creation
5. Event Listing
6. Event Details
7. Event Update
8. Event Delete or Deactivation
9. Event Search and Filter
10. Ticket Booking
11. Booking History
12. Booking Details
13. Booking Cancellation
14. Admin Dashboard Statistics

## 6. Business Rules

- Only registered users can book tickets.
- Only authorized admins can manage all events.
- Users can view their own bookings.
- Users cannot book past or inactive events.
- Ticket quantity must be greater than zero.
- Users cannot book more tickets than available capacity.
- Event capacity must never become negative.
- Cancellation must restore ticket availability.
- A booking cannot be cancelled twice.
- Protected APIs must verify authentication and authorization.

## 7. Database Entities

- User
- Event
- EventCategory
- Booking
- Payment (Optional)

## 8. Frontend Pages

- Home
- About Us
- Events Listing
- Event Details
- Registration
- Login
- Ticket Booking
- Booking Confirmation
- My Bookings
- Booking History
- User Dashboard
- Admin Dashboard
- Event Management
- Add/Edit Event
- Booking Management
- Contact Us

## 9. Non-Functional Requirements

- Application should be responsive.
- User data must be protected.
- APIs should be reliable.
- Database relationships must be maintained.
- Application should be easy to use.
- Input validation should be implemented.
- The application should handle errors properly.

## 10. Expected Deliverables

- Complete Full Stack Application
- React Frontend Source Code
- Spring Boot Backend Source Code
- MySQL Database Schema
- ER Diagram
- REST APIs
- Postman Collection
- Swagger Documentation
- GitHub Repository
- README Documentation
- Application Screenshots
- Final Project Presentation

## 11. Conclusion

The Event Booking & Management System provides a convenient platform for managing events and booking tickets online. It reduces manual work and provides secure and efficient event management.
