/**
 * RightPanel Component
 * Purpose: Selected items panel with drag-drop, reorder, delete functionality
 * Features: Drag & drop reordering, move up/down, remove items, bulk operations
 */

import React, { useState } from "react";
import { Button } from "../../../../ui/button";
import { Badge } from "../../../../ui/badge";
import { Card } from "../../../../ui/card";
import { Checkbox } from "../../../../ui/checkbox";
import {
  GripVertical,
  ArrowUp,
  ArrowDown,
  Trash2,
  BookOpen,
  MoreHorizontal,
  Check,
  X,
  Clock,
  Target,
  Settings,
  MoreVertical,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../../../ui/dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";
import { DisplayConfiguration, FeatureConfiguration } from "../types";
import TestSettings from "../../TestManagement/TestCreate/TestSettings";


interface RightPanelProps<T = any> {
  selectedItems?: T[];
  displayConfig?: DisplayConfiguration<T>;
  draggedIndex?: number | null;
  features?: any;
  bulkSelected?: T[];
  onItemDeselect?: (item: T) => void;
  onItemMove?: (fromIndex: number, toIndex: number) => void;
  onDragStart?: (index: number) => void;
  onDragEnd?: () => void;
  onBulkDeselect?: (items: T[]) => void;
  onBulkSelectionChange?: (items: T[]) => void;
  handleOpenSettings?: (value: any) => void;
  handleDeleteSetting?: (value: any) => void;
}

const RightPanel = <T extends Record<string, any>>({
  selectedItems,
  displayConfig,
  draggedIndex,
  features,
  bulkSelected,
  onItemDeselect,
  onItemMove,
  onDragStart,
  onDragEnd,
  onBulkDeselect,
  onBulkSelectionChange,
  handleOpenSettings,
  handleDeleteSetting
}: RightPanelProps<T>) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);


  // =================== HELPERS ===================
  const isBulkSelected = (item: T): boolean => {
    return bulkSelected.some(
      (bulkItem) =>
        bulkItem[displayConfig.itemKeyField] ===
        item[displayConfig.itemKeyField]
    );
  };

  // =================== DRAG & DROP HANDLERS ===================
  const handleDragStart = (e: React.DragEvent, index: number) => {
    onDragStart(index);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/html", `${index}`);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setHoveredIndex(index);
  };

  const handleDragLeave = () => {
    setHoveredIndex(null);
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    setHoveredIndex(null);

    if (draggedIndex === null || draggedIndex === dropIndex) {
      onDragEnd();
      return;
    }

    onItemMove(draggedIndex, dropIndex);
    onDragEnd();
  };

  const handleDragEnd = () => {
    onDragEnd();
    setHoveredIndex(null);
  };

  // =================== MOVE HANDLERS ===================
  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    onItemMove(index, index - 1);
  };

  const handleMoveDown = (index: number) => {
    if (index === selectedItems.length - 1) return;
    onItemMove(index, index + 1);
  };

  // =================== BULK OPERATIONS ===================

  const handleSelectAll = () => {
    if (bulkSelected.length === selectedItems.length) {
      onBulkSelectionChange([]);
    } else {
      onBulkSelectionChange([...selectedItems]);
    }
  };

  const handleBulkRemoveSelected = () => {
    onBulkDeselect(bulkSelected);
    onBulkSelectionChange([]); // Clear bulk selection after removing
  };

  // =================== ITEM RENDERER ===================
  const renderSelectedItem = (item: T, index: number) => {
    const isItemBulkSelected = isBulkSelected(item);
    const isDragging = draggedIndex === index;
    const isHovered = hoveredIndex === index;

    return (
      <Card
        key={`${item[displayConfig.itemKeyField]}-${index}`}
        className={`p-4 transition-all duration-200  ${
          isDragging ? "opacity-50 scale-95" : ""
        } ${isHovered ? "border-blue-300 bg-blue-50" : ""} cursor-move`}
        draggable={features[0].dragDrop}
        onDragStart={(e) => handleDragStart(e, index)}
        onDragOver={(e) => handleDragOver(e, index)}
        onDragLeave={handleDragLeave}
        onDrop={(e) => handleDrop(e, index)}
        onDragEnd={handleDragEnd}
      >
        <div className="flex items-start gap-3">
          {/* Item number + drag handle */}
          <div className="flex flex-col items-center gap-2">
            <div className="w-8 h-8 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center text-sm font-medium">
              {index + 1}
            </div>
            {features[0].dragDrop && (
              <GripVertical className="h-4 w-4 text-black-400" />
            )}
          </div>

          {/* Item content */}
          <div className="flex-1 min-w-0">
            {/* Primary field */}
            {displayConfig?.displayFields?.[0] && (
              <p title={item[displayConfig.displayFields[0].key]} className="text-md font-medium text-black-900 dark:text-white line-clamp-2 mb-2">
                {item[displayConfig.displayFields[0].key]}
              </p>
            )}

            {/* Secondary fields as chips */}
            <div className="flex flex-wrap items-center gap-1 mb-2">
              {displayConfig?.chipFields?.map((field) => {
                const value = item[field];
                if (!value) return null;
                return (
                  <Badge
                    key={field}
                    variant="outline"
                    className="bg-purple-100 text-purple-700 border-purple-300 text-xs font-medium"
                  >
                    {value}
                  </Badge>
                );
              })}
            </div>

            {/* ChipFields2 */}
            <div className="flex flex-wrap items-center gap-1 mb-2">
              {displayConfig?.chipFields2?.map((field) => {
                const value = item[field];
                if (!value) return null;
                return (
                  <Badge
                    key={field}
                    variant="outline"
                    className="bg-blue-100 text-blue-700 border-blue-300 text-xs font-medium"
                  >
                    {value}
                  </Badge>
                );
              })}
            </div>

            {/* Footer Info */}
            {displayConfig?.footerInfo?.length > 0 && (
              <div className="flex flex-wrap items-center justify-between dark:text-white text-xs text-black-600 mt-3 gap-3">
                {displayConfig.footerInfo.map((info, i) => {
                  const Icon = info.icon;
                  let value = item[info.field];

                  if (info.fieldType === "length" && Array.isArray(value)) {
                    value = value.length;
                  }
                  return (
                    <div key={i} className="flex items-center gap-1">
                      <Icon className="h-3 w-3 text-black-400" />
                      <span>
                        {value} {info.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Controls */}
          <div className="flex flex-col items-center gap-2">
            
            {/* Move up/down */}
            <div className="flex flex-col gap-1">
              <DropdownMenu>
                {/* <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0"
                  >
                    <MoreVertical className="h-3 w-3" />
                  </Button>
                </DropdownMenuTrigger> */}
                <DropdownMenuContent align="end" className="w-[130px]">
                  <DropdownMenuItem 
                    onClick={() => handleOpenSettings && handleOpenSettings(index)}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <Settings className="h-3 w-3" />
                    <span>Edit Settings</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    onClick={() => handleDeleteSetting && handleDeleteSetting(index)}
                    className="flex items-center gap-2 text-red-600 focus:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="h-3 w-3" />
                    <span>Delete Settings</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleMoveUp(index)}
                disabled={index === 0}
                className="h-6 w-6 p-0"
                title="Move up"
              >
                <ArrowUp className="h-3 w-3" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleMoveDown(index)}
                disabled={index === selectedItems.length - 1}
                className="h-6 w-6 p-0"
                title="Move down"
              >
                <ArrowDown className="h-3 w-3" />
              </Button>
            </div>

            {/* Remove */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onItemDeselect(item)}
              className="text-red-600 hover:text-red-700 h-6 w-6 p-0"
              title="Remove item"
            >
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </Card>
    );
  };

  // =================== RENDER ===================
  return (
    <div className="w-1/2 flex border flex-col ">
      {/* Header */}
      <div className="p-4 border-b pb-1 bg-white dark:bg-gray-900">
        <div className="flex items-center justify-between pb-0.4">
          <div>
            <h3 className="text-lg font-medium text-black-900 dark:text-white">
              Selected Items ({selectedItems.length})
            </h3>
            <p className="text-sm text-black-500 mb-1 dark:text-white">
              Arrange and manage your selections
            </p>
          </div>
        </div>

        {/* Bulk operations */}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 bg-white dark:bg-gray-900">
        {selectedItems.length === 0 ? (
          <div className="text-center py-12 text-black-500">
            <BookOpen className="h-12 w-12 mx-auto mb-4 text-black-300" />
            <p className="text-lg font-medium mb-2">No items selected</p>
            <p className="text-sm">
              Select items from the available items panel
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {selectedItems.map((item, index) =>
              renderSelectedItem(item, index)
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default RightPanel;
