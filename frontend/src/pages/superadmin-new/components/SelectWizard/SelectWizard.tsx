/**
 * SelectWizard - Reusable Selection Wizard Component
 * Purpose: Generic wizard for selecting items from available data
 * Features: Three-section layout with top info, left available panel, right selected panel
 */

import React, { useState, useEffect, useCallback, useMemo } from "react";
import { Button } from "../../../ui/button";
import { Input } from "../../../ui/input";
import { SelectWizardState, SelectWizardResult } from "./types";
import TopSection from "./components/TopSection";
import LeftPanel from "./components/LeftPanel";
import RightPanel from "./components/RightPanel";
import { useSelectionLogic } from "./hooks/useSelectionLogic";
import { useSearch } from "./hooks/useSearch";
import { useFullscreen } from "./hooks/useFullscreen";
import { useUndoRedo } from "./hooks/useUndoRedo";
import "./SelectWizard.css";
import { ArrowLeft } from "lucide-react";
import { Icon } from "lucide-react"; // if using Lucide icons
/**
 * SelectWizard Component
 * Reusable wizard for any type of item selection
 */
//  Define the type for your card header
interface CardHeader {
  field: string;
  label: string;
}

//  Define the type for your footer info
interface FooterInfo {
  icon?: typeof Icon;
  label?: string;
  field?: string;
  fieldType?: string;
}

//  Define the SelectWizard props
interface SelectWizardProps<T = any> {
  availableData: T[];
  selectedData: T[];
  addName: string;
  setAddName: (value: string) => void;
  setSelectedData: (data: T[]) => void;
  title: string;
  CardHeader: CardHeader[];
  chipField?: string[];
  chipField2?: string[]; // optional since you repeat "type"
  FooterInfo?: FooterInfo[];
  onSave: () => void;
  onCancel: () => void;
  onRefresh: () => void;
  filterColumns?: any[];
  isNamefiedDisabled?: boolean;
  showNameField?: boolean; // Control whether to show the name input field
  nameFieldLabel?: string; // Custom label for name field
  handleOpenSettings?: (value: any) => void;
  handleDeleteSetting?: (value: any) => void;
}

