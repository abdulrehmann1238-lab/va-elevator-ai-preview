import React, { useState } from 'react';
import { AppProvider, useApp } from './contexts/AppContext';
import { LoadingScreen } from './components/common/LoadingScreen';
import { ToastContainer } from './components/common/ToastContainer';
import { GlobalSearchModal } from './components/common/GlobalSearchModal';
import { DocumentPreviewModal } from './components/library/DocumentPreviewModal';
import { Header } from './components/common/Header';
import { Sidebar } from './components/common/Sidebar';

// Pages
import { LandingPage } from './components/landing/LandingPage';
import { LoginPage } from './components/auth/LoginPage';
import { DashboardPage } from './components/dashboard/DashboardPage';
import { AssistantPage } from './components/chat/AssistantPage';
import { KnowledgeSearchPage } from './components/search/KnowledgeSearchPage';
import { DocumentLibraryPage } from './components/library/DocumentLibraryPage';
import { CategoriesPage } from './components/categories/CategoriesPage';
import { GeneratorPage } from './components/generator/GeneratorPage';
import { MyDocumentsPage } from './components/mydocuments/MyDocumentsPage';
import { TemplatesPage } from './components/admin/TemplatesPage';
import { AdminDashboardPage } from './components/admin/AdminDashboardPage';
import { UserManagementPage } from './components/admin/UserManagementPage';
import { KnowledgeManagementPage } from './components/admin/KnowledgeManagementPage';
import { ActivityLogsPage } from './components/admin/ActivityLogsPage';
import { SettingsPage } from './components/settings/SettingsPage';
import { HelpPage } from './components/help/HelpPage';

const AppContent: React.FC = () => {
  const { isAppLoading, currentRoute } = useApp();
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Initial 1.2s branded loading screen
  if (isAppLoading) {
    return <LoadingScreen />;
  }

  // Public Landing Page
  if (currentRoute === 'landing') {
    return (
      <>
        <LandingPage />
        <DocumentPreviewModal />
        <ToastContainer />
      </>
    );
  }

  // Authentication Login Page
  if (currentRoute === 'login') {
    return (
      <>
        <LoginPage />
        <ToastContainer />
      </>
    );
  }

  // Authenticated Application Shell
  const renderCurrentPage = () => {
    switch (currentRoute) {
      case 'dashboard':
        return <DashboardPage />;
      case 'assistant':
        return <AssistantPage />;
      case 'search':
        return <KnowledgeSearchPage />;
      case 'library':
        return <DocumentLibraryPage />;
      case 'categories':
        return <CategoriesPage />;
      case 'generator':
        return <GeneratorPage />;
      case 'my-documents':
        return <MyDocumentsPage />;
      case 'templates':
        return <TemplatesPage />;
      case 'admin-dashboard':
        return <AdminDashboardPage />;
      case 'user-management':
        return <UserManagementPage />;
      case 'knowledge-management':
        return <KnowledgeManagementPage />;
      case 'activity-logs':
        return <ActivityLogsPage />;
      case 'settings':
        return <SettingsPage />;
      case 'help':
        return <HelpPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F6F2] flex flex-col lg:flex-row font-sans text-[#252B33]">
      {/* Sidebar Navigation */}
      <Sidebar
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header onToggleMobileSidebar={() => setIsMobileSidebarOpen(true)} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {renderCurrentPage()}
        </main>
      </div>

      {/* Global Dialogs */}
      <GlobalSearchModal />
      <DocumentPreviewModal />
      <ToastContainer />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
