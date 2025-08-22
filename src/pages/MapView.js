import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Car, Star, MapPin, Filter } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Link } from 'react-router-dom';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const MapView = () => {
  const { cars } = useApp();
  const [filteredCars, setFilteredCars] = useState([]);
  const [filters, setFilters] = useState({
    maxPrice: 100,
    minRating: 0,
    availableOnly: true,
  });
  const [showFilters, setShowFilters] = useState(false);

  // Default center (New York City)
  const defaultCenter = [40.7128, -74.0060];

  useEffect(() => {
    const filtered = cars.filter(car => {
      if (filters.availableOnly && !car.available) return false;
      if (car.pricePerHour > filters.maxPrice) return false;
      if (car.rating < filters.minRating) return false;
      return true;
    });
    setFilteredCars(filtered);
  }, [cars, filters]);

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: value,
    }));
  };

  // Custom car icon
  const carIcon = new L.Icon({
    iconUrl: 'data:image/svg+xml;base64,' + btoa(`
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="16" cy="16" r="15" fill="#2563eb" stroke="white" stroke-width="2"/>
        <path d="M8 12h16l-1 8H9l-1-8z" fill="white"/>
        <circle cx="11" cy="18" r="1.5" fill="#2563eb"/>
        <circle cx="21" cy="18" r="1.5" fill="#2563eb"/>
      </svg>
    `),
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });

  return (
    <div className="h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Find Cars on Map
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              {filteredCars.length} cars available in your area
            </p>
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="btn-secondary flex items-center space-x-2"
          >
            <Filter className="h-5 w-5" />
            <span>Filters</span>
          </button>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="max-w-7xl mx-auto mt-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Max Price per Hour: ${filters.maxPrice}
                </label>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={filters.maxPrice}
                  onChange={(e) => handleFilterChange('maxPrice', parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-600"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Minimum Rating: {filters.minRating}+
                </label>
                <input
                  type="range"
                  min="0"
                  max="5"
                  step="0.5"
                  value={filters.minRating}
                  onChange={(e) => handleFilterChange('minRating', parseFloat(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-600"
                />
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="availableOnly"
                  checked={filters.availableOnly}
                  onChange={(e) => handleFilterChange('availableOnly', e.target.checked)}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <label htmlFor="availableOnly" className="ml-2 block text-sm text-gray-900 dark:text-gray-300">
                  Available cars only
                </label>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Map Container */}
      <div className="flex-1 relative">
        <MapContainer
          center={defaultCenter}
          zoom={12}
          style={{ height: '100%', width: '100%' }}
          className="z-0"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {filteredCars.map(car => (
            car.location && (
              <Marker
                key={car.id}
                position={[car.location.lat, car.location.lng]}
                icon={carIcon}
              >
                <Popup className="custom-popup">
                  <div className="w-64 p-2">
                    <img
                      src={car.image}
                      alt={`${car.make} ${car.model}`}
                      className="w-full h-32 object-cover rounded-lg mb-3"
                    />
                    <div className="space-y-2">
                      <h3 className="font-semibold text-gray-900">
                        {car.year} {car.make} {car.model}
                      </h3>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 text-yellow-400 fill-current" />
                          <span className="text-sm text-gray-600">
                            {car.rating} ({car.reviews})
                          </span>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-primary-600">
                            ${car.pricePerHour}
                          </div>
                          <div className="text-xs text-gray-500">per hour</div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-1 text-sm text-gray-500">
                        <MapPin className="h-4 w-4" />
                        <span>{car.location.address}</span>
                      </div>

                      <p className="text-sm text-gray-600 line-clamp-2">
                        {car.description}
                      </p>

                      <div className="flex space-x-2 pt-2">
                        <Link
                          to={`/car/${car.id}`}
                          className="flex-1 bg-primary-600 hover:bg-primary-700 text-white text-center py-2 px-3 rounded text-sm font-medium transition-colors duration-200"
                        >
                          View Details
                        </Link>
                        {!car.available && (
                          <div className="flex-1 bg-gray-300 text-gray-500 text-center py-2 px-3 rounded text-sm">
                            Unavailable
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </Popup>
              </Marker>
            )
          ))}
        </MapContainer>

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg z-10">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Legend</h4>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-primary-600 rounded-full"></div>
            <span className="text-sm text-gray-600 dark:text-gray-400">Available Cars</span>
          </div>
        </div>

        {/* Car Count */}
        <div className="absolute top-4 right-4 bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg z-10">
          <div className="flex items-center space-x-2">
            <Car className="h-5 w-5 text-primary-600" />
            <span className="font-semibold text-gray-900 dark:text-white">
              {filteredCars.length} cars
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapView;
