import React, { useState } from "react";
import { TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { UserPlus } from "lucide-react";
import { UsersTabProps } from "./SharedTypes";
import UserSearchAndSelect from "./UserSearchAndSelect";
import BulkEmailUploadModal from "./BulkEmailUploadModal";
import { AlertModalTrigger } from "@/pages/CommonAlert/AlertService";

const UsersTab: React.FC<UsersTabProps> = ({
  users,
  selectedUsers,
  setSelectedUsers,
  userSearchQuery,
  setUserSearchQuery,
  uploadedEmails,
  selectedEmailUsers,
  onShowUploadModal,
  accessPermissions,
  setAccessPermissions,
  onShareWithUsers,
  onClose,
  isShare,
  buttonText,
  setUploadedEmails
  
}) => {
  const [showBulkEmailModal, setShowBulkEmailModal] = useState(false);

  const handleUserShare = () => {
    // if (selectedUsers.length === 0) {
    //   AlertModalTrigger('warning', "Please select at least one user to share with.");
    //   return;
    // }

    // Get access permissions
    const permissions = {
      View:
        (document.getElementById("View") as HTMLInputElement)?.checked ||
        false,
      Edit:
        (document.getElementById("Edit") as HTMLInputElement)?.checked || false,
    };

    // Ensure all IDs are numbers, not strings
    const numericUserIds = selectedUsers.map(id => Number(id));

    // Use the tracked selectedUsers state
    onShareWithUsers(numericUserIds, permissions, isShare);
    onClose();
  };

  // Handle processed emails from bulk upload
  const handleEmailsProcessed = (validEmails: string[]) => {
  if (!validEmails || validEmails.length === 0) return;

  // 🔹 Step 1: Normalize input
  const lowerCaseEmails = validEmails.map((email) => email.toLowerCase().trim());

  // 🔹 Step 2: Find existing users by email
  const foundUsers = users.filter((user) =>
    lowerCaseEmails.includes(user.email.toLowerCase())
  );

  // 🔹 Step 3: Extract their IDs
  const foundUserIds = foundUsers.map((user) => Number(user.id));

  // 🔹 Step 4: Add found user IDs to selectedUsers (avoid duplicates)
  setSelectedUsers((prev) => {
    const newSelectedUsers = [...prev];
    foundUserIds.forEach((id) => {
      if (!newSelectedUsers.includes(id)) {
        newSelectedUsers.push(id);
      }
    });
    return newSelectedUsers;
  });


  
};


  return (
    <TabsContent
      value="users"
      className="space-y-6 overflow-y-auto max-h-[calc(100vh-10px)] p-1.5"
    >
      <UserSearchAndSelect
        users={users}
        selectedUsers={selectedUsers}
        setSelectedUsers={setSelectedUsers}
        userSearchQuery={userSearchQuery}
        setUserSearchQuery={setUserSearchQuery}
        uploadedEmails={uploadedEmails}
        selectedEmailUsers={selectedEmailUsers}
        onShowUploadModal={() => setShowBulkEmailModal(true)}
      />

      {/* Bulk Email Upload Modal */}
      <BulkEmailUploadModal
        isOpen={showBulkEmailModal}
        onClose={() => setShowBulkEmailModal(false)}
        onEmailsProcessed={handleEmailsProcessed}
        users={users}
      />

      

      <div className="flex justify-end gap-2 ">
        {isShare && (
        <div className="rounded-lg flex items-center gap-6">
          <h4 className="font-semibold text-balck-800 dark:text-white">
            Access Permissions:
          </h4>
          <div className="flex items-center gap-4">
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="View"
                defaultChecked={accessPermissions.View}
                onChange={(e) =>
                  setAccessPermissions({
                    ...accessPermissions,
                    View: e.target.checked,
                  })
                }
              />
              <Label htmlFor="View">View only</Label>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="Edit"
                defaultChecked={accessPermissions.Edit}
                onChange={(e) =>
                  setAccessPermissions({
                    ...accessPermissions,
                    Edit: e.target.checked,
                  })
                }
              />
              <Label htmlFor="Edit">Edit</Label>
            </div>
          </div>
        </div>
      )}
      <div className="flex gap-2">
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={handleUserShare}>
          <UserPlus className="h-4 w-4" />
        Save Changes
        </Button>
        </div>
      </div>
    </TabsContent>
  );
};

export default UsersTab;