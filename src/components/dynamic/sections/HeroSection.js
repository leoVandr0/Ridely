import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const HeroSection = ({ 
  title = "Car Sharing Made Simple",
  subtitle = "Connect with car owners in your neighborhood. Rent cars by the hour or list your own vehicle to earn extra income.",
  primaryButtonText = "Get Started",
  primaryButtonLink = "/signup",
  secondaryButtonText = "Sign In",
  secondaryButtonLink = "/login",
  backgroundImage,
  backgroundGradient = "from-primary-600 to-primary-800",
  textColor = "text-white"
}) => {
  return (
    <section className={`relative bg-gradient-to-br ${backgroundGradient} ${textColor}`}>
      {backgroundImage && (
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />
      )}
      <div className="absolute inset-0 bg-black opacity-10"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
            {title.split('\n').map((line, index) => (
              <span key={index} className={index > 0 ? "block text-primary-200" : ""}>
                {line}
              </span>
            ))}
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-100 max-w-3xl mx-auto animate-fade-in">
            {subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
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
      </div>
    </section>
  );
};

export default HeroSection;
