import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { Sidebar, NavTab } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { NotificationPanel } from './components/layout/NotificationPanel';
import { CommandMenu } from './components/layout/CommandMenu';
import { ToastContainer, ToastMessage } from './components/ui/Toast';
import { ErrorBoundary } from './components/ErrorBoundary';
import { BlackHoleBackground } from './components/BlackHoleBackground';

// Pages
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { DashboardOverview } from './pages/DashboardOverview';
import { Analytics } from './pages/Analytics';
import { UsersPage } from './pages/UsersPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { OrdersPage } from './pages/OrdersPage';
import { ReportsPage } from './pages/ReportsPage';
import { SettingsPage } from './pages/SettingsPage';
import { NOTIFICATIONS } from './data/mockData';
import { NotificationItem } from './types/dashboard';

const MainDashboardLayout: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notificationsList, setNotificationsList] = useState<NotificationItem[]>(NOTIFICATIONS);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (title: string, type: 'success' | 'info' | 'error' | 'warning' = 'info', message?: string) => {
    const newToast: ToastMessage = {
      id: `toast-${Date.now()}`,
      title,
      message,
      type,
    };
    setToasts((prev) => [...prev, newToast]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const unreadCount = notificationsList.filter((n) => !n.read).length;

  const handleMarkAllRead = () => {
    setNotificationsList((prev) => prev.map((n) => ({ ...n, read: true })));
    addToast('Marked all notifications as read', 'info');
  };

  const handleClearAllNotifs = () => {
    setNotificationsList([]);
    addToast('Cleared notification feed', 'info');
  };

  const handleNotificationItemClick = (id: string) => {
    setNotificationsList((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const renderActivePage = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardOverview onNavigate={setActiveTab} onShowToast={(msg, type) => addToast(msg, type)} />;
      case 'analytics':
        return <Analytics />;
      case 'users':
        return <UsersPage onShowToast={(msg, type) => addToast(msg, type)} />;
      case 'projects':
        return <ProjectsPage onShowToast={(msg, type) => addToast(msg, type)} />;
      case 'orders':
        return <OrdersPage onShowToast={(msg, type) => addToast(msg, type)} />;
      case 'reports':
        return <ReportsPage onShowToast={(msg, type) => addToast(msg, type)} />;
      case 'settings':
        return <SettingsPage onShowToast={(msg, type) => addToast(msg, type)} />;
      default:
        return <DashboardOverview onNavigate={setActiveTab} onShowToast={(msg, type) => addToast(msg, type)} />;
    }
  };

  return (
    <div className="min-h-screen bg-blackhole-void text-slate-100 font-sans selection:bg-brand-500 selection:text-white transition-colors duration-200 blackhole-bg relative overflow-x-hidden">
      {/* Animated Black Hole Canvas Background */}
      <BlackHoleBackground />

      {/* Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
        mobileOpen={mobileSidebarOpen}
        setMobileOpen={setMobileSidebarOpen}
      />

      {/* Main Content Area - Pl-80 (320px offset) */}
      <div className={`relative z-10 transition-all duration-300 ${sidebarCollapsed ? 'lg:pl-20' : 'lg:pl-80'}`}>
        {/* Header */}
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onOpenCommand={() => setCommandOpen(true)}
          onToggleNotifications={() => setNotificationsOpen(!notificationsOpen)}
          unreadCount={unreadCount}
          onOpenMobileMenu={() => setMobileSidebarOpen(true)}
        />

        {/* Page Content Container */}
        <main className="p-4 sm:p-5 w-full max-w-none">
          {renderActivePage()}
        </main>
      </div>

      {/* Slide-over Notifications Drawer */}
      <NotificationPanel
        isOpen={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
        notifications={notificationsList}
        onMarkAllAsRead={handleMarkAllRead}
        onClearAll={handleClearAllNotifs}
        onItemClick={handleNotificationItemClick}
      />

      {/* Cmd + K Command Palette Modal */}
      <CommandMenu
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectTab={setActiveTab}
      />

      {/* Toast Feedback Popup */}
      <ToastContainer toasts={toasts} onDismiss={removeToast} />
    </div>
  );
};

const AuthWrapper: React.FC = () => {
  const [authView, setAuthView] = useState<'login' | 'signup'>('login');

  return (
    <ProtectedRoute
      fallback={
        authView === 'login' ? (
          <Login onSwitchToSignup={() => setAuthView('signup')} />
        ) : (
          <Signup onSwitchToLogin={() => setAuthView('login')} />
        )
      }
    >
      <MainDashboardLayout />
    </ProtectedRoute>
  );
};

export const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AuthProvider>
          <AuthWrapper />
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
};

export default App;
