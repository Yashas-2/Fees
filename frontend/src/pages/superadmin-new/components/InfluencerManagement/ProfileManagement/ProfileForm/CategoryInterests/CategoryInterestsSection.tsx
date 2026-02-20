import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Plus, X, Tag } from "lucide-react";
import { influencerCategories, customInterestsTags } from "../../../index";
import "./CategoryInterestsSection.css";

interface CategoryInterestsData {
  categories: string[];
  customInterests: string[];
  niche: string[];
}

interface CategoryInterestsSectionProps {
  data: CategoryInterestsData;
  onChange: (data: CategoryInterestsData) => void;
  errors: Record<string, string>;
}

const CategoryInterestsSection: React.FC<CategoryInterestsSectionProps> = ({
  data,
  onChange,
  errors
}) => {
  const [customInterest, setCustomInterest] = useState("");
  const [nicheInput, setNicheInput] = useState("");

  const toggleCategory = (category: string, event?: React.MouseEvent) => {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    
    const updatedCategories = data.categories.includes(category)
      ? data.categories.filter(c => c !== category)
      : [...data.categories, category];
    
    onChange({
      ...data,
      categories: updatedCategories
    });
  };

  const addCustomInterest = () => {
    console.log("Add Custom Interest clicked:", customInterest);
    if (customInterest.trim() && !data.customInterests.includes(customInterest.trim())) {
      const newData = {
        ...data,
        customInterests: [...data.customInterests, customInterest.trim()]
      };
      console.log("Updating custom interests:", newData);
      onChange(newData);
      setCustomInterest("");
    } else {
      console.log("Custom interest not added - either empty or already exists");
    }
  };

  const removeCustomInterest = (interest: string) => {
    onChange({
      ...data,
      customInterests: data.customInterests.filter(i => i !== interest)
    });
  };

  const addNiche = () => {
    console.log("Add Niche clicked:", nicheInput);
    if (nicheInput.trim() && !data.niche.includes(nicheInput.trim())) {
      const newData = {
        ...data,
        niche: [...data.niche, nicheInput.trim()]
      };
      console.log("Updating niche:", newData);
      onChange(newData);
      setNicheInput("");
    } else {
      console.log("Niche not added - either empty or already exists");
    }
  };

  const removeNiche = (niche: string) => {
    onChange({
      ...data,
      niche: data.niche.filter(n => n !== niche)
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent, action: () => void) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      action();
    }
  };

  return (
    <div className="category-interests-section">
      {/* Main Categories */}
      <div className="category-selection">
        <Label className="section-label">
          Content Categories *
        </Label>
        <p className="text-sm text-gray-600 mb-4">
          Select the main categories that best describe your content. Choose at least one.
        </p>
        
        <div className="category-grid">
          {influencerCategories.map((category) => (
            <button
              key={category}
              type="button"
              className={`category-item ${data.categories.includes(category) ? 'selected' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleCategory(category, e);
              }}
            >
              <div className="category-content">
                <Tag className="h-4 w-4" />
                <span>{category}</span>
              </div>
              {data.categories.includes(category) && (
                <div className="category-check">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
              )}
            </button>
          ))}
        </div>
        
        {errors.categories && (
          <div className="text-red-500 text-sm mt-2">
            {errors.categories}
          </div>
        )}

        {/* Selected Categories Summary */}
        {data.categories.length > 0 && (
          <div className="selected-summary">
            <div className="text-sm font-medium text-gray-700 mb-2">
              Selected Categories ({data.categories.length}):
            </div>
            <div className="flex flex-wrap gap-2">
              {data.categories.map((category) => (
                <Badge key={category} className="bg-blue-100 text-blue-800">
                  {category}
                  <X 
                    className="h-3 w-3 ml-1 cursor-pointer" 
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      toggleCategory(category);
                    }}
                  />
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Custom Interests */}
      <div className="custom-interests">
        <Label className="section-label">
          Custom Interests
        </Label>
        <p className="text-sm text-gray-600 mb-4">
          Add any additional interests or topics that aren't covered in the main categories.
        </p>

        <div className="custom-interest-input">
          <div className="flex gap-2">
            <Input
              type="text"
              value={customInterest}
              onChange={(e) => setCustomInterest(e.target.value)}
              placeholder="e.g., Sustainable Living, Mental Health, Cooking"
              className="flex-1"
              onKeyPress={(e) => handleKeyPress(e, addCustomInterest)}
            />
            <Button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                addCustomInterest();
              }}
              disabled={!customInterest.trim()}
            >
              <Plus className="h-4 w-4 mr-1" />
              Add
            </Button>
          </div>
        </div>

        {data.customInterests.length > 0 && (
          <div className="custom-interests-list">
            <div className="text-sm font-medium text-gray-700 mb-2">
              Custom Interests:
            </div>
            <div className="flex flex-wrap gap-2">
              {data.customInterests.map((interest, index) => (
                <Badge key={index} variant="outline" className="bg-green-50 text-green-800">
                  {interest}
                  <X 
                    className="h-3 w-3 ml-1 cursor-pointer" 
                    onClick={() => removeCustomInterest(interest)}
                  />
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Niche Specialization */}
      <div className="niche-specialization">
        <Label className="section-label">
          Niche Specialization
        </Label>
        <p className="text-sm text-gray-600 mb-4">
          Define your specific niche within your content categories. This helps with targeted campaign matching.
        </p>

        <div className="niche-input">
          <div className="flex gap-2">
            <Input
              type="text"
              value={nicheInput}
              onChange={(e) => setNicheInput(e.target.value)}
              placeholder="e.g., Tech Reviews, Yoga for Beginners, Luxury Fashion"
              className="flex-1"
              onKeyPress={(e) => handleKeyPress(e, addNiche)}
            />
            <Button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                addNiche();
              }}
              disabled={!nicheInput.trim()}
            >
              <Plus className="h-4 w-4 mr-1" />
              Add
            </Button>
          </div>
        </div>

        {data.niche.length > 0 && (
          <div className="niche-list">
            <div className="text-sm font-medium text-gray-700 mb-2">
              Niche Specializations:
            </div>
            <div className="flex flex-wrap gap-2">
              {data.niche.map((niche, index) => (
                <Badge key={index} variant="outline" className="bg-purple-50 text-purple-800">
                  {niche}
                  <X 
                    className="h-3 w-3 ml-1 cursor-pointer" 
                    onClick={() => removeNiche(niche)}
                  />
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Guidelines */}
      <div className="category-guidelines">
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <h4 className="font-medium text-amber-800 mb-2">Category Guidelines</h4>
          <ul className="text-sm text-amber-700 space-y-1">
            <li>• Choose categories that accurately represent your content</li>
            <li>• Select 2-4 main categories for best campaign matching</li>
            <li>• Custom interests help brands find you for specific topics</li>
            <li>• Niche specializations improve your chances for targeted campaigns</li>
            <li>• You can update these anytime to reflect content changes</li>
          </ul>
        </div>
      </div>

      {/* Total Summary */}
      {(data.categories.length > 0 || data.customInterests.length > 0 || data.niche.length > 0) && (
        <div className="total-summary">
          <h4 className="font-medium mb-3">Content Profile Summary</h4>
          <div className="summary-grid">
            <div className="summary-item">
              <div className="summary-count">{data.categories.length}</div>
              <div className="summary-label">Main Categories</div>
            </div>
            <div className="summary-item">
              <div className="summary-count">{data.customInterests.length}</div>
              <div className="summary-label">Custom Interests</div>
            </div>
            <div className="summary-item">
              <div className="summary-count">{data.niche.length}</div>
              <div className="summary-label">Niche Specializations</div>
            </div>
            <div className="summary-item">
              <div className="summary-count">
                {data.categories.length + data.customInterests.length + data.niche.length}
              </div>
              <div className="summary-label">Total Topics</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryInterestsSection;
