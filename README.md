# Car Repair Garage Management System

A comprehensive web-based application for managing car repair garage operations, built with modern technologies and best practices.

## 🚗 Overview

The Car Repair Garage Management System is designed to streamline garage operations by providing tools for customer management, appointment scheduling, service tracking, invoicing, and reporting. The system offers both a customer-facing website and a powerful admin dashboard for garage staff.

## ✨ Features

### Customer Management
- Customer profile management with contact information
- Vehicle registration and tracking
- Service history and maintenance records
- Customer communication preferences

### Appointment Scheduling
- Online appointment booking
- Real-time availability checking
- Automated reminders and notifications
- Appointment status tracking

### Service Management
- Comprehensive service catalog
- Pricing and duration management
- Parts inventory tracking
- Service history and analytics

### Financial Management
- Automated invoice generation
- Multiple payment method support
- Tax calculation and discount management
- Financial reporting and analytics

### Reporting & Analytics
- Revenue and performance reports
- Customer analytics and insights
- Service utilization reports
- Custom dashboard widgets

### User Management
- Role-based access control
- Staff scheduling and management
- Audit logging and security
- Multi-user support

## 🛠 Technology Stack

### Frontend
- **React 18** - Modern JavaScript library
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Chart.js** - Data visualization

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MySQL 8.0** - Relational database
- **JWT** - Authentication and authorization
- **bcrypt** - Password hashing
- **Nodemailer** - Email services

### DevOps & Tools
- **Docker** - Containerization
- **PM2** - Process management
- **Git** - Version control
- **ESLint** - Code linting
- **Prettier** - Code formatting

## 📁 Project Structure

```
car-repair-garage/
├── frontend/                 # React frontend application
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── services/       # API service functions
│   │   ├── contexts/       # React contexts
│   │   └── utils/          # Utility functions
│   └── package.json
├── backend/                 # Node.js backend application
│   ├── config/             # Configuration files
│   ├── controllers/        # Route handlers
│   ├── models/            # Data models
│   ├── routes/            # API routes
│   ├── middleware/        # Express middleware
│   ├── services/          # Business logic services
│   ├── utils/             # Utility functions
│   └── package.json
├── database/               # Database files
│   ├── schema/            # Database schema
│   ├── seeds/             # Seed data
│   ├── migrations/        # Migration scripts
│   └── procedures/        # Stored procedures
├── docs/                   # Documentation
│   ├── api/               # API documentation
│   ├── architecture/      # System architecture docs
│   ├── setup/             # Setup and deployment guides
│   └── user_guide/        # User guides
├── scripts/                # Utility scripts
└── docker/                 # Docker configuration
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16.x or higher
- MySQL 8.0 or higher
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/car-repair-garage.git
   cd car-repair-garage
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Edit .env with your database credentials
   ```

3. **Setup Frontend**
   ```bash
   cd ../frontend
   npm install
   cp .env.example .env
   # Edit .env with API URL
   ```

4. **Setup Database**
   ```bash
   # Create database
   mysql -u root -p -e "CREATE DATABASE car_repair_garage CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

   # Run migrations
   cd ../backend
   npm run migrate

   # Seed data (optional)
   npm run seed
   ```

5. **Start Development Servers**
   ```bash
   # Backend (Terminal 1)
   cd backend
   npm run dev

   # Frontend (Terminal 2)
   cd frontend
   npm run dev
   ```

6. **Access the Application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3001

### Test Credentials
After seeding the database, use these credentials:
- **Admin:** admin@garage.com / password
- **Employee:** employee@garage.com / password
- **Customer:** customer@garage.com / password

## 📖 Documentation

### For Users
- [Getting Started Guide](docs/user_guide/getting_started.md)
- [Customer Management](docs/user_guide/customer_management.md)
- [Invoice Management](docs/user_guide/invoice_management.md)

### For Developers
- [API Documentation](docs/api/)
- [System Architecture](docs/architecture/)
- [Setup Guide](docs/setup/)

### For Administrators
- [Installation Guide](docs/setup/installation.md)
- [Deployment Guide](docs/setup/deployment.md)
- [Database Setup](docs/setup/database_setup.md)

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
```env
# Database
DB_HOST=localhost
DB_PORT=3306
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_NAME=car_repair_garage

# JWT
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=24h

# Email (optional)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

# Application
NODE_ENV=development
PORT=3001
```

#### Frontend (.env)
```env
VITE_API_URL=http://localhost:3001/api
VITE_APP_NAME=Car Repair Garage
```

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

### End-to-End Tests
```bash
npm run test:e2e
```

## 🚢 Deployment

### Development
```bash
# Build frontend
cd frontend
npm run build

# Start backend
cd ../backend
npm run dev
```

### Production
```bash
# Build both applications
cd frontend && npm run build
cd ../backend && npm run build

# Start production server
npm start
```

### Docker Deployment
```bash
# Build and run with Docker Compose
docker-compose up -d
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow ESLint configuration
- Write tests for new features
- Update documentation
- Use conventional commit messages

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- React community for excellent documentation
- Express.js team for the robust framework
- MySQL team for the reliable database
- All contributors and users

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/your-username/car-repair-garage/issues)
- **Discussions**: [GitHub Discussions](https://github.com/your-username/car-repair-garage/discussions)
- **Email**: support@carrepairgarage.com

## 🗺 Roadmap

### Version 1.1
- [ ] Mobile application
- [ ] Advanced reporting
- [ ] Customer portal
- [ ] SMS notifications

### Version 1.2
- [ ] Inventory management
- [ ] Technician scheduling
- [ ] Parts ordering system
- [ ] Multi-location support

### Version 2.0
- [ ] AI-powered diagnostics
- [ ] Predictive maintenance
- [ ] Integration with vehicle APIs
- [ ] Advanced analytics

---

**Made with ❤️ for car repair garages everywhere**