# Backend-Driven UI Implementation Examples

## Quick Start Example

Here's a minimal example of how to implement a dynamic page:

```jsx
// pages/DynamicPage.js
import React, { useState, useEffect } from 'react';
import DynamicPageRenderer from '../components/dynamic/DynamicPageRenderer';

const DynamicPage = () => {
  const [sections] = useState([
    {
      id: "hero-1",
      type: "HeroSection",
      props: {
        title: "Welcome to Our Platform",
        subtitle: "Experience the future of car sharing",
        primaryButtonText: "Get Started",
        primaryButtonLink: "/signup"
      }
    },
    {
      id: "features-1", 
      type: "FeaturesSection",
      props: {
        title: "Our Features",
        features: [
          {
            icon: "Car",
            title: "Easy Booking",
            description: "Book cars with just a few clicks"
          }
        ]
      }
    }
  ]);

  return <DynamicPageRenderer sections={sections} />;
};

export default DynamicPage;
```

## Real-World Configuration Examples

### E-commerce Landing Page
```json
{
  "ecommercePage": [
    {
      "id": "hero-ecommerce",
      "type": "HeroSection", 
      "props": {
        "title": "Shop the Latest\nFashion Trends",
        "subtitle": "Discover amazing deals on clothing, accessories, and more",
        "primaryButtonText": "Shop Now",
        "primaryButtonLink": "/shop",
        "backgroundImage": "https://example.com/hero-bg.jpg"
      }
    },
    {
      "id": "featured-products",
      "type": "FeaturedCarsSection",
      "props": {
        "title": "Featured Products",
        "subtitle": "Hand-picked items just for you",
        "maxCars": 8,
        "layout": "grid",
        "cars": []
      }
    }
  ]
}
```

### SaaS Product Page
```json
{
  "saasPage": [
    {
      "id": "hero-saas",
      "type": "HeroSection",
      "props": {
        "title": "Streamline Your\nBusiness Operations", 
        "subtitle": "All-in-one platform for managing your team and projects",
        "primaryButtonText": "Start Free Trial",
        "primaryButtonLink": "/trial",
        "secondaryButtonText": "Watch Demo",
        "secondaryButtonLink": "/demo"
      }
    },
    {
      "id": "features-saas",
      "type": "FeaturesSection",
      "props": {
        "title": "Everything You Need",
        "columns": 3,
        "features": [
          {
            "icon": "Users",
            "title": "Team Management",
            "description": "Organize and manage your team efficiently"
          },
          {
            "icon": "Clock", 
            "title": "Time Tracking",
            "description": "Track time spent on projects and tasks"
          },
          {
            "icon": "Shield",
            "title": "Secure & Reliable",
            "description": "Enterprise-grade security and 99.9% uptime"
          }
        ]
      }
    },
    {
      "id": "stats-saas",
      "type": "StatsSection",
      "props": {
        "title": "Trusted by Teams Worldwide",
        "backgroundColor": "bg-blue-600",
        "stats": [
          { "icon": "Users", "value": "10,000+", "label": "Active Users" },
          { "icon": "Star", "value": "4.9", "label": "User Rating" }
        ]
      }
    }
  ]
}
```

## A/B Testing Implementation

### Version A - Traditional Approach
```json
{
  "landingPageA": [
    {
      "id": "hero-a",
      "type": "HeroSection",
      "props": {
        "title": "Car Sharing Made Simple",
        "primaryButtonText": "Get Started",
        "backgroundGradient": "from-blue-600 to-blue-800"
      }
    },
    {
      "id": "features-a",
      "type": "FeaturesSection", 
      "props": {
        "title": "Why Choose Us?",
        "layout": "grid"
      }
    }
  ]
}
```

### Version B - Benefit-Focused Approach  
```json
{
  "landingPageB": [
    {
      "id": "hero-b",
      "type": "HeroSection",
      "props": {
        "title": "Save Money on Transportation",
        "subtitle": "Earn up to $500/month by sharing your car",
        "primaryButtonText": "Start Earning",
        "backgroundGradient": "from-green-600 to-green-800"
      }
    },
    {
      "id": "stats-b",
      "type": "StatsSection",
      "props": {
        "title": "Real Results",
        "backgroundColor": "bg-green-600"
      }
    },
    {
      "id": "features-b",
      "type": "FeaturesSection",
      "props": {
        "title": "How You Benefit",
        "layout": "list"
      }
    }
  ]
}
```

