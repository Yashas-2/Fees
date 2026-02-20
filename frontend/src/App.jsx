
import React, { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import FeeApp from './FeeApp';
import Home from './Home';
import ConnectAI from './pages/ConnectAI/ConnectAI';
import MindMapIndex from './pages/MindMap/index';
import SuperAdminLandingPage from './pages/superadmin-new/SuperAdminLandingPage/SuperAdminLandingPage';
import { Toaster } from "@/components/ui/sonner";
import { Toaster as ToastProvider } from "@/components/ui/toaster";

// Loading component
const Loading = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
  </div>
);

function App() {
  return (
    <>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/fee/*" element={<FeeApp />} />
          <Route path="/connect-ai/*" element={<ConnectAI />} />
          <Route path="/mindmap/*" element={<MindMapIndex />} />
          <Route path="/admin/*" element={<SuperAdminLandingPage />} />
        </Routes>
      </Suspense>
      <Toaster />
      <ToastProvider />
    </>
  );
}

export default App;
