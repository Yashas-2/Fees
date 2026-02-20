import React, { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, Upload, Trash2 } from "lucide-react";
import { UserSearchAndSelectProps } from "./SharedTypes";
import { Checkbox } from "@/components/ui/checkbox";

const UserSearchAndSelect: React.FC<UserSearchAndSelectProps> = ({
  users,
  selectedUsers,
  setSelectedUsers,
  userSearchQuery,
  setUserSearchQuery,
  uploadedEmails,
  selectedEmailUsers,
  onShowUploadModal,
}) => {
  const [selectAll, setSelectAll] = useState(false);

  // ✅ Unified search (case-insensitive)
  const filteredUsers = useMemo(() => {
    const q = (userSearchQuery || "").toLowerCase().trim();
    if (!q) return users;
    return users.filter(
      (u) =>
        (u.email || "").toLowerCase().includes(q) ||
        (u.name || "").toLowerCase().includes(q) ||
        (u.role || "").toLowerCase().includes(q)
    );
  }, [users, userSearchQuery]);

  // ✅ Selected users (based on selected IDs)
  const selectedUserList = filteredUsers.filter((u) =>
    selectedUsers.includes(Number(u.id))
  );

    const availableUsers = filteredUsers.filter(
    (u) => !selectedUsers.includes(Number(u.id))
  );

  // ✅ Handle Select All (adds all visible users to selected list, but keeps them in available too)
  const handleSelectAll = (checked: boolean) => {
    setSelectAll(checked);
    if (checked) {
      const allVisibleIds = filteredUsers.map((u) => Number(u.id));
      setSelectedUsers((prev) => Array.from(new Set([...prev, ...allVisibleIds])));
    } else {
      setSelectedUsers([]);
    }
  };

  return (
    <div className="w-full">
      {/* Header Row */}
      <div className="flex justify-between items-center gap-4">
        {/* Search */}
        <div className="relative mb-4 flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Enter email, name, or role to search..."
            className="pl-10 w-full"
            value={userSearchQuery}
            onChange={(e) => setUserSearchQuery(e.target.value)}
          />
        </div>

        {/* Upload Button */}
        <div className="mb-4">
          <Button
            variant="outline"
            onClick={onShowUploadModal}
            className="flex items-center gap-2"
          >
            <Upload className="h-4 w-4" /> Bulk Email Upload
          </Button>
        </div>
      </div>

      {/* Two-column section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Available Users */}
        <div className="border rounded-xl p-3 bg-white dark:bg-gray-900 shadow-sm">
          <div className="flex justify-between items-center mb-4 mt-2">
            <h3 className="font-semibold text-gray-800 dark:text-gray-200">
              Available Users ({filteredUsers.length || 0})
            </h3>
            <div className="flex items-center">
              {filteredUsers.length > 0 && (
                <Checkbox checked={selectAll} onCheckedChange={handleSelectAll} />
              )}
              <span className="text-xs font-semibold text-blue-500">&nbsp;Select All</span>
            </div>
          </div>

          <div className="h-[calc(70vh-80px)] overflow-y-auto custom-scrollbar space-y-3">
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => {
                const isSelected = selectedUsers.includes(Number(user.id));
                return (
                  <div
                    key={user.id}
                    className="flex items-center gap-3 p-3 border rounded-lg hover:shadow-md transition-all bg-white dark:bg-gray-900 dark:border-gray-700"
                  >
                    {/* Avatar */}
                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-orange-600 to-pink-500 text-white font-semibold">
                      {user.name
                        ?.split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase()}
                    </div>

                    {/* User Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center">
                        <p
                          className="font-medium truncate text-black-800 dark:text-gray-200 max-w-[180px]"
                          title={user.name}
                        >
                          {user.name}{" "}
                          <Badge className="text-xs bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-800">
                            {user.role || "User"}
                          </Badge>
                        </p>
                      </div>
                      <p
                        className="text-sm text-black-600 dark:text-gray-400 truncate max-w-[180px]"
                        title={user.email}
                      >
                        {user.email}
                      </p>
                    </div>

                    {/* Add / Added Button */}
                    <Button
                      variant={isSelected ? "save" : "outline"}
                      size="sm"
                      disabled={isSelected}
                      onClick={() => {
                        const id = Number(user.id);
                        if (isSelected) {
                          setSelectedUsers((prev) =>
                            prev.filter((sid) => sid !== id)
                          );
                        } else {
                          setSelectedUsers((prev) => [...prev, id]);
                        }
                      }}
                    >
                      {isSelected ? (
                        <span className="text-sm font-bold">✓</span>
                      ) : (
                        <>
                          <span className="text-sm font-bold">＋</span>Add
                        </>
                      )}
                    </Button>
                  </div>
                );
              })
            ) : (
              <p className="text-sm text-gray-500 text-center h-full flex items-center justify-center">
                No available users found
              </p>
            )}
          </div>
        </div>

        {/* Selected Users */}
        <div className="border rounded-xl p-3 bg-white dark:bg-gray-900 shadow-sm">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-semibold text-gray-800 dark:text-gray-200">
              Selected Users ({selectedUserList.length || 0})
            </h3>
            {selectedUserList.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedUsers([])}
                className="text-xs text-red-500 hover:text-red-700"
              >
                Clear All
              </Button>
            )}
          </div>

          <div className="h-[calc(70vh-80px)] overflow-y-auto custom-scrollbar space-y-2">
            {selectedUserList.length > 0 ? (
              selectedUserList.map((user) => (
                <div
                  key={user.id}
                  className="flex items-center gap-3 p-3 border rounded-lg hover:shadow-md transition-all bg-white dark:bg-gray-900 dark:border-gray-700"
                >
                  {/* Avatar */}
                  <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-orange-600 to-pink-500 text-white font-semibold">
                    {user.name
                      ?.split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()}
                  </div>

                  {/* User Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center">
                      <p
                        className="font-medium truncate text-gray-800 dark:text-gray-200 max-w-[180px]"
                        title={user.name}
                      >
                        {user.name}{" "}
                        <Badge className="text-xs bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-800">
                          {user.role || "User"}
                        </Badge>
                      </p>
                    </div>
                    <p
                      className="text-sm text-black-600 dark:text-gray-400 truncate max-w-[180px]"
                      title={user.email}
                    >
                      {user.email}
                    </p>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() =>
                      setSelectedUsers((prev) =>
                        prev.filter((id) => id !== Number(user.id))
                      )
                    }
                    className="flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200 bg-red-100 text-red-700 border border-red-300 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-700 hover:dark:bg-red-800/40"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500 text-center py-6 h-full flex items-center justify-center">
                No users selected yet
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserSearchAndSelect;