## Custom Section Example

### Creating a Newsletter Section

```jsx
// components/dynamic/sections/NewsletterSection.js
import React, { useState } from 'react';
import { Mail, CheckCircle } from 'lucide-react';

const NewsletterSection = ({
  title = "Stay Updated",
  subtitle = "Get the latest news and updates",
  placeholder = "Enter your email",
  buttonText = "Subscribe",
  backgroundColor = "bg-gray-100 dark:bg-gray-800",
  successMessage = "Thanks for subscribing!"
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle subscription logic
    setSubscribed(true);
  };

  return (
    <section className={`py-16 ${backgroundColor}`}>
      <div className="max-w-2xl mx-auto text-center px-4">
        <Mail className="h-12 w-12 text-primary-600 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          {title}
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          {subtitle}
        </p>
        
        {!subscribed ? (
          <form onSubmit={handleSubmit} className="flex gap-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={placeholder}
              className="flex-1 input-field"
              required
            />
            <button type="submit" className="btn-primary">
              {buttonText}
            </button>
          </form>
        ) : (
          <div className="flex items-center justify-center space-x-2 text-green-600">
            <CheckCircle className="h-6 w-6" />
            <span>{successMessage}</span>
          </div>
        )}
      </div>
    </section>
  );
};

export default NewsletterSection;
```

### Register the Custom Section

```jsx
// components/dynamic/SectionRegistry.js
import NewsletterSection from './sections/NewsletterSection';

export const SECTION_REGISTRY = {
  // ... existing sections
  NewsletterSection,
};
```

### Use in Configuration

```json
{
  "id": "newsletter-1",
  "type": "NewsletterSection",
  "props": {
    "title": "Join Our Community",
    "subtitle": "Get exclusive car sharing tips and deals",
    "backgroundColor": "bg-primary-50 dark:bg-primary-900"
  }
}
```

## Advanced Data Integration

### Dynamic Content Loading

```jsx
// hooks/useDynamicSections.js
import { useState, useEffect } from 'react';
import { sectionService } from '../services/sectionService';

export const useDynamicSections = (pageKey, dependencies = []) => {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadSections = async () => {
      try {
        setLoading(true);
        
        // Fetch dynamic data
        const [carsResponse, testimonialsResponse] = await Promise.all([
          fetch('/api/cars'),
          fetch('/api/testimonials')
        ]);
        
        const dynamicData = {
          cars: await carsResponse.json(),
          testimonials: await testimonialsResponse.json()
        };
        
        // Get sections with injected data
        const response = await sectionService.getPageSections(pageKey, dynamicData);
        
        if (response.success) {
          setSections(response.data);
        } else {
          setError(response.error);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadSections();
  }, [pageKey, ...dependencies]);

  return { sections, loading, error, refetch: loadSections };
};
```

### Usage with Dynamic Data

```jsx
// pages/DynamicLandingPage.js
import React from 'react';
import DynamicPageRenderer from '../components/dynamic/DynamicPageRenderer';
import { useDynamicSections } from '../hooks/useDynamicSections';

const DynamicLandingPage = () => {
  const { sections, loading, error } = useDynamicSections('landingPage');

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;

  return <DynamicPageRenderer sections={sections} />;
};
```

## Conditional Section Rendering

### User Role-Based Sections

```json
{
  "dashboardPage": [
    {
      "id": "welcome-section",
      "type": "HeroSection",
      "props": {
        "title": "Welcome Back!",
        "conditions": {
          "userRole": ["owner", "renter"]
        }
      }
    },
    {
      "id": "owner-stats",
      "type": "StatsSection", 
      "props": {
        "title": "Your Earnings",
        "conditions": {
          "userRole": ["owner"]
        }
      }
    },
    {
      "id": "renter-search",
      "type": "SearchSection",
      "props": {
        "title": "Find Your Next Ride",
        "conditions": {
          "userRole": ["renter"]
        }
      }
    }
  ]
}
```

### Enhanced Dynamic Page Renderer

