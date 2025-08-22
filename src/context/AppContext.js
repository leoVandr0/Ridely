import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { mockApiService } from '../services/mockApi';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

const initialState = {
  user: null,
  isAuthenticated: false,
  cars: [],
  requests: [],
  notifications: [],
  loading: false,
  error: null,
};

const appReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        loading: false,
        error: null,
      };
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        cars: [],
        requests: [],
        notifications: [],
      };
    case 'SET_CARS':
      return { ...state, cars: action.payload };
    case 'ADD_CAR':
      return { ...state, cars: [...state.cars, action.payload] };
    case 'UPDATE_CAR':
      return {
        ...state,
        cars: state.cars.map(car =>
          car.id === action.payload.id ? action.payload : car
        ),
      };
    case 'DELETE_CAR':
      return {
        ...state,
        cars: state.cars.filter(car => car.id !== action.payload),
      };
    case 'SET_REQUESTS':
      return { ...state, requests: action.payload };
    case 'ADD_REQUEST':
      return { ...state, requests: [...state.requests, action.payload] };
    case 'UPDATE_REQUEST':
      return {
        ...state,
        requests: state.requests.map(request =>
          request.id === action.payload.id ? action.payload : request
        ),
      };
    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [action.payload, ...state.notifications],
      };
    case 'REMOVE_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter(n => n.id !== action.payload),
      };
    default:
      return state;
  }
};

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Check for existing session on app load
  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('userData');
    
    if (token && userData) {
      try {
        const user = JSON.parse(userData);
        dispatch({ type: 'LOGIN_SUCCESS', payload: user });
        loadUserData(user);
      } catch (error) {
        localStorage.removeItem('token');
        localStorage.removeItem('userData');
      }
    }
  }, []);

  const loadUserData = async (user) => {
    try {
      const cars = await mockApiService.getCars();
      const requests = await mockApiService.getRequests();
      
      dispatch({ type: 'SET_CARS', payload: cars });
      dispatch({ type: 'SET_REQUESTS', payload: requests });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to load user data' });
    }
  };

  const login = async (email, password) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const response = await mockApiService.login(email, password);
      localStorage.setItem('token', response.token);
      localStorage.setItem('userData', JSON.stringify(response.user));
      
      dispatch({ type: 'LOGIN_SUCCESS', payload: response.user });
      await loadUserData(response.user);
      
      return { success: true };
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
      return { success: false, error: error.message };
    }
  };

  const signup = async (userData) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const response = await mockApiService.signup(userData);
      localStorage.setItem('token', response.token);
      localStorage.setItem('userData', JSON.stringify(response.user));
      
      dispatch({ type: 'LOGIN_SUCCESS', payload: response.user });
      
      return { success: true };
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userData');
    dispatch({ type: 'LOGOUT' });
  };

  const addCar = async (carData) => {
    try {
      const newCar = await mockApiService.addCar(carData);
      dispatch({ type: 'ADD_CAR', payload: newCar });
      return { success: true, car: newCar };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const updateCar = async (carId, carData) => {
    try {
      const updatedCar = await mockApiService.updateCar(carId, carData);
      dispatch({ type: 'UPDATE_CAR', payload: updatedCar });
      return { success: true, car: updatedCar };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const deleteCar = async (carId) => {
    try {
      await mockApiService.deleteCar(carId);
      dispatch({ type: 'DELETE_CAR', payload: carId });
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const requestCar = async (carId, message) => {
    try {
      const request = await mockApiService.requestCar(carId, message);
      dispatch({ type: 'ADD_REQUEST', payload: request });
      
      // Add notification for car owner
      const notification = {
        id: Date.now(),
        type: 'request',
        message: `New rental request for your car`,
        timestamp: new Date(),
      };
      dispatch({ type: 'ADD_NOTIFICATION', payload: notification });
      
      return { success: true, request };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const updateRequestStatus = async (requestId, status) => {
    try {
      const updatedRequest = await mockApiService.updateRequestStatus(requestId, status);
      dispatch({ type: 'UPDATE_REQUEST', payload: updatedRequest });
      
      // Add notification for renter
      const notification = {
        id: Date.now(),
        type: 'status_update',
        message: `Your rental request has been ${status}`,
        timestamp: new Date(),
      };
      dispatch({ type: 'ADD_NOTIFICATION', payload: notification });
      
      return { success: true, request: updatedRequest };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const value = {
    ...state,
    login,
    signup,
    logout,
    addCar,
    updateCar,
    deleteCar,
    requestCar,
    updateRequestStatus,
    dispatch,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};
