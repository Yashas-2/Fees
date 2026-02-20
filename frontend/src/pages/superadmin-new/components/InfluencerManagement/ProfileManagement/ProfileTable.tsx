import React, { useState } from "react";
import {
  TableView,
  CardView,
} from "../../../CommonTableTemplate/DataViews";
import {
  TableColumn,
  TableAction,
  TableFilter,
} from "../../../CommonTableTemplate/DataTableView/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Plus,
  Edit,
  Trash2,
  Eye,
  Copy,
  Share2,
  ToggleLeft,
  ToggleRight,
  List,
  Grid3X3,
  CheckCircle,
  XCircle,
  Clock,
  Ban,
  Star,
  Instagram,
  Youtube,
  Twitter,
  Globe,
  MapPin,
  DollarSign,
  TrendingUp
} from "lucide-react";
import ProfileCard from "./ProfileCard";
import { InfluencerProfile } from "../dummyInfluencerData";

interface ProfileTableProps {
  influencers: InfluencerProfile[];
  setInfluencers: React.Dispatch<React.SetStateAction<InfluencerProfile[]>>;
  fetchInfluencers: () => Promise<void>;
  loading: boolean;
  setIsAddEdit: React.Dispatch<React.SetStateAction<boolean>>;
  selectedInfluencers: InfluencerProfile[];
  setSelectedInfluencers: React.Dispatch<React.SetStateAction<InfluencerProfile[]>>;
}

