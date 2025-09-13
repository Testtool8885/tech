import React, { useState } from 'react';
import { AppProvider, useApp } from './contexts/AppContext';
import { LoginScreen } from './components/auth/LoginScreen';
import { Header } from './components/layout/Header';
import { Navigation } from './components/layout/Navigation';
import { Dashboard } from './components/dashboard/Dashboard';
import { CreateContent } from './components/create/CreateContent';
import { ContentList } from './components/content/ContentList';
import { Profile } from './components/profile/Profile';
import { t } from './utils/languages';

function AppContent() {
  const { user, currentLanguage } = useApp();
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  if (!user) {
    return <LoginScreen />;
  }

  const getPageTitle = () => {
    const titles = {
      dashboard: t('dashboard', currentLanguage),
      create: t('createContent', currentLanguage),
      content: t('myContent', currentLanguage),
      profile: t('profile', currentLanguage),
    };
    return titles[currentPage as keyof typeof titles] || 'BharatGenie';
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentPage} />;
      case 'create':
        return <CreateContent onBack={() => setCurrentPage('dashboard')} />;
      case 'content':
        return <ContentList />;
      case 'profile':
        return <Profile />;
      default:
        return <Dashboard onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        title={getPageTitle()}
        onMenuClick={() => setIsMenuOpen(true)}
      />
      
      <Navigation
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        currentPage={currentPage}
        onNavigate={setCurrentPage}
      />

      <main className="relative">
        {renderPage()}
      </main>

      {/* PWA Status Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2">
        <div className="flex items-center justify-center gap-4 text-xs text-gray-500">
          <span>🇮🇳 Made in India</span>
          <span>•</span>
          <span>AI-Powered</span>
          <span>•</span>
          <span>BharatGenie v1.0</span>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;