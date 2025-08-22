import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { sectionService } from '../services/sectionService';
import DynamicPageRenderer from '../components/dynamic/DynamicPageRenderer';

const DynamicMapPage = () => {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { cars } = useApp();

  useEffect(() => {
    const loadPageSections = async () => {
      try {
        setLoading(true);
        
        const response = await sectionService.getPageSections('mapPage', {
          cars: cars.filter(car => car.available && car.location), // Only cars with locations
        });
        
        if (response.success) {
          setSections(response.data);
        } else {
          setError(response.error);
        }
      } catch (err) {
        setError('Failed to load page sections');
        console.error('Error loading page sections:', err);
      } finally {
        setLoading(false);
      }
    };

    loadPageSections();
  }, [cars]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading map...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <p className="text-red-600 dark:text-red-400 mb-4">Error: {error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="btn-primary"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <DynamicPageRenderer 
      sections={sections}
      className="min-h-screen"
    />
  );
};

export default DynamicMapPage;
