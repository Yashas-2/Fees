import React, { useState } from "react";
import { TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { UserPlus } from "lucide-react";
import { UsersTabProps } from "./SharedTypes";
import UserSearchAndSelect from "./UserSearchAndSelect";
import BulkEmailUploadModal from "./BulkEmailUploadModal";
import { AlertModalTrigger } from "@/pages/CommonAlert/AlertService";
import baseURL from "@/http";
import axios from "axios";
import { getValidToken } from "@/pages/public/Login/checkTokenValidity";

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
  setUploadedEmails,
  actionsTree,
  activesideTab,
  setUserActions,
  userActions,
  isActionruired,
  ownerEmail,
  loginEmail,
  
}) => {
  const [showBulkEmailModal, setShowBulkEmailModal] = useState(false);
  const activeMainTab = localStorage.getItem("superadmin_expanded_menu") || "";
  

  const buildPermissionPayload = (activeMainTab, activeSideTab, actionsArray) => {
  const finalActions =
    Array.isArray(actionsArray) && actionsArray.length > 0
      ? actionsArray
      : ["view"]; // 👈 default

  return [
    {
      "dashboard-access": [
        {
          [activeMainTab]: [
            { [activeSideTab]: finalActions }
          ]
        }
      ]
    }
  ];
};



  const buildFinalPayload = () => {
    const result = [];
    
    // Process all selected users
    selectedUsers.forEach((userEmail) => {
      if (!userEmail || userEmail === 'null' || userEmail === 'undefined') {
        return;
      }
      
      // Get current actions from state (newly added or modified)
      const currentActions = userActions[userEmail] || [];
      
      // Build permission tree with current actions
      const permissionTree = buildPermissionPayload(
        activeMainTab,
        activesideTab,
        currentActions
      );
      
      result.push({
        user_email: userEmail,
        businessModels: permissionTree
      });
    });
    
    return result;
  };


const handleUserShare = async () => {
  try {
    const token = await getValidToken();
    if (!token) return;

    const payloadList = buildFinalPayload();

    await axios.post(
      `${baseURL}/interlearn/user-manage-access/`,
      payloadList,
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );
    onClose();

  } catch (error) {
    console.error("Error updating permissions:", error);
  }

  // No numeric IDs, just use emails
  console.log('Final Payload to be sent:', selectedUsers, userActions, isShare);
  // Trigger parent callback
  onShareWithUsers(selectedUsers, userActions, isShare);

  onClose();
};


  // Handle processed emails from bulk upload
  const handleEmailsProcessed = (uploaded: (string | { email: string; name?: string; usertype?: string })[]) => {
    console.log("Uploaded Emails from Bulk Modal:", uploaded);
    if (!uploaded || uploaded.length === 0) return;

    // Normalize to array of objects { email, name?, usertype? }
    const emailObjs = uploaded.map((item) =>
      typeof item === 'string' ? { email: item } : item
    );

    // Filter out owner or logged-in user from the uploaded emails
    const validEmailObjs = emailObjs.filter((e) => {
      const email = e.email.toLowerCase().trim();
      return email !== ownerEmail?.toLowerCase().trim() && email !== loginEmail?.toLowerCase().trim();
    });

    // Show alert if any invalid emails were filtered out
    if (validEmailObjs.length < emailObjs.length) {
      AlertModalTrigger(
        "warning",
        "The creator or yourself cannot be added to the access list. These emails have been excluded."
      );
    }

    // If no valid emails remain, return
    if (validEmailObjs.length === 0) return;

    // Add only valid uploaded emails to selectedUsers
    setSelectedUsers((prev) => {
      const prevEmails = prev || [];
      const newEmails = validEmailObjs.map((e) => e.email.toLowerCase().trim());
      // Avoid duplicates
      const allEmails = [...prevEmails];
      newEmails.forEach((em) => {
        if (!allEmails.includes(em)) {
          allEmails.push(em);
        }
      });
      return allEmails;
    });

    // Add default "view" action for all newly added emails
    setUserActions((prev) => {
      const updated = { ...prev };
      validEmailObjs.forEach((e) => {
        const email = e.email.toLowerCase().trim();
        // Only set default if user doesn't already have actions
        if (!updated[email]) {
          updated[email] = ["view"];
        }
      });
      return updated;
    });

    // Add only valid uploaded emails to uploadedEmails (for display or further processing)
    // If not found in users, ensure name: 'Unknown', usertype: 'NA'
    if (typeof setUploadedEmails === 'function') {
      setUploadedEmails((prev) => {
        const prevEmails = prev || [];
        const newEmails = validEmailObjs.map((e) => {
          const exists = users.some((user) => user.email.toLowerCase() === e.email.toLowerCase());
          if (exists) {
            // Optionally, you can enrich with user info here if needed
            return { email: e.email };
          } else {
            return { email: e.email, name: e.name || 'Not Registered', usertype: e.usertype || 'NA' };
          }
        });
        // Avoid duplicates
        const allEmails = [...prevEmails];
        newEmails.forEach((ne) => {
          if (!allEmails.some((ae) => ae.email.toLowerCase() === ne.email.toLowerCase())) {
            allEmails.push(ne);
          }
        });
        return allEmails;
      });
    }
  };


  return (
    <TabsContent
      value="users"
      className=" overflow-y-auto max-h-[calc(100vh-10px)] p-1.5"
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
        actionsTree={actionsTree}
        activesideTab={activesideTab}
        activeMainTab={activeMainTab}
        setUserActions={setUserActions}
        userActions={userActions}
        isActionruired={isActionruired}
        ownerEmail={ownerEmail}
        loginEmail={loginEmail}
        onRemoveUser={async (email) => {
          try {
            const token = await getValidToken();
            if (!token) return;

            await axios.delete(
              `${baseURL}/interlearn/user-manage-access/`,
              {
                data: {
                  user_email: email,
                  activeTab: activesideTab,
                  mainTab: activeMainTab
                },
                headers: { Authorization: `Bearer ${token}` }
              }
            );
          } catch (error) {
            console.error("Error removing user access:", error);
          }
        }}

        onRemoveAllUser={async () => {
          try {
            const token = await getValidToken();
            if (!token) return;

            await axios.delete(
              `${baseURL}/interlearn/user-manage-access/`,
              {
                data: {
                  user_email: selectedUsers,
                  activeTab: activesideTab,
                  mainTab: activeMainTab
                },
                headers: { Authorization: `Bearer ${token}` }
              }
            );
             setSelectedUsers([]); 
          } catch (error) {
            console.error("Error removing user access:", error);
          }
        }}
      />

      {/* Bulk Email Upload Modal */}
      <BulkEmailUploadModal
        isOpen={showBulkEmailModal}
        onClose={() => setShowBulkEmailModal(false)}
        onEmailsProcessed={handleEmailsProcessed}
        users={users}
      />

      

      <div className="flex justify-end gap-2 p-3 pt-0">
        
      
      <div className="flex gap-2 ">
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={handleUserShare}>
          <UserPlus className="h-4 w-4" />
        {buttonText? buttonText : isShare ? 'Share with Selected Users' : 'Manage with Selected Users'} 
        </Button>
        </div>
      </div>
    </TabsContent>
  );
};

export default UsersTab;