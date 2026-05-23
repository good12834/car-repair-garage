# Car Repair Garage API Documentation

## Overview

The Car Repair Garage API is a RESTful API built with Node.js and Express.js that provides comprehensive functionality for managing a car repair business. It includes features for customer management, vehicle tracking, appointment scheduling, service management, invoicing, payments, and reporting.

## Base URL

```
http://localhost:5001/api
```

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## Response Format

All API responses follow this standard format:

```json
{
  "success": true|false,
  "data": <response-data>,
  "message": "<optional-message>",
  "error": "<error-message-if-failed>",
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10,
    "hasNext": true,
    "hasPrev": false
  }
}
```

## Error Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

## Endpoints

### Authentication

#### POST /auth/login
Login with email and password.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "token": "jwt-token-here",
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "user@example.com",
      "role": "customer"
    }
  }
}
```

#### POST /auth/register
Register a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "user@example.com",
  "password": "password123",
  "role": "customer",
  "phone": "(555) 123-4567",
  "address": "123 Main St"
}
```

#### GET /auth/validate
Validate JWT token.

**Headers:** `Authorization: Bearer <token>`

#### POST /auth/refresh
Refresh JWT token.

**Request Body:**
```json
{
  "token": "current-jwt-token"
}
```

#### POST /auth/logout
Logout user (client-side token removal).

---

### Customers

#### GET /customers
Get all customers (staff only).

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)
- `search` (optional): Search term

**Headers:** `Authorization: Bearer <token>`

#### GET /customers/:id
Get customer by ID.

**Headers:** `Authorization: Bearer <token>`

#### POST /customers
Create new customer (staff only).

**Request Body:**
```json
{
  "first_name": "John",
  "last_name": "Doe",
  "email": "john@example.com",
  "phone": "(555) 123-4567",
  "address": "123 Main St",
  "city": "Springfield",
  "state": "IL",
  "zip_code": "62701",
  "date_of_birth": "1990-01-01",
  "emergency_contact_name": "Jane Doe",
  "emergency_contact_phone": "(555) 123-4568",
  "notes": "Preferred customer"
}
```

#### PUT /customers/:id
Update customer information.

#### DELETE /customers/:id
Delete customer (staff only).

#### GET /customers/:id/vehicles
Get customer's vehicles.

#### GET /customers/:id/appointments
Get customer's appointments.

---

### Vehicles

#### GET /vehicles
Get all vehicles.

**Query Parameters:**
- `page`, `limit`, `search` (same as customers)
- `customer_id` (optional): Filter by customer

#### GET /vehicles/:id
Get vehicle by ID.

#### POST /vehicles
Create new vehicle.

**Request Body:**
```json
{
  "customer_id": 1,
  "make": "Toyota",
  "model": "Camry",
  "year": 2020,
  "vin": "1HGBH41JXMN109186",
  "license_plate": "ABC123",
  "color": "Blue",
  "mileage": 45000,
  "engine_type": "2.5L 4-Cylinder",
  "transmission": "Automatic",
  "fuel_type": "Gasoline",
  "insurance_company": "State Farm",
  "insurance_policy": "POL123456",
  "notes": "Regular maintenance customer"
}
```

#### PUT /vehicles/:id
Update vehicle information.

#### DELETE /vehicles/:id
Delete vehicle (staff only).

#### POST /vehicles/:id/upload
Upload vehicle image.

**Request:** Multipart form data with `image` field

#### DELETE /vehicles/:id/image
Delete vehicle image.

---

### Services

#### GET /services
Get all services.

**Query Parameters:**
- `page`, `limit`, `search`
- `category_id` (optional): Filter by category
- `is_active` (optional): Filter by active status

#### GET /services/:id
Get service by ID.

#### POST /services
Create new service (staff only).

**Request Body:**
```json
{
  "name": "Oil Change",
  "description": "Complete oil change service",
  "base_price": 49.99,
  "estimated_duration": 30,
  "category_id": 1,
  "labor_rate": 85.00,
  "parts_markup_percentage": 20.00
}
```

