import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const CTASection = ({ 
  title = "Ready to Get Started?",
  subtitle = "Join thousands of users who are already saving money and earning income through car sharing.",
  primaryButtonText = "Start Earning Today",
  primaryButtonLink = "/signup",
  secondaryButtonText = "Find a Car Near You",
  secondaryButtonLink = "/signup",
  backgroundColor = "bg-primary-600",
  textColor = "text-white"
}) => {
  return (
    <section className={`py-20 ${backgroundColor}`}>
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${textColor}`}>
          {title}
        </h2>
        <p className={`text-xl mb-8 ${textColor} opacity-90`}>
          {subtitle}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to={primaryButtonLink}
            className="bg-white text-primary-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg text-lg transition-colors duration-200 flex items-center justify-center"
          >
            {primaryButtonText}
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
          <Link
            to={secondaryButtonLink}
            className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-bold py-4 px-8 rounded-lg text-lg transition-colors duration-200"
          >
            {secondaryButtonText}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
