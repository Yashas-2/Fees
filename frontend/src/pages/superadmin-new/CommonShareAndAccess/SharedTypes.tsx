// Shared TypeScript interfaces and types for ShareModal components

export interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  editData?: any;
  isShare?: boolean;
  onShareWithHierarchy?: (
    hierarchyIds: string[],
    accessPermission: Record<string, boolean>,
    isShare?: boolean
  ) => void;
  onShareWithOrganization?: (orgIds: string[]) => void;
  onShareWithUsers?: (
    userIds: number[],
    accessPermission?: Record<string, boolean>,
    isShare?: boolean
  ) => void;
  onMakePublic?: () => void;
  isAccesPermission? : boolean;
  accessRights?: {
    canShareWithHierarchy: boolean;
    canShareWithOrganization: boolean;
    canMakePublic: boolean;
    canShareWithUsers: boolean;
  };
  buttonText?: string;
  headingText?: string;
  mockUsers ?: any;
}

export interface User {
  id: number | string;
  name: string;
  email: string;
  role: string;
  org: string | null;
}

export interface Hierarchy {
  id: string;
  name: string;
  type: 'K12' | 'Corporate' | 'University';
  users: number;
}

export interface Organization {
  id: string;
  name: string;
  type: 'k12' | 'corporate' | 'university';
  totalUsers: number;
  totalCourses: number;
  subscription: string;
  country: string;
}

export interface AccessPermissions {
  View: boolean;
  Edit: boolean;
}

export interface UserSearchAndSelectProps {
  users: User[];
  selectedUsers: number[];
  setSelectedUsers: React.Dispatch<React.SetStateAction<number[]>>;
  userSearchQuery: string;
  setUserSearchQuery: React.Dispatch<React.SetStateAction<string>>;
  uploadedEmails: string[];
  selectedEmailUsers: number[];
  onShowUploadModal: () => void;
}

export interface HierarchyTabProps {
  hierarchies: Hierarchy[];
  onShareWithHierarchy: (
    hierarchyIds: string[],
    accessPermission: Record<string, boolean>,
    isShare?: boolean
  ) => void;
  onClose: () => void;
}

export interface OrganizationTabProps {
  organizations: Organization[];
  onShareWithOrganization: (orgIds: string[]) => void;
  onClose: () => void;
}

export interface PublicTabProps {
  onMakePublic: () => void;
  onClose: () => void;
}

export interface UsersTabProps {
  users?: User[];
  selectedUsers?: number[];
  setSelectedUsers?: React.Dispatch<React.SetStateAction<number[]>>;
  userSearchQuery?: string;
  setUserSearchQuery?: React.Dispatch<React.SetStateAction<string>>;
  uploadedEmails?: string[];
  selectedEmailUsers?: number[];
  onShowUploadModal?: () => void;
  accessPermissions?: AccessPermissions;
  setAccessPermissions?: React.Dispatch<React.SetStateAction<AccessPermissions>>;
  onShareWithUsers?: (
    userIds: number[],
    accessPermission?: Record<string, boolean>,
    isShare?: boolean
  ) => void;
  onClose: () => void;
  isShare: boolean;
  isAccesPermission?:boolean;
  buttonText?: string;
  setUploadedEmails?  : React.Dispatch<React.SetStateAction<any[]>>;
}