```jsx
// components/dynamic/ConditionalPageRenderer.js
import React from 'react';
import { getSectionComponent } from './SectionRegistry';
import { useApp } from '../../context/AppContext';

const ConditionalPageRenderer = ({ sections, className = "" }) => {
  const { user } = useApp();

  const shouldRenderSection = (section) => {
    const { conditions } = section.props;
    if (!conditions) return true;

    // Check user role condition
    if (conditions.userRole && !conditions.userRole.includes(user?.role)) {
      return false;
    }

    // Add more condition checks as needed
    return true;
  };

  const visibleSections = sections.filter(shouldRenderSection);

  return (
    <div className={className}>
      {visibleSections.map((section, index) => {
        const Component = getSectionComponent(section.type);
        if (!Component) return null;

        return (
          <Component
            key={section.id || index}
            {...section.props}
            sectionId={section.id}
          />
        );
      })}
    </div>
  );
};

export default ConditionalPageRenderer;
```

## Performance Optimization

### Lazy Loading Sections

```jsx
// components/dynamic/LazySection.js
import React, { lazy, Suspense } from 'react';

const LazySection = ({ sectionType, ...props }) => {
  const SectionComponent = lazy(() => 
    import(`./sections/${sectionType}`).catch(() => 
      import('./sections/FallbackSection')
    )
  );

  return (
    <Suspense fallback={<div className="animate-pulse bg-gray-200 h-64" />}>
      <SectionComponent {...props} />
    </Suspense>
  );
};

export default LazySection;
```

### Memoized Section Rendering

```jsx
// components/dynamic/OptimizedPageRenderer.js
import React, { memo } from 'react';
import { getSectionComponent } from './SectionRegistry';

const MemoizedSection = memo(({ section, index }) => {
  const Component = getSectionComponent(section.type);
  if (!Component) return null;

  return (
    <Component
      key={section.id || index}
      {...section.props}
      sectionId={section.id}
    />
  );
});

const OptimizedPageRenderer = ({ sections, className = "" }) => {
  return (
    <div className={className}>
      {sections.map((section, index) => (
        <MemoizedSection 
          key={section.id || index}
          section={section}
          index={index}
        />
      ))}
    </div>
  );
};

export default OptimizedPageRenderer;
```

## Testing Dynamic Sections

### Unit Test Example

```jsx
// __tests__/HeroSection.test.js
import React from 'react';
import { render, screen } from '@testing-library/react';
import HeroSection from '../components/dynamic/sections/HeroSection';

describe('HeroSection', () => {
  it('renders with default props', () => {
    render(<HeroSection />);
    expect(screen.getByText('Car Sharing Made Simple')).toBeInTheDocument();
  });

  it('renders with custom props', () => {
    const props = {
      title: 'Custom Title',
      subtitle: 'Custom Subtitle',
      primaryButtonText: 'Custom Button'
    };
    
    render(<HeroSection {...props} />);
    expect(screen.getByText('Custom Title')).toBeInTheDocument();
    expect(screen.getByText('Custom Subtitle')).toBeInTheDocument();
    expect(screen.getByText('Custom Button')).toBeInTheDocument();
  });
});
```

### Integration Test Example

```jsx
// __tests__/DynamicPageRenderer.test.js
import React from 'react';
import { render, screen } from '@testing-library/react';
import DynamicPageRenderer from '../components/dynamic/DynamicPageRenderer';

const mockSections = [
  {
    id: 'test-hero',
    type: 'HeroSection',
    props: { title: 'Test Title' }
  },
  {
    id: 'test-features',
    type: 'FeaturesSection', 
    props: { title: 'Test Features' }
  }
];

describe('DynamicPageRenderer', () => {
  it('renders all sections', () => {
    render(<DynamicPageRenderer sections={mockSections} />);
    expect(screen.getByText('Test Title')).toBeInTheDocument();
    expect(screen.getByText('Test Features')).toBeInTheDocument();
  });

  it('handles unknown section types gracefully', () => {
    const sectionsWithUnknown = [
      ...mockSections,
      { id: 'unknown', type: 'UnknownSection', props: {} }
    ];
    
    render(<DynamicPageRenderer sections={sectionsWithUnknown} />);
    expect(screen.getByText('Unknown section type: UnknownSection')).toBeInTheDocument();
  });
});
```

This comprehensive guide provides practical examples for implementing and extending the Backend-Driven UI system in real-world scenarios.
