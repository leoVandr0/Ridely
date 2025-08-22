import React, { useState } from 'react';
import { Plus, Car, Clock, CheckCircle, XCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import CarCard from '../components/cars/CarCard';
import AddCarForm from '../components/cars/AddCarForm';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user, cars, requests, deleteCar, updateRequestStatus } = useApp();
  const [activeTab, setActiveTab] = useState('overview');
  const [showAddCarForm, setShowAddCarForm] = useState(false);
  const [editingCar, setEditingCar] = useState(null);

  const userCars = cars.filter(car => car.ownerId === user?.id);
  const userRequests = requests.filter(request => 
    user?.role === 'owner' ? request.ownerId === user.id : request.renterId === user.id
  );

  const handleDeleteCar = async (carId) => {
    if (window.confirm('Are you sure you want to delete this car?')) {
      const result = await deleteCar(carId);
      if (result.success) {
        toast.success('Car deleted successfully');
      } else {
        toast.error(result.error || 'Failed to delete car');
      }
    }
  };

  const handleEditCar = (car) => {
    setEditingCar(car);
    setShowAddCarForm(true);
  };

  const handleRequestAction = async (requestId, action) => {
    const result = await updateRequestStatus(requestId, action);
    if (result.success) {
      toast.success(`Request ${action} successfully`);
    } else {
      toast.error(result.error || `Failed to ${action} request`);
    }
  };

  const closeForm = () => {
    setShowAddCarForm(false);
    setEditingCar(null);
  };

  const TabButton = ({ id, label, icon: Icon }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
        activeTab === id
          ? 'bg-primary-600 text-white'
          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
      }`}
    >
      <Icon className="h-5 w-5" />
      <span>{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            {user?.role === 'owner' 
              ? 'Manage your cars and rental requests'
              : 'Browse available cars and track your requests'
            }
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center">
              <div className="p-3 bg-primary-100 dark:bg-primary-900 rounded-lg">
                <Car className="h-6 w-6 text-primary-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {user?.role === 'owner' ? 'My Cars' : 'Available Cars'}
                </p>
                <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                  {user?.role === 'owner' ? userCars.length : cars.filter(c => c.available).length}
                </p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <div className="p-3 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600 dark:text-gray-400">Pending Requests</p>
                <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                  {userRequests.filter(r => r.status === 'pending').length}
                </p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600 dark:text-gray-400">Completed</p>
                <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                  {userRequests.filter(r => r.status === 'approved').length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          <TabButton id="overview" label="Overview" icon={Car} />
          {user?.role === 'owner' && (
            <TabButton id="my-cars" label="My Cars" icon={Car} />
          )}
          {user?.role === 'renter' && (
            <TabButton id="browse" label="Browse Cars" icon={Car} />
          )}
          <TabButton id="requests" label="Requests" icon={Clock} />
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {user?.role === 'owner' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Your Cars
                  </h2>
                  <button
                    onClick={() => setShowAddCarForm(true)}
                    className="btn-primary flex items-center space-x-2"
                  >
                    <Plus className="h-5 w-5" />
                    <span>Add Car</span>
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {userCars.slice(0, 3).map(car => (
                    <CarCard
                      key={car.id}
                      car={car}
                      isOwner={true}
                      onEdit={handleEditCar}
                      onDelete={handleDeleteCar}
                    />
                  ))}
                </div>
              </div>
            )}

            {user?.role === 'renter' && (
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                  Available Cars Near You
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {cars.filter(c => c.available).slice(0, 6).map(car => (
                    <CarCard key={car.id} car={car} />
                  ))}
                </div>
              </div>
            )}

            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                Recent Requests
              </h2>
              <div className="card">
                {userRequests.length === 0 ? (
                  <p className="text-gray-500 dark:text-gray-400 text-center py-8">
                    No requests yet
                  </p>
                ) : (
                  <div className="space-y-4">
                    {userRequests.slice(0, 5).map(request => {
                      const car = cars.find(c => c.id === request.carId);
                      return (
                        <div key={request.id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
                          <div className="flex items-center space-x-4">
                            <img
                              src={car?.image}
                              alt={`${car?.make} ${car?.model}`}
                              className="w-16 h-16 object-cover rounded-lg"
                            />
                            <div>
                              <h3 className="font-medium text-gray-900 dark:text-white">
                                {car?.year} {car?.make} {car?.model}
                              </h3>
                              <p className="text-sm text-gray-500 dark:text-gray-400">
                                {request.startDate} - {request.endDate}
                              </p>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                ${request.totalPrice} total
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                              request.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                              request.status === 'approved' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                              'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                            }`}>
                              {request.status}
                            </span>
                            {user?.role === 'owner' && request.status === 'pending' && (
                              <div className="flex space-x-2">
                                <button
                                  onClick={() => handleRequestAction(request.id, 'approved')}
                                  className="text-green-600 hover:text-green-800 p-1"
                                >
                                  <CheckCircle className="h-5 w-5" />
                                </button>
                                <button
                                  onClick={() => handleRequestAction(request.id, 'declined')}
                                  className="text-red-600 hover:text-red-800 p-1"
                                >
                                  <XCircle className="h-5 w-5" />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'my-cars' && user?.role === 'owner' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                My Cars ({userCars.length})
              </h2>
              <button
                onClick={() => setShowAddCarForm(true)}
                className="btn-primary flex items-center space-x-2"
              >
                <Plus className="h-5 w-5" />
                <span>Add Car</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {userCars.map(car => (
                <CarCard
                  key={car.id}
                  car={car}
                  isOwner={true}
                  onEdit={handleEditCar}
                  onDelete={handleDeleteCar}
                />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'browse' && user?.role === 'renter' && (
          <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
              Browse Available Cars
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cars.filter(c => c.available).map(car => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'requests' && (
          <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
              {user?.role === 'owner' ? 'Rental Requests' : 'My Requests'}
            </h2>
            <div className="card">
              {userRequests.length === 0 ? (
                <p className="text-gray-500 dark:text-gray-400 text-center py-8">
                  No requests found
                </p>
              ) : (
                <div className="space-y-4">
                  {userRequests.map(request => {
                    const car = cars.find(c => c.id === request.carId);
                    return (
                      <div key={request.id} className="p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <img
                              src={car?.image}
                              alt={`${car?.make} ${car?.model}`}
                              className="w-20 h-20 object-cover rounded-lg"
                            />
                            <div>
                              <h3 className="font-medium text-gray-900 dark:text-white">
                                {car?.year} {car?.make} {car?.model}
                              </h3>
                              <p className="text-sm text-gray-500 dark:text-gray-400">
                                {request.startDate} - {request.endDate}
                              </p>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                {request.totalHours} hours • ${request.totalPrice} total
                              </p>
                              {request.message && (
                                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                  Message: "{request.message}"
                                </p>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                              request.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                              request.status === 'approved' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                              'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                            }`}>
                              {request.status}
                            </span>
                            {user?.role === 'owner' && request.status === 'pending' && (
                              <div className="flex space-x-2">
                                <button
                                  onClick={() => handleRequestAction(request.id, 'approved')}
                                  className="btn-primary text-sm"
                                >
                                  Approve
                                </button>
                                <button
                                  onClick={() => handleRequestAction(request.id, 'declined')}
                                  className="btn-secondary text-sm"
                                >
                                  Decline
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Add/Edit Car Form Modal */}
      <AddCarForm
        isOpen={showAddCarForm}
        onClose={closeForm}
        editCar={editingCar}
      />
    </div>
  );
};

export default Dashboard;
