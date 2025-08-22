import React from 'react';
import { Car, Users, Star, MapPin } from 'lucide-react';

const StatsSection = ({ 
  title = "Trusted by Thousands",
  subtitle = "Join our growing community of car owners and renters",
  stats = [],
  backgroundColor = "bg-primary-600",
  textColor = "text-white",
  layout = "horizontal" // "horizontal" or "vertical"
}) => {
  const defaultStats = [
    {
      icon: 'Car',
      value: '10,000+',
      label: 'Cars Available',
    },
    {
      icon: 'Users',
      value: '50,000+',
      label: 'Happy Users',
    },
    {
      icon: 'MapPin',
      value: '100+',
      label: 'Cities',
    },
    {
      icon: 'Star',
      value: '4.9',
      label: 'Average Rating',
    },
  ];

  const displayStats = stats.length > 0 ? stats : defaultStats;

  const getIcon = (iconName) => {
    const icons = {
      Car: <Car className="h-8 w-8" />,
      Users: <Users className="h-8 w-8" />,
      Star: <Star className="h-8 w-8" />,
      MapPin: <MapPin className="h-8 w-8" />,
    };
    return icons[iconName] || <Car className="h-8 w-8" />;
  };

  return (
    <section className={`py-20 ${backgroundColor}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${textColor}`}>
            {title}
          </h2>
          {subtitle && (
            <p className={`text-xl max-w-2xl mx-auto ${textColor} opacity-90`}>
              {subtitle}
            </p>
          )}
        </div>
        
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-8 ${
          layout === 'vertical' ? 'md:grid-cols-2 lg:grid-cols-4' : ''
        }`}>
          {displayStats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className={`flex justify-center mb-4 ${textColor}`}>
                {getIcon(stat.icon)}
              </div>
              <div className={`text-3xl md:text-4xl font-bold mb-2 ${textColor}`}>
                {stat.value}
              </div>
              <div className={`text-lg ${textColor} opacity-90`}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
