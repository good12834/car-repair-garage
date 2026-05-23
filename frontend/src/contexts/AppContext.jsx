// src/contexts/AppContext.jsx
import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext();

const appReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { 
        ...state, 
        loading: action.payload,
        notification: action.payload ? null : state.notification
      };
    
    case 'SET_USER':
      return { 
        ...state, 
        user: action.payload,
        isAuthenticated: !!action.payload
      };
    
    case 'SET_NOTIFICATION':
      return { 
        ...state, 
        notification: action.payload 
      };
    
    case 'CLEAR_NOTIFICATION':
      return { 
        ...state, 
        notification: null 
      };
    
    case 'SET_CUSTOMERS':
      return { 
        ...state, 
        customers: action.payload 
      };
    
    case 'ADD_CUSTOMER':
      return { 
        ...state, 
        customers: [...state.customers, action.payload] 
      };
    
    case 'UPDATE_CUSTOMER':
      return {
        ...state,
        customers: state.customers.map(customer =>
          customer.id === action.payload.id ? action.payload : customer
        )
      };
    
    case 'DELETE_CUSTOMER':
      return {
        ...state,
        customers: state.customers.filter(customer => customer.id !== action.payload)
      };
    
    case 'SET_VEHICLES':
      return { 
        ...state, 
        vehicles: action.payload 
      };
    
    case 'ADD_VEHICLE':
      return { 
        ...state, 
        vehicles: [...state.vehicles, action.payload] 
      };
    
    case 'UPDATE_VEHICLE':
      return {
        ...state,
        vehicles: state.vehicles.map(vehicle =>
          vehicle.id === action.payload.id ? action.payload : vehicle
        )
      };
    
    case 'DELETE_VEHICLE':
      return {
        ...state,
        vehicles: state.vehicles.filter(vehicle => vehicle.id !== action.payload)
      };
    
    case 'SET_APPOINTMENTS':
      return { 
        ...state, 
        appointments: action.payload 
      };
    
    case 'ADD_APPOINTMENT':
      return { 
        ...state, 
        appointments: [...state.appointments, action.payload] 
      };
    
    case 'UPDATE_APPOINTMENT':
      return {
        ...state,
        appointments: state.appointments.map(appointment =>
          appointment.id === action.payload.id ? action.payload : appointment
        )
      };
    
    case 'DELETE_APPOINTMENT':
      return {
        ...state,
        appointments: state.appointments.filter(appointment => appointment.id !== action.payload)
      };
    
    case 'SET_SERVICES':
      return { 
        ...state, 
        services: action.payload 
      };
    
    case 'ADD_SERVICE':
      return { 
        ...state, 
        services: [...state.services, action.payload] 
      };
    
    case 'UPDATE_SERVICE':
      return {
        ...state,
        services: state.services.map(service =>
          service.id === action.payload.id ? action.payload : service
        )
      };
    
    case 'DELETE_SERVICE':
      return {
        ...state,
        services: state.services.filter(service => service.id !== action.payload)
      };
    
    case 'SET_INVOICES':
      return { 
        ...state, 
        invoices: action.payload 
      };
    
    case 'ADD_INVOICE':
      return { 
        ...state, 
        invoices: [...state.invoices, action.payload] 
      };
    
    case 'UPDATE_INVOICE':
      return {
        ...state,
        invoices: state.invoices.map(invoice =>
          invoice.id === action.payload.id ? action.payload : invoice
        )
      };
    
    case 'DELETE_INVOICE':
      return {
        ...state,
        invoices: state.invoices.filter(invoice => invoice.id !== action.payload)
      };
    
    case 'SET_STATS':
      return {
        ...state,
        stats: action.payload
      };
    
    default:
      return state;
  }
};

