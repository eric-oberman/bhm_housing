import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { LoginPage } from './components/auth/LoginPage';
import { Dashboard } from './components/Dashboard';
import { ApplicationWizard } from './components/applications/ApplicationWizard';
import { ApplicationReview } from './components/staff/ApplicationReview';
import { BuildingManagement } from './components/buildings/BuildingManagement';
import { RoomAssignment } from './components/assignments/RoomAssignment';
import { MaintenanceRequests } from './components/maintenance/MaintenanceRequests';
import { Analytics } from './components/analytics/Analytics';
import { CommunicationsCenter } from './components/communications/CommunicationsCenter';
import { FinancialDashboard } from './components/finance/FinancialDashboard';
import { StudentRoster } from './components/students/StudentRoster';
import { DemoScenarios } from './components/demo/DemoScenarios';
import { Button, Badge, Spinner } from './components/ui';

const AppContent: React.FC = () => {
  const { user, isLoading, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Spinner size="lg" />
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginPage />;
  }

  const navigationItems = [
    { path: '/dashboard', label: 'Dashboard', icon: '🏠', roles: ['admin', 'staff', 'student'] },
    { path: '/maintenance', label: 'Maintenance', icon: '🔧', roles: ['admin', 'staff', 'student'] },
    { path: '/buildings', label: 'Buildings', icon: '🏢', roles: ['admin', 'staff'] },
    { path: '/students', label: 'Students', icon: '👥', roles: ['admin', 'staff'] },
    { path: '/directory', label: 'Directory', icon: '📖', roles: ['student'] },
    { path: '/applications', label: 'Applications', icon: '📋', roles: ['admin', 'staff'] },
    { path: '/assignments', label: 'Assignments', icon: '🎯', roles: ['admin', 'staff'] },
    { path: '/communications', label: 'Communications', icon: '📬', roles: ['admin', 'staff'] },
    { path: '/finance', label: 'Finance', icon: '💰', roles: ['admin', 'staff'] },
    { path: '/analytics', label: 'Analytics', icon: '📊', roles: ['admin', 'staff'] },
    { path: '/demo', label: 'Demo', icon: '🎭', roles: ['admin', 'staff', 'student'] },
  ];

  const filteredNavItems = navigationItems.filter(item => item.roles.includes(user.role));

  const isActiveRoute = (path: string) => {
    return location.pathname === path || (path === '/dashboard' && location.pathname === '/');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Enhanced Header with University Branding */}
      <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo and Brand */}
            <div className="flex items-center space-x-4">
              <div
                className="flex items-center space-x-3 cursor-pointer group"
                onClick={() => navigate('/dashboard')}
              >
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-lg group-hover:bg-primary-hover transition-colors">
                  BU
                </div>
                <div className="hidden sm:block">
                  <h1 className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors">
                    Housing System
                  </h1>
                  <p className="text-xs text-gray-500 -mt-1">Binghamton University</p>
                </div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-1">
              {filteredNavItems.map((item) => (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActiveRoute(item.path)
                      ? 'bg-primary text-white shadow-md'
                      : 'text-gray-600 hover:text-primary hover:bg-primary-light'
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>

            {/* User Menu */}
            <div className="flex items-center space-x-4">
              <div className="hidden lg:flex items-center space-x-3">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">
                    {user.firstName} {user.lastName}
                  </p>
                  <p className="text-xs text-gray-500">
                    {user.role.charAt(0).toUpperCase() + user.role.slice(1)} Portal
                  </p>
                </div>
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-medium">
                  {user.firstName.charAt(0)}{user.lastName.charAt(0)}
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Badge
                  variant="primary"
                  className="hidden sm:inline-flex bg-primary-light text-primary border border-primary/20"
                >
                  {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                </Badge>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-gray-600 border-gray-300 hover:bg-gray-50 hover:text-gray-900"
                  onClick={logout}
                >
                  Sign Out
                </Button>
              </div>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {isMobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-4 py-3 space-y-2">
              {filteredNavItems.map((item) => (
                <button
                  key={item.path}
                  onClick={() => {
                    navigate(item.path);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`flex items-center space-x-3 w-full px-3 py-2 rounded-lg text-left text-sm font-medium transition-colors ${
                    isActiveRoute(item.path)
                      ? 'bg-primary text-white'
                      : 'text-gray-600 hover:text-primary hover:bg-primary-light'
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              ))}
              <div className="pt-3 mt-3 border-t border-gray-200">
                <div className="flex items-center space-x-3 px-3 py-2">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-medium">
                    {user.firstName.charAt(0)}{user.lastName.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {user.firstName} {user.lastName}
                    </p>
                    <p className="text-xs text-gray-500">
                      {user.role.charAt(0).toUpperCase() + user.role.slice(1)} Portal
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Breadcrumb Navigation */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 py-3 text-sm">
            <button
              onClick={() => navigate('/dashboard')}
              className="text-gray-500 hover:text-primary"
            >
              Dashboard
            </button>
            {location.pathname !== '/dashboard' && location.pathname !== '/' && (
              <>
                <span className="text-gray-300">/</span>
                <span className="text-gray-900 font-medium">
                  {filteredNavItems.find(item => item.path === location.pathname)?.label || 'Page'}
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/application" element={<ApplicationWizard
              onComplete={(data) => {
                console.log('Application submitted:', data);
                alert('Application submitted successfully!');
              }}
              onCancel={() => window.history.back()}
            />} />
            <Route path="/maintenance" element={<MaintenanceRequests />} />
            <Route path="/applications" element={<ApplicationReview />} />
            <Route path="/buildings" element={<BuildingManagement />} />
            <Route path="/students" element={<StudentRoster />} />
            <Route path="/directory" element={<StudentRoster />} />
            <Route path="/assignments" element={<RoomAssignment />} />
            <Route path="/communications" element={<CommunicationsCenter />} />
            <Route path="/finance" element={<FinancialDashboard />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/demo" element={<DemoScenarios />} />
            <Route path="*" element={
              <div className="text-center py-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Feature Coming Soon
                </h2>
                <p className="text-gray-600">
                  This feature is still in development.
                </p>
              </div>
            } />
          </Routes>
        </main>
      </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;
