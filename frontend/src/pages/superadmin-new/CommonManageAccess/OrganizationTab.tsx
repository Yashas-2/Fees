import React from "react";
import { TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Building } from "lucide-react";
import { OrganizationTabProps } from "./SharedTypes";

const OrganizationTab: React.FC<OrganizationTabProps> = ({
  organizations,
  onShareWithOrganization,
  onClose,
}) => {
  const handleOrganizationShare = () => {
    const selectedCheckboxes = document.querySelectorAll(
      'input[type="checkbox"]:checked'
    );
    const selectedOrgs = Array.from(selectedCheckboxes)
      .map((checkbox) => (checkbox as HTMLInputElement).id)
      .filter((id) => organizations.some((org) => org.id === id));
    
    onShareWithOrganization(selectedOrgs);
    onClose();
  };

  return (
    <TabsContent value="organization" className="space-y-6">
      <div>
        <Label className="text-base font-semibold">
          Select Organizations
        </Label>
        <p className="text-sm text-gray-600 mb-4">
          Choose which organizations should have access to the selected
          courses
        </p>
        <div className="space-y-3 max-h-64 overflow-y-auto">
          {organizations.map((org) => (
            <div
              key={org.id}
              className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50"
            >
              <input
                type="checkbox"
                id={org.id}
                className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
              />
              <div className="flex-1">
                <Label
                  htmlFor={org.id}
                  className="font-medium cursor-pointer"
                >
                  {org.name}
                </Label>
                <div className="flex items-center gap-2 mt-1">
                  <Badge
                    className={
                      org.type === "k12"
                        ? "bg-green-100 text-green-800"
                        : org.type === "corporate"
                          ? "bg-purple-100 text-purple-800"
                          : org.type === "university"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-gray-100 text-gray-800"
                    }
                  >
                    {org.type.toUpperCase()}
                  </Badge>
                  <span className="text-sm text-gray-500">
                    {org.totalUsers} users
                  </span>
                  <span className="text-sm text-gray-500">
                    {org.totalCourses} courses
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium text-gray-900">
                  {org.subscription}
                </div>
                <div className="text-xs text-gray-500">{org.country}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={handleOrganizationShare}>
          <Building className="h-4 w-4 mr-2" />
          Share with Selected Organizations
        </Button>
      </div>
    </TabsContent>
  );
};

export default OrganizationTab;