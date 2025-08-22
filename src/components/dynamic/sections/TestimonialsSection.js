import React from 'react';
import { Star, User } from 'lucide-react';

const TestimonialsSection = ({ 
  title = "What Our Users Say",
  subtitle = "Real experiences from our community of car owners and renters",
  testimonials = [],
  backgroundColor = "bg-white dark:bg-gray-900",
  layout = "grid" // "grid" or "carousel"
}) => {
  const defaultTestimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Car Owner',
      rating: 5,
      text: 'I\'ve made over $500 this month just by sharing my car when I\'m not using it. Ridely makes it so easy!',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
    },
    {
      id: 2,
      name: 'Mike Chen',
      role: 'Frequent Renter',
      rating: 5,
      text: 'Perfect for weekend trips! Much more affordable than traditional rentals and the cars are always clean.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Business Traveler',
      rating: 5,
      text: 'The convenience is unmatched. I can find a car near my hotel in minutes. Highly recommended!',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    },
  ];

  const displayTestimonials = testimonials.length > 0 ? testimonials : defaultTestimonials;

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
        
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 ${
          layout === 'carousel' ? 'overflow-x-auto' : ''
        }`}>
          {displayTestimonials.map((testimonial) => (
            <div key={testimonial.id} className="card text-center">
              <img
                src={testimonial.avatar}
                alt={testimonial.name}
                className="w-16 h-16 rounded-full mx-auto mb-4 object-cover"
              />
              <div className="flex justify-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-4 italic">
                "{testimonial.text}"
              </p>
              <h4 className="font-semibold text-gray-900 dark:text-white">
                {testimonial.name}
              </h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {testimonial.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
