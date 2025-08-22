import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { MapPin, Car, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';
import L from 'leaflet';

// Custom car icon for map markers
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

const MapSection = ({ 
  title = "Find Cars Near You",
  subtitle = "Explore available cars on the interactive map",
  cars = [],
  center = [40.7128, -74.0060], // Default to NYC
  zoom = 12,
  height = "500px",
  showFilters = true,
  backgroundColor = "bg-gray-50 dark:bg-gray-800"
}) => {
  const [filteredCars, setFilteredCars] = useState(cars);
  const [filters, setFilters] = useState({
    maxPrice: 100,
    availableOnly: true,
  });

  const handleFilterChange = (filterName, value) => {
    const newFilters = { ...filters, [filterName]: value };
    setFilters(newFilters);
    
    const filtered = cars.filter(car => {
      if (newFilters.availableOnly && !car.available) return false;
      if (car.pricePerHour > newFilters.maxPrice) return false;
      return true;
    });
    setFilteredCars(filtered);
  };

  return (
    <section className={`py-20 ${backgroundColor}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>

        {showFilters && (
          <div className="card mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Filters
              </h3>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {filteredCars.length} cars found
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

        <div className="card p-0 overflow-hidden">
          <div style={{ height }}>
            <MapContainer
              center={center}
              zoom={zoom}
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

                          <Link
                            to={`/car/${car.id}`}
                            className="block w-full bg-primary-600 hover:bg-primary-700 text-white text-center py-2 px-3 rounded text-sm font-medium transition-colors duration-200"
                          >
                            View Details
                          </Link>
                        </div>
                      </div>
                    </Popup>
                  </Marker>
                )
              ))}
            </MapContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