#### PUT /services/:id
Update service (staff only).

#### DELETE /services/:id
Delete service (staff only).

#### GET /services/categories/list
Get service categories.

---

### Appointments

#### GET /appointments
Get all appointments.

**Query Parameters:**
- `page`, `limit`, `search`
- `status`, `customer_id`, `vehicle_id`, `service_id`, `technician_id`
- `date_from`, `date_to`: Date range filter

#### GET /appointments/:id
Get appointment by ID.

#### POST /appointments/book
Create public appointment booking.

**Request Body:**
```json
{
  "customerName": "John Doe",
  "customerEmail": "john@example.com",
  "customerPhone": "(555) 123-4567",
  "vehicleInfo": "2020 Toyota Camry",
  "serviceType": "Oil Change",
  "appointmentDate": "2025-10-30",
  "appointmentTime": "10:00",
  "notes": "Regular maintenance"
}
```

#### POST /appointments
Create appointment (staff only).

**Request Body:**
```json
{
  "customer_id": 1,
  "vehicle_id": 1,
  "service_id": 1,
  "appointment_date": "2025-10-30",
  "appointment_time": "10:00",
  "estimated_duration": 60,
  "status": "pending",
  "priority": "medium",
  "assigned_technician_id": 2,
  "customer_notes": "Customer notes",
  "internal_notes": "Internal notes"
}
```

#### PUT /appointments/:id
Update appointment.

#### DELETE /appointments/:id
Delete appointment.

---

### Invoices

#### GET /invoices
Get all invoices (staff only).

**Query Parameters:**
- `page`, `limit`, `search`
- `status`, `customer_id`: Filter options

#### GET /invoices/:id
Get invoice by ID.

#### POST /invoices
Create new invoice (staff only).

**Request Body:**
```json
{
  "work_order_id": 1,
  "customer_id": 1,
  "invoice_date": "2025-10-29",
  "due_date": "2025-11-28",
  "subtotal": 99.99,
  "tax_rate": 8.25,
  "discount_amount": 0,
  "payment_terms": "Net 30",
  "notes": "Invoice notes"
}
```

#### PUT /invoices/:id
Update invoice (staff only).

#### POST /invoices/:id/payments
Add payment to invoice (staff only).

**Request Body:**
```json
{
  "payment_method": "credit_card",
  "amount": 99.99,
  "payment_date": "2025-10-29",
  "reference_number": "REF123456",
  "notes": "Payment notes"
}
```

#### GET /invoices/:id/pdf
Generate invoice PDF.

#### DELETE /invoices/:id
Delete invoice (staff only).

---

### Dashboard

#### GET /dashboard/stats
Get dashboard statistics (staff only).

**Query Parameters:**
- `period` (optional): Days to include (default: 30)

#### GET /dashboard/recent-activity
Get recent activity (staff only).

**Query Parameters:**
- `limit` (optional): Number of items (default: 10)

#### GET /dashboard/revenue-chart
Get revenue chart data (staff only).

**Query Parameters:**
- `period` (optional): Days to include (default: 30)
- `interval` (optional): daily|weekly|monthly (default: daily)

#### GET /dashboard/appointment-chart
Get appointment chart data (staff only).

#### GET /dashboard/service-popularity
Get service popularity data (staff only).

#### GET /dashboard/upcoming-appointments
Get upcoming appointments (staff only).

**Query Parameters:**
- `days` (optional): Days ahead (default: 7)
- `limit` (optional): Number of items (default: 20)

#### GET /dashboard/overdue-invoices
Get overdue invoices (staff only).

---

### Reports

#### GET /reports/revenue
Revenue report (staff only).

**Query Parameters:**
- `start_date` (required): Start date (YYYY-MM-DD)
- `end_date` (required): End date (YYYY-MM-DD)
- `group_by` (optional): day|week|month|year (default: month)
- `include_unpaid` (optional): Include unpaid invoices (default: false)

