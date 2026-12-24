
erDiagram
    USERS ||--o{ BOOKINGS : creates
    EVENT_CATEGORIES ||--o{ EVENTS : contains
    EVENTS ||--o{ BOOKINGS : receives
    BOOKINGS ||--o| PAYMENTS : has

    USERS {
        BIGINT id PK
        VARCHAR full_name
        VARCHAR email UK
        VARCHAR password
        VARCHAR role
    }

    EVENT_CATEGORIES {
        BIGINT id PK
        VARCHAR name UK
        VARCHAR description
    }

    EVENTS {
        BIGINT id PK
        BIGINT category_id FK
        VARCHAR title
        DATE event_date
        TIME event_time
        VARCHAR venue
        DECIMAL price
        INT total_tickets
        INT available_tickets
        VARCHAR status
    }

    BOOKINGS {
        BIGINT id PK
        VARCHAR booking_reference UK
        BIGINT user_id FK
        BIGINT event_id FK
        INT quantity
        DECIMAL total_amount
        VARCHAR status
    }

    PAYMENTS {
        BIGINT id PK
        BIGINT booking_id FK
        DECIMAL amount
        VARCHAR payment_status
        VARCHAR transaction_reference
    }

erDiagram
    USERS ||--o{ BOOKINGS : creates
    EVENT_CATEGORIES ||--o{ EVENTS : contains
    EVENTS ||--o{ BOOKINGS : receives
    BOOKINGS ||--o| PAYMENTS : has

    USERS {
        BIGINT id PK
        VARCHAR full_name
        VARCHAR email UK
        VARCHAR password
        VARCHAR role
    }

    EVENT_CATEGORIES {
        BIGINT id PK
        VARCHAR name UK
        VARCHAR description
    }

    EVENTS {
        BIGINT id PK
        BIGINT category_id FK
        VARCHAR title
        DATE event_date
        TIME event_time
        VARCHAR venue
        DECIMAL price
        INT total_tickets
        INT available_tickets
        VARCHAR status
    }

    BOOKINGS {
        BIGINT id PK
        VARCHAR booking_reference UK
        BIGINT user_id FK
        BIGINT event_id FK
        INT quantity
        DECIMAL total_amount
        VARCHAR status
    }

    PAYMENTS {
        BIGINT id PK
        BIGINT booking_id FK
        DECIMAL amount
        VARCHAR payment_status
        VARCHAR transaction_reference
    }
