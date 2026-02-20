import React, { useState, useEffect } from 'react';
import './AccessShareDialog.css';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
}

interface AccessLevel {
  userId: string;
  userName: string;
  userEmail: string;
  permission: 'view' | 'edit' | 'owner';
  assignedAt: string;
}

interface AccessShareDialogProps {
  isOpen: boolean;
  onClose: () => void;
  itemName: string;
  itemType: string;
  currentAccess: AccessLevel[];
  onSaveAccess: (accessLevels: AccessLevel[]) => void;
  availableUsers: User[];
}

const AccessShareDialog: React.FC<AccessShareDialogProps> = ({
  isOpen,
  onClose,
  itemName,
  itemType,
  currentAccess,
  onSaveAccess,
  availableUsers,
}) => {
  const [accessLevels, setAccessLevels] = useState<AccessLevel[]>(currentAccess);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('all');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setAccessLevels(currentAccess);
  }, [currentAccess]);

  const filteredUsers = availableUsers.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = selectedRole === 'all' || user.role === selectedRole;
    const notAlreadyAdded = !accessLevels.find((access) => access.userId === user.id);
    return matchesSearch && matchesRole && notAlreadyAdded;
  });

  const addUserAccess = (user: User, permission: 'view' | 'edit' | 'owner') => {
    const newAccess: AccessLevel = {
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      permission,
      assignedAt: new Date().toISOString(),
    };
    setAccessLevels([...accessLevels, newAccess]);
  };

  const updatePermission = (userId: string, permission: 'view' | 'edit' | 'owner') => {
    setAccessLevels(
      accessLevels.map((access) => (access.userId === userId ? { ...access, permission } : access)),
    );
  };

  const removeAccess = (userId: string) => {
    setAccessLevels(accessLevels.filter((access) => access.userId !== userId));
  };

  const handleSave = async () => {
    setIsLoading(true);
    try {
      await onSaveAccess(accessLevels);
      onClose();
    } catch (error) {
      console.error('Failed to save access levels:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="access-share-dialog-overlay">
      <div className="access-share-dialog">
        <div className="dialog-header">
          <h2>
            Share {itemType}: {itemName}
          </h2>
          <button className="close-btn" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="dialog-content">
          {/* Current Access Section */}
          <div className="current-access-section">
            <h3>Current Access ({accessLevels.length})</h3>
            {accessLevels.length === 0 ? (
              <p className="no-access">No users have access to this {itemType.toLowerCase()}</p>
            ) : (
              <div className="access-list">
                {accessLevels.map((access) => (
                  <div key={access.userId} className="access-item">
                    <div className="user-info">
                      <div className="user-avatar">{access.userName.charAt(0).toUpperCase()}</div>
                      <div className="user-details">
                        <span className="user-name">{access.userName}</span>
                        <span className="user-email">{access.userEmail}</span>
                      </div>
                    </div>
                    <div className="permission-controls">
                      <select
                        value={access.permission}
                        onChange={(e) => updatePermission(access.userId, e.target.value as any)}
                        className="permission-select"
                      >
                        <option value="view">View Only</option>
                        <option value="edit">Can Edit</option>
                        <option value="owner">Owner</option>
                      </select>
                      <button className="remove-btn" onClick={() => removeAccess(access.userId)}>
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Add Users Section */}
          <div className="add-users-section">
            <h3>Add Users</h3>
            <div className="search-filters">
              <input
                type="text"
                placeholder="Search users by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="role-filter"
              >
                <option value="all">All Roles</option>
                <option value="super_admin">Super Admin</option>
                <option value="org_admin">Org Admin</option>
                <option value="dept_head">Dept Head</option>
                <option value="teacher">Teacher</option>
                <option value="student">Student</option>
              </select>
            </div>

            <div className="users-list">
              {filteredUsers.length === 0 ? (
                <p className="no-users">No users found matching your criteria</p>
              ) : (
                filteredUsers.map((user) => (
                  <div key={user.id} className="user-item">
                    <div className="user-info">
                      <div className="user-avatar">{user.name.charAt(0).toUpperCase()}</div>
                      <div className="user-details">
                        <span className="user-name">{user.name}</span>
                        <span className="user-email">{user.email}</span>
                        <span className="user-role">{user.role}</span>
                      </div>
                    </div>
                    <div className="add-controls">
                      <button className="add-btn view" onClick={() => addUserAccess(user, 'view')}>
                        View
                      </button>
                      <button className="add-btn edit" onClick={() => addUserAccess(user, 'edit')}>
                        Edit
                      </button>
                      <button
                        className="add-btn owner"
                        onClick={() => addUserAccess(user, 'owner')}
                      >
                        Owner
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="dialog-footer">
          <button className="cancel-btn" onClick={onClose}>
            Cancel
          </button>
          <button className="save-btn" onClick={handleSave} disabled={isLoading}>
            {isLoading ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AccessShareDialog;
