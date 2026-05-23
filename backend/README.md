# Car Repair Garage Backend

A comprehensive Node.js/Express.js backend API for managing a car repair garage business.

## Features

- **Authentication & Authorization**: JWT-based authentication with role-based access control
- **Customer Management**: Complete customer profiles and contact information
- **Vehicle Management**: Vehicle records with image upload support
- **Service Management**: Service catalog with categories and pricing
- **Appointment Scheduling**: Booking system with staff assignment
- **Work Order Management**: Track repair work and parts usage
- **Invoicing & Payments**: Stripe integration for payment processing
- **Dashboard & Reports**: Business analytics and reporting
- **Email Notifications**: Automated email notifications for appointments and invoices
- **File Upload**: Vehicle image management with secure storage

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Validation**: express-validator
- **File Upload**: multer
- **Email**: nodemailer
- **Payments**: Stripe
- **Environment**: dotenv

## Project Structure

```
backend/
├── config/
│   └── database.js          # Database configuration
├── database/
│   ├── schema.sql           # Database schema
│   └── seed.sql             # Sample data
├── docs/
│   └── API.md               # API documentation
├── middleware/
│   ├── auth.js              # Authentication middleware
│   ├── upload.js            # File upload middleware
│   └── validation.js       # Input validation middleware
├── routes/
│   ├── auth.js              # Authentication routes
│   ├── customers.js         # Customer management
│   ├── vehicles.js          # Vehicle management
│   ├── services.js          # Service management
│   ├── appointments.js      # Appointment scheduling
│   ├── invoices.js          # Invoice management
│   ├── payments.js          # Payment processing
│   ├── dashboard.js         # Dashboard data
│   ├── reports.js           # Business reports
│   └── uploads.js           # File serving
├── services/
│   ├── emailService.js      # Email notifications
│   └── paymentService.js    # Payment processing
├── uploads/
│   └── vehicles/            # Vehicle images
├── .env                     # Environment variables
├── server.js                # Main server file
└── package.json             # Dependencies
```

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd car-repair-garage/backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Copy `.env.example` to `.env` and configure:
   ```env
   # Server Configuration
   NODE_ENV=development
   PORT=5000
   CLIENT_URL=http://localhost:3000

   # Database Configuration
   DB_HOST=localhost
   DB_USER=car_garage
   DB_PASSWORD=your_password
   DB_NAME=car_garage
   DB_PORT=3306

   # JWT Configuration
   JWT_SECRET=your_super_secret_jwt_key_here
   JWT_EXPIRES_IN=7d

   # File Upload Configuration
   UPLOAD_MAX_SIZE=5242880

   # Email Configuration (Optional)
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password

   # Stripe Configuration (Optional)
   STRIPE_SECRET_KEY=sk_test_...
   STRIPE_PUBLISHABLE_KEY=pk_test_...
   STRIPE_WEBHOOK_SECRET=whsec_...
   ```

4. **Set up the database**
   
   Create MySQL database and user:
   ```sql
   CREATE DATABASE car_garage;
   CREATE USER 'car_garage'@'localhost' IDENTIFIED BY 'your_password';
   GRANT ALL PRIVILEGES ON car_garage.* TO 'car_garage'@'localhost';
   FLUSH PRIVILEGES;
   ```

   Run the schema and seed files:
   ```bash
   mysql -u car_garage -p car_garage < database/schema.sql
   mysql -u car_garage -p car_garage < database/seed.sql
   ```

5. **Start the server**
   ```bash
   # Development mode with auto-restart
   npm run dev

   # Production mode
   npm start
   ```

## API Documentation

Comprehensive API documentation is available at:
- **File**: `docs/API.md`
- **Endpoint**: `http://localhost:5000/api/docs` (when server is running)

## Default Users

The seed data includes these default users:

| Email | Password | Role |
|-------|----------|------|
| admin@garage.com | admin123 | admin |
| employee@garage.com | admin123 | employee |
| customer@garage.com | admin123 | customer |

## Key Features

### Authentication & Authorization
- JWT-based authentication
- Role-based access control (admin, employee, customer)
- Secure password hashing with bcrypt
- Token validation and refresh

### Database Integration
- MySQL database with connection pooling
- Comprehensive schema with relationships
- Transaction support for data integrity
- Proper indexing for performance

### File Upload
- Secure file upload with validation
- Image processing and storage
- File serving with proper headers
- Automatic cleanup of old files

### Email Notifications
- HTML email templates
- Appointment confirmations and reminders
- Invoice delivery
- Configurable SMTP settings

### Payment Processing
- Stripe integration for secure payments
- Payment intent creation and confirmation
- Refund processing
- Webhook handling for real-time updates

### Validation & Security
- Input validation with express-validator
- SQL injection prevention
- XSS protection
- Rate limiting
- CORS configuration

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/validate` - Token validation
- `POST /api/auth/refresh` - Token refresh

### Business Operations
- `/api/customers` - Customer management
- `/api/vehicles` - Vehicle management
- `/api/services` - Service catalog
- `/api/appointments` - Appointment scheduling
- `/api/invoices` - Invoice management
- `/api/payments` - Payment processing

### Analytics & Reports
- `/api/dashboard` - Dashboard statistics
- `/api/reports` - Business reports

### File Management
- `/api/uploads` - File serving
- `POST /api/vehicles/:id/upload` - Vehicle image upload

## Development

### Running in Development Mode
```bash
npm run dev
```

This starts the server with nodemon for automatic restarts on file changes.

### Testing
```bash
npm test
```

### Code Structure Guidelines
- Use async/await for database operations
- Implement proper error handling
- Follow RESTful API conventions
- Use middleware for common functionality
- Validate all inputs
- Log important operations

## Deployment

### Environment Setup
1. Set `NODE_ENV=production`
2. Use secure JWT secrets
3. Configure production database
4. Set up SSL certificates
5. Configure reverse proxy (nginx)

### Database Migration
For production deployment:
1. Backup existing data
2. Run schema updates
3. Verify data integrity
4. Update application configuration

### Monitoring
- Monitor database connections
- Track API response times
- Log errors and warnings
- Monitor file upload usage
- Track payment processing

## Security Considerations

- Use HTTPS in production
- Implement rate limiting
- Validate all inputs
- Use parameterized queries
- Secure file uploads
- Regular security updates
- Monitor for suspicious activity

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the ISC License - see the LICENSE file for details.

## Support

For support and questions:
- Check the API documentation
- Review the code comments
- Create an issue in the repository
- Contact the development team

## Changelog

### Version 1.0.0
- Initial release
- Complete API implementation
- Authentication and authorization
- Database integration
- File upload support
- Email notifications
- Payment processing
- Comprehensive documentation