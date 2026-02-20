import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeft,
  Users,
  Building,
  Globe,
  UserPlus,
} from "lucide-react";
import baseURL from "@/http";
import axios from "axios";
import { getValidToken } from "@/pages/public/Login/checkTokenValidity";

// Import child tabs
import HierarchyTab from "./HierarchyTab";
import OrganizationTab from "./OrganizationTab";
import PublicTab from "./PublicTab";
import UsersTab from "./UsersTab";

// Import types and mock data
import { ShareModalProps, User, AccessPermissions } from "./SharedTypes";
import { mockHierarchies, mockOrganizations } from "./mockData";
import CommonLoader from "@/pages/CommonLoader/CommonLoader";

const ShareView: React.FC<ShareModalProps> = ({
  buttonText,
  isOpen,
  editData,
  onClose,
  onShareWithHierarchy,
  onShareWithOrganization,
  onShareWithUsers,
  onMakePublic,
  accessRights = {
    canShareWithHierarchy: true,
    canShareWithOrganization: false,
    canMakePublic: false,
    canShareWithUsers: true,
  },
  isShare = true,
  headingText,
  mockUsers = [],
}) => {
  const [activeTab, setActiveTab] = useState<string>(
    accessRights?.canShareWithUsers
      ? "users"
      : accessRights?.canShareWithHierarchy
      ? "hierarchy"
      : accessRights?.canShareWithOrganization
      ? "organization"
      : "public"
  );




  // const [mockUsers, setMockUsers] = useState<User[]>([]);
  const [userSearchQuery, setUserSearchQuery] = useState("");
  const [uploadedEmails, setUploadedEmails] = useState<any[]>([]);
  const [selectedEmailUsers, setSelectedEmailUsers] = useState<any[]>([]);
  const [selectedUsers, setSelectedUsers] = useState<number[]>([]);
  const [accessPermissions, setAccessPermissions] = useState<AccessPermissions>({
    View: true,
    Edit: false,
  });

  // ✅ Fetch users when opened
  // const fetchData = async () => {
  //   try {
  //     const token = await getValidToken();
  //     if (!token) return setMockUsers([]);

  //     const response = await axios.get(`${baseURL}/interlearn/user-registry/`, {
  //       headers: { Authorization: `Bearer ${token}` },
  //     });

    

  //     const data = response.data.data || [];
  //     console.log("Fetched Users Data:", data);
  //     const mappedUsers = data.map((user: any) => ({
  //       id: user.id || "",
  //       name: user.firstName || "",
  //       email: user.email || "",
  //       role: user.userCategory || "",
  //       org: null,
  //     }));

  //     setMockUsers(mappedUsers.length ? mappedUsers : []);
     
  //   } catch (error) {
  //     console.error("Error fetching users:", error);
  //     setMockUsers([]);
  //   }
  // };

  // useEffect(() => {
  //   if (isOpen) fetchData();
  // }, [isOpen]);


  // console.log("Edit Data in Share Modal:", editData);

useEffect(() => {
  // 🧹 Reset if no editData
  if (!Array.isArray(editData) || editData.length === 0) {
    setSelectedUsers([]);
    return;
  }else{
    setSelectedUsers(editData);
  } 
}, [editData]);

console.log("mockUsers:", mockUsers);
console.log('selected userds',selectedUsers)


  return (
    <div className="max-w-[98%] m-[auto]" >
      {/* ====== Header with Back Button ====== */}
      <div className="flex items-center justify-between mb-4">
         <div className="flex items-center gap-4">
                  <Button variant="outline" onClick={onClose}>
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back
                  </Button>
                  <div>
                    <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
            {headingText ? headingText : isShare ? "Share With" : "Manage Students"}
          </h1>
                  </div>
                </div>
        

       
      </div>

      {/* ====== Main Card Content ====== */}
      <Card >
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="w-full p-2"
        >
          {/* <TabsList
            className={`grid mb-5 ${
              [
                accessRights?.canShareWithHierarchy,
                accessRights?.canShareWithOrganization,
                accessRights?.canMakePublic,
                accessRights?.canShareWithUsers,
              ].filter(Boolean).length === 1
                ? "grid-cols-1"
                : [
                    accessRights?.canShareWithHierarchy,
                    accessRights?.canShareWithOrganization,
                    accessRights?.canMakePublic,
                    accessRights?.canShareWithUsers,
                  ].filter(Boolean).length === 2
                ? "grid-cols-2"
                : [
                    accessRights?.canShareWithHierarchy,
                    accessRights?.canShareWithOrganization,
                    accessRights?.canMakePublic,
                    accessRights?.canShareWithUsers,
                  ].filter(Boolean).length === 3
                ? "grid-cols-3"
                : "grid-cols-4"
            }`}
          >
            {accessRights?.canShareWithHierarchy && (
              <TabsTrigger value="hierarchy" className="flex items-center gap-2">
                <Users className="h-4 w-4 text-blue-600" />
                <span>Hierarchy</span>
              </TabsTrigger>
            )}
            {accessRights?.canShareWithOrganization && (
              <TabsTrigger value="organization" className="flex items-center gap-2">
                <Building className="h-4 w-4 text-green-600" />
                <span>Organization</span>
              </TabsTrigger>
            )}
            {accessRights?.canMakePublic && (
              <TabsTrigger value="public" className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-amber-600" />
                <span>Public</span>
              </TabsTrigger>
            )}
            {accessRights?.canShareWithUsers && (
              <TabsTrigger value="users" className="flex items-center gap-2">
                <UserPlus className="h-4 w-4 text-indigo-600" />
                <span>Specific Users</span>
              </TabsTrigger>
            )}
          </TabsList> */}

          {/* Tabs Content */}
          {accessRights?.canShareWithHierarchy && (
            <HierarchyTab
              hierarchies={mockHierarchies as any}
              onShareWithHierarchy={onShareWithHierarchy}
              onClose={onClose}
            />
          )}

          {accessRights?.canShareWithOrganization && (
            <OrganizationTab
              organizations={mockOrganizations as any}
              onShareWithOrganization={onShareWithOrganization}
              onClose={onClose}
            />
          )}

          {accessRights?.canMakePublic && (
            <PublicTab onMakePublic={onMakePublic} onClose={onClose} />
          )}

          {accessRights?.canShareWithUsers && (
            <UsersTab
              users={mockUsers}
              selectedUsers={selectedUsers}
              setSelectedUsers={setSelectedUsers}
              userSearchQuery={userSearchQuery}
              setUserSearchQuery={setUserSearchQuery}
              uploadedEmails={uploadedEmails}
              selectedEmailUsers={selectedEmailUsers}
              accessPermissions={accessPermissions}
              setAccessPermissions={setAccessPermissions}
              onShareWithUsers={onShareWithUsers}
              onClose={onClose}
              isShare={isShare}
              buttonText={buttonText}
              setUploadedEmails={setUploadedEmails}
            />
          )}
        </Tabs>
      </Card>
    </div>
  );
};

export default ShareView;
