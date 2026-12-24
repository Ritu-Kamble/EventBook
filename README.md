# 🎟️ EventBook – Event Booking System

## Project Overview
EventBook is a full-stack web application that allows users to browse events, book tickets, make simulated payments, and manage their bookings. Admin users can manage events, categories, bookings, and contact messages.

## Technologies Used

**Backend**
- Java
- Spring Boot
- Spring Security
- JWT Authentication
- Spring Data JPA
- Maven

**Frontend**
- React.js
- Vite
- JavaScript
- HTML
- CSS

**Database**
- MySQL

**Tools**
- Visual Studio Code
- Postman
- Git and GitHub

## Features

### User Features
- User Registration and Login
- JWT-based Authentication
- Browse and Search Events
- Filter Events by Category
- View Event Details
- Book Event Tickets
- Simulated Payment (Success/Failure)
- View Booking History
- Cancel Bookings
- Contact Us Form

### Admin Features
- Admin Dashboard
- Manage Events (Add, Update, Delete)
- Manage Categories
- View and Manage Bookings
- View Dashboard Statistics
- View and Delete Contact Messages

### Security
- Role-based Authorization (ADMIN and USER)
- Protected Backend APIs
- JWT Authentication

## Project Structure

```text
EventBookingSystem/
├── backend/
│   └── eventbooking/
├── frontend/
├── database/
└── README.md
```

## Database Setup
1. Install and start MySQL.
2. Create a database named `event_booking_db`.
3. Execute the SQL script available in the `database` folder.
4. Configure the database credentials using environment variables.

## Backend Setup

Open a terminal and navigate to:

```bash
cd backend/eventbooking
```

Set the required environment variables in PowerShell:

```powershell
$env:DB_PASSWORD="your_mysql_password"
$env:JWT_SECRET="your_secret_key_at_least_32_characters_long"
```

Run the backend:

```bash
.\mvnw spring-boot:run
```

Backend URL:

```text
http://localhost:8081
```

## Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## Testing
- Backend APIs tested using Postman.
- Frontend tested in the browser.
- User and Admin roles tested.
- Booking, cancellation, and simulated payment flows tested.

## Future Enhancements
- Integration with a real payment gateway.
- Email notifications.
- Event reviews and ratings.
- Deployment to a cloud platform.

## Project Information
**Project Name:** EventBook – Event Booking System

**Project Type:** Full Stack Web Application

**Backend:** Java Spring Boot

**Frontend:** React.js

**Database:** MySQLGet-Location