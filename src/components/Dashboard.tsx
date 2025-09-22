import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Card, Badge, Button } from './ui';

export const Dashboard: React.FC = () => {
  const { user, switchUserRole } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const statsData = user.role === 'student' ? [
    {
      title: 'My Room Status',
      value: 'Assigned',
      icon: '🏠',
      color: 'bg-success' as const,
      change: 'Hinman Hall - Room 301',
    },
    {
      title: 'Maintenance Requests',
      value: '2',
      icon: '🔧',
      color: 'bg-warning' as const,
      change: '1 open, 1 resolved',
    },
    {
      title: 'Application Status',
      value: 'Approved',
      icon: '✅',
      color: 'bg-success' as const,
      change: 'Fall 2024 - Spring 2025',
    },
    {
      title: 'Payment Status',
      value: 'Current',
      icon: '💳',
      color: 'bg-primary' as const,
      change: 'Next due: Oct 15',
    },
  ] : [
    {
      title: 'Total Buildings',
      value: '12',
      icon: '🏢',
      color: 'bg-primary' as const,
      change: '+2 this year',
    },
    {
      title: 'Available Rooms',
      value: '156',
      icon: '🏠',
      color: 'bg-info' as const,
      change: '-12 from last week',
    },
    {
      title: 'Active Students',
      value: '1,248',
      icon: '👥',
      color: 'bg-success' as const,
      change: '+24 new this month',
    },
    {
      title: 'Open Maintenance',
      value: '12',
      icon: '🔧',
      color: 'bg-warning' as const,
      change: '3 urgent requests',
    },
  ];

  const quickActions = [
    { label: 'View Buildings', color: 'primary' as const, onClick: () => navigate('/buildings') },
    { label: 'Manage Applications', color: 'secondary' as const, onClick: () => navigate('/applications') },
    { label: 'Room Assignments', color: 'secondary' as const, onClick: () => navigate('/assignments') },
    { label: 'Maintenance Requests', color: 'secondary' as const, onClick: () => navigate('/maintenance') },
  ];

  const studentActions = [
    { label: 'View My Requests', color: 'primary' as const, onClick: () => navigate('/maintenance') },
    { label: 'Submit Maintenance Request', color: 'secondary' as const, onClick: () => navigate('/maintenance') },
    { label: 'Apply for Housing', color: 'secondary' as const, onClick: () => navigate('/application') },
    { label: 'Update Preferences', color: 'secondary' as const, onClick: () => {} },
  ];

  const recentActivity = [
    {
      type: 'application',
      message: 'New housing application submitted by Alex Johnson',
      time: '5 minutes ago',
      status: 'pending' as const,
    },
    {
      type: 'assignment',
      message: 'Room HIN-301 assigned to Sarah Williams',
      time: '1 hour ago',
      status: 'success' as const,
    },
    {
      type: 'maintenance',
      message: 'Maintenance request completed for CIW-205',
      time: '3 hours ago',
      status: 'success' as const,
    },
    {
      type: 'application',
      message: 'Application approved for Michael Chen',
      time: '1 day ago',
      status: 'success' as const,
    },
  ];

  const currentDateTime = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Enhanced Header Section - Full width */}
      <div className="relative mb-8">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-primary/10"></div>

        <div className="relative p-6 bg-white border-b border-gray-100 shadow-sm">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col xl:flex-row xl:justify-between xl:items-center space-y-4 xl:space-y-0">
              {/* Left section - User info with horizontal layout */}
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-md">
                  {user.firstName.charAt(0)}{user.lastName.charAt(0)}
                </div>
                <div className="flex-1">
                  <h1 className="text-2xl font-bold text-gray-900">
                    Welcome back, {user.firstName}
                  </h1>
                  <div className="flex items-center space-x-4 mt-1">
                    <p className="text-gray-600 flex items-center space-x-2">
                      <span>📅</span>
                      <span className="text-sm">{currentDateTime}</span>
                    </p>
                    <Badge
                      variant="primary"
                      className="bg-primary text-white border-0 px-2 py-1 text-xs font-medium"
                    >
                      {user.role.charAt(0).toUpperCase() + user.role.slice(1)} Portal
                    </Badge>
                    <span className="text-xs text-gray-500">• Active Session</span>
                  </div>
                </div>
              </div>

              {/* Right section - Demo Role Switcher */}
              <div className="flex items-center space-x-3">
                <div className="text-sm text-gray-500 font-medium hidden lg:block">Demo Portal Switcher</div>
                <div className="flex space-x-2">
                  <Button
                    size="sm"
                    variant={user.role === 'admin' ? 'primary' : 'outline'}
                    className={`${user.role === 'admin' ? 'shadow-md' : 'hover:shadow-sm'} transition-all`}
                    onClick={() => switchUserRole('admin')}
                  >
                    👤 Admin
                  </Button>
                  <Button
                    size="sm"
                    variant={user.role === 'staff' ? 'primary' : 'outline'}
                    className={`${user.role === 'staff' ? 'shadow-md' : 'hover:shadow-sm'} transition-all`}
                    onClick={() => switchUserRole('staff')}
                  >
                    👥 Staff
                  </Button>
                  <Button
                    size="sm"
                    variant={user.role === 'student' ? 'primary' : 'outline'}
                    className={`${user.role === 'student' ? 'shadow-md' : 'hover:shadow-sm'} transition-all`}
                    onClick={() => switchUserRole('student')}
                  >
                    🎓 Student
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Layout with Sidebar */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          {/* Sidebar - Quick Actions */}
          <div className="w-full lg:w-80 flex-shrink-0 order-2 lg:order-1">
            <div className="lg:sticky lg:top-8">
              {/* Mobile: Horizontal scroll for quick actions */}
              <div className="lg:hidden mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 px-1">Quick Actions</h3>
                <div className="flex space-x-3 overflow-x-auto pb-2">
                  {(user.role === 'student' ? studentActions : quickActions).map((action, index) => (
                    <button
                      key={index}
                      onClick={action.onClick}
                      className={`flex-shrink-0 flex items-center space-x-2 px-4 py-3 rounded-lg border transition-all duration-200 hover:shadow-md text-sm whitespace-nowrap ${
                        action.color === 'primary'
                          ? 'border-primary bg-primary text-white hover:bg-primary-hover shadow-sm'
                          : 'border-gray-200 bg-white text-gray-700 hover:border-primary hover:bg-primary/5'
                      }`}
                    >
                      <span className="font-medium">{action.label}</span>
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  ))}
                </div>
              </div>

              {/* Desktop: Full sidebar */}
              <div className="hidden lg:block">
                <Card className="overflow-hidden shadow-lg border-gray-200">
                  <Card.Header className="bg-gradient-to-r from-primary/5 to-primary/10 border-b border-gray-100 p-5">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white text-sm font-bold shadow-sm">
                        ⚡
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900">Quick Actions</h3>
                    </div>
                  </Card.Header>
                  <Card.Body className="bg-white p-4">
                    <div className="space-y-2">
                      {(user.role === 'student' ? studentActions : quickActions).map((action, index) => (
                        <button
                          key={index}
                          onClick={action.onClick}
                          className={`group flex items-center justify-between w-full p-3 rounded-lg border transition-all duration-200 hover:shadow-md text-sm ${
                            action.color === 'primary'
                              ? 'border-primary bg-primary text-white hover:bg-primary-hover shadow-sm'
                              : 'border-gray-200 bg-white text-gray-700 hover:border-primary hover:bg-primary/5'
                          }`}
                        >
                          <span className="font-medium">{action.label}</span>
                          <svg
                            className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                      ))}
                    </div>
                  </Card.Body>
                </Card>

                {/* Key Metrics Summary in Sidebar */}
                <Card className="mt-6 overflow-hidden shadow-lg border-gray-200">
                  <Card.Header className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-100 p-5">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-info rounded-lg flex items-center justify-center text-white text-sm font-bold shadow-sm">
                        📊
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900">Key Metrics</h3>
                    </div>
                  </Card.Header>
                  <Card.Body className="bg-white p-4">
                    <div className="space-y-3">
                      {statsData.slice(0, 2).map((stat, index) => {
                        const getNavigationPath = (title: string, userRole: string) => {
                          const titleLower = title.toLowerCase();
                          if (titleLower.includes('maintenance')) return '/maintenance';
                          if (titleLower.includes('application')) {
                            return userRole === 'student' ? '/application' : '/applications';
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
                            className="p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
                            onClick={() => {
                              const path = getNavigationPath(stat.title, user.role);
                              navigate(path);
                            }}
                          >
                            <div className="flex items-center space-x-3">
                              <div className={`${stat.color} rounded-md p-1.5 text-white flex-shrink-0 text-sm`}>
                                {stat.icon}
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="text-xs font-medium text-gray-500 truncate">
                                  {stat.title}
                                </p>
                                <p className="text-sm font-bold text-gray-900">
                                  {stat.value}
                                </p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </Card.Body>
                </Card>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 min-w-0 order-1 lg:order-2">
            {/* System Overview Cards - Top Priority */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {statsData.map((stat, index) => {
                const getNavigationPath = (title: string, userRole: string) => {
                  const titleLower = title.toLowerCase();
                  if (titleLower.includes('maintenance')) return '/maintenance';
                  if (titleLower.includes('application')) {
                    return userRole === 'student' ? '/application' : '/applications';
                  }
                  if (titleLower.includes('room') || titleLower.includes('building')) {
                    return userRole === 'student' ? '/dashboard' : '/buildings';
                  }
                  if (titleLower.includes('payment')) return '/dashboard';
                  if (titleLower.includes('student')) return '/assignments';
                  return '/dashboard';
                };

                return (
                  <Card
                    key={index}
                    hover
                    className="p-4 cursor-pointer shadow-md border-gray-200 hover:shadow-lg hover:border-primary/20 transition-all"
                    onClick={() => {
                      const path = getNavigationPath(stat.title, user.role);
                      navigate(path);
                    }}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`${stat.color} rounded-lg p-2 text-white flex-shrink-0 shadow-sm`}>
                        {stat.icon}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium text-gray-500 truncate">
                          {stat.title}
                        </p>
                        <p className="text-lg font-bold text-gray-900">
                          {stat.value}
                        </p>
                        <p className="text-xs text-gray-600 truncate">
                          {stat.change}
                        </p>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>

            {/* Enhanced Recent Activity - Primary Content */}
            <Card className="overflow-hidden shadow-lg border-gray-200 mb-8">
              <Card.Header className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-100 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-info rounded-xl flex items-center justify-center text-white text-lg font-bold shadow-md">
                      📋
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">Recent Activity</h3>
                  </div>
                  <Badge variant="outline" size="sm" className="text-gray-500 px-3 py-1">
                    Live
                  </Badge>
                </div>
              </Card.Header>
              <Card.Body className="p-0 bg-white">
                <div className="divide-y divide-gray-100">
                  {recentActivity.map((activity, index) => (
                    <div
                      key={index}
                      className="p-5 hover:bg-gray-50 transition-colors group cursor-pointer"
                      onClick={() => {
                        if (activity.type === 'maintenance') navigate('/maintenance');
                        else if (activity.type === 'application') navigate(user.role === 'student' ? '/application' : '/applications');
                        else if (activity.type === 'assignment') navigate('/assignments');
                      }}
                    >
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg font-medium shadow-sm ${
                            activity.status === 'success'
                              ? 'bg-success-light text-success'
                              : 'bg-warning-light text-warning'
                          }`}>
                            {activity.type === 'application' ? '📄' :
                             activity.type === 'assignment' ? '🏠' : '🔧'}
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 group-hover:text-primary transition-colors mb-2">
                            {activity.message}
                          </p>
                          <div className="flex items-center space-x-2">
                            <Badge
                              variant={activity.status === 'success' ? 'success' : 'warning'}
                              size="sm"
                              className="text-xs px-2 py-1"
                            >
                              {activity.type}
                            </Badge>
                            <span className="text-xs text-gray-500">
                              {activity.time}
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-col items-center space-y-1 flex-shrink-0">
                          <div className={`w-3 h-3 rounded-full ${
                            activity.status === 'success' ? 'bg-success' : 'bg-warning'
                          }`}></div>
                          <svg
                            className="w-4 h-4 text-gray-400 group-hover:text-primary transform group-hover:translate-x-1 transition-all"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-5 bg-gray-50 border-t border-gray-100">
                  <Button variant="outline" size="sm" className="w-full text-gray-600 hover:text-primary py-3">
                    View All Activity
                  </Button>
                </div>
              </Card.Body>
            </Card>

            {/* Enhanced Role-specific content */}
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
                <Card.Body className="bg-white p-6">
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
                        <div className="text-center p-4 bg-gray-50 rounded-xl">
                          <p className="text-sm text-gray-500 mb-1">Room Type</p>
                          <p className="font-semibold text-gray-900">Double</p>
                        </div>
                        <div className="text-center p-4 bg-gray-50 rounded-xl">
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
                            <span className="text-gray-600">Monthly Rate:</span>
                            <span className="font-medium">$1,200</span>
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

            {/* Enhanced Admin/Staff Overview - Primary System Status */}
            {user.role !== 'student' && (
              <div className="space-y-8">
                {/* System Overview - Featured prominently */}
                <Card className="overflow-hidden shadow-lg border-gray-200">
                  <Card.Header className="bg-gradient-to-r from-primary/5 to-primary/10 border-b border-gray-100 p-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-info rounded-xl flex items-center justify-center text-white text-lg font-bold shadow-md">
                        📊
                      </div>
                      <h3 className="text-2xl font-semibold text-gray-900">System Overview</h3>
                    </div>
                  </Card.Header>
                  <Card.Body className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      <div className="p-5 bg-gray-50 rounded-xl hover:shadow-md transition-all cursor-pointer" onClick={() => navigate('/buildings')}>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm text-gray-600 font-medium">Occupancy Rate</span>
                          <span className="text-2xl font-bold text-primary">89%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div className="bg-primary h-3 rounded-full transition-all" style={{ width: '89%' }}></div>
                        </div>
                      </div>
                      <div className="p-5 bg-gray-50 rounded-xl hover:shadow-md transition-all cursor-pointer" onClick={() => navigate('/applications')}>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm text-gray-600 font-medium">Application Processing</span>
                          <span className="text-2xl font-bold text-success">94%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div className="bg-success h-3 rounded-full transition-all" style={{ width: '94%' }}></div>
                        </div>
                      </div>
                      <div className="text-center p-5 border-2 border-gray-200 rounded-xl hover:border-warning hover:shadow-md transition-all cursor-pointer" onClick={() => navigate('/applications')}>
                        <p className="text-sm text-gray-500 font-medium mb-2">Pending Applications</p>
                        <p className="text-3xl font-bold text-warning">24</p>
                      </div>
                      <div className="text-center p-5 border-2 border-gray-200 rounded-xl hover:border-error hover:shadow-md transition-all cursor-pointer" onClick={() => navigate('/maintenance')}>
                        <p className="text-sm text-gray-500 font-medium mb-2">Open Maintenance</p>
                        <p className="text-3xl font-bold text-error">12</p>
                      </div>
                    </div>
                  </Card.Body>
                </Card>

                {/* Alerts Section - Prominent Display */}
                <Card className="overflow-hidden shadow-lg border-gray-200">
                  <Card.Header className="bg-gradient-to-r from-warning/5 to-warning/10 border-b border-gray-100 p-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-warning rounded-xl flex items-center justify-center text-white text-lg font-bold shadow-md">
                        🔔
                      </div>
                      <h3 className="text-2xl font-semibold text-gray-900">System Alerts</h3>
                    </div>
                  </Card.Header>
                  <Card.Body className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="p-5 bg-warning-light border border-warning/20 rounded-xl hover:shadow-md transition-all cursor-pointer" onClick={() => navigate('/maintenance')}>
                        <div className="flex items-center space-x-3 mb-3">
                          <div className="w-8 h-8 bg-warning rounded-lg flex items-center justify-center text-white text-sm font-bold">
                            🔧
                          </div>
                          <p className="text-lg font-semibold text-warning">3 Urgent Maintenance</p>
                        </div>
                        <p className="text-sm text-gray-600">Requires immediate attention</p>
                      </div>
                      <div className="p-5 bg-info-light border border-info/20 rounded-xl hover:shadow-md transition-all cursor-pointer" onClick={() => navigate('/applications')}>
                        <div className="flex items-center space-x-3 mb-3">
                          <div className="w-8 h-8 bg-info rounded-lg flex items-center justify-center text-white text-sm font-bold">
                            📄
                          </div>
                          <p className="text-lg font-semibold text-info">12 New Applications</p>
                        </div>
                        <p className="text-sm text-gray-600">Awaiting review</p>
                      </div>
                      <div className="p-5 bg-success-light border border-success/20 rounded-xl hover:shadow-md transition-all">
                        <div className="flex items-center space-x-3 mb-3">
                          <div className="w-8 h-8 bg-success rounded-lg flex items-center justify-center text-white text-sm font-bold">
                            ✅
                          </div>
                          <p className="text-lg font-semibold text-success">System Status: Good</p>
                        </div>
                        <p className="text-sm text-gray-600">All systems operational</p>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};