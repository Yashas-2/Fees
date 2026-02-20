// Shared TypeScript interfaces and types for ShareModal components

export interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  editData?: any;
  isShare?: boolean;
  onShareWithHierarchy?: (
    hierarchyIds?: string[],
    accessPermission?: Record<string, boolean>,
    isShare?: boolean
  ) => void;
  onShareWithOrganization?: (orgIds: string[]) => void;
  onShareWithUsers?: (
    userIds?: any,
    accessPermission?: any,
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
  innerTable?: any;
  isActionruired?: boolean;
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
  selectedUsers: any[];
  setSelectedUsers: React.Dispatch<React.SetStateAction<any[]>>;
  userSearchQuery: string;
  setUserSearchQuery: React.Dispatch<React.SetStateAction<string>>;
  uploadedEmails: string[];
  selectedEmailUsers: number[];
  onShowUploadModal: () => void;
  actionsTree ?: any[];
  activesideTab ?: string;
  activeMainTab ?: string;
  setUserActions?: React.Dispatch<React.SetStateAction<Record<string, string[]>>>;
  userActions ?: Record<string, string[]>;
  onRemoveUser?: (userId: number | string) => Promise<void>;
  isActionruired ?: boolean;
  onRemoveAllUser ?: () => Promise<void>;
  ownerEmail? : string;
  loginEmail? : string;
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
  selectedUsers?: string[];
  setSelectedUsers?: React.Dispatch<React.SetStateAction<string[]>>;
  userSearchQuery?: string;
  setUserSearchQuery?: React.Dispatch<React.SetStateAction<string>>;
  uploadedEmails?: string[];
  selectedEmailUsers?: number[];
  onShowUploadModal?: () => void;
  accessPermissions?: AccessPermissions;
  setAccessPermissions?: React.Dispatch<React.SetStateAction<AccessPermissions>>;
  onShareWithUsers?: (
    userIds: string[],
    accessPermission?: any,
    isShare?: boolean
  ) => void;
  onClose: () => void;
  isShare: boolean;
  isAccesPermission?:boolean;
  buttonText?: string;
  setUploadedEmails?  : React.Dispatch<React.SetStateAction<any[]>>;
  actionsTree ?: any[];
  activesideTab ?: string;
  setUserActions?: React.Dispatch<React.SetStateAction<Record<string, string[]>>>;
              userActions?: Record<string, string[]>;
              isActionruired ?: boolean;
              ownerEmail ?: string;
              loginEmail ?: string;
}