//  Example usage
const SelectWizard = <T,>({
  availableData,
  selectedData,
  addName,
  setAddName,
  setSelectedData,
  title,
  CardHeader,
  chipField,
  chipField2,
  FooterInfo,
  onSave,
  onCancel,
  onRefresh,
  filterColumns,
  isNamefiedDisabled = false,
  showNameField = false, // Default to true to show name field
  nameFieldLabel = "Name", // Default label
  handleOpenSettings,
  handleDeleteSetting,
}: SelectWizardProps<T>) => {
  // Container ref for fullscreen
  const containerRef = React.useRef<HTMLDivElement>(null);

  // =================== DEFAULT FEATURES ===================
  const defaultFeatures = [
    {
      search: true,
      filter: true,
      dragDrop: true,
      bulkOperations: true,
      viewToggle: true,
      fullscreen: true,
      undo: true,
      templates: false,
      export: false,
      modalMode: true,
      skipGeneralInfo: false,
    },
  ];

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setsearchTerm] = useState("");

  // =================== STATE MANAGEMENT ===================
  const [state, setState] = useState<{
    bulkSelectedAvailable: T[];
    bulkSelectedSelected: T[];
    draggedIndex: number | null;
    activeFilters: Record<string, any>;
    viewMode: "card" | "table";
  }>({
    bulkSelectedAvailable: [],
    bulkSelectedSelected: [],
    draggedIndex: null,
    activeFilters: {},
    viewMode: "card",
  });

  // =================== SELECTION HANDLERS ===================
  const handleItemSelect = useCallback(
    (item: T) => {
      setSelectedData([...selectedData, item]);
    },
    [selectedData, setSelectedData]
  );

  const handleItemDeselect = useCallback(
    (item: T) => {
      setSelectedData(
        selectedData.filter(
          (si: T) => JSON.stringify(si) !== JSON.stringify(item)
        )
      );
    },
    [selectedData, setSelectedData]
  );

  //  FIXED: Proper reorder logic using selectedData
  const handleItemMove = useCallback(
    (fromIndex: number, toIndex: number) => {
      if (fromIndex === toIndex) return;

      const newSelected = [...selectedData];
      const [movedItem] = newSelected.splice(fromIndex, 1);
      newSelected.splice(toIndex, 0, movedItem);

      setSelectedData(newSelected); // update state
    },
    [selectedData, setSelectedData]
  );

  // =================== UI HANDLERS ===================
  const handleSearch = useCallback((term: string) => {
    setsearchTerm(term);
  }, []);

  const handleViewModeChange = useCallback((mode: "table" | "card") => {
    setState((prev) => ({ ...prev, viewMode: mode }));
  }, []);

  const handleBulkSelect = useCallback(
    (items: T[]) => {
      setSelectedData([...selectedData, ...items]);
    },
    [selectedData, setSelectedData]
  );

  const handleBulkSelectionChange = useCallback((items: T[]) => {
    setState((prev) => ({ ...prev, bulkSelectedAvailable: items }));
  }, []);

  // Create displayConfig from props
  const displayConfig = useMemo(() => {
    const safeCardHeader = Array.isArray(CardHeader) ? CardHeader : [];

    return {
      itemKeyField: "id",
      searchFields: safeCardHeader.map((header) => header.field),
      displayFields: safeCardHeader.map((header) => ({
        key: header.field,
        label: header.label,
      })),
      chipFields: chipField || [],
      chipFields2: chipField2 || [],
      footerInfo: FooterInfo || [],
    };
  }, [CardHeader, chipField, chipField2, FooterInfo]);

  // =================== RENDER ===================
  return (
    <div
      ref={containerRef}
      className={` ${isFullscreen ? "fullscreen" : ""} ${defaultFeatures[0].modalMode === false ? "h-full" : ""}`}
    >
      {/* Main Wizard Area - Left and Right Panels */}
      {title && (
        <div className="select-wizard-main dark:bg-gray-900">
          {/* Header with stats and save button */}
          <div className="select-wizard-header bg-white  dark:bg-gray-900 border-b border-gray-200  dark:border-gray-800 ">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  {/* Name input field inside the header */}
                  <div className="mb-2">
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={onCancel}
                        // className="text-slate-600 hover:text-slate-900 border border-blue-300 rounded-md"
                      >
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Back
                      </Button>

                      <div className="flex flex-col gap-1">
                        {!showNameField &&(
                        <h1 className="text-sm font-semibold dark:text-white">
                          {title}
                        </h1>
      )}
                        {showNameField ? (
                          <div className="flex items-center gap-2">
                           
                            <Input
                              type="text"
                              value={addName}
                              onChange={(e) => setAddName(e.target.value)}
                              placeholder={`Enter ${nameFieldLabel.toLowerCase()}...`}
                              // className="h-7 w-64 text-sm"
                              disabled={isNamefiedDisabled}
                            />
                          </div>
                        ) : (
                          <span className="text-sm">{addName}</span>
                        )}
                      </div>
                    </div>
                  </div>
                  {/* <p className="text-sm text-gray-500">
                    {generalInfoConfig.subtitle || 'Select and organize your items'}
                  </p> */}
                </div>
              </div>
              <div className="flex items-center gap-4">
                {/* Statistics */}
                <div className="text-center">
                  <div className="text-lg font-bold text-blue-600">
                    {selectedData.length}
                  </div>
                  <div className="text-xs text-gray-500">Selected</div>
                </div>

                {/* Fullscreen toggle */}
                {defaultFeatures[0].fullscreen && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={async () => {
                      console.log("Fullscreen button clicked");
                      console.log(
                        "Current fullscreen element:",
                        document.fullscreenElement
                      );
                      console.log("Container ref:", containerRef.current);

                      try {
                        if (document.fullscreenElement) {
                          // Exit fullscreen
                          console.log("Exiting fullscreen...");
                          await document.exitFullscreen();
                        } else {
                          // Enter fullscreen
                          const element =
                            containerRef.current || document.documentElement;
                          console.log(
                            "Entering fullscreen with element:",
                            element
                          );

                          if (element.requestFullscreen) {
                            console.log("Using requestFullscreen");
                            await element.requestFullscreen();
                          } else if ((element as any).webkitRequestFullscreen) {
                            console.log("Using webkitRequestFullscreen");
                            await (element as any).webkitRequestFullscreen();
                          } else if ((element as any).mozRequestFullScreen) {
                            console.log("Using mozRequestFullScreen");
                            await (element as any).mozRequestFullScreen();
                          } else if ((element as any).msRequestFullscreen) {
                            console.log("Using msRequestFullscreen");
                            await (element as any).msRequestFullscreen();
                          } else {
                            console.warn("No fullscreen API available");
                          }
                        }
                      } catch (error) {
                        console.warn("Fullscreen failed:", error);
                      }
                    }}
                    className="text-gray-500 hover:text-gray-700 hover:bg-gray-100"
                    title={
                      isFullscreen
                        ? "Exit Fullscreen (ESC)"
                        : "Enter Fullscreen (F11)"
                    }
                  >
                    {isFullscreen ? (
                      <svg
                        className="h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 0 2-2h3M3 16h3a2 2 0 0 0 2 2v3" />
                      </svg>
                    ) : (
                      <svg
                        className="h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
                      </svg>
                    )}
                  </Button>
                )}

                {/* Save button */}
                <Button
                  onClick={onSave}
                  // disabled={selectedData.length === 0}
                  className="bg-green-600 hover:bg-green-700 text-white disabled:opacity-50"
                  title={
                    selectedData.length === 0
                      ? "Select items to save"
                      : `Save ${selectedData.length} selected items`
                  }
                >
                  Save ({selectedData.length})
                </Button>
              </div>
            </div>
          </div>

          {/* Two-panel layout */}
          <div className="select-wizard-panels">
            {/* Left Panel - Available Items */}
            <LeftPanel
              filterColumns={filterColumns}
              availableItems={availableData}
              selectedItems={selectedData}
              displayConfig={displayConfig}
              viewMode={state.viewMode}
              searchTerm={searchTerm}
              loading={loading}
              features={defaultFeatures}
              bulkSelected={state.bulkSelectedAvailable}
              onItemSelect={handleItemSelect}
              onItemDeselect={handleItemDeselect}
              onSearch={handleSearch}
              onViewModeChange={handleViewModeChange}
              onBulkSelect={handleBulkSelect}
              onBulkSelectionChange={handleBulkSelectionChange}
              onRefresh={onRefresh}
            />

            {/* Right Panel - Selected Items */}
            <RightPanel
              selectedItems={selectedData}
              handleOpenSettings={handleOpenSettings}
              handleDeleteSetting={handleDeleteSetting}
              displayConfig={displayConfig}
              draggedIndex={state.draggedIndex}
              features={defaultFeatures}
              bulkSelected={state.bulkSelectedSelected}
              onItemDeselect={handleItemDeselect}
              onItemMove={handleItemMove} // Uncomment and implement if needed
              onDragStart={(index) =>
                setState((prev) => ({ ...prev, draggedIndex: index }))
              }
              onDragEnd={() =>
                setState((prev) => ({ ...prev, draggedIndex: null }))
              }
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default SelectWizard;
