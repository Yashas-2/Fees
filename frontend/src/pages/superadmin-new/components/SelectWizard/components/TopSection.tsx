/**
 * TopSection Component
 * Purpose: General information section with dynamic form fields and fullscreen toggle
 * Features: Dynamic form rendering, validation, counter display
 */

import React from "react";
import { Button } from "../../../../ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../../../../ui/dialog";
import { X, Maximize2, Minimize2 } from "lucide-react";
import {
  GeneralInfoConfiguration,
  FeatureConfiguration,
} from "../types";
import {Input} from "../../../../ui/input";

interface TopSectionProps {
  config: GeneralInfoConfiguration;   // <-- added
  selectedCount?: number;
  totalMarks?: number;                // <-- added
  isFullscreen?: boolean;
  onCancel?: () => void;
  onFullscreenToggle?: () => void;
  features: FeatureConfiguration;     // <-- added
}

const TopSection: React.FC<TopSectionProps> = ({
  config,
  selectedCount,
  totalMarks,
  isFullscreen,
  onCancel,
  onFullscreenToggle,
  features,
}) => {
  return (
    <Dialog open={true} onOpenChange={() => {}}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl font-semibold">
              {config.title}
            </DialogTitle>
            <div className="flex items-center gap-2">
              {config.showCounter && (
                <div className="flex items-center gap-4 text-sm">
                  <div className="text-center">
                    <div className="font-bold text-blue-600">
                      {selectedCount}
                    </div>
                    <div className="text-gray-500">Selected</div>
                  </div>
                  {totalMarks !== undefined && (
                    <div className="text-center">
                      <div className="font-bold text-green-600">
                        {totalMarks}
                      </div>
                      <div className="text-gray-500">Marks</div>
                    </div>
                  )}
                </div>
              )}

              {features.fullscreen && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onFullscreenToggle}
                  title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
                >
                  {isFullscreen ? (
                    <Minimize2 className="h-4 w-4" />
                  ) : (
                    <Maximize2 className="h-4 w-4" />
                  )}
                </Button>
              )}

              {onCancel && (
                <Button variant="ghost" size="sm" onClick={onCancel}>
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
          {config.subtitle && (
            <p className="text-sm text-gray-500 mt-2">{config.subtitle}</p>
          )}
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
};

export default TopSection;
