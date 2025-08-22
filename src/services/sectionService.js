// Section Service - Handles backend API calls for section management
// This simulates what would be actual API calls in production

import { getPageSectionsWithData, updateSectionConfig, addSectionToPage, removeSectionFromPage, reorderSections } from '../data/sectionsData';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const sectionService = {
  // Get sections for a specific page
  async getPageSections(pageKey, dynamicData = {}) {
    await delay(300); // Simulate API delay
    
    try {
      const sections = getPageSectionsWithData(pageKey, dynamicData);
      return {
        success: true,
        data: sections
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  },

  // Update section configuration
  async updateSection(pageKey, sectionId, newProps) {
    await delay(500);
    
    try {
      const success = updateSectionConfig(pageKey, sectionId, newProps);
      if (success) {
        return {
          success: true,
          message: 'Section updated successfully'
        };
      } else {
        return {
          success: false,
          error: 'Section not found'
        };
      }
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  },

  // Add new section to page
  async addSection(pageKey, section, position = -1) {
    await delay(400);
    
    try {
      const success = addSectionToPage(pageKey, section, position);
      if (success) {
        return {
          success: true,
          message: 'Section added successfully'
        };
      } else {
        return {
          success: false,
          error: 'Failed to add section'
        };
      }
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  },

  // Remove section from page
  async removeSection(pageKey, sectionId) {
    await delay(300);
    
    try {
      const success = removeSectionFromPage(pageKey, sectionId);
      if (success) {
        return {
          success: true,
          message: 'Section removed successfully'
        };
      } else {
        return {
          success: false,
          error: 'Section not found'
        };
      }
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  },

  // Reorder sections on a page
  async reorderSections(pageKey, fromIndex, toIndex) {
    await delay(200);
    
    try {
      const success = reorderSections(pageKey, fromIndex, toIndex);
      if (success) {
        return {
          success: true,
          message: 'Sections reordered successfully'
        };
      } else {
        return {
          success: false,
          error: 'Failed to reorder sections'
        };
      }
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  },

  // Get available section types (for admin interface)
  async getAvailableSectionTypes() {
    await delay(100);
    
    return {
      success: true,
      data: [
        { type: 'HeroSection', name: 'Hero Section', description: 'Main banner with title and call-to-action buttons' },
        { type: 'SearchSection', name: 'Search Section', description: 'Car search form with filters' },
        { type: 'FeaturedCarsSection', name: 'Featured Cars', description: 'Grid of featured car listings' },
        { type: 'MapSection', name: 'Map Section', description: 'Interactive map with car locations' },
        { type: 'TestimonialsSection', name: 'Testimonials', description: 'Customer reviews and testimonials' },
        { type: 'HowItWorksSection', name: 'How It Works', description: 'Step-by-step process explanation' },
        { type: 'StatsSection', name: 'Statistics', description: 'Key metrics and numbers' },
        { type: 'CTASection', name: 'Call to Action', description: 'Final call-to-action section' },
        { type: 'FeaturesSection', name: 'Features', description: 'Product features and benefits' }
      ]
    };
  },

  // A/B Test functionality
  async getPageVariant(pageKey, userId = null) {
    await delay(200);
    
    // Simple A/B testing logic (in production, this would be more sophisticated)
    const variants = {
      'landingPage': ['landingPage', 'landingPageVariant']
    };
    
    if (!variants[pageKey]) {
      return {
        success: true,
        data: pageKey
      };
    }
    
    // Simple hash-based variant selection (in production, use proper A/B testing service)
    const variantIndex = userId ? userId % variants[pageKey].length : 0;
    
    return {
      success: true,
      data: variants[pageKey][variantIndex]
    };
  }
};