const ProfileTable: React.FC<ProfileTableProps> = ({
  influencers,
  setInfluencers,
  fetchInfluencers,
  loading,
  setIsAddEdit,
  selectedInfluencers,
  setSelectedInfluencers,
}) => {
  const [viewMode, setViewMode] = useState<"table" | "card">("table");

  // Format numbers for display
  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  // Define table columns with ALL advanced features
  const columns: TableColumn[] = [
    {
      key: "name",
      label: "Influencer",
      width: "250px",
      sortable: true,
      searchable: true,
      editable: true,
      editType: "text",
      resizable: true,
      tooltip: "Click to edit influencer name",
      render: (value: string, row: InfluencerProfile) => (
        <div className="flex items-center gap-3">
          {row.profilePhoto ? (
            <img
              src={row.profilePhoto}
              alt={value}
              className="w-10 h-10 rounded-full object-cover border-2 border-gray-200"
              onError={(e) => {
                e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiByeD0iMjAiIGZpbGw9IiNGM0Y0RjYiLz4KPGF0aCBkPSJNMjAgMjZDMjQuNDE4MyAyNiAyOCAyMi40MTgzIDI4IDE4QzI4IDEzLjU4MTcgMjQuNDE4MyAxMCAyMCAxMEMxNS41ODE3IDEwIDEyIDEzLjU4MTcgMTIgMThDMTIgMjIuNDE4MyAxNS41ODE3IDI2IDIwIDI2WiIgZmlsbD0iIzlDQTNBRiIvPgo8cGF0aCBkPSJNNiAzMkM2IDI3LjU4MTcgOS41ODE3IDI0IDE0IDI0SDI2QzMwLjQxODMgMjQgMzQgMjcuNTgxNyAzNCAzMlY0MEg2VjMyWiIgZmlsbD0iIzlDQTNBRiIvPgo8L3N2Zz4K';
              }}
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-gray-300 flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 8C9.65685 8 11 6.65685 11 5C11 3.34315 9.65685 2 8 2C6.34315 2 5 3.34315 5 5C5 6.65685 6.34315 8 8 8Z" fill="#9CA3AF"/>
                <path d="M2 14C2 11.7909 3.79086 10 6 10H10C12.2091 10 14 11.7909 14 14V16H2V14Z" fill="#9CA3AF"/>
              </svg>
            </div>
          )}
          <div className="flex flex-col">
            <span className="font-medium text-gray-900">{value}</span>
            <span className="text-xs text-gray-500">{row.email}</span>
          </div>
        </div>
      ),
    },
    {
      key: "categories",
      label: "Categories",
      width: "200px",
      searchable: true,
      render: (value: string[]) => (
        <div className="flex flex-wrap gap-1">
          {value.slice(0, 2).map((category, index) => (
            <Badge key={index} variant="outline" className="text-xs">
              {category}
            </Badge>
          ))}
          {value.length > 2 && (
            <Badge variant="outline" className="text-xs bg-gray-100">
              +{value.length - 2} more
            </Badge>
          )}
        </div>
      ),
    },
    {
      key: "audienceReach.totalReach",
      label: "Total Reach",
      width: "120px",
      sortable: true,
      align: "center",
      render: (value: any, row: InfluencerProfile) => (
        <Badge variant="secondary" className="bg-blue-100 text-blue-800">
          {formatNumber(row.audienceReach.totalReach)}
        </Badge>
      ),
    },
    {
      key: "experience",
      label: "Experience",
      width: "120px",
      sortable: true,
      filterable: true,
      editable: true,
      editType: "select",
      editOptions: [
        { label: "Beginner", value: "Beginner" },
        { label: "Intermediate", value: "Intermediate" },
        { label: "Professional", value: "Pro" },
      ],
      render: (value: string) => {
        const experienceColors = {
          Beginner: "bg-yellow-100 text-yellow-800",
          Intermediate: "bg-blue-100 text-blue-800",
          Pro: "bg-purple-100 text-purple-800",
        };
        return (
          <Badge className={experienceColors[value as keyof typeof experienceColors]}>
            {value}
          </Badge>
        );
      },
    },
    {
      key: "verification.status",
      label: "Verification",
      width: "130px",
      sortable: true,
      filterable: true,
      render: (value: any, row: InfluencerProfile) => {
        const verificationColors = {
          Approved: "bg-green-100 text-green-800",
          Pending: "bg-orange-100 text-orange-800",
          Rejected: "bg-red-100 text-red-800",
        };
        const icons = {
          Approved: <CheckCircle className="h-3 w-3 mr-1" />,
          Pending: <Clock className="h-3 w-3 mr-1" />,
          Rejected: <XCircle className="h-3 w-3 mr-1" />,
        };
        return (
          <Badge className={verificationColors[row.verification.status as keyof typeof verificationColors]}>
            {icons[row.verification.status as keyof typeof icons]}
            {row.verification.status}
          </Badge>
        );
      },
    },
    {
      key: "status",
      label: "Status",
      width: "100px",
      sortable: true,
      filterable: true,
      editable: true,
      editType: "select",
      editOptions: [
        { label: "Active", value: "Active" },
        { label: "Inactive", value: "Inactive" },
        { label: "Pending", value: "Pending" },
        { label: "Suspended", value: "Suspended" },
      ],
      resizable: true,
      tooltip: "Click to change influencer status",
      render: (value: string) => {
        const statusColors = {
          Active: "bg-green-100 text-green-800",
          Inactive: "bg-gray-100 text-gray-800",
          Pending: "bg-orange-100 text-orange-800",
          Suspended: "bg-red-100 text-red-800",
        };
        return (
          <Badge className={statusColors[value as keyof typeof statusColors]}>
            {value}
          </Badge>
        );
      },
    },
    {
      key: "campaigns.total",
      label: "Campaigns",
      width: "100px",
      sortable: true,
      align: "center",
      render: (value: any, row: InfluencerProfile) => (
        <div className="text-center">
          <div className="font-medium">{row.campaigns.total}</div>
          <div className="text-xs text-gray-500">{row.campaigns.active} active</div>
        </div>
      ),
    },
    {
      key: "earnings.total",
      label: "Earnings",
      width: "100px",
      sortable: true,
      align: "center",
      render: (value: any, row: InfluencerProfile) => (
        <div className="text-center">
          <div className="font-medium">${formatNumber(row.earnings.total)}</div>
          <div className="text-xs text-gray-500">${formatNumber(row.earnings.pending)} pending</div>
        </div>
      ),
    },
    {
      key: "rating",
      label: "Rating",
      width: "100px",
      sortable: true,
      align: "center",
      render: (value: number) => (
        <div className="flex items-center justify-center gap-1">
          <Star className="h-4 w-4 text-yellow-500 fill-current" />
          <span className="font-medium">{value}</span>
        </div>
      ),
    },
    {
      key: "location",
      label: "Location",
      width: "150px",
      searchable: true,
      render: (value: any, row: InfluencerProfile) => (
        <div className="flex items-center gap-1">
          <MapPin className="h-3 w-3 text-gray-400" />
          <span className="text-sm">{row.city}, {row.country}</span>
        </div>
      ),
    },
    {
      key: "lastActive",
      label: "Last Active",
      width: "120px",
      sortable: true,
      render: (value: string) =>
        new Date(value).toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
    },
  ];

  // Define table actions
  const actions: TableAction[] = [
    {
      label: "View Profile",
      icon: <Eye className="h-4 w-4" />,
      onClick: (row) => handleViewInfluencer(row),
      variant: "ghost",
    },
    {
      label: "Edit",
      icon: <Edit className="h-4 w-4" />,
      onClick: (row) => handleEditInfluencer(row),
      variant: "default",
    },
    {
      label: "Clone",
      icon: <Copy className="h-4 w-4" />,
      onClick: (row) => handleCloneInfluencer(row),
      variant: "outline",
    },
    {
      label: "Delete",
      icon: <Trash2 className="h-4 w-4" />,
      onClick: (row) => handleDeleteInfluencer(row),
      variant: "destructive",
    },
  ];

  // Define bulk operations
  const bulkOperations = [
    {
      id: "activate",
      label: "Activate Selected",
      icon: <ToggleRight className="h-4 w-4" />,
      action: async (selectedRows: InfluencerProfile[]) => {
        console.log("Activating influencers:", selectedRows);
        await handleBulkStatusChange(selectedRows, "Active");
      },
    },
    {
      id: "deactivate",
      label: "Deactivate Selected",
      icon: <ToggleLeft className="h-4 w-4" />,
      variant: "secondary" as const,
      action: async (selectedRows: InfluencerProfile[]) => {
        console.log("Deactivating influencers:", selectedRows);
        await handleBulkStatusChange(selectedRows, "Inactive");
      },
    },
    {
      id: "suspend",
      label: "Suspend Selected",
      icon: <Ban className="h-4 w-4" />,
      variant: "destructive" as const,
      action: async (selectedRows: InfluencerProfile[]) => {
        console.log("Suspending influencers:", selectedRows);
        await handleBulkStatusChange(selectedRows, "Suspended");
      },
    },
    {
      id: "delete",
      label: "Delete Selected",
      icon: <Trash2 className="h-4 w-4" />,
      variant: "destructive" as const,
      action: async (selectedRows: InfluencerProfile[]) => {
        if (
          window.confirm(
            `Are you sure you want to delete ${selectedRows.length} influencer profiles?`
          )
        ) {
          console.log("Deleting influencers:", selectedRows);
          await handleBulkDelete(selectedRows);
        }
      },
    },
  ];

  // Action handlers
  const handleViewInfluencer = (influencer: InfluencerProfile) => {
    console.log("Viewing influencer:", influencer);
    // Implement view logic
  };

  const handleEditInfluencer = (influencer: InfluencerProfile) => {
    setSelectedInfluencers([influencer]);
    setIsAddEdit(true);
  };

  const handleCloneInfluencer = (influencer: InfluencerProfile) => {
    console.log("Cloning influencer:", influencer);
    // Implement clone logic
  };

  const handleDeleteInfluencer = async (influencer: InfluencerProfile) => {
    try {
      // TODO: API call to delete influencer
      setInfluencers((prev) =>
        prev.filter((inf) => inf.id !== influencer.id)
      );
      console.log("Influencer deleted:", influencer.id);
    } catch (error) {
      console.error("Error deleting influencer:", error);
    }
  };

  const handleBulkStatusChange = async (
    influencers: InfluencerProfile[],
    newStatus: "Active" | "Inactive" | "Suspended"
  ) => {
    try {
      // TODO: API call to update status
      setInfluencers((prev) =>
        prev.map((influencer) =>
          influencers.find((inf) => inf.id === influencer.id)
            ? { ...influencer, status: newStatus }
            : influencer
        )
      );
    } catch (error) {
      console.error("Error updating influencer status:", error);
    }
  };

  const handleBulkDelete = async (influencersToDelete: InfluencerProfile[]) => {
    try {
      // TODO: API call to delete multiple influencers
      const influencerIds = influencersToDelete.map((inf) => inf.id);
      setInfluencers((prev) =>
        prev.filter((influencer) => !influencerIds.includes(influencer.id))
      );
    } catch (error) {
      console.error("Error deleting influencers:", error);
    }
  };

  const handleAddNew = () => {
    setSelectedInfluencers([]);
    setIsAddEdit(true);
  };

  // Table filters
  const filters: TableFilter[] = [
    {
      key: "status",
      label: "Status",
      type: "select",
      options: [
        { label: "All Statuses", value: "" },
        { label: "Active", value: "Active" },
        { label: "Inactive", value: "Inactive" },
        { label: "Pending", value: "Pending" },
        { label: "Suspended", value: "Suspended" },
      ],
    },
    {
      key: "verification.status",
      label: "Verification",
      type: "select",
      options: [
        { label: "All", value: "" },
        { label: "Approved", value: "Approved" },
        { label: "Pending", value: "Pending" },
        { label: "Rejected", value: "Rejected" },
      ],
    },
    {
      key: "experience",
      label: "Experience",
      type: "select",
      options: [
        { label: "All Levels", value: "" },
        { label: "Beginner", value: "Beginner" },
        { label: "Intermediate", value: "Intermediate" },
        { label: "Professional", value: "Pro" },
      ],
    },
  ];

  return (
    <div className="space-y-4">
      {/* Header with controls - Match Business Model exact structure */}
      {/* Content */}
      <div className="flex-1">
        {viewMode === "table" ? (
          <TableView
            setViewMode={setViewMode}
            handleaddData={handleAddNew}
            handleAddButtonText='Add Influencer'
            data={influencers}
            columns={columns}
            actions={actions}
            searchable={true}
            searchPlaceholder="Search Influencers by Name, Email, Categories..."
            filterable={true}
            filters={filters}
            pagination={true}
            itemsPerPage={10}
            pageSizeOptions={[10, 25, 50, 100]}
            selectable={true}
            exportable={true}
            exportFormats={["csv", "xlsx", "pdf"]}
            bulkOperations={bulkOperations}
            onRefresh={fetchInfluencers}
            expandable={true}
            inlineEditing={true}
            resizableColumns={true}
            showTooltips={true}
            importable={true}
            expandComponent={(row) => (
              <div className="p-4 bg-gray-50 border-t">
                <h4 className="font-medium mb-3">Influencer Details</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Bio:</span>
                    <p className="text-gray-600 mt-1">{row.bio}</p>
                  </div>
                  <div>
                    <span className="font-medium">Social Platforms:</span>
                    <div className="mt-1 space-y-1">
                      {row.socialLinks.map((link, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <span className="text-xs text-gray-500">{link.platform}:</span>
                          <span className="text-xs">{formatNumber(link.followerCount || 0)} followers</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="font-medium">Languages:</span>
                    <p className="text-gray-600 mt-1">{row.language.join(", ")}</p>
                    <span className="font-medium mt-2 block">Niche:</span>
                    <p className="text-gray-600 mt-1">{row.niche.join(", ")}</p>
                  </div>
                </div>
              </div>
            )}
            onCellEdit={async (rowId, columnKey, newValue) => {
              console.log(`Editing ${columnKey} for row ${rowId} to:`, newValue);
              const updatedInfluencers = influencers.map((influencer) =>
                influencer.id === rowId ? { ...influencer, [columnKey]: newValue } : influencer
              );
              setInfluencers(updatedInfluencers);
            }}
            loading={loading}
          />
        ) : (
          <CardView
            setViewMode={setViewMode}
            handleaddData={handleAddNew}
            handleAddButtonText='Add Influencer'
            data={influencers}
            loading={loading}
            title="Influencer Profiles Gallery"
            subtitle={`Browse ${influencers.length} Influencer Profiles in card format`}
            cardRenderer={(influencer, index) => (
              <ProfileCard
                influencer={influencer}
                onEdit={() => handleEditInfluencer(influencer)}
                onDelete={() => handleDeleteInfluencer(influencer)}
                onView={() => handleViewInfluencer(influencer)}
                onClone={() => handleCloneInfluencer(influencer)}
              />
            )}
            keyField="id"
            searchable={true}
            searchPlaceholder="Search by Name, Email, Categories..."
            searchFields={["name", "email", "categories"]}
            selectable={true}
            selectedItems={selectedInfluencers}
            onSelectionChange={setSelectedInfluencers}
            itemActions={[
              {
                label: "Edit",
                icon: <Edit className="h-4 w-4" />,
                onClick: (influencer) => handleEditInfluencer(influencer),
                variant: "default",
              },
              {
                label: "Clone",
                icon: <Copy className="h-4 w-4" />,
                onClick: (influencer) => handleCloneInfluencer(influencer),
                variant: "outline",
              },
              {
                label: "Delete",
                icon: <Trash2 className="h-4 w-4" />,
                onClick: (influencer) => handleDeleteInfluencer(influencer),
                variant: "destructive",
              },
            ]}
            bulkActions={[
              {
                label: "Delete Selected",
                icon: <Trash2 className="h-4 w-4" />,
                onClick: (influencers) => {
                  influencers.forEach((inf) => handleDeleteInfluencer(inf));
                },
                variant: "destructive",
              },
              {
                label: "Activate Selected",
                icon: <ToggleRight className="h-4 w-4" />,
                onClick: (influencers) => {
                  handleBulkStatusChange(influencers, "Active");
                },
                variant: "outline",
              },
            ]}
            exportable={true}
            onExport={() => {
              console.log("Exporting influencer data");
            }}
            columns={{ sm: 1, md: 2, lg: 3, xl: 4 }}
            gap={4}
            pagination={true}
            itemsPerPage={12}
            pageSizeOptions={[12, 24, 48]}
            onRefresh={fetchInfluencers}
            onItemClick={(influencer) =>
              console.log("Influencer card clicked:", influencer)
            }
            emptyMessage="No influencers found. Start by adding your first influencer profile."
          />
        )}
      </div>
    </div>
  );
};

export default ProfileTable;
