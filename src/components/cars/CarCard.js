import React from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, Clock, Edit, Trash2 } from 'lucide-react';

const CarCard = ({ car, isOwner = false, onEdit, onDelete }) => {
  return (
    <div className="card hover:shadow-lg transition-shadow duration-200">
      <div className="relative">
        <img
          src={car.image}
          alt={`${car.make} ${car.model}`}
          className="w-full h-48 object-cover rounded-lg mb-4"
        />
        {!car.available && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-medium">
            Unavailable
          </div>
        )}
        {isOwner && (
          <div className="absolute top-2 left-2 flex space-x-2">
            <button
              onClick={() => onEdit(car)}
              className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-full transition-colors duration-200"
            >
              <Edit className="h-4 w-4" />
            </button>
            <button
              onClick={() => onDelete(car.id)}
              className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full transition-colors duration-200"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
      
      <div className="space-y-3">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {car.year} {car.make} {car.model}
            </h3>
            <div className="flex items-center space-x-1 text-sm text-gray-500 dark:text-gray-400">
              <MapPin className="h-4 w-4" />
              <span>{car.location?.address || 'Location not specified'}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary-600">
              ${car.pricePerHour}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">per hour</div>
          </div>
        </div>

        <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span>{car.rating}</span>
            <span>({car.reviews} reviews)</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="h-4 w-4" />
            <span className={car.available ? 'text-green-600' : 'text-red-600'}>
              {car.available ? 'Available' : 'Booked'}
            </span>
          </div>
        </div>

        <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2">
          {car.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {car.features?.slice(0, 3).map((feature, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-full"
            >
              {feature}
            </span>
          ))}
          {car.features?.length > 3 && (
            <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-full">
              +{car.features.length - 3} more
            </span>
          )}
        </div>

        {!isOwner && (
          <Link
            to={`/car/${car.id}`}
            className="block w-full btn-primary text-center"
          >
            View Details
          </Link>
        )}
      </div>
    </div>
  );
};

export default CarCard;
