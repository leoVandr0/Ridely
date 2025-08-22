# Backend-Driven UI Documentation

## Overview

The Backend-Driven UI system allows pages to be dynamically constructed based on JSON configuration data from the backend. This approach, similar to Airbnb's implementation, enables content managers to add, remove, or reorder page sections without requiring frontend code changes.

## Architecture

### Core Components

1. **Section Registry** (`src/components/dynamic/SectionRegistry.js`)
   - Maps section types to React components
   - Provides helper functions for component registration
   - Enables dynamic component loading

2. **Dynamic Page Renderer** (`src/components/dynamic/DynamicPageRenderer.js`)
   - Renders pages based on section configuration arrays
   - Handles error states for unknown section types
   - Passes props to individual sections

3. **Section Components** (`src/components/dynamic/sections/`)
   - Reusable, configurable React components
   - Accept props for customization
   - Designed for maximum flexibility

4. **Section Service** (`src/services/sectionService.js`)
   - Handles API calls for section management
   - Simulates backend integration points
   - Provides A/B testing capabilities

## Section Configuration Format

Each section is defined by a JSON object with the following structure:

```json
{
  "id": "unique-section-id",
  "type": "SectionComponentName",
  "props": {
    "title": "Section Title",
    "subtitle": "Section subtitle",
    "backgroundColor": "bg-white dark:bg-gray-900",
    // ... other component-specific props
  }
}
```

### Example Page Configuration

```json
{
  "landingPage": [
    {
      "id": "hero-1",
      "type": "HeroSection",
      "props": {
        "title": "Car Sharing Made Simple",
        "subtitle": "Connect with car owners in your neighborhood.",
        "primaryButtonText": "Get Started",
        "primaryButtonLink": "/signup"
      }
    },
    {
      "id": "features-1",
      "type": "FeaturesSection",
      "props": {
        "title": "Why Choose Ridely?",
        "features": [
          {
            "icon": "Car",
            "title": "List Your Car",
            "description": "Turn your idle car into income."
          }
        ]
      }
    }
  ]
}
```

## Available Section Types

### HeroSection
Main banner section with title, subtitle, and call-to-action buttons.

**Props:**
- `title` (string): Main heading text
- `subtitle` (string): Descriptive text below title
- `primaryButtonText` (string): Text for primary CTA button
- `primaryButtonLink` (string): URL for primary CTA
- `secondaryButtonText` (string): Text for secondary button
- `secondaryButtonLink` (string): URL for secondary button
- `backgroundGradient` (string): Tailwind gradient classes
- `backgroundImage` (string): Background image URL

### SearchSection
Car search form with filters and location input.

**Props:**
- `title` (string): Section heading
- `placeholder` (string): Search input placeholder
- `showFilters` (boolean): Whether to show filter options
- `backgroundColor` (string): Section background classes
- `showLocationSearch` (boolean): Enable location input
- `showDatePicker` (boolean): Enable date selection
- `showTimeFilter` (boolean): Enable time filtering

### FeaturedCarsSection
Grid display of featured car listings.

**Props:**
- `title` (string): Section heading
- `subtitle` (string): Section description
- `cars` (array): Array of car objects to display
- `maxCars` (number): Maximum number of cars to show
- `showViewAllButton` (boolean): Show "View All" button
- `viewAllLink` (string): URL for "View All" button
- `backgroundColor` (string): Section background classes
- `layout` (string): "grid" or "carousel"

### MapSection
Interactive map with car location markers.

**Props:**
- `title` (string): Section heading
- `subtitle` (string): Section description
- `cars` (array): Array of cars with location data
- `center` (array): Map center coordinates [lat, lng]
- `zoom` (number): Initial map zoom level
- `height` (string): Map container height (CSS)
- `showFilters` (boolean): Show map filters
- `backgroundColor` (string): Section background classes

### TestimonialsSection
Customer reviews and testimonials display.

**Props:**
- `title` (string): Section heading
- `subtitle` (string): Section description
- `testimonials` (array): Array of testimonial objects
- `backgroundColor` (string): Section background classes
- `layout` (string): "grid" or "carousel"

### HowItWorksSection
Step-by-step process explanation.

**Props:**
- `title` (string): Section heading
- `subtitle` (string): Section description
- `steps` (array): Array of step objects with icon, title, description
- `backgroundColor` (string): Section background classes
- `iconColor` (string): Icon color classes

### StatsSection
Key metrics and statistics display.

**Props:**
- `title` (string): Section heading
- `subtitle` (string): Section description
- `stats` (array): Array of stat objects with icon, value, label
- `backgroundColor` (string): Section background classes
- `textColor` (string): Text color classes
- `layout` (string): "horizontal" or "vertical"

### CTASection
Call-to-action section with buttons.

**Props:**
- `title` (string): Section heading
- `subtitle` (string): Section description
- `primaryButtonText` (string): Primary button text
- `primaryButtonLink` (string): Primary button URL
- `secondaryButtonText` (string): Secondary button text
- `secondaryButtonLink` (string): Secondary button URL
- `backgroundColor` (string): Section background classes
- `textColor` (string): Text color classes

### FeaturesSection
Product features and benefits grid.

**Props:**
- `title` (string): Section heading
- `subtitle` (string): Section description
- `features` (array): Array of feature objects
- `backgroundColor` (string): Section background classes
- `layout` (string): "grid" or "list"
- `columns` (number): Number of grid columns (1-6)

## Usage Examples

### Basic Page Rendering

```jsx
import React, { useState, useEffect } from 'react';
import DynamicPageRenderer from '../components/dynamic/DynamicPageRenderer';
import { sectionService } from '../services/sectionService';

const MyPage = () => {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSections = async () => {
      const response = await sectionService.getPageSections('myPage');
      if (response.success) {
        setSections(response.data);
      }
      setLoading(false);
    };
    loadSections();
  }, []);

  if (loading) return <div>Loading...</div>;

  return <DynamicPageRenderer sections={sections} />;
};
```

