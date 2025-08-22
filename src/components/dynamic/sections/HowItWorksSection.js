import React from 'react';
import { Car, Users, CheckCircle } from 'lucide-react';

const HowItWorksSection = ({ 
  title = "How It Works",
  subtitle = "Getting started is simple. Follow these three easy steps.",
  steps = [],
  backgroundColor = "bg-gray-50 dark:bg-gray-800",
  iconColor = "text-primary-600"
}) => {
  const defaultSteps = [
    {
      number: '1',
      title: 'List',
      description: 'Car owners list their vehicles with photos, pricing, and availability.',
      icon: 'Car',
    },
    {
      number: '2',
      title: 'Request',
      description: 'Renters browse and request cars that match their needs.',
      icon: 'Users',
    },
    {
      number: '3',
      title: 'Drive',
      description: 'Once approved, renters pick up the car and enjoy their trip.',
      icon: 'CheckCircle',
    },
  ];

  const displaySteps = steps.length > 0 ? steps : defaultSteps;

  const getIcon = (iconName) => {
    const icons = {
      Car: <Car className={`h-12 w-12 ${iconColor}`} />,
      Users: <Users className={`h-12 w-12 ${iconColor}`} />,
      CheckCircle: <CheckCircle className={`h-12 w-12 ${iconColor}`} />,
    };
    return icons[iconName] || <Car className={`h-12 w-12 ${iconColor}`} />;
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
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displaySteps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="relative mb-8">
                <div className="flex justify-center mb-4">
                  {getIcon(step.icon)}
                </div>
                <div className="absolute -top-2 -right-2 bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                  {step.number}
                </div>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                {step.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
