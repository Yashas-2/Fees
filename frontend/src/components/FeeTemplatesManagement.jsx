import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  RotateCcw,
  Download,
  Plus,
  FileText,
  CheckCircle2,
  Layers,
  IndianRupee,
  Settings,
  Copy,
  Trash2,
  Filter
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Button } from './ui/button';
import ProductionTable from './ui/production-table/ProductionTable';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';

const StatCard = ({ title, value, icon: Icon, iconColor, iconBg }) => (
  <Card className="border-border bg-card shadow-sm hover:border-blue-500/50 hover:shadow-md transition-all duration-300">
    <CardContent className="p-6 flex items-center space-x-4">
      <div className={cn("p-3 rounded-lg transition-transform duration-300 group-hover:scale-110", iconBg)}>
        <Icon className={cn("w-6 h-6", iconColor)} />
      </div>
      <div>
        <h3 className="text-2xl font-bold text-foreground leading-tight">{value}</h3>
        <p className="text-muted-foreground text-xs font-medium mt-1">{title}</p>
      </div>
    </CardContent>
  </Card>
);

export default function FeeTemplatesManagement({ onBack, onCreateClick, onConfigureClick }) {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleDuplicate = async (template) => {
    try {
      const duplicatedTemplate = {
        ...template,
        name: `${template.name} (Copy)`,
        is_active: template.is_active,
      };
      // Remove ID to create a new entry
      delete duplicatedTemplate.id;

      const response = await fetch('http://localhost:8000/api/fees/templates/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(duplicatedTemplate),
      });

      if (response.ok) {
        fetchTemplates();
      }
    } catch (error) {
      console.error('Error duplicating template:', error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this template?')) return;
    try {
      const response = await fetch(`http://localhost:8000/api/fees/templates/${id}/`, {
        method: 'DELETE',
      });
      if (response.ok) {
        fetchTemplates();
      }
    } catch (error) {
      console.error('Error deleting template:', error);
    }
  };

  const fetchTemplates = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8000/api/fees/templates/');
      const data = await response.json();
      
      // Handle both array and paginated response
      if (Array.isArray(data)) {
        setTemplates(data);
      } else if (data.results && Array.isArray(data.results)) {
        setTemplates(data.results);
      } else {
        console.error('Unexpected data format:', data);
        setTemplates([]);
      }
    } catch (error) {
      console.error('Error fetching templates:', error);
      setTemplates([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTemplates();
  }, []);

  const totalValue = templates.reduce((sum, t) => sum + (Number(t.amount) || 0), 0);
  const activeCount = templates.filter(t => t.is_active).length;
  const totalHeads = templates.reduce((sum, t) => sum + (t.fee_heads?.length || 0), 0);

  const columns = [
    {
      key: 'name',
      label: 'Template Identity',
      sortable: true,
      render: (value, row) => (
        <div>
          <div className="font-bold text-[15px] text-foreground transition-colors tracking-tight">{value}</div>
          <div className="text-xs text-muted-foreground mt-1.5 max-w-[280px] truncate leading-relaxed">
            {row.description || 'No descriptive details provided'}
          </div>
        </div>
      )
    },
    {
      key: 'category',
      label: 'Classification',
      sortable: true,
      render: (value) => (
        <Badge variant={value === 'Hostel Fee' ? 'success' : 'blue'} className="px-3 py-1 text-[10px] tracking-widest uppercase">
          {value || 'Tuition Fee'}
        </Badge>
      )
    },
    {
      key: 'amount',
      label: 'Total Value',
      sortable: true,
      render: (value) => (
        <span className="text-foreground font-bold text-lg tracking-tight">₹{Number(value).toLocaleString()}</span>
      )
    },
    {
      key: 'fee_heads',
      label: 'Heads',
      render: (value) => (
        <span className="text-muted-foreground font-bold">{value?.length || 0}</span>
      )
    },
    {
      key: 'applicable_to',
      label: 'Applicable Scope',
      render: (value) => (
        <div className="flex flex-wrap gap-2">
          {value?.map((group, idx) => (
            <Badge key={idx} variant="secondary" className="px-3 py-1 text-[10px] tracking-wider uppercase">
              {group}
            </Badge>
          ))}
          {!value?.length && (
            <Badge variant="secondary" className="px-3 py-1 text-[10px] tracking-wider uppercase text-muted-foreground">
              Global Assignment
            </Badge>
          )}
        </div>
      )
    },
    {
      key: 'is_active',
      label: 'Lifecycle',
      sortable: true,
      render: (value) => (
        <Badge
          variant={value ? 'success' : 'secondary'}
          className="px-3 py-1 text-[10px] tracking-widest uppercase gap-2"
        >
          <div className={cn("w-1.5 h-1.5 rounded-full", value ? "bg-primary-green shadow-primary-green/50 shadow-sm" : "bg-muted-foreground")} />
          <span>{value ? 'Active' : 'Inactive'}</span>
        </Badge>
      )
    }
  ];

  const actions = [
    {
      label: 'Configure',
      icon: <Settings className="w-4 h-4" />,
      onClick: (item) => onConfigureClick(item),
    },
    {
      label: 'Duplicate',
      icon: <Copy className="w-4 h-4" />,
      onClick: (item) => handleDuplicate(item)
    },
    {
      label: 'Delete',
      icon: <Trash2 className="w-4 h-4" />,
      onClick: (item) => handleDelete(item.id),
      variant: 'destructive'
    }
  ];

  return (
    <div className="p-8 bg-background h-full text-foreground overflow-y-auto selection:bg-primary/30">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="flex justify-between items-start mb-10">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={onBack}
              className="group flex items-center gap-2 px-8 py-2 border border-border rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              <span className="font-medium">Back</span>
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-foreground tracking-tight">Fee Templates</h1>
              <p className="text-sm text-muted-foreground">Institute</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              onClick={fetchTemplates}
              className="flex items-center space-x-2.5 px-5 py-2.5 h-auto text-muted-foreground hover:text-foreground"
            >
              <RotateCcw size={16} className="text-muted-foreground" />
              <span>Refresh</span>
            </Button>
            <Button
              variant="outline"
              className="flex items-center space-x-2.5 px-5 py-2.5 h-auto text-muted-foreground hover:text-foreground"
            >
              <Download size={16} className="text-muted-foreground" />
              <span>Export</span>
            </Button>
            <Button
              onClick={onCreateClick}
              className="flex items-center space-x-2.5 px-6 py-2.5 h-auto font-bold shadow-lg shadow-primary/20"
            >
              <Plus size={18} />
              <span>Create Template</span>
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <StatCard
            title="Total Templates"
            value={templates.length.toString()}
            icon={FileText}
            iconColor="text-blue-500"
            iconBg="bg-blue-500/10"
          />
          <StatCard
            title="Active Templates"
            value={activeCount.toString()}
            icon={CheckCircle2}
            iconColor="text-emerald-500"
            iconBg="bg-emerald-500/10"
          />
          <StatCard
            title="Total Fee Heads"
            value={totalHeads.toString()}
            icon={Layers}
            iconColor="text-blue-500"
            iconBg="bg-blue-500/10"
          />
          <StatCard
            title="Library Value"
            value={`₹${totalValue.toLocaleString('en-IN')}`}
            icon={IndianRupee}
            iconColor="text-emerald-500"
            iconBg="bg-emerald-500/10"
          />
        </div>

        {/* Fee Templates Table */}
        <div className="space-y-4">
          <ProductionTable
            data={templates}
            columns={columns}
            actions={actions}
            searchPlaceholder="Search templates..."
            selectable={true}
            resizableColumns={true}
            exportable={true}
            pageSizeOptions={[10, 20, 50, 100]}
            itemsPerPage={10}
          onRefresh={fetchTemplates}
          loading={loading}
          handleAdd={onCreateClick}
          addButtonText="Create Template"
        />
        </div>
      </div>
    </div>
  );
}
