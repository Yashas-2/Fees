import React from 'react';
import { ReactFlowProvider } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Routes, Route } from 'react-router-dom';
import MindMapDashboard from './MindMapDashboard';
import MindMapCreatorEnhanced from './MindMapCreatorEnhanced';

const MindMapIndex: React.FC = () => {
  return (
    <ReactFlowProvider>
      <Routes>
        <Route index element={<MindMapDashboard />} />
        <Route path="create" element={<MindMapCreatorEnhanced />} />
        <Route path="enhanced" element={<MindMapCreatorEnhanced />} />
        <Route path="view/:id" element={<MindMapCreatorEnhanced />} />
        <Route path="edit/:id" element={<MindMapCreatorEnhanced />} />
        <Route path="collaborate/:id" element={<MindMapCreatorEnhanced />} />
      </Routes>
    </ReactFlowProvider>
  );
};

export default MindMapIndex;
