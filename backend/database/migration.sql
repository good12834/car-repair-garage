-- Migration script to update existing database with new payment columns
-- Run this after the initial schema has been created

USE car_garage;

-- Add missing columns to payments table
ALTER TABLE payments
ADD COLUMN IF NOT EXISTS transaction_id VARCHAR(255),
ADD COLUMN IF NOT EXISTS status ENUM('completed', 'pending', 'refunded', 'failed') DEFAULT 'completed',
ADD COLUMN IF NOT EXISTS card_last4 VARCHAR(4),
ADD COLUMN IF NOT EXISTS cash_received DECIMAL(10,2),
ADD COLUMN IF NOT EXISTS change_amount DECIMAL(10,2),
ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP;

-- Add missing indexes
CREATE INDEX IF NOT EXISTS idx_payments_status ON payments(status);
CREATE INDEX IF NOT EXISTS idx_payments_method ON payments(payment_method);

-- Update existing payments to have status 'completed' if not set
UPDATE payments SET status = 'completed' WHERE status IS NULL;

SELECT 'Migration completed successfully' as message;