### Dynamic Data Injection

```jsx
const response = await sectionService.getPageSections('landingPage', {
  cars: availableCars,
  testimonials: recentTestimonials
});
```

### Section Management

```jsx
// Add new section
await sectionService.addSection('landingPage', {
  id: 'new-section',
  type: 'FeaturesSection',
  props: { title: 'New Features' }
});

// Update existing section
await sectionService.updateSection('landingPage', 'hero-1', {
  title: 'Updated Title'
});

// Remove section
await sectionService.removeSection('landingPage', 'old-section');

// Reorder sections
await sectionService.reorderSections('landingPage', 0, 2);
```

## Admin Interface

The Section Manager component (`/admin/sections`) provides a visual interface for:

- Viewing current page sections
- Adding new sections with JSON configuration
- Editing section properties
- Reordering sections with drag-and-drop
- Deleting sections
- Real-time preview of changes

### Accessing Admin Interface

1. Login as a car owner (role: 'owner')
2. Navigate to `/admin/sections`
3. Select page to manage from dropdown
4. Use the interface to modify sections

## A/B Testing

The system supports A/B testing through page variants:

```jsx
// Define variants in sectionsData.js
export const sectionsData = {
  landingPage: [...], // Version A
  landingPageVariant: [...] // Version B
};

// Service automatically selects variant based on user ID
const variant = await sectionService.getPageVariant('landingPage', userId);
```

## Backend Integration

### API Endpoints (Production)

```javascript
// Get page sections
GET /api/pages/{pageKey}/sections

// Update section
PUT /api/pages/{pageKey}/sections/{sectionId}

// Add section
POST /api/pages/{pageKey}/sections

// Delete section
DELETE /api/pages/{pageKey}/sections/{sectionId}

// Reorder sections
PUT /api/pages/{pageKey}/sections/reorder
```

### Database Schema

```sql
CREATE TABLE page_sections (
  id VARCHAR(255) PRIMARY KEY,
  page_key VARCHAR(100) NOT NULL,
  section_type VARCHAR(100) NOT NULL,
  props JSON NOT NULL,
  position INT NOT NULL,
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## Best Practices

### Section Design

1. **Keep sections focused**: Each section should have a single purpose
2. **Make props configurable**: Allow customization of colors, text, layout
3. **Handle missing data gracefully**: Provide sensible defaults
4. **Responsive design**: Ensure sections work on all screen sizes
5. **Accessibility**: Include proper ARIA labels and keyboard navigation

### Performance Optimization

1. **Lazy loading**: Load sections only when needed
2. **Image optimization**: Use responsive images with proper sizing
3. **Code splitting**: Split section components into separate bundles
4. **Caching**: Cache section configurations on the client side

### Content Management

1. **Version control**: Track changes to section configurations
2. **Approval workflow**: Implement review process for changes
3. **Rollback capability**: Allow reverting to previous configurations
4. **Preview mode**: Test changes before publishing

## Extending the System

### Adding New Section Types

1. Create the section component:

```jsx
// src/components/dynamic/sections/MySectionType.js
import React from 'react';

const MySectionType = ({ title, customProp }) => {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        <h2>{title}</h2>
        <p>{customProp}</p>
      </div>
    </section>
  );
};

export default MySectionType;
```

2. Register in the section registry:

```jsx
// src/components/dynamic/SectionRegistry.js
import MySectionType from './sections/MySectionType';

export const SECTION_REGISTRY = {
  // ... existing sections
  MySectionType,
};
```

3. Add to available types in service:

```jsx
// src/services/sectionService.js
const availableTypes = [
  // ... existing types
  { 
    type: 'MySectionType', 
    name: 'My Section', 
    description: 'Custom section for specific use case' 
  }
];
```

### Custom Props Validation

```jsx
import PropTypes from 'prop-types';

const MySectionType = ({ title, items }) => {
  // Component implementation
};

MySectionType.propTypes = {
  title: PropTypes.string.isRequired,
  items: PropTypes.arrayOf(PropTypes.object),
};

MySectionType.defaultProps = {
  title: 'Default Title',
  items: [],
};
```

## Troubleshooting

### Common Issues

1. **Section not rendering**: Check section type is registered in SectionRegistry
2. **Props not updating**: Verify JSON format in section configuration
3. **Styling issues**: Ensure Tailwind classes are properly applied
4. **Performance problems**: Consider lazy loading for heavy sections

### Debug Mode

Enable debug logging by setting `DEBUG_SECTIONS=true` in environment variables.

## Migration Guide

### From Static to Dynamic Pages

1. Identify existing page sections
2. Create corresponding section components
3. Define section configurations in JSON
4. Replace static page with DynamicPageRenderer
5. Test thoroughly with different configurations

### Backward Compatibility

The system maintains backward compatibility by:
- Keeping original page components as fallbacks
- Graceful degradation when sections fail to load
- Default configurations for missing props

## Security Considerations

1. **Input validation**: Sanitize all user inputs in admin interface
2. **Access control**: Restrict admin interface to authorized users
3. **XSS prevention**: Escape dynamic content properly
4. **CSRF protection**: Implement CSRF tokens for admin actions

## Performance Metrics

Monitor these key metrics:
- Page load time with dynamic sections
- Section rendering performance
- Admin interface responsiveness
- Cache hit rates for section configurations

---

This Backend-Driven UI system provides the flexibility to create dynamic, configurable pages while maintaining performance and developer experience. The modular architecture allows for easy extension and customization based on specific business needs.
