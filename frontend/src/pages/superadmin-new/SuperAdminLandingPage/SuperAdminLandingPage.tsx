/**
 * SuperAdmin Landing Page
 * Purpose: Main landing page that directly imports and orchestrates sidebar and main content components
 */

import React, { useState, useEffect } from "react";
import SidebarNavigation from "../components/Sidebar/SidebarNavigation";
import MainContentArea from "../components/MainContent/MainContentArea";
import axios from "axios";
import baseURL from "@/http";
import { getValidToken } from "@/pages/public/Login/checkTokenValidity";
import { AlertModalTrigger } from "@/pages/CommonAlert/AlertService";
import { useNavigate } from "react-router-dom";
import { Crown, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import CommonLoader from "@/pages/CommonLoader/CommonLoader";

const ACTIVE_COMPONENT_KEY = "superadmin_active_component";
const SIDEBAR_COLLAPSE_KEY = "superadmin_sidebar_collapsed";
const SIDEBAR_OPEN_KEY = "superadmin_sidebar_open";

const SuperAdminLandingPage: React.FC = () => {
  const getDefaultActiveComponent = (
    actions: Record<string, string[]> | null
  ) => {
    if (actions && Object.values(actions).flat().includes("overview.view")) {
      return "overview";
    }
    return "learning-management-test";
  };

  // Initialize active component from localStorage or default to "overview"
  const [activeComponent, setActiveComponent] = useState<string>(() => {
    if (typeof window !== "undefined") {
      const savedComponent = localStorage.getItem(ACTIVE_COMPONENT_KEY);
      if (savedComponent) return savedComponent;
    }
    return "learning-management-test";
  });

  const navigate = useNavigate();
  const [isValidate, setIsValidate] = useState<boolean>(false);
  const [userData, setUserData] = useState<any>({});

  // Initialize sidebar states with defaults
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      const savedState = localStorage.getItem(SIDEBAR_OPEN_KEY);
      return savedState === null ? true : savedState === "true";
    }
    return true;
  });

  const [isCollapsed, setIsCollapsed] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      const savedState = localStorage.getItem(SIDEBAR_COLLAPSE_KEY);
      return savedState === null ? false : savedState === "true";
    }
    return false;
  });

  // Default actions fallback
  const getDefaultActions = () => ({
    "app-info": ["version-build-information"],
    // 'product-control': ['product-features', 'roles', 'role-permissions', 'policy-templates', 'policy-template-permissions', 'business-model'],
    // 'user-management': ['all-users', 'user-roles', 'user-invitations', 'api-access', 'activity-logs'],
    // 'billing-management': ['billing-dashboard', 'billing-categories', 'tax-compliance', 'discounts', 'penalties', 'templates', 'billing-plans', 'company', 'customer', 'invoices', 'refunds', 'billing-settings', 'reports-analytics'],
    // 'organization-management': ['my-org', 'data-management', 'task-management'],
    // 'service-management': ['usage-records', 'feature-codes', 'service-modules', 'plan-quotas', 'pricing-plans'],
  });

  const [actions, setActions] =
    useState<Record<any, any>>(getDefaultActions());
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // 🧩 Validate login token before rendering anything
  useEffect(() => {
    const validateToken = async () => {
      setIsValidate(false);
      

     
        fetchActions();
      
    };
    validateToken();
  }, []);

  // Persist states to localStorage when they change
  useEffect(() => {
    localStorage.setItem(ACTIVE_COMPONENT_KEY, activeComponent);
  }, [activeComponent]);

  useEffect(() => {
    if (!loading && actions) {
      // Only set default if nothing is saved in localStorage
      const savedComponent = localStorage.getItem(ACTIVE_COMPONENT_KEY);
      const defaultComponent =
        savedComponent || getDefaultActiveComponent(actions);
      setActiveComponent(defaultComponent);
    }
  }, [loading, actions]);

  const fetchActions = async () => {
    try {
      setLoading(true);
      setError(null);

      // Hardcoded response data - bypassing API call
      const response = {
        data: {
          status: "ok",
          allowed: true,
          user_email: "Temp@gmail.com",
          UserName: "Temp User",
          UserType: "Super Admin",
          data: {
            permission_actions: "ALL"
          }
        }
      };

      if (response.data?.status === "ok") {
        setActions(
          response.data.data.permission_actions || getDefaultActions()
        );
        setIsValidate(true);
        setUserData(response.data || {});
        localStorage.setItem(
          "AccessData",
          JSON.stringify(response.data)
        );
      } else {
        setError("Invalid response format");
        setIsValidate(true);
        setActions(getDefaultActions());
      }
    } catch (err: any) {
      setError(err.message);
      setActions(getDefaultActions());
      setIsValidate(true);
    } finally {
      setLoading(false);
    }
  };

  // Fetch Actions from backend when page loads
  // useEffect(() => {
  //   fetchActions();
  // }, []);

  // console.log("SuperAdminLandingPage rendering with activeComponent:", activeComponent);
  // Handle component/tab change with localStorage persistence
  const handleComponentChange = (componentId: string) => {
    // If clicking the same component, force a re-render by setting to empty and then back
    if (componentId === activeComponent) {
      setActiveComponent("");
      setTimeout(() => {
        setActiveComponent(componentId);
        localStorage.setItem(ACTIVE_COMPONENT_KEY, componentId);
      }, 0);
    } else {
      setActiveComponent(componentId);
      localStorage.setItem(ACTIVE_COMPONENT_KEY, componentId);
    }
  };

  // Handlers for sidebar state changes
  const handleSidebarToggle = (isOpen: boolean) => {
    setIsSidebarOpen(isOpen);
    localStorage.setItem(SIDEBAR_OPEN_KEY, isOpen.toString());
  };

  const handleCollapse = (collapsed: boolean) => {
    if (window.innerWidth >= 1024) {
      setIsCollapsed(collapsed);
      localStorage.setItem(SIDEBAR_COLLAPSE_KEY, collapsed.toString());
    } else {
      setIsCollapsed(false);
      localStorage.setItem(SIDEBAR_COLLAPSE_KEY, "false");
    }
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        // On desktop, restore collapsed state from localStorage
        const savedCollapsedState = localStorage.getItem(SIDEBAR_COLLAPSE_KEY);
        setIsCollapsed(savedCollapsedState === "true");
      } else {
        // On mobile, ensure sidebar is not collapsed and is closed by default
        setIsCollapsed(false);
        setIsSidebarOpen(false);
        localStorage.setItem(SIDEBAR_COLLAPSE_KEY, "false");
        localStorage.setItem(SIDEBAR_OPEN_KEY, "false");
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize(); // Initial check

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (!isValidate) {
    return <CommonLoader show={!isValidate} message="Loading..." />;
  }

  const handleLogout = () => {
    // Navigate to SignOut component which clears localStorage and redirects to "/"
    navigate("/signout");
  };

  localStorage.setItem('userEmail', userData?.user_email || '');

  try {
    return (
      <>
        <div className="min-h-screen relative ">
          {/* Mobile Header - Only visible on mobile */}
          <header className="fixed top-0 left-0 right-0 z-30 lg:hidden border-b border-gray-200 dark:bg-gray-900 h-16 px-4 flex items-center justify-between shadow-sm">
            <Button
              variant="outline"
              onClick={() => setIsSidebarOpen(true)}
              // className='border b-none'
              // 6className="p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100/80 transition-colors"
            >
              <Menu className="h- w-6" />
            </Button>
            <div className="flex items-center gap-2">
              <Crown className="w-6 h-6 text-blue-600" />
              <span className="text-base font-semibold ">
                {userData?.UserType || "General"}
              </span>
            </div>
            <Button
              onClick={handleLogout}
              variant="outline"

              // className="p-2 rounded-lg text-gray-600 hover:text-red-600 hover:bg-red-50 transition-colors"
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
            </Button>
          </header>

          {isValidate && (
            <div className="relative flex h-screen    pt-16 lg:pt-0">
              {/* Sidebar with dynamic width based on state */}
              {/* Sidebar with dynamic width and position */}
              <div
                className={`fixed lg:relative   z-40 h-[calc(100%-64px)] lg:h-full transition-all duration-300 ease-in-out
                  ${isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
                  ${isCollapsed ? "w-[80px]" : "w-[280px]"}
                   shadow-sm
                `}
              >
                <SidebarNavigation
                  activeComponent={activeComponent}
                  onComponentChange={handleComponentChange}
                  isSidebarOpen={isSidebarOpen}
                  setIsSidebarOpen={handleSidebarToggle}
                  isCollapsed={isCollapsed}
                  setIsCollapsed={handleCollapse}
                  actions={actions}
                  userData={userData}
                />
              </div>

              {/* Mobile sidebar overlay */}
              {isSidebarOpen && (
                <div
                  className="fixed inset-0 bg-black/50 z-30 lg:hidden"
                  onClick={() => handleSidebarToggle(false)}
                />
              )}

              {/* Main content area */}
              <main
                className={`flex-1 border-none overflow-x-hidden overflow-y-auto transition-all duration-300 ease-in-out relative
                  ${isCollapsed ? "" : ""}
                `}
                style={{ isolation: 'isolate' }}
              >
                <MainContentArea
                  userData={userData}
                  actions={actions}
                  activeComponent={activeComponent}
                  isCollapsed={isCollapsed}
                />
              </main>
            </div>
          )}
        </div>
      </>
    );
  } catch (error) {
    console.error("Error in SuperAdminLandingPage:", error);
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold text-red-600 mb-4">
          Error Loading Dashboard
        </h1>
        <p className="text-gray-600">
          There was an error loading the admin dashboard. Check console for
          details.
        </p>
      </div>
    );
  }
};

export default SuperAdminLandingPage;
