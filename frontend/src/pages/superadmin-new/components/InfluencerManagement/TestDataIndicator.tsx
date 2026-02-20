/**
 * TestDataIndicator Component
 * Purpose: Shows when dummy/test data is being used instead of live API data
 * Shared component for InfluencerManagement modules
 */

import React from 'react';
import { Alert, AlertDescription } from '../../../ui/alert';
import { Database, Info } from 'lucide-react';

interface TestDataIndicatorProps {
  isVisible: boolean;
  userCount: number;
  dataType?: string;
}

const TestDataIndicator: React.FC<TestDataIndicatorProps> = ({ 
  isVisible, 
  userCount, 
  dataType = "influencers" 
}) => {
  if (!isVisible) return null;

  return (
    <Alert className="mb-6 border-blue-200 bg-blue-50">
      <Info className="h-4 w-4 text-blue-600" />
      <AlertDescription className="text-blue-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Database className="h-4 w-4" />
            <span className="font-medium">Using Demo Data</span>
            <span className="text-blue-600">
              - {userCount} sample {dataType} loaded for testing and demonstration purposes.
            </span>
          </div>
          <div className="text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded">
            Test Mode
          </div>
        </div>
      </AlertDescription>
    </Alert>
  );
};

export default TestDataIndicator;
