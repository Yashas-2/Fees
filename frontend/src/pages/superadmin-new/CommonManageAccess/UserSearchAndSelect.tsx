import React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  Search,
  Upload,
  X,
  Plus,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { AlertModalTrigger } from "@/pages/CommonAlert/AlertService";
import { UserSearchAndSelectProps } from "./SharedTypes";
import { Tooltip } from "@mui/material";

// Patch: selectedUsers is now string[] (emails)
interface PatchedUserSearchAndSelectProps
  extends Omit<UserSearchAndSelectProps, "selectedUsers" | "setSelectedUsers"> {
  selectedUsers: any[];
  setSelectedUsers: React.Dispatch<React.SetStateAction<any[]>>;
  ownerEmail?: string;
  loginEmail?: string;
}

const UserSearchAndSelect: React.FC<PatchedUserSearchAndSelectProps> = ({
  users,
  selectedUsers,
  setSelectedUsers,
  userSearchQuery,
  setUserSearchQuery,
  uploadedEmails,
  selectedEmailUsers,
  onShowUploadModal,
  actionsTree,
  activesideTab,
  activeMainTab,
  userActions,
  setUserActions,
  onRemoveUser,
  isActionruired,
  onRemoveAllUser,
  ownerEmail,
  loginEmail,
}) => {
  // State to track expanded/collapsed users (by email)
  const [expandedUsers, setExpandedUsers] = React.useState<string[]>([]);
  // State to track checked actions per user: { [userId]: string[] }
  // State to track if search button was clicked
  const [searchTriggered, setSearchTriggered] = React.useState(false);
  console.log("selectedUsers", selectedUsers);
  // console.log('DEBUG UserSearchAndSelect - userActions:', userActions);\n  console.log('DEBUG UserSearchAndSelect - selectedUsers:', selectedUsers);\n  console.log('DEBUG UserSearchAndSelect - activesideTab:', activesideTab);

  // Users matching the search query (not already selected) - only show when search is triggered
  const searchedUsers =
    searchTriggered && userSearchQuery
      ? (() => {
          const query = userSearchQuery.toLowerCase().trim();
          if (query.length === 0) return [];
          // Only match COMPLETE email addresses, not partial matches
          const foundUser = users.find(
            (user) => user.email?.toLowerCase() === query
          );
          // If user found and not already selected, return as array
          if (
            foundUser &&
            typeof foundUser.email === "string" &&
            !selectedUsers
              .map((e) => e.toLowerCase())
              .includes(foundUser.email.toLowerCase())
          ) {
            return [foundUser];
          }
          // If not found and not already selected, allow adding as unknown
          if (
            !foundUser &&
            !selectedUsers.map((e) => e.toLowerCase()).includes(query)
          ) {
            return [
              {
                email: query,
                name: query,
                role: "Not Registered",
                org: "",
                id: undefined,
                unknown: true,
              },
            ];
          }
          return [];
        })()
      : [];

  // Selected user objects (from selectedUsers emails)
  const selectedUserObjects = selectedUsers
    .map((email) => {
      if (typeof email !== "string") return null;
      const user = users.find(
        (u) =>
          typeof u.email === "string" &&
          u.email.toLowerCase() === email.toLowerCase()
      );
      if (user) return user;
      // If not found, treat as unknown
      return {
        email,
        name: "Not Available",
        role: "Not Registered",
        org: "",
        id: undefined,
        unknown: true,
      };
    })
    .filter(Boolean);

  // Recursively find actions array for activesideTab in a deeply nested actionsTree
  function findActionsInTree(tree: any, tab: string): string[] {
    if (Array.isArray(tree)) {
      for (const item of tree) {
        const found = findActionsInTree(item, tab);
        if (found.length > 0) return found;
      }
    } else if (typeof tree === "object" && tree !== null) {
      for (const key of Object.keys(tree)) {
        if (key === tab && Array.isArray(tree[key])) {
          // If the value is an array of strings, return it
          if (tree[key].length > 0 && typeof tree[key][0] === "string") {
            return tree[key];
          }
          // If the value is an array of objects, keep searching
          return findActionsInTree(tree[key], tab);
        } else {
          const found = findActionsInTree(tree[key], tab);
          if (found.length > 0) return found;
        }
      }
    }
    return [];
  }

  // Function to get all available actions from the tree (for super admin mode)
  function getAllActionsFromTree(tree: any): string[] {
    const allActions = new Set<string>();

    function extractActions(node: any) {
      if (Array.isArray(node)) {
        node.forEach((item) => extractActions(item));
      } else if (typeof node === "object" && node !== null) {
        Object.values(node).forEach((value) => {
          if (
            Array.isArray(value) &&
            value.length > 0 &&
            typeof value[0] === "string"
          ) {
            // This is a leaf array of action strings
            value.forEach((action) => allActions.add(action));
          } else {
            extractActions(value);
          }
        });
      }
    }

    extractActions(tree);
    return Array.from(allActions);
  }

  let actionsForTab: string[] = [];
  if (actionsTree && activesideTab) {
    // Check if activesideTab is NOT "branch-element" - then show all actions

    // Normal case - find specific actions for the tab
    actionsForTab = findActionsInTree(actionsTree, activesideTab);
    // console.log("🎯 Branch-element mode - specific actions:", actionsForTab);
  }

  return (
    <div className="p-3 pt-0 ">
      <div className="flex justify-between items-center gap-4">
        {/* Search */}
        <div className="relative mt-0 mb-4 flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Enter email address or name to search..."
            className="pl-10 w-full"
            value={userSearchQuery}
            onChange={(e) => {
              setUserSearchQuery(e.target.value);
              // Reset search results when query changes
              setSearchTriggered(false);
            }}
            onKeyPress={(e) => {
              // Allow search on Enter key press
              if (e.key === "Enter" && userSearchQuery.trim()) {
                setSearchTriggered(true);
              }
            }}
          />
        </div>

        {/* Search and Upload Buttons */}
        <div className="mt-1 mb-4 flex gap-2">
          <Button
            variant="default"
            onClick={() => {
              if (userSearchQuery.trim()) {
                setSearchTriggered(true);
              }
            }}
            disabled={!userSearchQuery.trim()}
            className="flex items-center gap-2"
          >
            <Search className="h-4 w-4" />
            Search
          </Button>
          <Button
            variant="outline"
            onClick={onShowUploadModal}
            className="flex items-center gap-2"
          >
            <Upload className="h-4 w-4" />
            Bulk Upload
          </Button>
        </div>
      </div>

      {/* Searched users (top) */}
      {searchedUsers.length > 0 && (
        <div className="mb-2">
          <Label className="text-sm font-medium ">
            Search Results ({searchedUsers.length})
          </Label>
          <div className="mt-2 flex flex-col gap-2">
            {searchedUsers.map((user) => (
              <div
                key={user.email}
                className="flex items-center space-x-3 p-3 border rounded-lg "
              >
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-orange-600 to-pink-500 text-white font-semibold">
                  {user.name
                    ?.split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()}
                </div>
                <div className="flex-1">
                  <Label className="font-medium cursor-pointer">
                    {user.name}&nbsp;
                    <Badge variant="outline" className="text-xs">
                      {user.role}
                    </Badge>
                  </Label>
                  <div className="text-sm text-black-600">{user.email}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-500">{user.org}</span>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    const email = user.email.toLowerCase();
                    
                    // Check if user is owner or logged-in user
                    if (email === ownerEmail?.toLowerCase().trim() || email === loginEmail?.toLowerCase().trim()) {
                      
                      AlertModalTrigger(
                        "warning",
                        "You can't add the creator or yourself to the access list. Please remove them and update again."
                      );
                      return;
                    }
                    
                    setSelectedUsers((prev) => {
                      const updated = [...prev, email];
                      return updated;
                    });
                    setUserActions((prev) => {
                      let defaultActions: string[] = [];
                      if (actionsForTab.includes("view")) {
                        defaultActions = ["view"];
                      } else if (actionsForTab.length > 0) {
                        defaultActions = [actionsForTab[0]];
                      }
                      const updated = { ...prev, [email]: defaultActions };
                      return updated;
                    });
                  }}
                  className="text-green-600 hover:bg-green-900"
                  title="Add user"
                >
                  <Plus className="h-5 w-5" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Selected users (below) */}
      {selectedUserObjects.length > 0 && (
        <div className="mb-4">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium ">
              Selected Users ({selectedUserObjects.length})
            </Label>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                onRemoveAllUser();
                setExpandedUsers([]);
                setUserActions({});
              }}
            >
              Clear All
            </Button>
          </div>
          <div
            className="mt-2 flex flex-col gap-2 max-h-[calc(100vh-260px)]
 p-2 overflow-y-auto"
          >
            {selectedUserObjects.map((user) => {
              const email =
                typeof user.email === "string"
                  ? user.email
                  : String(user.email);
              const isExpanded = expandedUsers.includes(email);
              const checkedActions = userActions[email] || [];
              return (
                <div key={email} className="border rounded-lg">
                  <div
                    className={`flex items-center space-x-3 p-3 ${isActionruired ? "cursor-pointer" : ""}`}
                    onClick={
                      isActionruired
                        ? () => {
                            setExpandedUsers((prev) =>
                              prev.includes(email)
                                ? prev.filter((em) => em !== email)
                                : [...prev, email]
                            );
                          }
                        : undefined
                    }
                  >
                    {isActionruired && (
                      <span>
                        {isExpanded ? (
                          <Tooltip title="Collapse Permissions" arrow>
                            <ChevronDown className="h-5 w-5" />
                          </Tooltip>
                        ) : (
                          <Tooltip title="Expand Permissions" arrow>
                            <ChevronRight className="h-5 w-5" />
                          </Tooltip>
                        )}
                      </span>
                    )}
                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-orange-600 to-pink-500 text-white font-semibold">
                      {typeof user.name === "string"
                        ? user.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .slice(0, 2)
                            .toUpperCase()
                        : "?"}
                    </div>
                    <div className="flex-1">
                      <Label className="font-medium cursor-pointer">
                        {user.name}&nbsp;
                        <Badge variant="outline" className="text-xs">
                          {user.role}
                        </Badge>
                      </Label>
                      <div className="text-sm text-black-600">{email}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-gray-500">
                          {user.org}
                        </span>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={async (e) => {
                        e.stopPropagation();
                        // Call API to remove user access
                        if (onRemoveUser && email) {
                          await onRemoveUser(email);
                        }
                        // Update local state
                        setSelectedUsers((prev) =>
                          prev.filter(
                            (em) => typeof em === "string" && em !== email
                          )
                        );
                        setExpandedUsers((prev) =>
                          prev.filter(
                            (em) => typeof em === "string" && em !== email
                          )
                        );
                        setUserActions((prev) => {
                          const copy = { ...prev };
                          delete copy[email];
                          return copy;
                        });
                      }}
                      className="text-red-600 hover:bg-red-900"
                      title="Remove user"
                    >
                      <X className="h-5 w-5" />
                    </Button>
                  </div>
                  {/* Permission tree (actions) */}
                  {isActionruired && isExpanded && actionsForTab.length > 0 && (
                    <div className="p-3 border-t bg-gray-50">
                      <div className="flex items-center mb-3">
                        <input
                          type="checkbox"
                          className="mr-2"
                          checked={
                            checkedActions.length === actionsForTab.length
                          }
                          ref={(el) => {
                            if (el) {
                              el.indeterminate =
                                checkedActions.length > 0 &&
                                checkedActions.length < actionsForTab.length;
                            }
                          }}
                          onChange={(e) => {
                            setUserActions((prev) => ({
                              ...prev,
                              [email]: e.target.checked
                                ? [...actionsForTab]
                                : [],
                            }));
                          }}
                        />
                        <Label className="text-xs font-semibold block">
                          All Permissions
                        </Label>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        {actionsForTab.map((action) => (
                          <label
                            key={action}
                            className="flex items-center gap-2 text-sm"
                          >
                            <input
                              type="checkbox"
                              checked={
                                action === "view"
                                  ? true
                                  : checkedActions.includes(action)
                              }
                              disabled={action === "view"}
                              onChange={
                                action === "view"
                                  ? undefined
                                  : (e) => {
                                      setUserActions((prev) => {
                                        const prevActions = prev[email] || [];
                                        let nextActions;
                                        if (e.target.checked) {
                                          nextActions = [
                                            ...prevActions,
                                            action,
                                          ];
                                        } else {
                                          nextActions = prevActions.filter(
                                            (a) => a !== action
                                          );
                                        }
                                        return {
                                          ...prev,
                                          [email]: nextActions,
                                        };
                                      });
                                    }
                              }
                            />
                            {action}
                          </label>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Display users found from uploaded emails */}
      {uploadedEmails.length > 0 && (
        <div className="mb-4">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium text-gray-700">
              {uploadedEmails.length} emails imported
            </Label>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                // This would need to be handled by parent component
                // as we don't have access to setUploadedEmails here
              }}
              className="text-xs text-red-500 hover:text-red-700"
            >
              Clear All
            </Button>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {uploadedEmails.map((email, index) => {
              const user = users.find(
                (u) => u.email.toLowerCase() === email.toLowerCase()
              );
              return (
                <Badge
                  key={index}
                  variant={user ? "default" : "outline"}
                  className={
                    user
                      ? "bg-green-100 text-green-800 border-green-200"
                      : "bg-yellow-50 text-yellow-800 border-yellow-200"
                  }
                >
                  {email} {user ? "✓" : "?"}
                </Badge>
              );
            })}
          </div>
        </div>
      )}

      {/* If no searched or selected users, show prompt */}
      {searchedUsers.length === 0 &&
        selectedUserObjects.length === 0 &&
        uploadedEmails.length === 0 && (
          <div className="p-4 text-center border border-dashed rounded-lg">
            {searchTriggered && userSearchQuery ? (
              <>
                <p className="text-gray-500">
                  No users found for "{userSearchQuery}"
                </p>
                <p className="text-sm text-gray-400 mt-1">
                  Try a different search term
                </p>
              </>
            ) : userSearchQuery && !searchTriggered ? (
              <>
                <p className="text-gray-500">Click "Search" to find users</p>
                <p className="text-sm text-gray-400 mt-1">
                  Or press Enter to search
                </p>
              </>
            ) : (
              <p className="text-gray-500">
                Enter an email address or name to search for users
              </p>
            )}
          </div>
        )}
    </div>
  );
};

export default UserSearchAndSelect;
