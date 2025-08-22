// Section Registry - Maps section types to their corresponding components
import HeroSection from './sections/HeroSection';
import SearchSection from './sections/SearchSection';
import FeaturedCarsSection from './sections/FeaturedCarsSection';
import MapSection from './sections/MapSection';
import TestimonialsSection from './sections/TestimonialsSection';
import HowItWorksSection from './sections/HowItWorksSection';
import StatsSection from './sections/StatsSection';
import CTASection from './sections/CTASection';
import FeaturesSection from './sections/FeaturesSection';

export const SECTION_REGISTRY = {
  HeroSection,
  SearchSection,
  FeaturedCarsSection,
  MapSection,
  TestimonialsSection,
  HowItWorksSection,
  StatsSection,
  CTASection,
  FeaturesSection,
};

// Helper function to get component by type
export const getSectionComponent = (type) => {
  const Component = SECTION_REGISTRY[type];
  if (!Component) {
    console.warn(`Section type "${type}" not found in registry`);
    return null;
  }
  return Component;
};

// Helper function to register new section types dynamically
export const registerSection = (type, component) => {
  SECTION_REGISTRY[type] = component;
};

// Get all available section types
export const getAvailableSectionTypes = () => {
  return Object.keys(SECTION_REGISTRY);
};