const initialState = {
  loading: false,
  isAuthenticated: false,
  user: null,
  customers: [],
  vehicles: [],
  services: [],
  appointments: [],
  invoices: [],
  stats: {
    totalCustomers: 0,
    totalAppointments: 0,
    totalRevenue: 0,
    pendingAppointments: 0,
    completedServices: 0
  },
  notification: null
};

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load initial data from localStorage or API
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        dispatch({ type: 'SET_LOADING', payload: true });

        // Load user from localStorage
        const savedUser = localStorage.getItem('carRepairUser');
        if (savedUser) {
          const user = JSON.parse(savedUser);
          dispatch({ type: 'SET_USER', payload: user });
        }

        // Load other data from localStorage (in real app, this would be API calls)
        const savedCustomers = localStorage.getItem('carRepairCustomers');
        const savedVehicles = localStorage.getItem('carRepairVehicles');
        const savedServices = localStorage.getItem('carRepairServices');
        const savedAppointments = localStorage.getItem('carRepairAppointments');
        const savedInvoices = localStorage.getItem('carRepairInvoices');

        if (savedCustomers) dispatch({ type: 'SET_CUSTOMERS', payload: JSON.parse(savedCustomers) });
        if (savedVehicles) dispatch({ type: 'SET_VEHICLES', payload: JSON.parse(savedVehicles) });
        if (savedServices) dispatch({ type: 'SET_SERVICES', payload: JSON.parse(savedServices) });
        if (savedAppointments) dispatch({ type: 'SET_APPOINTMENTS', payload: JSON.parse(savedAppointments) });
        if (savedInvoices) dispatch({ type: 'SET_INVOICES', payload: JSON.parse(savedInvoices) });

        // Calculate initial stats
        calculateStats();

      } catch (error) {
        showNotification('Error loading data', 'error');
      } finally {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    };

    loadInitialData();
  }, []);

  // Save data to localStorage when it changes
  useEffect(() => {
    if (state.customers.length > 0) {
      localStorage.setItem('carRepairCustomers', JSON.stringify(state.customers));
    }
  }, [state.customers]);

  useEffect(() => {
    if (state.vehicles.length > 0) {
      localStorage.setItem('carRepairVehicles', JSON.stringify(state.vehicles));
    }
  }, [state.vehicles]);

  useEffect(() => {
    if (state.services.length > 0) {
      localStorage.setItem('carRepairServices', JSON.stringify(state.services));
    }
  }, [state.services]);

  useEffect(() => {
    if (state.appointments.length > 0) {
      localStorage.setItem('carRepairAppointments', JSON.stringify(state.appointments));
    }
  }, [state.appointments]);

  useEffect(() => {
    if (state.invoices.length > 0) {
      localStorage.setItem('carRepairInvoices', JSON.stringify(state.invoices));
    }
  }, [state.invoices]);

  // Calculate statistics
  const calculateStats = () => {
    const stats = {
      totalCustomers: state.customers.length,
      totalAppointments: state.appointments.length,
      totalRevenue: state.invoices.reduce((sum, invoice) => sum + (invoice.total || 0), 0),
      pendingAppointments: state.appointments.filter(apt => apt.status === 'pending').length,
      completedServices: state.appointments.filter(apt => apt.status === 'completed').length
    };
    dispatch({ type: 'SET_STATS', payload: stats });
  };

  // Notification system
  const showNotification = (message, type = 'info', duration = 5000) => {
    const notification = { message, type, id: Date.now() };
    dispatch({ type: 'SET_NOTIFICATION', payload: notification });

    if (duration > 0) {
      setTimeout(() => {
        dispatch({ type: 'CLEAR_NOTIFICATION' });
      }, duration);
    }
  };

  // Auth actions
  const login = (userData) => {
    dispatch({ type: 'SET_USER', payload: userData });
    localStorage.setItem('carRepairUser', JSON.stringify(userData));
    showNotification(`Welcome back, ${userData.name}!`, 'success');
  };

  const logout = () => {
    dispatch({ type: 'SET_USER', payload: null });
    localStorage.removeItem('carRepairUser');
    showNotification('You have been logged out', 'info');
  };

  // Enhanced CRUD operations with notifications
  const addCustomerWithNotification = (customer) => {
    const newCustomer = { ...customer, id: Date.now().toString() };
    dispatch({ type: 'ADD_CUSTOMER', payload: newCustomer });
    showNotification('Customer added successfully!', 'success');
    calculateStats();
    return newCustomer;
  };

  const updateCustomerWithNotification = (customer) => {
    dispatch({ type: 'UPDATE_CUSTOMER', payload: customer });
    showNotification('Customer updated successfully!', 'success');
    calculateStats();
  };

  const deleteCustomerWithNotification = (id) => {
    dispatch({ type: 'DELETE_CUSTOMER', payload: id });
    showNotification('Customer deleted successfully!', 'warning');
    calculateStats();
  };

  const addAppointmentWithNotification = (appointment) => {
    const newAppointment = { 
      ...appointment, 
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    dispatch({ type: 'ADD_APPOINTMENT', payload: newAppointment });
    showNotification('Appointment scheduled successfully!', 'success');
    calculateStats();
    return newAppointment;
  };

  // Search and filter utilities
  const searchCustomers = (query) => {
    return state.customers.filter(customer =>
      customer.name?.toLowerCase().includes(query.toLowerCase()) ||
      customer.email?.toLowerCase().includes(query.toLowerCase()) ||
      customer.phone?.includes(query)
    );
  };

  const getCustomerAppointments = (customerId) => {
    return state.appointments.filter(apt => apt.customerId === customerId);
  };

  const getCustomerVehicles = (customerId) => {
    return state.vehicles.filter(vehicle => vehicle.customerId === customerId);
  };

  const getTodayAppointments = () => {
    const today = new Date().toISOString().split('T')[0];
    return state.appointments.filter(apt => apt.date === today);
  };

  const getUpcomingAppointments = (days = 7) => {
    const today = new Date();
    const futureDate = new Date(today);
    futureDate.setDate(today.getDate() + days);
    
    return state.appointments.filter(apt => {
      const aptDate = new Date(apt.date);
      return aptDate >= today && aptDate <= futureDate;
    });
  };

  const value = {
    ...state,
    dispatch,
    
    // Loading
    setLoading: (loading) => dispatch({ type: 'SET_LOADING', payload: loading }),
    
    // Auth
    login,
    logout,
    setUser: (user) => dispatch({ type: 'SET_USER', payload: user }),
    
    // Notifications
    showNotification,
    clearNotification: () => dispatch({ type: 'CLEAR_NOTIFICATION' }),
    
    // Customers
    setCustomers: (customers) => dispatch({ type: 'SET_CUSTOMERS', payload: customers }),
    addCustomer: addCustomerWithNotification,
    updateCustomer: updateCustomerWithNotification,
    deleteCustomer: deleteCustomerWithNotification,
    
    // Vehicles
    setVehicles: (vehicles) => dispatch({ type: 'SET_VEHICLES', payload: vehicles }),
    addVehicle: (vehicle) => dispatch({ type: 'ADD_VEHICLE', payload: vehicle }),
    updateVehicle: (vehicle) => dispatch({ type: 'UPDATE_VEHICLE', payload: vehicle }),
    deleteVehicle: (id) => dispatch({ type: 'DELETE_VEHICLE', payload: id }),
    
    // Appointments
    setAppointments: (appointments) => dispatch({ type: 'SET_APPOINTMENTS', payload: appointments }),
    addAppointment: addAppointmentWithNotification,
    updateAppointment: (appointment) => dispatch({ type: 'UPDATE_APPOINTMENT', payload: appointment }),
    deleteAppointment: (id) => dispatch({ type: 'DELETE_APPOINTMENT', payload: id }),
    
    // Services
    setServices: (services) => dispatch({ type: 'SET_SERVICES', payload: services }),
    addService: (service) => dispatch({ type: 'ADD_SERVICE', payload: service }),
    updateService: (service) => dispatch({ type: 'UPDATE_SERVICE', payload: service }),
    deleteService: (id) => dispatch({ type: 'DELETE_SERVICE', payload: id }),
    
    // Invoices
    setInvoices: (invoices) => dispatch({ type: 'SET_INVOICES', payload: invoices }),
    addInvoice: (invoice) => dispatch({ type: 'ADD_INVOICE', payload: invoice }),
    updateInvoice: (invoice) => dispatch({ type: 'UPDATE_INVOICE', payload: invoice }),
    deleteInvoice: (id) => dispatch({ type: 'DELETE_INVOICE', payload: id }),
    
    // Utilities
    calculateStats,
    searchCustomers,
    getCustomerAppointments,
    getCustomerVehicles,
    getTodayAppointments,
    getUpcomingAppointments
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

// Custom hook for notifications that works with Bootstrap
export const useNotification = () => {
  const { showNotification, clearNotification, notification } = useApp();
  
  const showBootstrapNotification = (message, type = 'info', duration = 5000) => {
    const bootstrapType = type === 'error' ? 'danger' : type;
    showNotification(message, bootstrapType, duration);
  };

  return {
    notification,
    showNotification: showBootstrapNotification,
    clearNotification
  };
};