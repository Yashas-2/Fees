import React from 'react';
import { X, RotateCcw } from 'lucide-react';
import './FilterSection.css';

interface FilterSectionProps {
  filters: {
    category: string;
    type: string;
    state: string;
    education: string;
    search: string;
    mode: string;
    difficulty: string;
  };
  onFilterChange: (filterType: string, value: string) => void;
  onClearFilters: () => void;
  categories: string[];
  examTypes: string[];
  states: string[];
  educationLevels: string[];
}

const FilterSection: React.FC<FilterSectionProps> = ({
  filters,
  onFilterChange,
  onClearFilters,
  categories,
  examTypes,
  states,
  educationLevels
}) => {
  const modes = ['All Modes', 'Online', 'Offline', 'Hybrid'];
  const difficulties = ['All Levels', 'Easy', 'Medium', 'Hard'];

  const filterSections = [
    {
      title: 'Category',
      key: 'category',
      options: categories,
      value: filters.category
    },
    {
      title: 'Exam Type',
      key: 'type',
      options: examTypes,
      value: filters.type
    },
    {
      title: 'State',
      key: 'state',
      options: states,
      value: filters.state
    },
    {
      title: 'Education Level',
      key: 'education',
      options: educationLevels,
      value: filters.education
    },
    {
      title: 'Exam Mode',
      key: 'mode',
      options: modes,
      value: filters.mode
    },
    {
      title: 'Difficulty',
      key: 'difficulty',
      options: difficulties,
      value: filters.difficulty
    }
  ];

  const getActiveFilterCount = () => {
    let count = 0;
    if (filters.category !== 'All Categories') count++;
    if (filters.type !== 'All Types') count++;
    if (filters.state !== 'All India') count++;
    if (filters.education !== 'All Levels') count++;
    if (filters.mode !== 'All Modes') count++;
    if (filters.difficulty !== 'All Levels') count++;
    return count;
  };

  return (
    <div className="filter-section">
      <div className="container mx-auto px-4">
        <div className="filter-container">
          {/* Filter Header */}
          <div className="filter-header">
            <div className="filter-title-section">
              <h3 className="filter-title">Filter Exams</h3>
              {getActiveFilterCount() > 0 && (
                <span className="active-filters-count">
                  {getActiveFilterCount()} active filter{getActiveFilterCount() !== 1 ? 's' : ''}
                </span>
              )}
            </div>
            
            <button 
              onClick={onClearFilters}
              className="clear-all-btn"
              disabled={getActiveFilterCount() === 0}
            >
              <RotateCcw size={16} />
              Clear All
            </button>
          </div>

          {/* Filter Grid */}
          <div className="filter-grid">
            {filterSections.map((section) => (
              <div key={section.key} className="filter-group">
                <label className="filter-label">{section.title}</label>
                <select
                  value={section.value}
                  onChange={(e) => onFilterChange(section.key, e.target.value)}
                  className="filter-select"
                >
                  {section.options.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          {/* Active Filters Display */}
          {getActiveFilterCount() > 0 && (
            <div className="active-filters">
              <span className="active-filters-label">Active Filters:</span>
              <div className="active-filters-list">
                {filters.category !== 'All Categories' && (
                  <div className="filter-tag">
                    <span>{filters.category}</span>
                    <button 
                      onClick={() => onFilterChange('category', 'All Categories')}
                      className="remove-filter"
                    >
                      <X size={14} />
                    </button>
                  </div>
                )}
                {filters.type !== 'All Types' && (
                  <div className="filter-tag">
                    <span>{filters.type}</span>
                    <button 
                      onClick={() => onFilterChange('type', 'All Types')}
                      className="remove-filter"
                    >
                      <X size={14} />
                    </button>
                  </div>
                )}
                {filters.state !== 'All India' && (
                  <div className="filter-tag">
                    <span>{filters.state}</span>
                    <button 
                      onClick={() => onFilterChange('state', 'All India')}
                      className="remove-filter"
                    >
                      <X size={14} />
                    </button>
                  </div>
                )}
                {filters.education !== 'All Levels' && (
                  <div className="filter-tag">
                    <span>{filters.education}</span>
                    <button 
                      onClick={() => onFilterChange('education', 'All Levels')}
                      className="remove-filter"
                    >
                      <X size={14} />
                    </button>
                  </div>
                )}
                {filters.mode !== 'All Modes' && (
                  <div className="filter-tag">
                    <span>{filters.mode}</span>
                    <button 
                      onClick={() => onFilterChange('mode', 'All Modes')}
                      className="remove-filter"
                    >
                      <X size={14} />
                    </button>
                  </div>
                )}
                {filters.difficulty !== 'All Levels' && (
                  <div className="filter-tag">
                    <span>{filters.difficulty}</span>
                    <button 
                      onClick={() => onFilterChange('difficulty', 'All Levels')}
                      className="remove-filter"
                    >
                      <X size={14} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FilterSection;