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
  Eye,
  List,
  Grid3X3,
  DollarSign,
  Calendar,
  Users,
  MapPin,
  Target,
  TrendingUp,
  Clock,
  Shield,
  Star,
  Filter
} from "lucide-react";
import CampaignCard from "./CampaignCard";
import { Campaign } from "./dummyCampaignData";

interface CampaignTableProps {
  campaigns: Campaign[];
  setCampaigns: React.Dispatch<React.SetStateAction<Campaign[]>>;
  fetchCampaigns: () => Promise<void>;
  loading: boolean;
  onViewCampaign: (campaign: Campaign) => void;
}

const CampaignTable: React.FC<CampaignTableProps> = ({
  campaigns,
  setCampaigns,
  fetchCampaigns,
  loading,
  onViewCampaign,
}) => {
  const [viewMode, setViewMode] = useState<"table" | "card">("table");

    console.log('CampaignTable Debug:', {
    viewMode,
    campaignsCount: campaigns.length,
    firstCampaign: campaigns[0]
  });

  // Format numbers for display
  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  // Define table columns - simplified for debugging
  const columns: TableColumn[] = [
    {
      key: "title",
      label: "Campaign Title",
      width: "200px",
      sortable: true,
      searchable: true,
    },
    {
      key: "brand.name",
      label: "Brand",
      width: "150px",
      sortable: true,
    },
    {
      key: "category",
      label: "Category",
      width: "120px",
      sortable: true,
      filterable: true,
    },
    {
      key: "status",
      label: "Status",
      width: "100px",
      sortable: true,
      filterable: true,
      render: (value: string) => (
        <Badge variant="outline">{value}</Badge>
      ),
    },
  ];

  // Define table actions
  const actions: TableAction[] = [
    {
      label: "View & Apply",
      icon: <Eye className="h-4 w-4" />,
      onClick: (row) => onViewCampaign(row),
      variant: "default",
      disabled: (row) => row.status === "Full" || row.applications.current >= row.applications.max,
    },
  ];

  // Define table filters
  const filters: TableFilter[] = [
    {
      key: "status",
      label: "Status",
      type: "select",
      options: [
        { label: "All Statuses", value: "" },
        { label: "Active", value: "Active" },
        { label: "Draft", value: "Draft" },
        { label: "Full", value: "Full" },
        { label: "Completed", value: "Completed" },
      ],
    },
    {
      key: "category",
      label: "Category",
      type: "select",
      options: [
        { label: "All Categories", value: "" },
        { label: "Technology", value: "Technology" },
        { label: "Fashion", value: "Fashion" },
        { label: "Fitness", value: "Fitness" },
        { label: "Food & Beverage", value: "Food & Beverage" },
        { label: "Travel", value: "Travel" },
        { label: "Beauty", value: "Beauty" },
        { label: "Gaming", value: "Gaming" },
        { label: "Lifestyle", value: "Lifestyle" },
        { label: "Finance", value: "Finance" },
        { label: "Health", value: "Health" },
      ],
    },
    {
      key: "type",
      label: "Campaign Type",
      type: "select",
      options: [
        { label: "All Types", value: "" },
        { label: "Sponsored Post", value: "Sponsored Post" },
        { label: "Product Review", value: "Product Review" },
        { label: "Story Mention", value: "Story Mention" },
        { label: "Video Content", value: "Video Content" },
        { label: "Live Stream", value: "Live Stream" },
        { label: "Long-term Partnership", value: "Long-term Partnership" },
      ],
    },
    {
      key: "priority",
      label: "Priority",
      type: "select",
      options: [
        { label: "All Priorities", value: "" },
        { label: "High", value: "High" },
        { label: "Medium", value: "Medium" },
        { label: "Low", value: "Low" },
      ],
    },
  ];

  console.log('CampaignTable Detailed Debug:', {
    viewMode,
    columnsCount: columns.length,
    filtersCount: filters.length
  });

  return (
    <div className="space-y-4">
      {/* Header with controls */}

      {/* Content */}
      <div>
        {viewMode === "table" ? (
          <div className="bg-white rounded-lg border">
            <TableView
              setViewMode={setViewMode}
              data={campaigns}
              columns={columns}
              searchable={true}
              filterable={true}
              filters={filters}
              pagination={true}
              itemsPerPage={10}
              loading={loading}
            />
          </div>
        ) : (
          <CardView
            setViewMode={setViewMode}
            data={campaigns}
            loading={loading}
            title="Available Campaigns"
            subtitle={`Browse ${campaigns.filter(c => c.status === "Active").length} active campaigns from top brands`}
            cardRenderer={(campaign, index) => (
              <CampaignCard
                campaign={campaign}
                onView={onViewCampaign}
              />
            )}
            keyField="id"
            searchable={true}
            searchPlaceholder="Search campaigns by title, brand, category..."
            searchFields={["title", "brand.name", "category", "description"]}
            selectable={false}
            exportable={true}
            onExport={() => {
              console.log("Exporting campaign data");
            }}
            columns={{ sm: 1, md: 2, lg: 3, xl: 4 }}
            gap={4}
            pagination={true}
            itemsPerPage={12}
            pageSizeOptions={[12, 24, 48]}
            onRefresh={fetchCampaigns}
            onItemClick={(campaign) => onViewCampaign(campaign)}
            emptyMessage="No campaigns found. Check back later for new opportunities!"
          />
        )}
      </div>
    </div>
  );
};

export default CampaignTable;
