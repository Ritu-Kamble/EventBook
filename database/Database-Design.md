# DATABASE DESIGN
## Project: Event Booking & Management System

### Database Name
event_booking_db

### Database Technology
MySQL 8.0.31

### Tables
1. users
2. event_categories
3. events
4. bookings
5. payments (Optional)

### Relationships

1. One User can have many Bookings.
2. One Event can have many Bookings.
3. One Event Category can contain many Events.
4. One Booking can have at most one Payment.

### Primary Keys
- users.id
- event_categories.id
- events.id
- bookings.id
- payments.id

### Foreign Keys
- events.category_id references event_categories.id
- bookings.user_id references users.id
- bookings.event_id references events.id
- payments.booking_id references bookings.id

### Important Constraints
- User email must be unique.
- Category name must be unique.
- Booking reference must be unique.
- Ticket quantity must be greater than zero.
- Ticket price cannot be negative.
- Available tickets cannot be negative.
- Foreign key relationships must be maintained.

### Booking Calculation
Total Amount = Ticket Price × Ticket Quantity

Example:
Ticket Price = 500
Ticket Quantity = 2
Total Amount = 1000

### Ticket Availability
When a booking is confirmed, available tickets decrease by the booked quantity.

When an eligible booking is cancelled, available tickets are restored.

### Security
- Passwords must be stored as secure hashes.
- Users can access only their own bookings.
- Admin-only operations must be protected.


## Database Verification Report

Database Name: event_booking_db
Database Version: MySQL 8.0.31

### Tables
1. users
2. event_categories
3. events
4. bookings
5. payments

### Foreign Key Relationships
1. events.category_id -> event_categories.id
2. bookings.user_id -> users.id
3. bookings.event_id -> events.id
4. payments.booking_id -> bookings.id

### Constraints
- Primary Keys verified
- Unique constraints verified
- Foreign Keys verified
- Check constraints verified

### Sample Data
- Technology
- Music
- Sports
- Education

### Verification Status
Database table structures and constraints
have been verified using MySQL Workbench.


## Database Testing Report

**Database:** event_booking_db  
**Database Version:** MySQL 8.0.31

### Event Table Testing
- Valid event insertion – PASS
- Negative event price rejected – PASS
- Invalid available ticket count rejected – PASS
- Invalid event status rejected – PASS
- Invalid category ID rejected – PASS

### User Table Testing
- Valid user insertion – PASS
- Duplicate email rejected – PASS
- Invalid user role rejected – PASS

### Booking Table Testing
- Zero booking quantity rejected – PASS
- Negative booking amount rejected – PASS
- Invalid booking status rejected – PASS
- Valid booking insertion – PASS

### Payment Table Testing
- Valid payment insertion – PASS
- Negative payment amount rejected – PASS
- Invalid payment status rejected – PASS
- Duplicate payment for the same booking rejected – PASS

### Final Status
Database tables, primary keys, foreign keys, unique constraints, check constraints and sample data have been tested using MySQL Workbench.

**Database Testing Status: COMPLETED**