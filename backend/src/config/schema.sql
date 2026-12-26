-- 1. ADMIN USERS
CREATE TABLE IF NOT EXISTS admin_users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('admin', 'super_admin') DEFAULT 'admin',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);

-- 2. CUSTOMER BOOKING REQUESTS
CREATE TABLE IF NOT EXISTS booking_requests (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    booking_reference VARCHAR(30) NOT NULL UNIQUE,

    customer_name VARCHAR(150) NOT NULL,
    customer_email VARCHAR(255) NOT NULL,
    customer_phone VARCHAR(30) NOT NULL,

    service_type ENUM(
        'vehicle_rental',
        'flight',
        'train',
        'tour_package',
        'hotel',
        'adventure'
    ) NOT NULL,

    travel_from VARCHAR(255),
    travel_to VARCHAR(255),
    travel_date DATE,
    return_date DATE,
    passengers INT UNSIGNED DEFAULT 1,

    service_details JSON,

    status ENUM(
        'pending',
        'accepted',
        'rejected',
        'quoted'
    ) DEFAULT 'pending',

    admin_notes TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    INDEX idx_customer_email (customer_email),
    INDEX idx_service_type (service_type),
    INDEX idx_booking_status (status),
    INDEX idx_created_at (created_at)
);

-- 3. ADMIN QUOTATIONS
CREATE TABLE IF NOT EXISTS booking_quotes (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    booking_id BIGINT UNSIGNED NOT NULL,
    admin_id BIGINT UNSIGNED NOT NULL,

    amount DECIMAL(12, 2) NOT NULL,
    currency CHAR(3) DEFAULT 'INR',
    description TEXT,

    valid_until DATE,
    status ENUM('sent', 'accepted', 'declined', 'expired')
        DEFAULT 'sent',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_quote_booking
        FOREIGN KEY (booking_id)
        REFERENCES booking_requests(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_quote_admin
        FOREIGN KEY (admin_id)
        REFERENCES admin_users(id)
);

-- DATABASE SCHEMA COMPLETED
-- 4. CONTACT ENQUIRIES
CREATE TABLE IF NOT EXISTS contact_enquiries (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    customer_name VARCHAR(150) NOT NULL,
    customer_email VARCHAR(255) NOT NULL,
    customer_phone VARCHAR(30) NULL,

    subject VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,

    status ENUM('new', 'read', 'replied')
        NOT NULL DEFAULT 'new',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    INDEX idx_contact_email (customer_email),
    INDEX idx_contact_status (status),
    INDEX idx_contact_created_at (created_at)
);