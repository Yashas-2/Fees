import React, { useState, useRef, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Users, Building, Globe, UserPlus, ArrowLeft } from "lucide-react";
import baseURL from "@/http";
import axios from "axios";
import { getValidToken } from "@/pages/public/Login/checkTokenValidity";
import { Button } from "@/components/ui/button";

// Import components
import HierarchyTab from "./HierarchyTab";
import OrganizationTab from "./OrganizationTab";
import PublicTab from "./PublicTab";
import UsersTab from "./UsersTab";

// Import types and mock data
import { ShareModalProps, User, AccessPermissions } from "./SharedTypes";
import { mockHierarchies, mockOrganizations } from "./mockData";

const ShareModalAccess: React.FC<ShareModalProps> = ({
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
  innerTable,
  isActionruired = true,
}) => {
  // console.log("innerTable in ShareModalAccess:", isActionruired);
  const ownerEmail = editData?.ownerEmail || "";
  const loginEmail = localStorage.getItem("userEmail") || "";

  const [activeTab, setActiveTab] = useState<string>(
    // Default to "users" tab if available, otherwise pick the first available tab
    accessRights?.canShareWithUsers
      ? "users"
      : accessRights?.canShareWithHierarchy
        ? "hierarchy"
        : accessRights?.canShareWithOrganization
          ? "organization"
          : "public"
  );

  const [mockUsers, setMockUsers] = useState<User[]>([]);

  // State for user search and selection
  const [userSearchQuery, setUserSearchQuery] = useState("");
  const [uploadedEmails, setUploadedEmails] = useState<string[]>([]);
  const [selectedEmailUsers, setSelectedEmailUsers] = useState<any>([]);
  const [selectedUsers, setSelectedUsers] = useState<any[]>([]);
  const [actionsTree, setActionsTree] = useState<any[]>([]);

  const AccessData = JSON.parse(localStorage.getItem("AccessData") || "{}");
  const permissionActions = AccessData?.data?.permission_actions || [];
  const activesideTab =
    innerTable || localStorage.getItem("superadmin_active_component") || "";

  const [userActions, setUserActions] = React.useState<any>({});
  const [filteredActionsTree, setFilteredActionsTree] = useState<any[]>([]);

  const [isLoadingActions, setIsLoadingActions] = useState(false);
  // Convert DB permission tree → BusinessModel Feature Tree

  // console.log("actionsTree", actionsTree);
  // console.log("filteredActionsTree", filteredActionsTree);
  // Convert BusinessModel Tree → Permission JSON format
  const convertActionsTreeToPermissionJSON = (actionsTree: any[]) => {
    const toKey = (str: string) =>
      String(str)
        .toLowerCase()
        .replace(/[^a-z0-9-]/g, "-");

    // Convert individual node
    const convertNode = (node: any): any => {
      const parentKey = toKey(node.id);

      if (!node.children || node.children.length === 0) return null;

      // CASE 1 → This node's children are ACTIONS (no more children)
      if (
        !node.children[0]?.children ||
        node.children[0].children.length === 0
      ) {
        const actionList = node.children.map((act: any) => toKey(act.label));
        return { [parentKey]: actionList };
      }

      // CASE 2 → This node has submenu, recurse
      const nestedList: any[] = [];

      node.children.forEach((child: any) => {
        const converted = convertNode(child);
        if (converted) nestedList.push(converted);
      });

      return { [parentKey]: nestedList };
    };

    // HANDLE ROOT NODES
    const finalOutput: any[] = [];

    actionsTree.forEach((rootNode: any) => {
      const rootKey = toKey(rootNode.id);

      const children = rootNode.children.map((child: any) =>
        convertNode(child)
      );

      finalOutput.push({
        [rootKey]: children,
      });
    });

    return finalOutput;
  };

  // Get actions from localStorage
  const getActionsFromLocalStorage = React.useCallback(() => {
    try {
      const storedActions = localStorage.getItem("userActions");
      return storedActions ? JSON.parse(storedActions) : null;
    } catch (error) {
      console.error("Error parsing actions from localStorage:", error);
      return null;
    }
  }, []);

  // Filter actions for specific activesideTab
  const filterActionsForTab = React.useCallback(
    (actions: any[], tabName: string) => {
      if (!actions || !Array.isArray(actions) || !tabName) return [];

      const filtered = actions.filter((actionGroup: any) => {
        if (typeof actionGroup !== "object") return false;

        const keys = Object.keys(actionGroup);
        return keys.some(
          (key) =>
            key.toLowerCase().includes(tabName.toLowerCase()) ||
            tabName.toLowerCase().includes(key.toLowerCase())
        );
      });

      return filtered.length > 0 ? filtered : [];
    },
    []
  );

  const saveBusinessModel = React.useCallback(async () => {
    if (isLoadingActions) return; // Prevent multiple simultaneous calls

    try {
      setIsLoadingActions(true);
      const token = await getValidToken();
      if (!token) {
        alert("No valid token. Please sign in again.");
        return;
      }

      const url = `${baseURL}/interlearn/business_model/`;

      const response = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("Business model saved:", response.data);
      const dbData = response.data.data[0].Actions || [];

      const converted = convertActionsTreeToPermissionJSON(dbData);
      setActionsTree(converted);
      console.log("converted", converted);
    } catch (error) {
      console.error("Error saving business model:", error);
    } finally {
      setIsLoadingActions(false);
    }
  }, [isLoadingActions]);

  useEffect(() => {
    const handleActionsFetching = async () => {
      // Step 1: Try to get actions from localStorage
      const localStorageActions = getActionsFromLocalStorage();

      if (
        localStorageActions &&
        Array.isArray(localStorageActions) &&
        localStorageActions.length > 0
      ) {
        console.log("Using actions from localStorage:", localStorageActions);

        // Filter actions for activesideTab if provided
        if (activesideTab) {
          const filtered = filterActionsForTab(
            localStorageActions,
            activesideTab
          );
          setFilteredActionsTree(filtered);
        } else {
          setFilteredActionsTree(localStorageActions);
        }
        setActionsTree(localStorageActions);
        return;
      }

      // Step 2: Check if we need to fetch from business model
      // Only fetch if actions are null AND innerTable is not undefined and not empty
      if (
        localStorageActions === null &&
        innerTable !== undefined &&
        innerTable !== ""
      ) {
        console.log(
          "localStorage actions are null and innerTable is valid, fetching from business model"
        );

        // If we already have actionsTree, filter it for activesideTab
        if (actionsTree.length > 0) {
          const filtered = filterActionsForTab(actionsTree, activesideTab);
          setFilteredActionsTree(filtered);
          return;
        }

        // Fetch from business model API
        await saveBusinessModel();
        return;
      }

      // Step 3: Fallback to existing permission logic
      if (!permissionActions) return;

      // Case 1: SUPER ADMIN → "ALL"
      if (permissionActions === "ALL") {
        if (actionsTree.length === 0) {
          await saveBusinessModel();
        } else {
          const filtered = filterActionsForTab(actionsTree, activesideTab);
          setFilteredActionsTree(filtered);
        }
        return;
      }

      // Case 2: User has real permissions array
      if (Array.isArray(permissionActions) && permissionActions.length > 0) {
        setActionsTree(permissionActions);
        const filtered = filterActionsForTab(permissionActions, activesideTab);
        setFilteredActionsTree(filtered);
        return;
      }

      // Case 3: Empty array → fetch default
      await saveBusinessModel();
    };

    handleActionsFetching();
  }, [
    permissionActions,
    innerTable,
    activesideTab,
    actionsTree.length,
    saveBusinessModel,
    getActionsFromLocalStorage,
    filterActionsForTab,
  ]);

  // Update filtered actions when actionsTree changes (after business model fetch)
  useEffect(() => {
    if (actionsTree.length > 0 && activesideTab) {
      const filtered = filterActionsForTab(actionsTree, activesideTab);
      setFilteredActionsTree(filtered);
    }
  }, [actionsTree, activesideTab, filterActionsForTab]);

  // State for access permissions
  const [accessPermissions, setAccessPermissions] = useState<AccessPermissions>(
    {
      View: true,
      Edit: false,
    }
  );

  const fetchData = async () => {
    try {
      const token = await getValidToken();

      if (!token) {
        console.warn("No valid token found, using dummy data");
        setMockUsers([]);
        return;
      }

      const response = await axios.get(
        `${baseURL}/interlearn/user_login_data/`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          params: { access: true },
        }
      );

      let data = response.data.data || [];

      if (data.length === 0) {
        console.log(
          "API returned empty data, using dummy data for demonstration"
        );
        setMockUsers([
          {
            id: 1,
            name: "Sarah Johnson",
            email: "sarah.j@techcorp.com",
            role: "Manager",
            org: null,
          },
        ]);
      } else {
        // map to required format
        const mappedUsers = data.map((user: any) => ({
          id: user.id || "",
          name: user.name || "",
          email: user.email || "",
          role: user.usertype,
          org: null,
        }));

        setMockUsers(mappedUsers);
      }
    } catch (error) {
      console.error("Error loading Data from API:", error);
      console.log("Using dummy data as fallback");
      setMockUsers([]);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchData();
    }
  }, [isOpen]);

  console.log("editData", editData);

  useEffect(() => {
    // 🛑 1. If editData is null, undefined, empty object → reset to defaults
    if (
      !editData ||
      (typeof editData === "object" && Object.keys(editData).length === 0)
    ) {
      setSelectedUsers([]);
      setUserActions({ View: false, Edit: false });
      return;
    }

    // 📁 Case 1: Share mode (emails)
    if (isShare && editData?.Share) {
      const userEmails =
        editData.Share.users?.map((email) =>
          typeof email === "string" ? email : String(email)
        ) || [];

      setSelectedUsers(userEmails);
      setUserActions(editData.Share.permissions || {});
      return;
    }

    // 📁 Case 2: Access mode (emails)
    if (!isShare && editData?.Access) {
      const userEmails =
        editData.Access.users?.map((email) =>
          typeof email === "string" ? email : String(email)
        ) || [];

      setSelectedUsers(userEmails);
      setUserActions(
        editData.Access.permissions || { View: false, Edit: false }
      );
      return;
    }

    // 📁 Case 3: Fallback (array of emails)
    if (Array.isArray(editData)) {
      const userEmails =
        editData.map((email) =>
          typeof email === "string" ? email : String(email)
        ) || [];

      setSelectedUsers(userEmails);
      return;
    }

    // 📁 Case 4: Any unknown data → default
    setSelectedUsers([]);
    setUserActions({ View: false, Edit: false });
  }, [editData, isShare]);

  return (
    <div className="max-w-[800px] m-[auto]">
      {/* ====== Header with Back Button ====== */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={onClose}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
              {headingText
                ? headingText
                : isShare
                  ? `Share With `
                  : `Manage With `}
            </h1>
          </div>
        </div>
      </div>
      <Card>
        <Tabs
          defaultValue={
            // Default to "users" tab if available, otherwise pick the first available tab
            accessRights?.canShareWithUsers
              ? "users"
              : accessRights?.canShareWithHierarchy
                ? "hierarchy"
                : accessRights?.canShareWithOrganization
                  ? "organization"
                  : "public"
          }
          value={activeTab}
          onValueChange={setActiveTab}
          className="w-full"
        >
          <TabsList
            className={`grid mb-4 ${
              // Calculate the grid columns based on available tabs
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
              <TabsTrigger
                value="hierarchy"
                className="flex items-center gap-2"
              >
                <Users className="h-4 w-4" />
                <span className="text-black-600">Hierarchy</span>
              </TabsTrigger>
            )}
            {accessRights?.canShareWithOrganization && (
              <TabsTrigger
                value="organization"
                className="flex items-center gap-2"
              >
                <Building className="h-4 w-4" />
                <span className="sm:inline">Organization</span>
              </TabsTrigger>
            )}
            {accessRights?.canMakePublic && (
              <TabsTrigger value="public" className="flex items-center gap-2">
                <Globe className="h-4 w-4" />
                <span className="sm:inline">Public</span>
              </TabsTrigger>
            )}
            {accessRights?.canShareWithUsers && (
              <TabsTrigger value="users" className="flex items-center gap-2">
                <UserPlus className="h-4 w-4" />
                <span className="sm:inline">Specific Users</span>
              </TabsTrigger>
            )}
          </TabsList>

          {/* Hierarchy Tab Content */}
          {accessRights?.canShareWithHierarchy && onShareWithHierarchy && (
            <HierarchyTab
              hierarchies={mockHierarchies as any}
              onShareWithHierarchy={onShareWithHierarchy}
              onClose={onClose}
            />
          )}

          {/* Organization Tab Content */}
          {accessRights?.canShareWithOrganization &&
            onShareWithOrganization && (
              <OrganizationTab
                organizations={mockOrganizations as any}
                onShareWithOrganization={onShareWithOrganization}
                onClose={onClose}
              />
            )}

          {/* Public Tab Content */}
          {accessRights?.canMakePublic && onMakePublic && (
            <PublicTab onMakePublic={onMakePublic} onClose={onClose} />
          )}

          {/* Specific Users Tab Content */}
          {accessRights?.canShareWithUsers && onShareWithUsers && (
            <UsersTab
              users={mockUsers}
              selectedUsers={selectedUsers}
              setSelectedUsers={setSelectedUsers}
              userSearchQuery={userSearchQuery}
              setUserSearchQuery={setUserSearchQuery}
              uploadedEmails={uploadedEmails}
              selectedEmailUsers={selectedEmailUsers}
              onShowUploadModal={() => {}} // This will be handled internally in UsersTab now
              accessPermissions={accessPermissions}
              setAccessPermissions={setAccessPermissions}
              onShareWithUsers={onShareWithUsers}
              onClose={onClose}
              isShare={isShare}
              buttonText={buttonText}
              actionsTree={
                filteredActionsTree.length > 0
                  ? filteredActionsTree
                  : actionsTree
              }
              activesideTab={activesideTab}
              setUserActions={setUserActions}
              userActions={userActions}
              isActionruired={isActionruired}
              ownerEmail={ownerEmail}
              loginEmail={loginEmail}
            />
          )}
        </Tabs>
      </Card>
    </div>
  );
};

export default ShareModalAccess;
