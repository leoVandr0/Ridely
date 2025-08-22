// Backend-Driven UI Configuration
// This simulates data that would come from a backend API
// Each page configuration contains an array of sections with their types and props

export const sectionsData = {
  // Landing Page Configuration
  landingPage: [
    {
      id: "hero-1",
      type: "HeroSection",
      props: {
        title: "Car Sharing\nMade Simple",
        subtitle: "Connect with car owners in your neighborhood. Rent cars by the hour or list your own vehicle to earn extra income.",
        primaryButtonText: "Get Started",
        primaryButtonLink: "/signup",
        secondaryButtonText: "Sign In",
        secondaryButtonLink: "/login",
        backgroundGradient: "from-primary-600 to-primary-800"
      }
    },
    {
      id: "search-1",
      type: "SearchSection",
      props: {
        title: "Find Your Perfect Ride",
        placeholder: "Search by make, model, or location...",
        showFilters: true,
        backgroundColor: "bg-white dark:bg-gray-900"
      }
    },
    {
      id: "features-1",
      type: "FeaturesSection",
      props: {
        title: "Why Choose Ridely?",
        subtitle: "Join thousands of users who trust Ridely for their car sharing needs",
        backgroundColor: "bg-white dark:bg-gray-900",
        features: [
          {
            icon: "Car",
            title: "List Your Car",
            description: "Turn your idle car into income. Set your own rates and availability."
          },
          {
            icon: "Users",
            title: "Find Perfect Cars",
            description: "Browse thousands of cars in your area. From economy to luxury."
          },
          {
            icon: "Shield",
            title: "Fully Insured",
            description: "Every trip is covered by comprehensive insurance for peace of mind."
          },
          {
            icon: "Clock",
            title: "24/7 Support",
            description: "Round-the-clock customer support whenever you need assistance."
          }
        ]
      }
    },
    {
      id: "featured-cars-1",
      type: "FeaturedCarsSection",
      props: {
        title: "Featured Cars",
        subtitle: "Discover the most popular cars in your area",
        maxCars: 6,
        showViewAllButton: true,
        viewAllLink: "/dashboard",
        backgroundColor: "bg-gray-50 dark:bg-gray-800",
        cars: [] // Will be populated dynamically
      }
    },
    {
      id: "how-it-works-1",
      type: "HowItWorksSection",
      props: {
        title: "How It Works",
        subtitle: "Getting started is simple. Follow these three easy steps.",
        backgroundColor: "bg-gray-50 dark:bg-gray-800"
      }
    },
    {
      id: "stats-1",
      type: "StatsSection",
      props: {
        title: "Trusted by Thousands",
        subtitle: "Join our growing community of car owners and renters",
        backgroundColor: "bg-primary-600",
        textColor: "text-white"
      }
    },
    {
      id: "testimonials-1",
      type: "TestimonialsSection",
      props: {
        title: "What Our Users Say",
        subtitle: "Real experiences from our community of car owners and renters",
        backgroundColor: "bg-white dark:bg-gray-900"
      }
    },
    {
      id: "cta-1",
      type: "CTASection",
      props: {
        title: "Ready to Get Started?",
        subtitle: "Join thousands of users who are already saving money and earning income through car sharing.",
        primaryButtonText: "Start Earning Today",
        primaryButtonLink: "/signup",
        secondaryButtonText: "Find a Car Near You",
        secondaryButtonLink: "/signup",
        backgroundColor: "bg-primary-600"
      }
    }
  ],

  // Dashboard Page Configuration
  dashboardPage: [
    {
      id: "search-dashboard",
      type: "SearchSection",
      props: {
        title: "Find Cars Near You",
        placeholder: "Search available cars...",
        showFilters: true,
        backgroundColor: "bg-white dark:bg-gray-800"
      }
    },
    {
      id: "featured-dashboard",
      type: "FeaturedCarsSection",
      props: {
        title: "Available Cars",
        subtitle: "Browse cars available in your area",
        maxCars: 12,
        showViewAllButton: false,
        backgroundColor: "bg-gray-50 dark:bg-gray-900",
        cars: [] // Will be populated dynamically
      }
    }
  ],

  // Map Page Configuration
  mapPage: [
    {
      id: "map-section",
      type: "MapSection",
      props: {
        title: "Find Cars on Map",
        subtitle: "Explore available cars in your area",
        height: "600px",
        showFilters: true,
        backgroundColor: "bg-white dark:bg-gray-900",
        cars: [] // Will be populated dynamically
      }
    }
  ],

  // Alternative Landing Page (A/B Testing Example)
  landingPageVariant: [
    {
      id: "hero-variant",
      type: "HeroSection",
      props: {
        title: "Share Cars.\nEarn Money.\nSave Planet.",
        subtitle: "The eco-friendly way to access cars when you need them and earn money when you don't.",
        primaryButtonText: "Start Sharing",
        primaryButtonLink: "/signup",
        secondaryButtonText: "Learn More",
        secondaryButtonLink: "#how-it-works",
        backgroundGradient: "from-green-600 to-blue-600"
      }
    },
    {
      id: "stats-variant",
      type: "StatsSection",
      props: {
        title: "Making a Difference",
        subtitle: "Together we're reducing carbon emissions and traffic congestion",
        backgroundColor: "bg-green-600",
        textColor: "text-white",
        stats: [
          {
            icon: "Car",
            value: "10,000+",
            label: "Cars Shared"
          },
          {
            icon: "Users",
            value: "50,000+",
            label: "CO2 Saved (kg)"
          },
          {
            icon: "MapPin",
            value: "100+",
            label: "Cities"
          },
          {
            icon: "Star",
            value: "4.9",
            label: "User Rating"
          }
        ]
      }
    },
    {
      id: "how-it-works-variant",
      type: "HowItWorksSection",
      props: {
        title: "Simple. Secure. Sustainable.",
        subtitle: "Join the car sharing revolution in three easy steps",
        backgroundColor: "bg-white dark:bg-gray-900"
      }
    },
    {
      id: "cta-variant",
      type: "CTASection",
      props: {
        title: "Ready to Make a Difference?",
        subtitle: "Join the sustainable transportation movement today.",
        primaryButtonText: "Join the Movement",
        primaryButtonLink: "/signup",
        secondaryButtonText: "See Impact",
        secondaryButtonLink: "/impact",
        backgroundColor: "bg-green-600"
      }
    }
  ]
};

