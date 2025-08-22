// Mock API service to simulate backend integration
// This will be replaced with actual API calls in production

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Mock data
let mockUsers = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    role: 'owner',
    driversLicense: null,
    rating: 4.8,
    joinDate: '2023-01-15',
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: 'password123',
    role: 'renter',
    driversLicense: 'DL123456789',
    rating: 4.9,
    joinDate: '2023-02-20',
  },
];

let mockCars = [
  {
    id: 1,
    ownerId: 1,
    make: 'Toyota',
    model: 'Camry',
    year: 2022,
    pricePerHour: 25,
    available: true,
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=500',
    description: 'Reliable and fuel-efficient sedan perfect for city driving.',
    location: { lat: 40.7128, lng: -74.0060, address: 'New York, NY' },
    features: ['GPS', 'Bluetooth', 'Air Conditioning', 'Backup Camera'],
    rating: 4.7,
    reviews: 23,
  },
  {
    id: 2,
    ownerId: 1,
    make: 'Honda',
    model: 'CR-V',
    year: 2023,
    pricePerHour: 35,
    available: true,
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=500',
    description: 'Spacious SUV ideal for family trips and outdoor adventures.',
    location: { lat: 40.7589, lng: -73.9851, address: 'Manhattan, NY' },
    features: ['GPS', 'Bluetooth', 'All-Wheel Drive', 'Sunroof'],
    rating: 4.9,
    reviews: 15,
  },
  {
    id: 3,
    ownerId: 2,
    make: 'Tesla',
    model: 'Model 3',
    year: 2023,
    pricePerHour: 45,
    available: false,
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=500',
    description: 'Electric luxury sedan with autopilot and premium features.',
    location: { lat: 40.7505, lng: -73.9934, address: 'Times Square, NY' },
    features: ['Autopilot', 'Supercharging', 'Premium Audio', 'Glass Roof'],
    rating: 5.0,
    reviews: 8,
  },
];

let mockRequests = [
  {
    id: 1,
    carId: 1,
    renterId: 2,
    ownerId: 1,
    status: 'pending',
    message: 'Hi, I need a car for a business trip tomorrow.',
    startDate: '2024-01-20',
    endDate: '2024-01-22',
    totalHours: 48,
    totalPrice: 1200,
    createdAt: '2024-01-19T10:00:00Z',
  },
];

let nextUserId = 3;
let nextCarId = 4;
let nextRequestId = 2;

export const mockApiService = {
  // Authentication
  async login(email, password) {
    await delay(1000);
    
    const user = mockUsers.find(u => u.email === email && u.password === password);
    if (!user) {
      throw new Error('Invalid email or password');
    }
    
    const { password: _, ...userWithoutPassword } = user;
    return {
      user: userWithoutPassword,
      token: `mock-jwt-token-${user.id}`,
    };
  },

  async signup(userData) {
    await delay(1000);
    
    const existingUser = mockUsers.find(u => u.email === userData.email);
    if (existingUser) {
      throw new Error('Email already registered');
    }
    
    const newUser = {
      id: nextUserId++,
      ...userData,
      rating: 5.0,
      joinDate: new Date().toISOString().split('T')[0],
    };
    
    mockUsers.push(newUser);
    
    const { password: _, ...userWithoutPassword } = newUser;
    return {
      user: userWithoutPassword,
      token: `mock-jwt-token-${newUser.id}`,
    };
  },

  // Cars
  async getCars() {
    await delay(500);
    return mockCars;
  },

  async getCarById(id) {
    await delay(300);
    const car = mockCars.find(c => c.id === parseInt(id));
    if (!car) {
      throw new Error('Car not found');
    }
    return car;
  },

  async addCar(carData) {
    await delay(800);
    
    const newCar = {
      id: nextCarId++,
      ...carData,
      available: true,
      rating: 5.0,
      reviews: 0,
      location: {
        lat: 40.7128 + (Math.random() - 0.5) * 0.1,
        lng: -74.0060 + (Math.random() - 0.5) * 0.1,
        address: 'New York, NY',
      },
    };
    
    mockCars.push(newCar);
    return newCar;
  },

  async updateCar(carId, carData) {
    await delay(600);
    
    const carIndex = mockCars.findIndex(c => c.id === carId);
    if (carIndex === -1) {
      throw new Error('Car not found');
    }
    
    mockCars[carIndex] = { ...mockCars[carIndex], ...carData };
    return mockCars[carIndex];
  },

  async deleteCar(carId) {
    await delay(400);
    
    const carIndex = mockCars.findIndex(c => c.id === carId);
    if (carIndex === -1) {
      throw new Error('Car not found');
    }
    
    mockCars.splice(carIndex, 1);
    return { success: true };
  },

  // Requests
  async getRequests() {
    await delay(500);
    return mockRequests;
  },

  async requestCar(carId, message) {
    await delay(700);
    
    const car = mockCars.find(c => c.id === carId);
    if (!car) {
      throw new Error('Car not found');
    }
    
    if (!car.available) {
      throw new Error('Car is not available');
    }
    
    const newRequest = {
      id: nextRequestId++,
      carId,
      renterId: 2, // Mock current user ID
      ownerId: car.ownerId,
      status: 'pending',
      message,
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      totalHours: 24,
      totalPrice: car.pricePerHour * 24,
      createdAt: new Date().toISOString(),
    };
    
    mockRequests.push(newRequest);
    return newRequest;
  },

  async updateRequestStatus(requestId, status) {
    await delay(500);
    
    const requestIndex = mockRequests.findIndex(r => r.id === requestId);
    if (requestIndex === -1) {
      throw new Error('Request not found');
    }
    
    mockRequests[requestIndex].status = status;
    
    // Update car availability based on status
    if (status === 'approved') {
      const car = mockCars.find(c => c.id === mockRequests[requestIndex].carId);
      if (car) {
        car.available = false;
      }
    }
    
    return mockRequests[requestIndex];
  },

  // Integration points for future backend services
  
  // File upload (Amazon S3 integration point)
  async uploadImage(file) {
    await delay(2000);
    // Simulate S3 upload - in production, this would upload to S3 and return the URL
    return `https://mock-s3-bucket.amazonaws.com/cars/${Date.now()}-${file.name}`;
  },

  // Email service (SendGrid integration point)
  async sendEmail(to, subject, content) {
    await delay(1000);
    console.log(`[SendGrid Mock] Email sent to ${to}: ${subject}`);
    return { success: true, messageId: `mock-${Date.now()}` };
  },

  // SMS service (Twilio integration point)
  async sendSMS(to, message) {
    await delay(800);
    console.log(`[Twilio Mock] SMS sent to ${to}: ${message}`);
    return { success: true, sid: `mock-sms-${Date.now()}` };
  },

  // Payment processing (Stripe/Braintree integration point)
  async processPayment(amount, paymentMethod) {
    await delay(1500);
    console.log(`[Payment Mock] Processing $${amount} payment`);
    return {
      success: true,
      transactionId: `mock-tx-${Date.now()}`,
      amount,
    };
  },

  // Geocoding service (Google Maps API integration point)
  async geocodeAddress(address) {
    await delay(600);
    // Mock geocoding - in production, this would use Google Maps API
    return {
      lat: 40.7128 + (Math.random() - 0.5) * 0.1,
      lng: -74.0060 + (Math.random() - 0.5) * 0.1,
      formattedAddress: address,
    };
  },
};
