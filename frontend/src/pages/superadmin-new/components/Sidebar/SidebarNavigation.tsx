/**
 * SidebarNavigation Component
 * Purpose: Handles the sidebar navigation with responsive design and collapsible functionality
 */

import React, { useState, useEffect, useMemo } from "react";
import { useAuth } from "@/contexts/AuthContext";
import {
  Shield,
  Target,
  Lock,
  FileText,
  FileCheck,
  TrendingUp,
  Package,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Crown,
  Users,
  BookOpen,
  MessageCircleQuestion,
  Award,
  Play,
  BarChart,
  GraduationCap,
  Settings,
  User,
  Home,
  Building,
  BarChart3,
  ShoppingCart,
  Share2,
  CreditCard,
  ShieldCheck,
  Layers,
  Calculator,
  Scale,
  Sparkles,
  Menu,
  X,
  TreePine,
  Network,
  Trophy,
  Star,
  Activity,
  Calendar,
  Bell,
  Link2,
  Palette,
  Key,
  Link,
  Database,
  MessageSquare,
  BarChart2,
  CheckSquare,
  UserCheck,
  CalendarDays,
  Users2,
  Bot,
  Building2,
  Layout,
  Printer,
  Zap,
  Globe,
  Code,
  HelpCircle,
  DollarSign,
  FileBarChart,
  UserPlus,
  Send,
  Share,
  Monitor,
  Workflow,
  GitBranch,
  Ticket,
  Download,
  Briefcase,
  Search,
  Receipt,
  Percent,
  AlertTriangle,
  Banknote,
  RefreshCw,
  File,
  Video,
  ListChecks,
  Info,
  Folders,
  Clock,
  History as HistoryIcon,
  Heart,
  MapPin,
  Gauge,
  Mic,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./SidebarNavigation.css";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";



interface NavigationItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  hasSubmenu?: boolean;
  hasDropdown?: boolean;
  isExternalLink?: boolean;
  externalUrl?: string;
  submenu?: {
    id: string;
    label: string;
    icon: React.ReactNode;
    actions?: any[];
  }[];
}

interface SidebarNavigationProps {
  activeComponent: string;
  onComponentChange: (componentId: string) => void;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (open: boolean) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
  actions: Record<string, string[]>;
  userData?: any;
}

export const navigationItems: NavigationItem[] = [
  {
    id: "overview",
    label: "Overview",
    icon: <Home className="h-4 w-4" />,
  },
  {
    id: "influencer-management",
    label: "Influencer Management",
    icon: <Star className="h-4 w-4" />,
    hasSubmenu: true,
    submenu: [
      {
        id: "profile-management",
        label: "Profile Management",
        icon: <Users className="h-4 w-4" />,
      },
      {
        id: "campaign-management",
        label: "Campaign Management",
        icon: <Target className="h-4 w-4" />,
      },
      {
        id: "my-campaigns",
        label: "My Campaigns",
        icon: <Star className="h-4 w-4" />,
      },
      {
        id: "analytics-reports",
        label: "Analytics & Reports",
        icon: <BarChart3 className="h-4 w-4" />,
      },
      {
        id: "payment-management",
        label: "Payment Management",
        icon: <CreditCard className="h-4 w-4" />,
      },
    ],
  },


  {
    id: "feedback-management",
    label: "Feedback Management",
    icon: <MessageCircleQuestion className="h-4 w-4" />,
    hasSubmenu: true,
    submenu: [
      {
        id: "question-forms",
        label: "Forms",
        icon: <FileText className="h-4 w-4" />,
      },
      {
        id: "form-responses",
        label: "Responses",
        icon: <FileCheck className="h-4 w-4" />,
      },
      {
        id: "form-analytics",
        label: "Analytics",
        icon: <BarChart3 className="h-4 w-4" />,
      },
      {
        id: "form-templates",
        label: "Templates",
        icon: <Layout className="h-4 w-4" />,
      },
    ],
  },

 







];

