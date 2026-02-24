import { useState, useEffect } from 'react';
import TopNavigation from './components/TopNavigation';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import SettingsPage from './pages/SettingsPage';
import SavedPage from './pages/SavedPage';
import DigestPage from './pages/DigestPage';
import ProofPage from './pages/ProofPage';
import TestPage from './pages/TestPage';
import ShipPage from './pages/ShipPage';
import NotFoundPage from './pages/NotFoundPage';
import Toast from './components/Toast';
import './styles.css';

type PageType = '/' | '/dashboard' | '/settings' | '/saved' | '/digest' | '/proof' | '/jt/07-test' | '/jt/08-ship';

interface ToastMessage {
  id: string;
  text: string;
  type: 'success' | 'error' | 'info';
}

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('/');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Handle URL hash changes
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) || '/';
      if (isValidRoute(hash as PageType)) {
        setCurrentPage(hash as PageType);
      } else {
        setCurrentPage(' ' as any); // Will render 404
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const isValidRoute = (route: PageType): boolean => {
    const validRoutes = ['/', '/dashboard', '/settings', '/saved', '/digest', '/proof', '/jt/07-test', '/jt/08-ship'];
    return validRoutes.includes(route);
  };

  const navigateTo = (page: string) => {
    if (isValidRoute(page as PageType)) {
      window.location.hash = page;
    }
  };

  const showToast = (text: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  const renderPage = () => {
    switch (currentPage) {
      case '/':
        return <LandingPage navigateTo={navigateTo as any} />;
      case '/dashboard':
        return <DashboardPage showToast={showToast} />;
      case '/settings':
        return <SettingsPage showToast={showToast} />;
      case '/saved':
        return <SavedPage showToast={showToast} />;
      case '/digest':
        return <DigestPage showToast={showToast} />;
      case '/proof':
        return <ProofPage />;
      case '/jt/07-test':
        return <TestPage showToast={showToast} />;
      case '/jt/08-ship':
        return <ShipPage />;
      default:
        return <NotFoundPage navigateTo={navigateTo as any} />;
    }
  };

  return (
    <div className="page-wrapper">
      <TopNavigation currentPage={currentPage} navigateTo={navigateTo as any} />
      <main className="flex-1">
        {renderPage()}
      </main>
      <Footer />
      {toasts.map(toast => (
        <Toast key={toast.id} message={toast.text} type={toast.type} />
      ))}
    </div>
  );
}

export default App;
