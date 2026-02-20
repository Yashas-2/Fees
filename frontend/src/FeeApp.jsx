import React, { useState } from 'react';
import TopHeader from './components/TopHeader';
import Dashboard from './components/Dashboard';
import FeeTemplatesLanding from './components/FeeTemplatesLanding';
import FeeTemplatesManagement from './components/FeeTemplatesManagement';
import CreateFeeTemplate from './components/CreateFeeTemplate';
import InstallmentsLateFeeLanding from './components/InstallmentsLateFeeLanding';
import InstallmentsLateFee from './components/InstallmentsLateFee';
import LateFeeConfiguration from './components/LateFeeConfiguration';
import AssignFees from './components/AssignFees';
import StudentFees from './components/StudentFees';
import Exceptions from './components/Exceptions';
import MyPayment from './components/MyPayment';
import AdjustmentsManagement from './components/AdjustmentsManagement';
import TableDemo from './components/TableDemo';
import { TooltipProvider } from "@/components/ui/tooltip";

function FeeApp() {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [showTemplateManagement, setShowTemplateManagement] = useState(false);
  const [showCreateTemplate, setShowCreateTemplate] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState(null);
  const [showInstallmentManagement, setShowInstallmentManagement] = useState(false);
  const [showLateFeeConfig, setShowLateFeeConfig] = useState(false);

  React.useEffect(() => {
    document.title = "EduExpertAI - AI-Powered LMS | Interactive Learning, Skill ...";
  }, []);

  const handleConfigure = (template) => {
    setEditingTemplate(template);
    setShowCreateTemplate(true);
  };

  const renderContent = () => {
    if (activeTab === 'Fee Templates') {
      if (showCreateTemplate) {
        return (
          <CreateFeeTemplate
            onBack={() => {
              setShowCreateTemplate(false);
              setEditingTemplate(null);
              setShowTemplateManagement(true); // Show templates list after save
            }}
            editData={editingTemplate}
          />
        );
      }
      if (showTemplateManagement) {
        return (
          <FeeTemplatesManagement
            onBack={() => setShowTemplateManagement(false)}
            onCreateClick={() => {
              setEditingTemplate(null);
              setShowCreateTemplate(true);
            }}
            onConfigureClick={handleConfigure}
          />
        );
      }
      return <FeeTemplatesLanding onManageClick={() => setShowTemplateManagement(true)} />;
    }

    if (activeTab === 'Dashboard' || activeTab === 'Overview' || activeTab === 'Fees') {
      return <Dashboard />;
    }

    if (activeTab === 'Installments & Late Fee') {
      if (showInstallmentManagement) {
        return <InstallmentsLateFee onBack={() => setShowInstallmentManagement(false)} />;
      }
      if (showLateFeeConfig) {
        return <LateFeeConfiguration onBack={() => setShowLateFeeConfig(false)} />;
      }
      return (
        <InstallmentsLateFeeLanding
          onManageInstallments={() => setShowInstallmentManagement(true)}
          onManageLateFee={() => setShowLateFeeConfig(true)}
        />
      );
    }

    if (activeTab === 'Assign Fees') {
      return <AssignFees />;
    }

    if (activeTab === 'Student Fees') {
      return <StudentFees />;
    }

    if (activeTab === 'Adjustments') {
      return <AdjustmentsManagement />;
    }

    if (activeTab === 'Exceptions') {
      return <Exceptions />;
    }

    if (activeTab === 'My Payment') {
      return <MyPayment />;
    }

    if (activeTab === 'Table Demo') {
      return <TableDemo />;
    }

    return (
      <div className="p-6 text-slate-400">
        <h2 className="text-xl font-bold text-white mb-2">{activeTab}</h2>
        <p>This section is under development.</p>
      </div>
    );
  };

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background text-foreground flex flex-col" style={{ border: '0.5cm solid #111826' }}>
        <TopHeader activeTab={activeTab} onTabChange={(tab) => {
          setActiveTab(tab);
          setShowTemplateManagement(false);
          setShowCreateTemplate(false);
          setShowInstallmentManagement(false);
          setShowLateFeeConfig(false);
        }} />
        <main className="flex-1">
          {renderContent()}
        </main>
      </div>
    </TooltipProvider>
  );
}

export default FeeApp;
