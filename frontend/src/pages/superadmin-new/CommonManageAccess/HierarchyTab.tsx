import React from "react";
import { TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Users } from "lucide-react";
import { HierarchyTabProps } from "./SharedTypes";

const HierarchyTab: React.FC<HierarchyTabProps> = ({
  hierarchies,
  onShareWithHierarchy,
  onClose,
}) => {
  const handleHierarchyShare = () => {
    const selectedCheckboxes = document.querySelectorAll(
      'input[type="checkbox"]:checked'
    );
    const selectedHierarchies = Array.from(selectedCheckboxes)
      .filter(
        (checkbox) =>
          (checkbox as HTMLInputElement).id !== "canView" &&
          (checkbox as HTMLInputElement).id !== "canShare" &&
          (checkbox as HTMLInputElement).id !== "canDownload"
      )
      .map((checkbox) => (checkbox as HTMLInputElement).id)
      .filter(
        (id) =>
          id.includes("k12_") || id.includes("corp_") || id.includes("univ_")
      );
    
    onShareWithHierarchy(selectedHierarchies, {
      canView:
        (document.getElementById("canView") as HTMLInputElement)?.checked ||
        false,
      canShare:
        (document.getElementById("canShare") as HTMLInputElement)?.checked ||
        false,
      canDownload:
        (document.getElementById("canDownload") as HTMLInputElement)?.checked ||
        false,
    });
    onClose();
  };

  return (
    <TabsContent value="hierarchy" className="space-y-6">
      <div>
        <Label className="text-base font-semibold">
          Select Hierarchy Levels
        </Label>
        <p className="text-sm text-gray-600 mb-4">
          Choose which hierarchy levels should have access to the selected
          courses
        </p>
        <div className="space-y-3 max-h-40 overflow-y-auto">
          {hierarchies.map((hierarchy) => (
            <div
              key={hierarchy.id}
              className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50"
            >
              <input
                type="checkbox"
                id={hierarchy.id}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <div className="flex-1">
                <Label
                  htmlFor={hierarchy.id}
                  className="font-medium cursor-pointer"
                >
                  {hierarchy.name}
                </Label>
                <div className="flex items-center gap-2 mt-1">
                  <Badge
                    className={
                      hierarchy.type === "K12"
                        ? "bg-green-100 text-green-800"
                        : hierarchy.type === "Corporate"
                          ? "bg-purple-100 text-purple-800"
                          : "bg-blue-100 text-blue-800"
                    }
                  >
                    {hierarchy.type}
                  </Badge>
                  <span className="text-sm text-gray-500">
                    {hierarchy.users} users
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-50 p-4 rounded-lg">
        <h4 className="font-semibold text-gray-800 mb-2">
          Sharing Options
        </h4>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <input type="checkbox" id="canView" defaultChecked />
            <Label htmlFor="canView">Allow viewing course content</Label>
          </div>
          <div className="flex items-center space-x-2">
            <input type="checkbox" id="canShare" defaultChecked />
            <Label htmlFor="canShare">Allow sharing with others</Label>
          </div>
          <div className="flex items-center space-x-2">
            <input type="checkbox" id="canDownload" />
            <Label htmlFor="canDownload">
              Allow downloading course materials
            </Label>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={handleHierarchyShare}>
          <Users className="h-4 w-4 mr-2" />
          Share with Selected Hierarchies
        </Button>
      </div>
    </TabsContent>
  );
};

export default HierarchyTab;