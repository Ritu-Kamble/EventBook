# 🎟️ EventBook – Event Booking System

## 1. Project Overview

EventBook is a web-based Event Booking System that allows users to explore events, book tickets, manage bookings, and complete simulated online payments.

The system provides an Admin Panel to manage events, categories, bookings, event statistics, and contact messages.

## 2. Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- React Router DOM

### Backend
- Java
- Spring Boot
- Spring Security
- Spring Data JPA
- JWT Authentication
- Maven

### Database
- MySQL

### Development Tools
- Visual Studio Code
- IntelliJ IDEA / VS Code
- Postman
- MySQL Workbench
- Git and GitHub

## 3. Main Features

### User Features
- User Registration and Login
- JWT-based Authentication
- Browse and Search Events
- Filter Events by Category
- View Event Details
- Book Event Tickets
- View My Bookings
- Cancel Bookings
- Simulated Payment Processing
- View User Dashboard
- Submit Contact Messages

### Admin Features
- Admin Login
- Admin Dashboard
- Manage Events (Add, Edit, Delete)
- Manage Categories (Add, Edit, Delete)
- View All Bookings
- View Event Statistics
- View Upcoming Events
- Manage Contact Messages
- Delete Contact Messages

### Security Features
- JWT Authentication
- Role-Based Authorization
- Admin and User Access Control
- Protected REST APIs

## 4. Project Structure

```text
EventBookingSystem/
│
├── backend/
│   └── eventbooking/
│       ├── src/
│       ├── pom.xml
│       └── mvnw
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
└── README.md
```

## 5. Database Configuration

Create a MySQL database:

```sql
CREATE DATABASE event_booking_db;
```

Configure database credentials in:

`backend/eventbooking/src/main/resources/application.properties`

Update your MySQL username and password.

## 6. How to Run the Project

### Backend Setup

Open a terminal and navigate to:

```bash
cd backend/eventbooking
```

Run:

```bash
.\mvnw spring-boot:run
```

Backend URL:

`http://localhost:8081`

### Frontend Setup

Open another terminal and navigate to:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start frontend:

```bash
npm run dev
```

Frontend URL:

`http://localhost:5173`

## 7. Testing

The following functionalities were manually tested:

- User Registration and Login
- Admin Authentication
- Event Management
- Category Management
- Ticket Booking
- Booking Cancellation
- Successful and Failed Payment Simulation
- Admin Dashboard
- Event Statistics
- Upcoming Events
- Contact Form Submission
- Admin Contact Message Management
- Role-Based Access Control

## 8. Future Enhancements

- Real Payment Gateway Integration
- Email Notifications
- Event Image Upload
- Advanced Search and Filtering
- User Profile Management

## 9. Project Information

**Project Name:** EventBook – Event Booking System

**Project Type:** Full Stack Web Application

**Frontend:** React.js

**Backend:** Spring Boot

**Database:** MySQL

**Developed By:** Ritu Kamble