const SidebarNavigation: React.FC<SidebarNavigationProps> = ({
  activeComponent,
  onComponentChange,
  isSidebarOpen,
  setIsSidebarOpen,
  isCollapsed,
  setIsCollapsed,
  actions,
  userData,
}) => {
  // console.log("Sidebar actions:", actions);


  const allowedSubIds = useMemo(() => {
    const result = new Set<string>();


    // ⭐ Super Admin = all access
    if (userData?.UserType === "Super Admin") {
      navigationItems.forEach((item) => {
        result.add(item.id);
        item.submenu?.forEach((sub) => result.add(sub.id));
      });


      return result; // 👈 Important: return early
    }

    // ⭐ Extract submenus from permission tree
    const traverse = (item: any) => {
      if (Array.isArray(item)) {
        item.forEach((child) => traverse(child));
      } else if (item && typeof item === "object") {
        Object.entries(item).forEach(([key, val]) => {
          // If value is list of actions → key is submenu
          if (Array.isArray(val) && typeof val[0] === "string") {
            result.add(key);
          } else {
            traverse(val);
          }
        });
      }
    };



    traverse(actions);


    return result;
  }, [actions, userData, navigationItems]);

  const canView = (subId: string) => {
    const alwaysVisible = new Set<string>([
      "user-learning-control",
      // "learning-management-test",
      // "learning-management-sessions",
      // "learning-management-testseries",
      // "learning-management-courses",
      // "learning-management-batches",
      // "learning-management-programs",
      "app-info",
      "version-build-information",
      "organization-managemen",
      "my-activitie",
    ]);

    if (alwaysVisible.has(subId)) return true;

    // Only allow exact submenu ids that appear in permission actions.
    return allowedSubIds.has(subId);
  };

  const hasVisibleSubmenu = (item: NavigationItem) => {
    if (!item.submenu) {
      return canView(item.id);
    }
    return item.submenu.some((sub) => canView(sub.id));
  };


  // const { logout } = useAuth();
  const navigate = useNavigate();
  const [expandedMenu, setExpandedMenu] = useState<string>(() => {
    if (typeof window !== "undefined") {
      const savedExpandedMenu = localStorage.getItem(
        "superadmin_expanded_menu"
      );
      return savedExpandedMenu || "";
    }
    return "";
  });

  // Persist last expanded menu to localStorage when it changes
  useEffect(() => {
    localStorage.setItem("superadmin_expanded_menu", expandedMenu);
  }, [expandedMenu]);

  // Handle window resize for responsive behavior
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsSidebarOpen(false); // Close mobile sidebar on desktop
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [setIsSidebarOpen]);

  // Close mobile sidebar on navigation
  useEffect(() => {
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  }, [activeComponent]);

  // Auto-expand menu containing active component
  useEffect(() => {
    const findParentMenu = (
      items: NavigationItem[],
      targetId: string
    ): string | null => {
      for (const item of items) {
        if (item.submenu?.some((subItem) => subItem.id === targetId)) {
          return item.id;
        }
      }
      return null;
    };

    const parentMenuId = findParentMenu(navigationItems, activeComponent);
    if (parentMenuId) {
      setExpandedMenu(parentMenuId);
    }
  }, [activeComponent]);

  // navigationItems is now exported at module level

  const toggleMenu = (menuId: string) => {
    setExpandedMenu(expandedMenu === menuId ? "" : menuId);
  };

  const handleLogout = () => {
    // Navigate to SignOut component which clears localStorage and redirects to "/"
    navigate("/signout");
  };

  // State for logo loading error
  const [logoError, setLogoError] = useState(false);

  // Get user's first letter for avatar fallback
  const getUserInitial = () => {
    if (userData?.UserType) {
      return userData.UserType.charAt(0).toUpperCase();
    }
    if (userData?.user_email) {
      return userData.user_email.charAt(0).toUpperCase();
    }
    return "U";
  };



  return (
    <>
      {/* Sidebar */}
      <div
        className={`sidebar ${isSidebarOpen ? "sidebar-open" : ""} ${isCollapsed ? "sidebar-collapsed" : ""}`}
      >
        {/* Header - Profile Section */}
        <div className="sidebar-header">
          <div className="sidebar-header-content">
            <div className="sidebar-avatar">
              {!logoError ? (
                <img
                  src="/logo.png"
                  alt="Logo"
                  className="w-full h-full object-contain rounded-lg"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-blue-600 text-white font-bold text-lg rounded-lg">
                  {getUserInitial()}
                </div>
              )}
            </div>

            <div className="sidebar-profile">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <h2 className="sidebar-profile-name">
                      {userData?.UserType || "General"}
                    </h2>
                  </TooltipTrigger>
                  <TooltipContent side="bottom">
                    <p>{userData?.UserType}</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <p className="sidebar-profile-role">
                      {userData?.user_email || "user"}
                    </p>
                  </TooltipTrigger>
                  <TooltipContent side="top">
                    <p>{userData?.user_email}</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </div>
          <div className="sidebar-header-actions">
            {/* Desktop Collapse Toggle */}
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="sidebar-collapse-btn"
              title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
            >
              <ChevronLeft
                className={`w-5 h-5 transition-transform duration-300 ${isCollapsed ? "rotate-180" : ""
                  }`}
              />
            </button>

            {/* Mobile Close Button */}
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="sidebar-close-btn"
              title="Close Menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation - Scrollable Content */}
        <div className="sidebar-content">
          <nav className="sidebar-nav overflow-x-auto">
            {navigationItems
              .filter((item) => hasVisibleSubmenu(item))
              .map((item) => (
                <div key={item.id} className="nav-item-container">
                  <button
                    onClick={() => {
                      // Handle external links (like Alumni Connect)
                      if (item.isExternalLink && item.externalUrl) {
                        navigate(item.externalUrl);
                        // Close sidebar on mobile after navigation
                        if (window.innerWidth < 1024) {
                          setIsSidebarOpen(false);
                        }
                      } else if (item.hasSubmenu && !isCollapsed) {
                        toggleMenu(item.id);
                      } else {
                        onComponentChange(item.id);
                        // Close sidebar on mobile after navigation
                        if (window.innerWidth < 1024) {
                          setIsSidebarOpen(false);
                        }
                      }
                    }}
                    className={`nav-item ${activeComponent === item.id ? "nav-item-active" : ""
                      } ${isCollapsed ? "nav-item-collapsed" : ""}`}
                    title={isCollapsed ? item.label : undefined}
                  >
                    <div
                      className={`nav-item-content ${isCollapsed ? "nav-item-content-collapsed" : ""
                        }`}
                    >
                      {item.icon}
                      {!isCollapsed && (
                        <span className="nav-item-label">{item.label}</span>
                      )}
                    </div>
                    {!isCollapsed && item.hasSubmenu && (
                      <ChevronRight
                        className={`nav-item-chevron transition-transform duration-200 ${expandedMenu === item.id ? "rotate-90" : ""
                          }`}
                      />
                    )}
                  </button>

                  {/* Submenu items */}
                  {item.submenu && expandedMenu === item.id && !isCollapsed && (
                    <div className="nav-submenu">
                      {item.submenu
                        ?.filter((sub) => canView(sub.id)) // 👈 only render if `${id}.view` exists
                        .map((subItem) => (
                          <button
                            key={subItem.id}
                            onClick={() => {
                              onComponentChange(subItem.id);
                              // Close sidebar on mobile after navigation
                              if (window.innerWidth < 1024) {
                                setIsSidebarOpen(false);
                              }
                            }}
                            className={`nav-subitem ${activeComponent === subItem.id ? "nav-subitem-active" : ""}`}
                          >
                            {subItem.icon}
                            <span className="nav-subitem-label">
                              {subItem.label}
                            </span>
                          </button>
                        ))}
                    </div>
                  )}
                </div>
              ))}
          </nav>
        </div>

        {/* Separator */}
        <div className="sidebar-separator"></div>

        {/* Logout Section - Fixed at bottom */}
        <div className="sidebar-footer">
          <button
            onClick={handleLogout}
            className="sidebar-logout-btn"
            title="Logout"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
            {!isCollapsed && <span>Logout</span>}
          </button>
        </div>
      </div>
    </>
  );
};

export default SidebarNavigation;