#### GET /reports/services
Service performance report (staff only).

**Query Parameters:**
- `start_date`, `end_date` (required)
- `limit` (optional): Number of services (default: 50)

#### GET /reports/customers
Customer report (staff only).

**Query Parameters:**
- `start_date`, `end_date` (required)
- `sort_by` (optional): revenue|appointments|recent|name (default: revenue)
- `limit` (optional): Number of customers (default: 50)

#### GET /reports/appointments
Appointment report (staff only).

**Query Parameters:**
- `start_date`, `end_date` (required)
- `status`, `technician_id` (optional): Filter options
- `group_by` (optional): day|week|month (default: day)

#### GET /reports/technician-performance
Technician performance report (staff only).

**Query Parameters:**
- `start_date`, `end_date` (required)

---

### Payments

#### POST /payments/create-intent
Create payment intent for invoice.

**Request Body:**
```json
{
  "invoice_id": 1,
  "currency": "usd"
}
```

#### POST /payments/confirm
Confirm payment.

**Request Body:**
```json
{
  "payment_intent_id": "pi_1234567890"
}
```

#### POST /payments/refund
Process refund (staff only).

**Request Body:**
```json
{
  "payment_intent_id": "pi_1234567890",
  "amount": 50.00,
  "reason": "requested_by_customer"
}
```

#### GET /payments/history/:invoice_id
Get payment history for invoice.

#### POST /payments/setup-intent
Create setup intent for saving payment methods.

#### GET /payments/methods/:stripe_customer_id
Get payment methods for customer.

#### POST /payments/webhook
Stripe webhook handler.

#### GET /payments/config
Get payment configuration.

---

### File Uploads

#### GET /uploads/vehicles/:filename
Serve vehicle image.

#### GET /uploads/vehicles/:filename/info
Get image information.

---

## User Roles

### Admin
- Full access to all endpoints
- Can manage users, customers, vehicles, services, appointments, invoices
- Access to all reports and dashboard data

### Employee
- Access to most endpoints except user management
- Can manage customers, vehicles, services, appointments, invoices
- Access to reports and dashboard data
- Cannot delete critical records

### Customer
- Limited access to own data only
- Can view own vehicles, appointments, invoices
- Can update own profile and vehicle information
- Can book appointments

## Rate Limiting

The API implements rate limiting to prevent abuse:
- 100 requests per 15 minutes per IP address
- 1000 requests per hour for authenticated users

## File Upload Limits

- Maximum file size: 5MB
- Supported formats: JPEG, JPG, PNG, GIF, WebP
- Maximum 5 files per upload

## Database Schema

The API uses MySQL with the following main tables:
- `users` - User accounts and authentication
- `customers` - Customer information
- `vehicles` - Vehicle records
- `services` - Available services
- `appointments` - Appointment scheduling
- `work_orders` - Work order management
- `invoices` - Billing and invoicing
- `payments` - Payment records
- `parts` - Parts inventory

## Environment Variables

Required environment variables:

```env
# Server
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:3000

# Database
DB_HOST=localhost
DB_USER=car_garage
DB_PASSWORD=your_password
DB_NAME=car_garage
DB_PORT=3306

# JWT
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRES_IN=7d

# File Upload
UPLOAD_MAX_SIZE=5242880

# Email (Optional)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

# Stripe (Optional)
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables in `.env` file

3. Create database and run schema:
   ```bash
   mysql -u root -p < database/schema.sql
   mysql -u root -p < database/seed.sql
   ```

4. Start the server:
   ```bash
   npm run dev
   ```

5. Access API documentation at: `http://localhost:5000/api/docs`

## Testing

Use tools like Postman, Insomnia, or curl to test the API endpoints. Example:

```bash
# Login
curl -X POST http://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@garage.com","password":"admin123"}'

# Get customers (with token)
curl -X GET http://localhost:5000/api/customers \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Support

For support and questions, please contact the development team or refer to the project repository.