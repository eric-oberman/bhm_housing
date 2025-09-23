import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { LoginPage } from './components/auth/LoginPage';
import { Dashboard } from './components/Dashboard';
import { ApplicationWizard } from './components/applications/ApplicationWizard';
import { BuildingManagement } from './components/buildings/BuildingManagement';
import { RoomAssignment } from './components/assignments/RoomAssignment';
import { MaintenanceRequests } from './components/maintenance/MaintenanceRequests';
import { Analytics } from './components/analytics/Analytics';
import { CommunicationsCenter } from './components/communications/CommunicationsCenter';
import { FinancialDashboard } from './components/finance/FinancialDashboard';
import { StudentRoster } from './components/students/StudentRoster';
import { UserManagement } from './components/admin/UserManagement';
import { FormBuilder } from './components/admin/FormBuilder';
import { ConferenceRoomBooking } from './components/booking/ConferenceRoomBooking';
import { RoomChangeRequest } from './components/students/RoomChangeRequest';
import { Button, Badge, Spinner } from './components/ui';

const AppContent: React.FC = () => {
  const { user, isLoading, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Menu state and ref for click-outside detection
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const handleMenuToggle = () => {
    setIsMenuOpen(prev => !prev);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  // Handle click outside and escape key
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        closeMenu();
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenu();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isMenuOpen]);

  const handleMenuItemClick = (path: string) => {
    navigate(path);
    closeMenu();
  };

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

  // Reorganized navigation with better categorization
  const navigationItems = [
    // Home - always visible
    { path: '/dashboard', label: 'Home', icon: '🏠', roles: ['admin', 'staff', 'student'], priority: 1, core: true },

    // Student Navigation - Housing & Applications
    { path: '/application', label: 'My Housing', icon: '🏠', roles: ['student'], priority: 10, category: 'housing' },
    { path: '/application', label: 'Apply for Housing', icon: '📝', roles: ['student'], priority: 11, category: 'housing' },
    { path: '/room-changes', label: 'Room Change Request', icon: '🔄', roles: ['student'], priority: 12, category: 'housing' },

    // Student Navigation - Services
    { path: '/maintenance', label: 'Maintenance Requests', icon: '🔧', roles: ['student'], priority: 20, category: 'services' },
    { path: '/finance', label: 'Payment Portal', icon: '💳', roles: ['student'], priority: 21, category: 'services' },

    // Student Navigation - Community
    { path: '/students', label: 'Find Roommates', icon: '👥', roles: ['student'], priority: 30, category: 'community' },
    { path: '/conference-rooms', label: 'Book Conference Room', icon: '📅', roles: ['student'], priority: 31, category: 'community' },

    // Admin/Staff - Student Management
    { path: '/students', label: 'Student Roster', icon: '👥', roles: ['admin', 'staff'], priority: 10, category: 'student-mgmt' },
    { path: '/assignments', label: 'Room Assignments', icon: '🎯', roles: ['admin', 'staff'], priority: 11, category: 'student-mgmt' },
    { path: '/room-changes', label: 'Room Changes', icon: '🔄', roles: ['admin', 'staff'], priority: 12, category: 'student-mgmt' },

    // Admin/Staff - Property Management
    { path: '/buildings', label: 'Buildings & Rooms', icon: '🏢', roles: ['admin', 'staff'], priority: 20, category: 'property' },
    { path: '/maintenance', label: 'Maintenance Requests', icon: '🔧', roles: ['admin', 'staff'], priority: 21, category: 'property' },
    { path: '/analytics', label: 'Analytics', icon: '📊', roles: ['admin', 'staff'], priority: 22, category: 'property' },

    // Admin/Staff - Administrative
    { path: '/users', label: 'User Management', icon: '👤', roles: ['admin'], priority: 30, category: 'admin' },
    { path: '/forms', label: 'Form Builder', icon: '🛠️', roles: ['admin'], priority: 31, category: 'admin' },
    { path: '/communications', label: 'Communications', icon: '📬', roles: ['admin', 'staff'], priority: 32, category: 'admin' },
    { path: '/finance', label: 'Financial Dashboard', icon: '💰', roles: ['admin', 'staff'], priority: 33, category: 'admin' },

    // Admin/Staff - Community
    { path: '/conference-rooms', label: 'Conference Rooms', icon: '📅', roles: ['admin', 'staff'], priority: 40, category: 'community' },
  ];

  const filteredNavItems = navigationItems
    .filter(item => item.roles.includes(user.role))
    .sort((a, b) => a.priority - b.priority);


  const isActiveRoute = (path: string) => {
    return location.pathname === path || (path === '/dashboard' && location.pathname === '/');
  };

  return (
    <div className="min-h-screen bg-[var(--gray-25)]">
      {/* Enhanced Compact Header with Official Binghamton Green */}
      <header className="bg-gradient-to-r from-[#005A43] via-[#169B62] to-[#005A43] border-b border-[#004A36] shadow-lg sticky top-0 z-40" style={{backgroundImage: 'linear-gradient(90deg, #005A43 0%, #169B62 50%, #005A43 100%)'}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Compact Logo */}
            <div className="flex items-center space-x-3">
              <div
                className="flex items-center space-x-2 cursor-pointer group"
                onClick={() => navigate('/dashboard')}
              >
                <div className="w-9 h-9 bg-[#005A43] border border-white/30 rounded-lg flex items-center justify-center text-white font-bold text-sm group-hover:bg-[#004A36] transition-all shadow-md">
                  BU
                </div>
                <div className="hidden sm:block">
                  <h1 className="text-lg font-bold text-white group-hover:text-green-100 transition-colors">
                    Housing Portal
                  </h1>
                </div>
              </div>
            </div>


            {/* Compact User Menu */}
            <div className="flex items-center space-x-2">

              <div className="hidden md:flex items-center space-x-2">
                <div className="text-right">
                  <p className="text-xs font-medium text-white hidden lg:block">
                    {user.firstName} {user.lastName}
                  </p>
                  <Badge
                    variant="primary"
                    className="bg-[#005A43] text-white border-0 text-xs px-2 py-0.5"
                  >
                    {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                  </Badge>
                </div>
                <div className="w-7 h-7 bg-[#005A43] border border-white/30 rounded-full flex items-center justify-center text-white text-xs font-medium">
                  {user.firstName.charAt(0)}{user.lastName.charAt(0)}
                </div>
              </div>

              {/* Click-to-Toggle Hamburger Menu */}
              <div className="relative" ref={menuRef}>
                <button
                  onClick={handleMenuToggle}
                  className="flex items-center space-x-1 px-2 py-1 text-xs text-white border-white/30 hover:bg-white/15 transition-colors rounded-md border"
                  aria-label="Navigation menu"
                  aria-expanded={isMenuOpen}
                  aria-haspopup="true"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                  <span className="hidden sm:inline">Menu</span>
                </button>

                {/* Menu - Fully Conditional Rendering */}
                {isMenuOpen && (
                  <>
                    {/* Backdrop Overlay */}
                    <div
                      className="fixed inset-0 bg-black bg-opacity-25 z-[9998]"
                      onClick={closeMenu}
                    />

                    {/* Menu Panel */}
                    <div
                      ref={menuRef}
                      className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-[99999] max-h-[80vh] overflow-y-auto"
                    >
                      <div className="px-3 py-2 border-b border-gray-100">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Navigation</p>
                      </div>

                      {/* All Navigation Items */}
                      {filteredNavItems.map((item) => (
                        <button
                          key={`${item.path}-${item.label}`}
                          onClick={() => handleMenuItemClick(item.path)}
                          className={`flex items-center space-x-3 w-full px-3 py-2 text-sm transition-colors ${
                            isActiveRoute(item.path)
                              ? 'bg-[#f0fdf4] text-[#005A43] font-medium'
                              : 'text-gray-700 hover:bg-[#f0fdf4] hover:text-[#005A43]'
                          }`}
                        >
                          <span className="text-base">{item.icon}</span>
                          <span>{item.label}</span>
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              <Button
                variant="outline"
                size="sm"
                className="text-white border-white/30 hover:bg-white/15 px-2 py-1 text-xs"
                onClick={logout}
              >
                <span className="hidden sm:inline">Logout</span>
                <span className="sm:hidden">Logout</span>
              </Button>

            </div>
          </div>
        </div>

      </header>

      {/* Compact Breadcrumb with Quick Actions */}
      <div className="bg-[var(--white)] border-b border-[var(--gray-200)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center space-x-2 text-xs">
              <button
                onClick={() => navigate('/dashboard')}
                className="text-[#005A43] hover:text-[#169B62] font-medium"
              >
                Home
              </button>
              {location.pathname !== '/dashboard' && location.pathname !== '/' && (
                <>
                  <span className="text-[#169B62]/60">›</span>
                  <span className="text-gray-700 font-medium">
                    {filteredNavItems.find(item => item.path === location.pathname)?.label || 'Page'}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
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
            <Route path="/applications" element={<Navigate to="/assignments" replace />} />
            <Route path="/buildings" element={<BuildingManagement />} />
            <Route path="/students" element={<StudentRoster />} />
            <Route path="/directory" element={<StudentRoster />} />
            <Route path="/assignments" element={<RoomAssignment />} />
            <Route path="/communications" element={<CommunicationsCenter />} />
            <Route path="/finance" element={<FinancialDashboard />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/users" element={<UserManagement />} />
            <Route path="/forms" element={<FormBuilder />} />
            <Route path="/conference-rooms" element={<ConferenceRoomBooking />} />
            <Route path="/room-changes" element={<RoomChangeRequest />} />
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
