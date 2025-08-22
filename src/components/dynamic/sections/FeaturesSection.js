import React from 'react';
import { Car, Users, Shield, Clock, Star, Smartphone } from 'lucide-react';

const FeaturesSection = ({ 
  title = "Why Choose Ridely?",
  subtitle = "Join thousands of users who trust Ridely for their car sharing needs",
  features = [],
  backgroundColor = "bg-white dark:bg-gray-900",
  layout = "grid", // "grid" or "list"
  columns = 4
}) => {
  const defaultFeatures = [
    {
      icon: 'Car',
      title: 'List Your Car',
      description: 'Turn your idle car into income. Set your own rates and availability.',
    },
    {
      icon: 'Users',
      title: 'Find Perfect Cars',
      description: 'Browse thousands of cars in your area. From economy to luxury.',
    },
    {
      icon: 'Shield',
      title: 'Fully Insured',
      description: 'Every trip is covered by comprehensive insurance for peace of mind.',
    },
    {
      icon: 'Clock',
      title: '24/7 Support',
      description: 'Round-the-clock customer support whenever you need assistance.',
    },
  ];

  const displayFeatures = features.length > 0 ? features : defaultFeatures;

  const getIcon = (iconName) => {
    const icons = {
      Car: <Car className="h-8 w-8 text-primary-600" />,
      Users: <Users className="h-8 w-8 text-primary-600" />,
      Shield: <Shield className="h-8 w-8 text-primary-600" />,
      Clock: <Clock className="h-8 w-8 text-primary-600" />,
      Star: <Star className="h-8 w-8 text-primary-600" />,
      Smartphone: <Smartphone className="h-8 w-8 text-primary-600" />,
    };
    return icons[iconName] || <Car className="h-8 w-8 text-primary-600" />;
  };

  const getGridCols = () => {
    const colsMap = {
      1: 'grid-cols-1',
      2: 'grid-cols-1 md:grid-cols-2',
      3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
      4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
      5: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5',
      6: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6',
    };
    return colsMap[columns] || colsMap[4];
  };

  return (
    <section className={`py-20 ${backgroundColor}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>
        
        <div className={`grid ${getGridCols()} gap-8`}>
          {displayFeatures.map((feature, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow duration-200"
            >
              <div className="flex justify-center mb-4">
                {getIcon(feature.icon)}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
