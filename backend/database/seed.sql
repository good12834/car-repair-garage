-- Car Repair Garage Seed Data
-- Created: 2025-10-29

USE car_garage;

-- Insert default users
INSERT INTO users (name, email, password, role, phone, address) VALUES
('Admin User', 'admin@garage.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin', '(555) 123-0001', '123 Main St, City, State 12345'),
('John Smith', 'employee@garage.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'employee', '(555) 123-0002', '456 Oak Ave, City, State 12345'),
('Customer User', 'customer@garage.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'customer', '(555) 123-0003', '789 Pine St, City, State 12345');

-- Insert service categories
INSERT INTO service_categories (name, description) VALUES
('Maintenance', 'Regular maintenance services'),
('Repair', 'Repair services for various vehicle components'),
('Inspection', 'Vehicle inspection and diagnostic services'),
('Tire Services', 'Tire-related services'),
('Engine Services', 'Engine-related services'),
('Brake Services', 'Brake system services'),
('Electrical', 'Electrical system services'),
('Air Conditioning', 'HVAC system services');

-- Insert default services
INSERT INTO services (category_id, name, description, base_price, estimated_duration, labor_rate) VALUES
(1, 'Oil Change', 'Complete oil change service with filter replacement', 49.99, 30, 85.00),
(1, 'Tire Rotation', 'Tire rotation and pressure check', 29.99, 20, 85.00),
(1, 'Multi-Point Inspection', 'Comprehensive vehicle inspection', 89.99, 60, 85.00),
(2, 'Brake Pad Replacement', 'Replace brake pads (front or rear)', 199.99, 90, 85.00),
(2, 'Battery Replacement', 'Replace vehicle battery', 149.99, 30, 85.00),
(2, 'Alternator Replacement', 'Replace alternator', 399.99, 120, 85.00),
(3, 'Diagnostic Scan', 'Computer diagnostic scan', 99.99, 45, 85.00),
(3, 'Emissions Test', 'State emissions testing', 39.99, 15, 85.00),
(4, 'Tire Installation', 'Install new tires', 79.99, 45, 85.00),
(4, 'Wheel Alignment', 'Four-wheel alignment service', 129.99, 60, 85.00),
(5, 'Engine Tune-Up', 'Complete engine tune-up service', 299.99, 120, 85.00),
(5, 'Transmission Service', 'Transmission fluid change and service', 179.99, 75, 85.00),
(6, 'Brake Inspection', 'Comprehensive brake system inspection', 79.99, 45, 85.00),
(6, 'Brake Fluid Change', 'Replace brake fluid', 89.99, 30, 85.00),
(7, 'Electrical Diagnosis', 'Electrical system diagnosis', 119.99, 60, 85.00),
(7, 'Starter Replacement', 'Replace starter motor', 299.99, 90, 85.00),
(8, 'A/C Service', 'Air conditioning system service', 149.99, 60, 85.00),
(8, 'A/C Recharge', 'Recharge air conditioning system', 89.99, 30, 85.00);

-- Insert sample customers
INSERT INTO customers (user_id, first_name, last_name, email, phone, address, city, state, zip_code) VALUES
(3, 'John', 'Doe', 'john.doe@email.com', '(555) 123-4567', '123 Elm Street', 'Springfield', 'IL', '62701'),
(NULL, 'Jane', 'Smith', 'jane.smith@email.com', '(555) 234-5678', '456 Oak Avenue', 'Springfield', 'IL', '62702'),
(NULL, 'Mike', 'Johnson', 'mike.johnson@email.com', '(555) 345-6789', '789 Pine Road', 'Springfield', 'IL', '62703'),
(NULL, 'Sarah', 'Williams', 'sarah.williams@email.com', '(555) 456-7890', '321 Maple Drive', 'Springfield', 'IL', '62704'),
(NULL, 'David', 'Brown', 'david.brown@email.com', '(555) 567-8901', '654 Cedar Lane', 'Springfield', 'IL', '62705');

-- Insert sample vehicles
INSERT INTO vehicles (customer_id, make, model, year, vin, license_plate, color, mileage, engine_type, transmission, fuel_type) VALUES
(1, 'Toyota', 'Camry', 2020, '1HGBH41JXMN109186', 'ABC123', 'Blue', 45000, '2.5L 4-Cylinder', 'Automatic', 'Gasoline'),
(2, 'Honda', 'Civic', 2019, '2HGBH41JXMN109187', 'XYZ789', 'Red', 32000, '1.5L 4-Cylinder Turbo', 'CVT', 'Gasoline'),
(1, 'Ford', 'F-150', 2021, '3HGBH41JXMN109188', 'DEF456', 'White', 28000, '3.5L V6', 'Automatic', 'Gasoline'),
(3, 'Chevrolet', 'Malibu', 2018, '4HGBH41JXMN109189', 'GHI789', 'Black', 67000, '1.5L 4-Cylinder Turbo', 'CVT', 'Gasoline'),
(4, 'Nissan', 'Altima', 2022, '5HGBH41JXMN109190', 'JKL012', 'Silver', 15000, '2.5L 4-Cylinder', 'CVT', 'Gasoline'),
(5, 'BMW', '320i', 2020, '6HGBH41JXMN109191', 'MNO345', 'Gray', 38000, '2.0L 4-Cylinder Turbo', 'Automatic', 'Gasoline');

-- Insert sample appointments
INSERT INTO appointments (customer_id, vehicle_id, service_id, appointment_date, appointment_time, status, customer_notes) VALUES
(1, 1, 1, '2025-10-30', '09:00:00', 'confirmed', 'Regular oil change'),
(2, 2, 13, '2025-10-30', '10:30:00', 'confirmed', 'Brake inspection requested'),
(3, 4, 7, '2025-10-31', '14:00:00', 'pending', 'Check engine light is on'),
(4, 5, 2, '2025-11-01', '11:00:00', 'confirmed', 'Tire rotation due'),
(5, 6, 17, '2025-11-02', '15:30:00', 'pending', 'A/C not cooling properly');

-- Insert sample parts
INSERT INTO parts (part_number, name, description, category, supplier, cost_price, selling_price, quantity_in_stock, minimum_stock_level) VALUES
('OIL-5W30-5QT', '5W-30 Motor Oil (5 Quart)', 'Premium synthetic motor oil', 'Fluids', 'Valvoline', 24.99, 34.99, 50, 10),
('FILTER-OIL-STD', 'Standard Oil Filter', 'Standard oil filter for most vehicles', 'Filters', 'Fram', 8.99, 14.99, 100, 20),
('BRAKE-PAD-FRONT', 'Front Brake Pads', 'Ceramic brake pads for front wheels', 'Brakes', 'Wagner', 45.99, 79.99, 25, 5),
('BRAKE-PAD-REAR', 'Rear Brake Pads', 'Ceramic brake pads for rear wheels', 'Brakes', 'Wagner', 39.99, 69.99, 25, 5),
('BATTERY-STD', 'Standard Car Battery', '12V automotive battery', 'Electrical', 'Interstate', 89.99, 149.99, 15, 3),
('TIRE-ALL-SEASON', 'All-Season Tire', 'All-season radial tire', 'Tires', 'Michelin', 89.99, 149.99, 40, 8),
('SPARK-PLUG-STD', 'Standard Spark Plug', 'Iridium spark plug', 'Engine', 'NGK', 12.99, 19.99, 60, 12),
('AIR-FILTER-STD', 'Engine Air Filter', 'Standard engine air filter', 'Filters', 'K&N', 19.99, 34.99, 30, 6);

-- Insert system settings
INSERT INTO settings (setting_key, setting_value, description) VALUES
('business_name', 'Elite Auto Repair', 'Business name'),
('business_address', '123 Main Street, Springfield, IL 62701', 'Business address'),
('business_phone', '(555) 123-CARS', 'Business phone number'),
('business_email', 'info@eliteautorepair.com', 'Business email'),
('tax_rate', '8.25', 'Default tax rate percentage'),
('labor_rate', '85.00', 'Default labor rate per hour'),
('appointment_duration', '60', 'Default appointment duration in minutes'),
('business_hours', 'Mon-Fri: 8:00 AM - 6:00 PM, Sat: 8:00 AM - 4:00 PM', 'Business operating hours'),
('reminder_days', '1', 'Days before appointment to send reminder'),
('invoice_terms', 'Net 30', 'Default payment terms for invoices');

-- Insert sample work orders
INSERT INTO work_orders (customer_id, vehicle_id, work_order_number, status, assigned_technician_id, customer_complaint, diagnosis) VALUES
(1, 1, 'WO-2025-001', 'completed', 2, 'Oil change due', 'Regular maintenance - oil change completed'),
(2, 2, 'WO-2025-002', 'in_progress', 2, 'Brakes making noise', 'Front brake pads worn, replacement needed'),
(3, 4, 'WO-2025-003', 'created', NULL, 'Check engine light on', 'Diagnostic scan required');

-- Insert work order services
INSERT INTO work_order_services (work_order_id, service_id, quantity, unit_price, total_price, status) VALUES
(1, 1, 1, 49.99, 49.99, 'completed'),
(2, 4, 1, 199.99, 199.99, 'in_progress'),
(3, 7, 1, 99.99, 99.99, 'pending');

-- Insert work order parts
INSERT INTO work_order_parts (work_order_id, part_id, quantity_used, unit_cost, unit_price, total_cost, total_price) VALUES
(1, 1, 1, 24.99, 34.99, 24.99, 34.99),
(1, 2, 1, 8.99, 14.99, 8.99, 14.99),
(2, 3, 1, 45.99, 79.99, 45.99, 79.99);

-- Insert sample invoices
INSERT INTO invoices (work_order_id, customer_id, invoice_number, invoice_date, subtotal, tax_rate, tax_amount, total_amount, status) VALUES
(1, 1, 'INV-2025-001', '2025-10-29', 99.97, 8.25, 8.25, 108.22, 'sent');

-- Insert sample payments
INSERT INTO payments (invoice_id, payment_method, amount, payment_date, reference_number, processed_by) VALUES
(1, 'credit_card', 108.22, '2025-10-29', 'CC-20251029-001', 1);

-- Update invoice with payment
UPDATE invoices SET amount_paid = 108.22, balance_due = 0, status = 'paid' WHERE id = 1;

-- Insert vehicle service history
INSERT INTO vehicle_service_history (vehicle_id, work_order_id, service_date, mileage, service_type, description, cost) VALUES
(1, 1, '2025-10-29', 45000, 'Oil Change', 'Regular oil change with filter replacement', 99.97);