// Function to get sections for a specific page
export const getPageSections = (pageKey) => {
  return sectionsData[pageKey] || [];
};

// Function to get sections with dynamic data injection
export const getPageSectionsWithData = (pageKey, dynamicData = {}) => {
  const sections = getPageSections(pageKey);
  
  return sections.map(section => {
    // Inject dynamic data based on section type
    if (section.type === 'FeaturedCarsSection' && dynamicData.cars) {
      return {
        ...section,
        props: {
          ...section.props,
          cars: dynamicData.cars
        }
      };
    }
    
    if (section.type === 'MapSection' && dynamicData.cars) {
      return {
        ...section,
        props: {
          ...section.props,
          cars: dynamicData.cars
        }
      };
    }
    
    if (section.type === 'TestimonialsSection' && dynamicData.testimonials) {
      return {
        ...section,
        props: {
          ...section.props,
          testimonials: dynamicData.testimonials
        }
      };
    }
    
    return section;
  });
};

// Function to update section configuration (simulates backend API)
export const updateSectionConfig = (pageKey, sectionId, newProps) => {
  const sections = sectionsData[pageKey];
  if (!sections) return false;
  
  const sectionIndex = sections.findIndex(section => section.id === sectionId);
  if (sectionIndex === -1) return false;
  
  sections[sectionIndex] = {
    ...sections[sectionIndex],
    props: {
      ...sections[sectionIndex].props,
      ...newProps
    }
  };
  
  return true;
};

// Function to add new section to a page
export const addSectionToPage = (pageKey, section, position = -1) => {
  if (!sectionsData[pageKey]) {
    sectionsData[pageKey] = [];
  }
  
  if (position === -1) {
    sectionsData[pageKey].push(section);
  } else {
    sectionsData[pageKey].splice(position, 0, section);
  }
  
  return true;
};

// Function to remove section from a page
export const removeSectionFromPage = (pageKey, sectionId) => {
  const sections = sectionsData[pageKey];
  if (!sections) return false;
  
  const sectionIndex = sections.findIndex(section => section.id === sectionId);
  if (sectionIndex === -1) return false;
  
  sections.splice(sectionIndex, 1);
  return true;
};

// Function to reorder sections on a page
export const reorderSections = (pageKey, fromIndex, toIndex) => {
  const sections = sectionsData[pageKey];
  if (!sections) return false;
  
  const [movedSection] = sections.splice(fromIndex, 1);
  sections.splice(toIndex, 0, movedSection);
  
  return true;
};
