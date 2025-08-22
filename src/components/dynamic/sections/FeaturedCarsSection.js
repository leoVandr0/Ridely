import React from 'react';
import { Link } from 'react-router-dom';
import CarCard from '../../cars/CarCard';
import { ArrowRight } from 'lucide-react';

const FeaturedCarsSection = ({ 
  title = "Featured Cars",
  subtitle = "Discover the most popular cars in your area",
  cars = [],
  maxCars = 6,
  showViewAllButton = true,
  viewAllLink = "/dashboard",
  backgroundColor = "bg-white dark:bg-gray-900",
  layout = "grid" // "grid" or "carousel"
}) => {
  const displayCars = cars.slice(0, maxCars);

  if (displayCars.length === 0) {
    return (
      <section className={`py-20 ${backgroundColor}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            {title}
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            No cars available at the moment. Check back soon!
          </p>
        </div>
      </section>
    );
  }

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
        
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ${
          layout === 'carousel' ? 'overflow-x-auto' : ''
        }`}>
          {displayCars.map(car => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>

        {showViewAllButton && (
          <div className="text-center mt-12">
            <Link
              to={viewAllLink}
              className="btn-primary inline-flex items-center space-x-2"
            >
              <span>View All Cars</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedCarsSection;
