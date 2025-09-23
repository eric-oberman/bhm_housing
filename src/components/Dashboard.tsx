import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Card, Badge, Button } from './ui';
import { SYSTEM_CONSTANTS, MAINTENANCE_CONSTANTS, getAvailableBeds, formatCurrency } from '../data/constants';

export const Dashboard: React.FC = () => {
  const { user, switchUserRole } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  // Role-specific quick access cards for students
  const studentQuickAccess = [
    {
      title: 'View My Housing',
      icon: '🏠',
      color: 'bg-[#005A43]',
      path: '/application',
      description: 'View current housing status'
    },
    {
      title: 'Apply for Housing',
      icon: '📝',
      color: 'bg-[#169B62]',
      path: '/application',
      description: 'Submit housing application',
    },
    {
      title: 'Request Room Change',
      icon: '🔄',
      color: 'bg-purple-600',
      path: '/room-changes',
      description: 'Apply to change rooms',
    },
    {
      title: 'Submit Maintenance',
      icon: '🔧',
      color: 'bg-yellow-600',
      path: '/maintenance',
      description: 'Report room issues',
    },
    {
      title: 'Make Payment',
      icon: '💳',
      color: 'bg-blue-600',
      path: '/finance',
      description: 'Pay housing fees',
    },
    {
      title: 'Find Roommates',
      icon: '👥',
      color: 'bg-indigo-600',
      path: '/students',
      description: 'Connect with other students',
    },
    {
      title: 'Conference Rooms',
      icon: '📅',
      color: 'bg-teal-600',
      path: '/conference-rooms',
      description: 'Book study rooms'
    },
  ];

  // Quick access cards for admin/staff
  const adminQuickAccess = [
    {
      title: 'Room Assignments',
      icon: '🎯',
      color: 'bg-[#005A43]',
      path: '/assignments',
      description: 'Manage room assignments',
    },
    {
      title: 'Student Roster',
      icon: '👥',
      color: 'bg-[#169B62]',
      path: '/students',
      description: 'View all students',
    },
    {
      title: 'Building Management',
      icon: '🏢',
      color: 'bg-blue-600',
      path: '/buildings',
      description: 'Manage buildings & rooms',
    },
    {
      title: 'Maintenance Requests',
      icon: '🔧',
      color: 'bg-yellow-600',
      path: '/maintenance',
      description: 'Handle repair requests',
    },
    {
      title: 'Financial Overview',
      icon: '💰',
      color: 'bg-green-600',
      path: '/finance',
      description: 'View financial data',
    },
    {
      title: 'Analytics',
      icon: '📊',
      color: 'bg-purple-600',
      path: '/analytics',
      description: 'View system metrics',
    },
    {
      title: 'Conference Rooms',
      icon: '📅',
      color: 'bg-teal-600',
      path: '/conference-rooms',
      description: 'Manage bookings'
    },
  ];

  // Compact stats data with more relevant information
  const statsData = user.role === 'student' ? [
    {
      title: 'Room',
      value: 'HIN-301',
      icon: '🏠',
      color: 'bg-[#f0fdf4] text-[#005A43] border-[#169B62]/30' as const,
      subtitle: 'Hinman Hall',
      compact: true
    },
    {
      title: 'Status',
      value: 'Active',
      icon: '✅',
      color: 'bg-[#f0fdf4] text-[#005A43] border-[#169B62]/30' as const,
      subtitle: '2024-2025',
      compact: true
    },
    {
      title: 'Balance',
      value: '$0',
      icon: '💳',
      color: 'bg-blue-100 text-blue-700 border-blue-300' as const,
      subtitle: 'Paid in full',
      compact: true
    },
    {
      title: 'Requests',
      value: '1 Open',
      icon: '🔧',
      color: 'bg-yellow-100 text-yellow-700 border-yellow-300' as const,
      subtitle: 'Maintenance',
      compact: true
    },
  ] : [
    {
      title: 'Occupancy',
      value: `${SYSTEM_CONSTANTS.OCCUPANCY_RATE}%`,
      icon: '📊',
      color: 'bg-[#f0fdf4] text-[#005A43] border-[#169B62]/30' as const,
      subtitle: `${getAvailableBeds()} beds available`,
    },
    {
      title: 'Students',
      value: SYSTEM_CONSTANTS.TOTAL_STUDENTS.toString(),
      icon: '👥',
      color: 'bg-blue-100 text-blue-700 border-blue-300' as const,
      subtitle: 'Active residents',
    },
    {
      title: 'Maintenance',
      value: MAINTENANCE_CONSTANTS.TOTAL_OPEN_REQUESTS.toString(),
      icon: '🔧',
      color: 'bg-yellow-100 text-yellow-700 border-yellow-300' as const,
      subtitle: `${MAINTENANCE_CONSTANTS.URGENT_REQUESTS} urgent`,
    },
    {
      title: 'Assignments',
      value: '12',
      icon: '🎯',
      color: 'bg-purple-100 text-purple-700 border-purple-300' as const,
      subtitle: 'Pending placement',
    },
  ];

  const currentDateTime = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="space-y-3">
      {/* Ultra-Compact Header with Official Binghamton Green */}
      <div className="bg-gradient-to-r from-[#005A43] to-[#169B62] rounded-xl p-3 shadow-lg">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-2 sm:space-y-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-[#005A43] font-bold text-sm shadow-md">
              {user.firstName.charAt(0)}{user.lastName.charAt(0)}
            </div>
            <div>
              <h1 className="text-lg font-bold text-white" style={{ textShadow: '0 2px 6px rgba(0,0,0,0.8)' }}>
                Welcome, {user.firstName}!
              </h1>
              <div className="flex items-center space-x-2">
                <Badge
                  variant="primary"
                  className="bg-white text-[#005A43] border-0 px-2 py-0.5 text-xs"
                >
                  {user.role.charAt(0).toUpperCase() + user.role.slice(1)} View
                </Badge>
                <span className="text-xs text-green-100">{currentDateTime}</span>
              </div>
            </div>
          </div>

          {/* Compact Demo Role Switcher */}
          <div className="flex items-center bg-white/10 backdrop-blur rounded-lg p-0.5">
            <Button
              size="sm"
              variant={user.role === 'admin' ? 'primary' : 'ghost'}
              className={`text-xs px-3 py-1.5 ${
                user.role === 'admin' ? 'bg-white text-[#005A43] shadow-sm' : 'text-white hover:bg-white/20'
              }`}
              onClick={() => switchUserRole('admin')}
            >
              Admin
            </Button>
            <Button
              size="sm"
              variant={user.role === 'staff' ? 'primary' : 'ghost'}
              className={`text-xs px-3 py-1.5 ${
                user.role === 'staff' ? 'bg-white text-[#005A43] shadow-sm' : 'text-white hover:bg-white/20'
              }`}
              onClick={() => switchUserRole('staff')}
            >
              Staff
            </Button>
            <Button
              size="sm"
              variant={user.role === 'student' ? 'primary' : 'ghost'}
              className={`text-xs px-3 py-1.5 ${
                user.role === 'student' ? 'bg-white text-[#005A43] shadow-sm' : 'text-white hover:bg-white/20'
              }`}
              onClick={() => switchUserRole('student')}
            >
              Student
            </Button>
          </div>
        </div>
      </div>


      {/* Responsive Sidebar Layout Container */}
      <div className="grid grid-cols-1 xl:grid-cols-[320px_1fr] gap-6">
        {/* Quick Actions - Responsive Sidebar/Horizontal */}
        <div className="space-y-2">
          <h2 className="text-sm font-semibold text-gray-700 mb-3">Quick Actions</h2>

          {/* Desktop: Vertical Sidebar Layout */}
          <div className="hidden xl:block space-y-2">
            {(user.role === 'student' ? studentQuickAccess : adminQuickAccess).map((item, index) => (
              <div
                key={index}
                onClick={() => navigate(item.path)}
                className="flex items-center space-x-3 bg-white border border-gray-200 rounded-lg p-3 cursor-pointer hover:shadow-lg hover:border-[#005A43] transition-all group"
              >
                <div className={`w-10 h-10 ${item.color} rounded-lg flex items-center justify-center text-white text-lg shadow-sm group-hover:scale-110 transition-transform`}>
                  {item.icon}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-800">
                    {item.title}
                  </p>
                  <p className="text-xs text-gray-500">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile/Tablet: Horizontal Scrollable Grid */}
          <div className="xl:hidden">
            <div className="flex overflow-x-auto space-x-3 pb-2">
              {(user.role === 'student' ? studentQuickAccess : adminQuickAccess).map((item, index) => (
                <div
                  key={index}
                  onClick={() => navigate(item.path)}
                  className="flex-shrink-0 w-32 bg-white border border-gray-200 rounded-lg p-3 cursor-pointer hover:shadow-lg hover:border-[#005A43] transition-all group"
                >
                  <div className="flex flex-col items-center text-center space-y-2">
                    <div className={`w-8 h-8 ${item.color} rounded-lg flex items-center justify-center text-white text-lg shadow-sm group-hover:scale-110 transition-transform`}>
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-800 leading-tight">
                        {item.title}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Dashboard Content */}
        <div className="space-y-4">
          {/* Stats Grid in Main Content */}
          <div>
            <h2 className="text-sm font-semibold text-gray-700 mb-3">Dashboard Overview</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-2 gap-3">
              {statsData.map((stat, index) => {
                const getNavigationPath = (title: string, userRole: string) => {
                  const titleLower = title.toLowerCase();
                  if (titleLower.includes('maintenance')) return '/maintenance';
                  if (titleLower.includes('assignment')) {
                    return '/assignments';
                  }
                  if (titleLower.includes('application')) {
                    return '/application';
                  }
                  if (titleLower.includes('room') || titleLower.includes('building')) {
                    return userRole === 'student' ? '/dashboard' : '/buildings';
                  }
                  if (titleLower.includes('payment')) return '/dashboard';
                  if (titleLower.includes('student')) return '/assignments';
                  return '/dashboard';
                };

                return (
                  <div
                    key={index}
                    className={`${stat.color} border rounded-lg p-3 cursor-pointer hover:shadow-md transition-all bg-gradient-to-br`}
                    onClick={() => {
                      const path = getNavigationPath(stat.title, user.role);
                      navigate(path);
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-medium opacity-75">
                          {stat.title}
                        </p>
                        <p className="text-lg font-bold">
                          {stat.value}
                        </p>
                        {stat.subtitle && (
                          <p className="text-xs opacity-75">
                            {stat.subtitle}
                          </p>
                        )}
                      </div>
                      <div className="text-2xl opacity-50">
                        {stat.icon}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Alerts Section for Admin/Staff */}
          {user.role !== 'student' && (
            <div>
              <h2 className="text-sm font-semibold text-gray-700 mb-3">Quick Alerts</h2>
              <div className="bg-white border border-gray-200 rounded-lg p-3 shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <button
                    onClick={() => navigate('/maintenance')}
                    className="flex items-center justify-between p-3 bg-yellow-50 border border-yellow-200 rounded hover:bg-yellow-100 transition-colors"
                  >
                    <div className="flex items-center space-x-2">
                      <span className="text-sm">🔧</span>
                      <span className="text-xs font-medium text-yellow-700">{MAINTENANCE_CONSTANTS.URGENT_REQUESTS} Urgent</span>
                    </div>
                    <span className="text-xs text-yellow-600">View ›</span>
                  </button>
                  <button
                    onClick={() => navigate('/assignments')}
                    className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded hover:bg-blue-100 transition-colors"
                  >
                    <div className="flex items-center space-x-2">
                      <span className="text-sm">🎯</span>
                      <span className="text-xs font-medium text-blue-700">12 Assignments</span>
                    </div>
                    <span className="text-xs text-blue-600">Manage ›</span>
                  </button>
                  <button
                    onClick={() => navigate('/conference-rooms')}
                    className="flex items-center justify-between p-3 bg-[#f0fdf4] border border-[#169B62]/30 rounded hover:bg-[#f0fdf4] transition-colors"
                  >
                    <div className="flex items-center space-x-2">
                      <span className="text-sm">📅</span>
                      <span className="text-xs font-medium text-green-700">Conference Rooms</span>
                    </div>
                    <span className="text-xs text-green-600">8 available ›</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>


      {/* Streamlined Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        {/* Main Content - Takes 2 columns on large screens */}
        <div className="lg:col-span-2">
            {/* Role-specific content only */}
            {user.role === 'student' && (
              <Card className="overflow-hidden border-primary/20 shadow-lg">
                <Card.Header className="bg-gradient-to-r from-primary/5 to-primary/10 border-b border-gray-100 p-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white text-lg font-bold shadow-md">
                      🏠
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">My Housing Assignment</h3>
                  </div>
                </Card.Header>
                <Card.Body className="bg-[var(--white)] p-6">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <div className="flex items-start justify-between">
                        <div className="space-y-2">
                          <p className="text-sm text-gray-500 font-medium">Current Assignment</p>
                          <p className="text-2xl font-bold text-gray-900">Hinman Hall</p>
                          <p className="text-xl text-gray-700">Room 301</p>
                          <p className="text-sm text-gray-500">Fall 2024 - Spring 2025</p>
                        </div>
                        <Badge variant="success" className="bg-success text-white border-0 px-3 py-1">
                          Active
                        </Badge>
                      </div>

                      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                        <div className="text-center p-4 bg-[var(--gray-50)] rounded-xl">
                          <p className="text-sm text-gray-500 mb-1">Room Type</p>
                          <p className="font-semibold text-gray-900">Double</p>
                        </div>
                        <div className="text-center p-4 bg-[var(--gray-50)] rounded-xl">
                          <p className="text-sm text-gray-500 mb-1">Floor</p>
                          <p className="font-semibold text-gray-900">3rd Floor</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div className="p-5 bg-primary-light rounded-xl border border-primary/20">
                        <div className="flex items-center space-x-3 mb-4">
                          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white text-sm font-bold">
                            ℹ️
                          </div>
                          <h4 className="font-semibold text-gray-900">Room Information</h4>
                        </div>
                        <div className="space-y-3 text-sm">
                          <div className="flex justify-between py-1">
                            <span className="text-gray-600">Semester Rate:</span>
                            <span className="font-medium">{formatCurrency(SYSTEM_CONSTANTS.SEMESTER_RENT)}</span>
                          </div>
                          <div className="flex justify-between py-1">
                            <span className="text-gray-600">Meal Plan:</span>
                            <span className="font-medium">Unlimited</span>
                          </div>
                          <div className="flex justify-between py-1">
                            <span className="text-gray-600">Contract End:</span>
                            <span className="font-medium">May 15, 2025</span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-3">
                        <Button variant="primary" size="sm" className="justify-center py-3">
                          View Room Details
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => navigate('/maintenance')} className="justify-center py-3">
                          Submit Maintenance Request
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            )}

        </div>

        {/* Sidebar - Only essential information */}
        <div className="lg:col-span-1">
          {/* Student-specific upcoming items */}
          {user.role === 'student' && (
            <Card className="overflow-hidden border-blue-200 shadow-lg">
              <Card.Header className="bg-gradient-to-r from-blue-500 to-blue-600 p-4">
                <div className="flex items-center space-x-2">
                  <span className="text-lg">📅</span>
                  <h3 className="text-lg font-semibold text-white">Upcoming</h3>
                </div>
              </Card.Header>
              <Card.Body className="p-3">
                <div className="space-y-3">
                  <div className="bg-green-50 border border-green-200 rounded p-3">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-sm">💳</span>
                      <span className="text-sm font-medium text-green-700">Payment Due</span>
                    </div>
                    <p className="text-xs text-green-600">Spring semester: Jan 15</p>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded p-3">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-sm">🏠</span>
                      <span className="text-sm font-medium text-blue-700">Room Selection</span>
                    </div>
                    <p className="text-xs text-blue-600">Fall 2025: Opens March 1</p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full text-xs py-2 hover:bg-blue-50"
                    onClick={() => navigate('/application')}
                  >
                    View My Application
                  </Button>
                </div>
              </Card.Body>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};