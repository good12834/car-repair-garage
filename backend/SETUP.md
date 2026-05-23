# Backend Setup Guide

## Quick Fix for Current Issues

The server is showing these errors that need to be resolved:

### 1. Database Connection Issue
**Error:** `Access denied for user 'car_garage'@'localhost'`

**Solution:** You need to set up the MySQL database first. Here are the steps:

#### Option A: Use Default MySQL Root User (Easiest)
The `.env` file is now configured to use the default MySQL root user. Just make sure MySQL is running:

1. **Start MySQL service:**
   ```bash
   # On Windows (if using XAMPP)
   Start XAMPP Control Panel and start MySQL

   # On Windows (if using MySQL service)
   net start mysql

   # On Mac (if using Homebrew)
   brew services start mysql

   # On Linux
   sudo systemctl start mysql
   ```

2. **Create the database:**
   ```bash
   mysql -u root -p
   ```
   Then run:
   ```sql
   CREATE DATABASE car_garage;
   USE car_garage;
   SOURCE database/schema.sql;
   SOURCE database/seed.sql;
   EXIT;
   ```

#### Option B: Create Dedicated Database User
If you prefer to use a dedicated user:

1. **Connect to MySQL as root:**
   ```bash
   mysql -u root -p
   ```

2. **Create database and user:**
   ```sql
   CREATE DATABASE car_garage;
   CREATE USER 'car_garage'@'localhost' IDENTIFIED BY 'your_password';
   GRANT ALL PRIVILEGES ON car_garage.* TO 'car_garage'@'localhost';
   FLUSH PRIVILEGES;
   EXIT;
   ```

3. **Update .env file:**
   ```env
   DB_USER=car_garage
   DB_PASSWORD=your_password
   ```

### 2. Email Service Issue (Fixed)
**Error:** `nodemailer.createTransporter is not a function`
**Status:** ✅ Fixed - Changed to `createTransport`

### 3. MySQL2 Configuration Warnings (Fixed)
**Error:** Invalid configuration options
**Status:** ✅ Fixed - Removed invalid options from database config

## Complete Setup Steps

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Database Setup
Choose one of the database setup options above.

### 3. Environment Configuration
The `.env` file is already configured with default values. Update if needed:

```env
# Database (using default MySQL root user)
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=car_garage
DB_PORT=3306

# Optional: Email configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

# Optional: Stripe configuration
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
```

### 4. Start the Server
```bash
npm run dev
```

### 5. Test the Setup
Once the server starts without errors, test the booking endpoint:

```bash
curl -X POST http://localhost:5000/api/appointments/book \
  -H "Content-Type: application/json" \
  -d '{
    "customerName": "Test Customer",
    "customerEmail": "test@example.com",
    "customerPhone": "(555) 123-4567",
    "vehicleInfo": "2020 Honda Civic",
    "serviceType": "Oil Change",
    "appointmentDate": "2025-10-30",
    "appointmentTime": "10:00"
  }'
```

## Troubleshooting

### MySQL Not Running
If you get connection errors:
- **Windows (XAMPP):** Start XAMPP and enable MySQL
- **Windows (Service):** Run `net start mysql` as administrator
- **Mac:** Run `brew services start mysql`
- **Linux:** Run `sudo systemctl start mysql`

### Port Already in Use
If port 5000 is busy, change it in `.env`:
```env
PORT=5001
```

### Database Doesn't Exist
Run the schema creation:
```bash
mysql -u root -p -e "CREATE DATABASE car_garage;"
mysql -u root -p car_garage < database/schema.sql
mysql -u root -p car_garage < database/seed.sql
```

## Default Test Users

After running the seed data, you can test with these users:

| Email | Password | Role |
|-------|----------|------|
| admin@garage.com | password | admin |
| employee@garage.com | password | employee |
| customer@garage.com | password | customer |

## API Testing

### Health Check
```bash
curl http://localhost:5001/api/health
```

### Login Test
```bash
curl -X POST http://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@garage.com","password":"password"}'
```

### Book Appointment (Public)
```bash
curl -X POST http://localhost:5001/api/appointments/book \
  -H "Content-Type: application/json" \
  -d '{
    "customerName": "John Doe",
    "customerEmail": "john@example.com",
    "customerPhone": "(555) 123-4567",
    "vehicleInfo": "2020 Toyota Camry",
    "serviceType": "Oil Change",
    "appointmentDate": "2025-10-30",
    "appointmentTime": "10:00"
  }'
```

## Success Indicators

When everything is working correctly, you should see:
```
✅ Email service configured successfully (or warning if not configured)
✅ Database connected successfully
🚀 Server is running on port 5000
📚 API Documentation: http://localhost:5000/api/docs
🏥 Health Check: http://localhost:5000/api/health
```

## Next Steps

Once the backend is running:
1. Test the appointment booking endpoint
2. Access the API documentation at `http://localhost:5000/api/docs`
3. Use the frontend to interact with the API
4. Configure email and payment services for full functionality