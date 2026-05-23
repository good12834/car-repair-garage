const { body, param, query, validationResult } = require('express-validator');

// Middleware to handle validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      error: 'Validation failed',
      details: errors.array()
    });
  }
  next();
};

// Common validation rules
const commonValidations = {
  email: body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),
  
  phone: body('phone')
    .matches(/^\(\d{3}\) \d{3}-\d{4}$/)
    .withMessage('Phone number must be in format (555) 123-4567'),
  
  password: body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long'),
  
  id: param('id')
    .isInt({ min: 1 })
    .withMessage('ID must be a positive integer'),
  
  date: (field) => body(field)
    .isISO8601()
    .withMessage(`${field} must be a valid date`),
  
  time: (field) => body(field)
    .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
    .withMessage(`${field} must be in HH:MM format`),
  
  price: (field) => body(field)
    .isFloat({ min: 0 })
    .withMessage(`${field} must be a positive number`),
  
  year: body('year')
    .isInt({ min: 1900, max: new Date().getFullYear() + 1 })
    .withMessage('Year must be between 1900 and next year')
};

// Authentication validation
const validateLogin = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),
  body('password')
    .notEmpty()
    .withMessage('Password is required'),
  handleValidationErrors
];

const validateRegister = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),
  commonValidations.email,
  commonValidations.password,
  body('role')
    .optional()
    .isIn(['admin', 'employee', 'customer'])
    .withMessage('Role must be admin, employee, or customer'),
  handleValidationErrors
];

// Customer validation
const validateCustomer = [
  body('first_name')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('First name is required and must be less than 100 characters'),
  body('last_name')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Last name is required and must be less than 100 characters'),
  commonValidations.email,
  commonValidations.phone,
  body('address')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Address must be less than 500 characters'),
  body('city')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('City must be less than 100 characters'),
  body('state')
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage('State must be less than 50 characters'),
  body('zip_code')
    .optional()
    .matches(/^\d{5}(-\d{4})?$/)
    .withMessage('ZIP code must be in format 12345 or 12345-6789'),
  handleValidationErrors
];

// Vehicle validation
const validateVehicle = [
  body('customer_id')
    .isInt({ min: 1 })
    .withMessage('Customer ID must be a positive integer'),
  body('make')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Make is required and must be less than 100 characters'),
  body('model')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Model is required and must be less than 100 characters'),
  commonValidations.year,
  body('vin')
    .optional()
    .matches(/^[A-HJ-NPR-Z0-9]{17}$/)
    .withMessage('VIN must be 17 characters long and contain valid characters'),
  body('license_plate')
    .trim()
    .isLength({ min: 1, max: 20 })
    .withMessage('License plate is required and must be less than 20 characters'),
  body('color')
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage('Color must be less than 50 characters'),
  body('mileage')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Mileage must be a positive integer'),
  handleValidationErrors
];

// Service validation
const validateService = [
  body('name')
    .trim()
    .isLength({ min: 1, max: 255 })
    .withMessage('Service name is required and must be less than 255 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Description must be less than 1000 characters'),
  commonValidations.price('base_price'),
  body('estimated_duration')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Estimated duration must be a positive integer (minutes)'),
  body('category_id')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Category ID must be a positive integer'),
  handleValidationErrors
];

// Appointment validation
const validateAppointment = [
  body('customer_id')
    .isInt({ min: 1 })
    .withMessage('Customer ID must be a positive integer'),
  body('vehicle_id')
    .isInt({ min: 1 })
    .withMessage('Vehicle ID must be a positive integer'),
  body('service_id')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Service ID must be a positive integer'),
  commonValidations.date('appointment_date'),
  commonValidations.time('appointment_time'),
  body('status')
    .optional()
    .isIn(['pending', 'confirmed', 'in_progress', 'completed', 'cancelled', 'no_show'])
    .withMessage('Status must be a valid appointment status'),
  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high', 'urgent'])
    .withMessage('Priority must be low, medium, high, or urgent'),
  handleValidationErrors
];

// Booking validation (for public booking form)
const validateBooking = [
  body('customerName')
    .trim()
    .isLength({ min: 2, max: 200 })
    .withMessage('Customer name must be between 2 and 200 characters'),
  body('customerEmail')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),
  body('customerPhone')
    .custom((value) => {
      // Accept various phone formats and normalize
      const cleaned = value.replace(/\D/g, '');
      if (cleaned.length !== 10) {
        throw new Error('Phone number must have 10 digits');
      }
      return true;
    })
    .withMessage('Phone number must be a valid 10-digit number'),
  body('vehicleInfo')
    .trim()
    .isLength({ min: 5, max: 200 })
    .withMessage('Vehicle info must be between 5 and 200 characters'),
  body('serviceType')
    .trim()
    .isLength({ min: 1, max: 255 })
    .withMessage('Service type is required'),
  commonValidations.date('appointmentDate'),
  commonValidations.time('appointmentTime'),
  body('notes')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Notes must be less than 1000 characters'),
  handleValidationErrors
];

// Invoice validation
const validateInvoice = [
  body('customer_id')
    .isInt({ min: 1 })
    .withMessage('Customer ID must be a positive integer'),
  body('work_order_id')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Work order ID must be a positive integer'),
  commonValidations.date('invoice_date'),
  commonValidations.date('due_date').optional(),
  commonValidations.price('subtotal'),
  body('tax_rate')
    .optional()
    .isFloat({ min: 0, max: 100 })
    .withMessage('Tax rate must be between 0 and 100'),
  body('discount_amount')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Discount amount must be positive'),
  body('status')
    .optional()
    .isIn(['draft', 'sent', 'paid', 'overdue', 'cancelled'])
    .withMessage('Status must be a valid invoice status'),
  handleValidationErrors
];

// Payment validation
const validatePayment = [
  body('invoice_id')
    .isInt({ min: 1 })
    .withMessage('Invoice ID must be a positive integer'),
  body('payment_method')
    .isIn(['cash', 'check', 'credit_card', 'debit_card', 'bank_transfer', 'other'])
    .withMessage('Payment method must be valid'),
  commonValidations.price('amount'),
  commonValidations.date('payment_date'),
  body('reference_number')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Reference number must be less than 100 characters'),
  handleValidationErrors
];

// Query parameter validation
const validatePagination = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100'),
  handleValidationErrors
];

const validateSearch = [
  query('search')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Search term must be less than 100 characters'),
  handleValidationErrors
];

module.exports = {
  handleValidationErrors,
  validateLogin,
  validateRegister,
  validateCustomer,
  validateVehicle,
  validateService,
  validateAppointment,
  validateBooking,
  validateInvoice,
  validatePayment,
  validatePagination,
  validateSearch,
  commonValidations
};