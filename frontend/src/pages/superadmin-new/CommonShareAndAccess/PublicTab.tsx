import React from "react";
import { TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertTriangle, CheckCircle, XCircle, Globe } from "lucide-react";
import { PublicTabProps } from "./SharedTypes";

const PublicTab: React.FC<PublicTabProps> = ({
  onMakePublic,
  onClose,
}) => {
  const handlePublicShare = () => {
    onMakePublic();
    onClose();
  };

  return (
    <TabsContent value="public" className="space-y-6">
      <Alert>
        <AlertTriangle className="h-4 w-4" />
        <AlertDescription>
          <strong>Warning:</strong> Making courses public will allow
          anyone on the internet to access them. This action can be
          reversed later, but any public links shared will become
          accessible to anyone.
        </AlertDescription>
      </Alert>

      <div className="bg-blue-50 p-4 rounded-lg">
        <h4 className="font-semibold text-blue-800 mb-2">
          Public Access Includes:
        </h4>
        <ul className="text-sm text-blue-700 space-y-1">
          <li className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4" />
            View all course content
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4" />
            Access to course materials
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4" />
            Ability to enroll and participate
          </li>
          <li className="flex items-center gap-2">
            <XCircle className="h-4 w-4" />
            Cannot edit or modify content
          </li>
        </ul>
      </div>

      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button
          onClick={handlePublicShare}
          className="bg-green-600 hover:bg-green-700"
        >
          <Globe className="h-4 w-4 mr-2" />
          Yes, Make Public
        </Button>
      </div>
    </TabsContent>
  );
};

export default PublicTab;