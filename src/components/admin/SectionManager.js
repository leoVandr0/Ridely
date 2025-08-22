import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Move, Save, X } from 'lucide-react';
import { sectionService } from '../../services/sectionService';
import { getAvailableSectionTypes } from '../dynamic/SectionRegistry';
import toast from 'react-hot-toast';

const SectionManager = ({ pageKey = 'landingPage' }) => {
  const [sections, setSections] = useState([]);
  const [availableTypes, setAvailableTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingSection, setEditingSection] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    loadSections();
    loadAvailableTypes();
  }, [pageKey]);

  const loadSections = async () => {
    const response = await sectionService.getPageSections(pageKey);
    if (response.success) {
      setSections(response.data);
    }
    setLoading(false);
  };

  const loadAvailableTypes = async () => {
    const response = await sectionService.getAvailableSectionTypes();
    if (response.success) {
      setAvailableTypes(response.data);
    }
  };

  const handleUpdateSection = async (sectionId, newProps) => {
    const response = await sectionService.updateSection(pageKey, sectionId, newProps);
    if (response.success) {
      toast.success('Section updated successfully');
      loadSections();
      setEditingSection(null);
    } else {
      toast.error(response.error);
    }
  };

  const handleDeleteSection = async (sectionId) => {
    if (window.confirm('Are you sure you want to delete this section?')) {
      const response = await sectionService.removeSection(pageKey, sectionId);
      if (response.success) {
        toast.success('Section deleted successfully');
        loadSections();
      } else {
        toast.error(response.error);
      }
    }
  };

  const handleAddSection = async (sectionData) => {
    const response = await sectionService.addSection(pageKey, sectionData);
    if (response.success) {
      toast.success('Section added successfully');
      loadSections();
      setShowAddForm(false);
    } else {
      toast.error(response.error);
    }
  };

  const handleReorderSection = async (fromIndex, toIndex) => {
    const response = await sectionService.reorderSections(pageKey, fromIndex, toIndex);
    if (response.success) {
      toast.success('Sections reordered successfully');
      loadSections();
    } else {
      toast.error(response.error);
    }
  };

  if (loading) {
    return <div className="p-4">Loading sections...</div>;
  }

  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-lg">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Section Manager - {pageKey}
        </h2>
        <button
          onClick={() => setShowAddForm(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>Add Section</span>
        </button>
      </div>

      <div className="space-y-4">
        {sections.map((section, index) => (
          <SectionCard
            key={section.id}
            section={section}
            index={index}
            isEditing={editingSection === section.id}
            onEdit={() => setEditingSection(section.id)}
            onSave={(newProps) => handleUpdateSection(section.id, newProps)}
            onCancel={() => setEditingSection(null)}
            onDelete={() => handleDeleteSection(section.id)}
            onMoveUp={() => index > 0 && handleReorderSection(index, index - 1)}
            onMoveDown={() => index < sections.length - 1 && handleReorderSection(index, index + 1)}
          />
        ))}
      </div>

      {showAddForm && (
        <AddSectionForm
          availableTypes={availableTypes}
          onAdd={handleAddSection}
          onCancel={() => setShowAddForm(false)}
        />
      )}
    </div>
  );
};

const SectionCard = ({ 
  section, 
  index, 
  isEditing, 
  onEdit, 
  onSave, 
  onCancel, 
  onDelete, 
  onMoveUp, 
  onMoveDown 
}) => {
  const [editProps, setEditProps] = useState(section.props);

  const handleSave = () => {
    onSave(editProps);
  };

  return (
    <div className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            {section.type}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            ID: {section.id}
          </p>
        </div>
        <div className="flex space-x-2">
          <button onClick={onMoveUp} className="p-1 text-gray-400 hover:text-gray-600">
            ↑
          </button>
          <button onClick={onMoveDown} className="p-1 text-gray-400 hover:text-gray-600">
            ↓
          </button>
          {!isEditing ? (
            <button onClick={onEdit} className="p-1 text-blue-600 hover:text-blue-800">
              <Edit className="h-4 w-4" />
            </button>
          ) : (
            <div className="flex space-x-1">
              <button onClick={handleSave} className="p-1 text-green-600 hover:text-green-800">
                <Save className="h-4 w-4" />
              </button>
              <button onClick={onCancel} className="p-1 text-gray-600 hover:text-gray-800">
                <X className="h-4 w-4" />
              </button>
            </div>
          )}
          <button onClick={onDelete} className="p-1 text-red-600 hover:text-red-800">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {isEditing ? (
        <div className="space-y-3">
          <textarea
            value={JSON.stringify(editProps, null, 2)}
            onChange={(e) => {
              try {
                setEditProps(JSON.parse(e.target.value));
              } catch (err) {
                // Invalid JSON, keep current state
              }
            }}
            className="w-full h-40 p-3 border border-gray-300 dark:border-gray-600 rounded-lg font-mono text-sm"
          />
        </div>
      ) : (
        <div className="bg-gray-50 dark:bg-gray-700 rounded p-3">
          <pre className="text-sm text-gray-600 dark:text-gray-400 overflow-x-auto">
            {JSON.stringify(section.props, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};

const AddSectionForm = ({ availableTypes, onAdd, onCancel }) => {
  const [selectedType, setSelectedType] = useState('');
  const [sectionId, setSectionId] = useState('');
  const [sectionProps, setSectionProps] = useState('{}');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    try {
      const props = JSON.parse(sectionProps);
      const section = {
        id: sectionId || `${selectedType.toLowerCase()}-${Date.now()}`,
        type: selectedType,
        props
      };
      
      onAdd(section);
    } catch (err) {
      toast.error('Invalid JSON in section props');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Add New Section
          </h3>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Section Type
              </label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="input-field"
                required
              >
                <option value="">Select a section type</option>
                {availableTypes.map(type => (
                  <option key={type.type} value={type.type}>
                    {type.name} - {type.description}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Section ID (optional)
              </label>
              <input
                type="text"
                value={sectionId}
                onChange={(e) => setSectionId(e.target.value)}
                className="input-field"
                placeholder="Auto-generated if empty"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Section Props (JSON)
              </label>
              <textarea
                value={sectionProps}
                onChange={(e) => setSectionProps(e.target.value)}
                className="input-field font-mono"
                rows="10"
                placeholder='{"title": "Section Title", "subtitle": "Section subtitle"}'
                required
              />
            </div>

            <div className="flex space-x-3">
              <button type="button" onClick={onCancel} className="flex-1 btn-secondary">
                Cancel
              </button>
              <button type="submit" className="flex-1 btn-primary">
                Add Section
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SectionManager;
