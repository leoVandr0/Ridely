import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, MapPin, Clock, Shield, User, MessageSquare, ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { mockApiService } from '../services/mockApi';
import toast from 'react-hot-toast';

const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, requestCar } = useApp();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [requestMessage, setRequestMessage] = useState('');

  useEffect(() => {
    const fetchCar = async () => {
      try {
        const carData = await mockApiService.getCarById(id);
        setCar(carData);
      } catch (error) {
        toast.error('Car not found');
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchCar();
  }, [id, navigate]);

  const handleRequestCar = async (e) => {
    e.preventDefault();
    
    if (!requestMessage.trim()) {
      toast.error('Please add a message with your request');
      return;
    }

    const result = await requestCar(car.id, requestMessage);
    
    if (result.success) {
      toast.success('Request sent successfully!');
      setShowRequestForm(false);
      setRequestMessage('');
    } else {
      toast.error(result.error || 'Failed to send request');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading car details...</p>
        </div>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 dark:text-gray-400">Car not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 mb-6 transition-colors duration-200"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Car Image */}
          <div>
            <img
              src={car.image}
              alt={`${car.make} ${car.model}`}
              className="w-full h-96 object-cover rounded-lg shadow-lg"
            />
          </div>

          {/* Car Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                {car.year} {car.make} {car.model}
              </h1>
              <div className="flex items-center space-x-4 mt-2">
                <div className="flex items-center space-x-1">
                  <Star className="h-5 w-5 text-yellow-400 fill-current" />
                  <span className="text-gray-600 dark:text-gray-400">
                    {car.rating} ({car.reviews} reviews)
                  </span>
                </div>
                <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-400">
                  <MapPin className="h-4 w-4" />
                  <span>{car.location?.address}</span>
                </div>
              </div>
            </div>

            {/* Pricing */}
            <div className="bg-primary-50 dark:bg-primary-900/20 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-3xl font-bold text-primary-600">
                    ${car.pricePerHour}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">per hour</div>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-gray-500" />
                  <span className={`font-medium ${
                    car.available ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {car.available ? 'Available Now' : 'Currently Booked'}
                  </span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Description
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {car.description}
              </p>
            </div>

            {/* Features */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Features
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {car.features?.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400"
                  >
                    <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Request Button */}
            {user?.role === 'renter' && car.available && (
              <button
                onClick={() => setShowRequestForm(true)}
                className="w-full btn-primary flex items-center justify-center space-x-2"
              >
                <MessageSquare className="h-5 w-5" />
                <span>Request This Car</span>
              </button>
            )}

            {!car.available && (
              <div className="w-full bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 py-3 px-4 rounded-lg text-center">
                This car is currently not available
              </div>
            )}
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Safety & Insurance */}
          <div className="card">
            <div className="flex items-center space-x-3 mb-4">
              <Shield className="h-6 w-6 text-primary-600" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Safety & Insurance
              </h3>
            </div>
            <ul className="space-y-2 text-gray-600 dark:text-gray-400">
              <li>• Comprehensive insurance coverage</li>
              <li>• 24/7 roadside assistance</li>
              <li>• Background-checked owners</li>
              <li>• GPS tracking for security</li>
            </ul>
          </div>

          {/* Owner Info */}
          <div className="card">
            <div className="flex items-center space-x-3 mb-4">
              <User className="h-6 w-6 text-primary-600" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Car Owner
              </h3>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center">
                <User className="h-6 w-6 text-primary-600" />
              </div>
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Verified Owner</p>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">4.9 rating</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Request Form Modal */}
        {showRequestForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Request {car.year} {car.make} {car.model}
                </h3>
                
                <form onSubmit={handleRequestCar} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Message to Owner
                    </label>
                    <textarea
                      value={requestMessage}
                      onChange={(e) => setRequestMessage(e.target.value)}
                      className="input-field"
                      rows="4"
                      placeholder="Tell the owner about your trip plans, pickup time, etc."
                      required
                    />
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Estimated cost (24 hours):</span>
                      <span className="font-semibold text-gray-900 dark:text-white">
                        ${car.pricePerHour * 24}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Final cost will be calculated based on actual rental duration
                    </p>
                  </div>

                  <div className="flex space-x-3">
                    <button
                      type="button"
                      onClick={() => setShowRequestForm(false)}
                      className="flex-1 btn-secondary"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 btn-primary"
                    >
                      Send Request
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CarDetails;
