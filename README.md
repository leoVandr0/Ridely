# Ridely - Peer-to-Peer Car Sharing Platform

A modern React frontend application for a peer-to-peer car sharing platform where car owners can list their vehicles and renters can request them.

## Features

### 🚗 Core Functionality
- **User Authentication**: Role-based signup/login (Owner or Renter)
- **Car Management**: Add, edit, delete cars with photos and features
- **Rental Requests**: Send and manage rental requests with approval workflow
- **Interactive Map**: Find cars on map with location markers
- **Reviews & Ratings**: Rate and review cars and users
- **Real-time Notifications**: Toast notifications for all actions

### 🎨 UI/UX Features
- **Dark/Light Mode**: Toggle between themes with persistent storage
- **Responsive Design**: Mobile-first design that works on all devices
- **Modern UI**: Clean, professional interface using TailwindCSS
- **Smooth Animations**: Fade-in and slide-up animations

### 🔧 Technical Features
- **React 18**: Latest React with hooks and context
- **React Router**: Client-side routing with protected routes
- **State Management**: React Context for global state
- **Mock API**: Complete backend simulation with realistic data
- **TypeScript Ready**: Structured for easy TypeScript migration

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ridely
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Demo Credentials

**Car Owner Account:**
- Email: `john@example.com`
- Password: `password123`

**Renter Account:**
- Email: `jane@example.com`
- Password: `password123`

## Project Structure

```
src/
├── components/
│   ├── auth/
│   │   └── ProtectedRoute.js
│   ├── cars/
│   │   ├── AddCarForm.js
│   │   └── CarCard.js
│   ├── layout/
│   │   ├── Footer.js
│   │   └── Navbar.js
│   └── reviews/
│       ├── ReviewCard.js
│       └── ReviewForm.js
├── context/
│   ├── AppContext.js
│   └── ThemeContext.js
├── pages/
│   ├── auth/
│   │   ├── Login.js
│   │   └── Signup.js
│   ├── CarDetails.js
│   ├── Dashboard.js
│   ├── LandingPage.js
│   ├── MapView.js
│   └── Profile.js
├── services/
│   └── mockApi.js
├── App.js
├── index.css
└── index.js
```

## Backend Integration Points

The application is designed with production-ready integration points:

### 🗄️ Database Integration
- **User Management**: Ready for user authentication with JWT tokens
- **Car Listings**: Structured data models for car information
- **Rental Requests**: Complete request lifecycle management
- **Reviews System**: User ratings and review storage

### ☁️ Cloud Services Integration
- **Amazon S3**: Image upload integration points for car photos
- **SendGrid**: Email notification service integration
- **Twilio**: SMS notification service integration
- **Google Maps API**: Geocoding and mapping services
- **Stripe/Braintree**: Payment processing integration

### 🔐 Security Features
- **JWT Authentication**: Token-based authentication system
- **Protected Routes**: Route-level access control
- **Input Validation**: Form validation and sanitization
- **CORS Configuration**: Cross-origin request handling

## Scalability Considerations

### 📈 Performance
- **Lazy Loading**: Component-level code splitting ready
- **Image Optimization**: CDN integration points for car images
- **Caching**: Redis integration points for API responses
- **Database Optimization**: Indexed queries and connection pooling

### 🔍 Monitoring & Logging
- **Error Tracking**: Sentry integration points
- **Analytics**: Google Analytics integration ready
- **Performance Monitoring**: CloudWatch integration points
- **User Activity Logging**: Comprehensive audit trails

## Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run test suite
- `npm eject` - Eject from Create React App

## Technologies Used

- **Frontend**: React 18, React Router, TailwindCSS
- **Maps**: React Leaflet, OpenStreetMap
- **Icons**: Lucide React
- **Notifications**: React Hot Toast
- **Build Tool**: Create React App
- **Styling**: TailwindCSS with dark mode support

## Future Enhancements

### Phase 2 Features
- Real-time chat between owners and renters
- Advanced search filters and sorting
- Calendar-based availability management
- Mobile app development (React Native)

### Phase 3 Features
- Multi-language support (i18n)
- Advanced analytics dashboard
- Integration with car sharing insurance providers
- Fleet management for commercial users

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@ridely.com or join our Slack channel.

---

**Built with ❤️ for the car sharing community**
