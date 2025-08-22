import React from 'react';
import { getSectionComponent } from './SectionRegistry';

const DynamicPageRenderer = ({ sections, className = "" }) => {
  if (!sections || !Array.isArray(sections)) {
    console.warn('DynamicPageRenderer: sections prop must be an array');
    return null;
  }

  return (
    <div className={className}>
      {sections.map((section, index) => {
        const { type, props = {}, id } = section;
        const Component = getSectionComponent(type);
        
        if (!Component) {
          return (
            <div key={id || index} className="p-4 bg-red-100 border border-red-400 text-red-700 rounded">
              <p>Unknown section type: {type}</p>
            </div>
          );
        }

        return (
          <Component
            key={id || `${type}-${index}`}
            {...props}
            sectionId={id}
            sectionIndex={index}
          />
        );
      })}
    </div>
  );
};

export default DynamicPageRenderer;
