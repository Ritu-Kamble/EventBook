
-- =========================================
-- EVENT BOOKING & MANAGEMENT SYSTEM
-- DATABASE CREATION
-- =========================================

-- 1. Create Database
CREATE DATABASE IF NOT EXISTS event_booking_db;

-- 2. Select Database
USE event_booking_db;

-- =========================================
-- 3. USERS TABLE
-- =========================================

CREATE TABLE IF NOT EXISTS users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(15),
    role VARCHAR(20) NOT NULL DEFAULT 'USER',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT chk_user_role
    CHECK (role IN ('USER', 'ADMIN'))
);

-- =========================================
-- 4. EVENT CATEGORIES TABLE
-- =========================================

CREATE TABLE IF NOT EXISTS event_categories (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL UNIQUE,
    description VARCHAR(255)
);

-- =========================================
-- 5. EVENTS TABLE
-- =========================================

CREATE TABLE IF NOT EXISTS events (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    category_id BIGINT NOT NULL,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    event_date DATE NOT NULL,
    event_time TIME NOT NULL,
    venue VARCHAR(200) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    total_tickets INT NOT NULL,
    available_tickets INT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_event_category
    FOREIGN KEY (category_id)
    REFERENCES event_categories(id),

    CONSTRAINT chk_event_price
    CHECK (price >= 0),

    CONSTRAINT chk_event_total_tickets
    CHECK (total_tickets >= 0),

    CONSTRAINT chk_event_available_tickets
    CHECK (
        available_tickets >= 0
        AND available_tickets <= total_tickets
    ),

    CONSTRAINT chk_event_status
    CHECK (status IN ('ACTIVE', 'INACTIVE'))
);

-- =========================================
-- 6. BOOKINGS TABLE
-- =========================================

CREATE TABLE IF NOT EXISTS bookings (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    booking_reference VARCHAR(50) NOT NULL UNIQUE,
    user_id BIGINT NOT NULL,
    event_id BIGINT NOT NULL,
    quantity INT NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'CONFIRMED',
    booking_date DATETIME DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_booking_user
    FOREIGN KEY (user_id)
    REFERENCES users(id),

    CONSTRAINT fk_booking_event
    FOREIGN KEY (event_id)
    REFERENCES events(id),

    CONSTRAINT chk_booking_quantity
    CHECK (quantity > 0),

    CONSTRAINT chk_booking_amount
    CHECK (total_amount >= 0),

    CONSTRAINT chk_booking_status
    CHECK (status IN ('CONFIRMED', 'CANCELLED'))
);

-- =========================================
-- 7. PAYMENTS TABLE
-- =========================================

CREATE TABLE IF NOT EXISTS payments (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    booking_id BIGINT NOT NULL UNIQUE,
    amount DECIMAL(10,2) NOT NULL,
    payment_status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    transaction_reference VARCHAR(100) UNIQUE,
    payment_date DATETIME,

    CONSTRAINT fk_payment_booking
    FOREIGN KEY (booking_id)
    REFERENCES bookings(id),

    CONSTRAINT chk_payment_amount
    CHECK (amount >= 0),

    CONSTRAINT chk_payment_status
    CHECK (
        payment_status IN ('SUCCESS', 'FAILED', 'PENDING')
    )
);

-- =========================================
-- 8. INSERT EVENT CATEGORIES
-- =========================================

INSERT INTO event_categories (name, description)
VALUES
('Technology', 'Technology and IT events'),
('Music', 'Music concerts and shows'),
('Sports', 'Sports events'),
('Education', 'Educational workshops and seminars');

-- =========================================
-- 9. VERIFY DATABASE AND TABLES
-- =========================================

SHOW TABLES;

SELECT * FROM users;
SELECT * FROM event_categories;
SELECT * FROM events;
SELECT * FROM bookings;
SELECT * FROM payments;
