import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Card, Badge, Button } from '../ui';

interface UserAccount {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: 'student' | 'staff' | 'admin';
  status: 'active' | 'inactive' | 'suspended';
  permissions: string[];
  department?: string;
  lastLogin?: string;
  createdAt: string;
}

const mockUsers: UserAccount[] = [
  {
    id: 'user-001',
    firstName: 'Demo',
    lastName: 'Admin',
    email: 'admin@binghamton.edu',
    role: 'admin',
    status: 'active',
    permissions: ['all'],
    department: 'Housing Administration',
    lastLogin: '2024-01-15T10:30:00Z',
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'user-002',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'housing.director@binghamton.edu',
    role: 'staff',
    status: 'active',
    permissions: ['view_students', 'manage_applications', 'manage_assignments', 'view_analytics'],
    department: 'Housing Services',
    lastLogin: '2024-01-15T09:15:00Z',
    createdAt: '2024-01-02T00:00:00Z',
  },
  {
    id: 'user-003',
    firstName: 'Mike',
    lastName: 'Rodriguez',
    email: 'maintenance.staff@binghamton.edu',
    role: 'staff',
    status: 'active',
    permissions: ['view_maintenance', 'manage_maintenance'],
    department: 'Facilities Management',
    lastLogin: '2024-01-14T16:45:00Z',
    createdAt: '2024-01-03T00:00:00Z',
  },
  {
    id: 'user-004',
    firstName: 'Lisa',
    lastName: 'Chen',
    email: 'finance.staff@binghamton.edu',
    role: 'staff',
    status: 'active',
    permissions: ['view_finance', 'manage_finance', 'view_analytics'],
    department: 'Student Financial Services',
    lastLogin: '2024-01-13T11:20:00Z',
    createdAt: '2024-01-04T00:00:00Z',
  },
];

const availablePermissions = [
  { id: 'view_students', name: 'View Students', description: 'Access to student roster and information' },
  { id: 'manage_students', name: 'Manage Students', description: 'Edit student information and status' },
  { id: 'view_applications', name: 'View Applications', description: 'Access to housing applications' },
  { id: 'manage_applications', name: 'Manage Applications', description: 'Review and approve applications' },
  { id: 'view_assignments', name: 'View Assignments', description: 'Access to room assignments' },
  { id: 'manage_assignments', name: 'Manage Assignments', description: 'Create and modify room assignments' },
  { id: 'view_maintenance', name: 'View Maintenance', description: 'Access to maintenance requests' },
  { id: 'manage_maintenance', name: 'Manage Maintenance', description: 'Process maintenance requests' },
  { id: 'view_finance', name: 'View Finance', description: 'Access to financial information' },
  { id: 'manage_finance', name: 'Manage Finance', description: 'Manage payments and billing' },
  { id: 'view_communications', name: 'View Communications', description: 'Access to communications center' },
  { id: 'manage_communications', name: 'Manage Communications', description: 'Send and manage communications' },
  { id: 'view_analytics', name: 'View Analytics', description: 'Access to analytics and reports' },
  { id: 'manage_analytics', name: 'Manage Analytics', description: 'Advanced analytics and data export' },
  { id: 'manage_users', name: 'Manage Users', description: 'Create and edit user accounts (Admin only)' },
];

export const UserManagement: React.FC = () => {
  const { user } = useAuth();
  const [selectedUser, setSelectedUser] = useState<UserAccount | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | 'admin' | 'staff' | 'student'>('all');

  if (user?.role !== 'admin') {
    return (
      <div className="space-y-6">
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔒</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Access Restricted
          </h2>
          <p className="text-gray-600">
            User management is only available to system administrators.
          </p>
        </div>
      </div>
    );
  }

  const filteredUsers = mockUsers.filter(u => {
    const matchesSearch = searchTerm === '' ||
      u.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'all' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const handleEditUser = (userToEdit: UserAccount) => {
    setSelectedUser(userToEdit);
  };

  const handleCreateUser = () => {
    setIsCreateModalOpen(true);
  };

  const handleSaveUser = () => {
    // Mock save functionality
    alert('User saved successfully! In a real implementation, this would update the user database.');
    setSelectedUser(null);
  };

  const handleDeleteUser = (userId: string) => {
    if (window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      alert('User deleted successfully! In a real implementation, this would remove the user from the database.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
          <p className="text-gray-600">Manage staff permissions and user accounts</p>
        </div>
        <Button variant="primary" onClick={handleCreateUser}>
          ➕ Create New User
        </Button>
      </div>

      {/* Filters */}
      <Card className="p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search users by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input w-full"
            />
          </div>
          <div>
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value as any)}
              className="input"
            >
              <option value="all">All Roles</option>
              <option value="admin">Administrators</option>
              <option value="staff">Staff</option>
              <option value="student">Students</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Users Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Role
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Department
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Login
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredUsers.map((userAccount) => (
                <tr key={userAccount.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-medium">
                        {userAccount.firstName.charAt(0)}{userAccount.lastName.charAt(0)}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {userAccount.firstName} {userAccount.lastName}
                        </div>
                        <div className="text-sm text-gray-500">
                          {userAccount.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Badge
                      variant={userAccount.role === 'admin' ? 'primary' : userAccount.role === 'staff' ? 'secondary' : 'outline'}
                    >
                      {userAccount.role.charAt(0).toUpperCase() + userAccount.role.slice(1)}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {userAccount.department || 'N/A'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Badge
                      variant={userAccount.status === 'active' ? 'success' : 'warning'}
                    >
                      {userAccount.status.charAt(0).toUpperCase() + userAccount.status.slice(1)}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {userAccount.lastLogin ? new Date(userAccount.lastLogin).toLocaleDateString() : 'Never'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEditUser(userAccount)}
                    >
                      Edit
                    </Button>
                    {userAccount.id !== user.id && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-red-600 hover:text-red-700"
                        onClick={() => handleDeleteUser(userAccount.id)}
                      >
                        Delete
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Edit User Modal */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-screen overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900">
                Edit User: {selectedUser.firstName} {selectedUser.lastName}
              </h3>
              <Button variant="ghost" onClick={() => setSelectedUser(null)}>
                ✕
              </Button>
            </div>

            <div className="space-y-6">
              {/* Basic Information */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    value={selectedUser.firstName}
                    className="input w-full"
                    readOnly
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    value={selectedUser.lastName}
                    className="input w-full"
                    readOnly
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={selectedUser.email}
                  className="input w-full"
                  readOnly
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Role
                  </label>
                  <select className="input w-full">
                    <option value="admin" selected={selectedUser.role === 'admin'}>Administrator</option>
                    <option value="staff" selected={selectedUser.role === 'staff'}>Staff</option>
                    <option value="student" selected={selectedUser.role === 'student'}>Student</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Status
                  </label>
                  <select className="input w-full">
                    <option value="active" selected={selectedUser.status === 'active'}>Active</option>
                    <option value="inactive" selected={selectedUser.status === 'inactive'}>Inactive</option>
                    <option value="suspended" selected={selectedUser.status === 'suspended'}>Suspended</option>
                  </select>
                </div>
              </div>

              {/* Permissions */}
              <div>
                <h4 className="text-md font-semibold text-gray-900 mb-4">Permissions</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {availablePermissions.map((permission) => (
                    <label key={permission.id} className="flex items-start space-x-3">
                      <input
                        type="checkbox"
                        checked={selectedUser.permissions.includes(permission.id) || selectedUser.permissions.includes('all')}
                        disabled={selectedUser.permissions.includes('all')}
                        className="mt-1 rounded border-gray-300 text-primary focus:ring-primary"
                      />
                      <div>
                        <div className="text-sm font-medium text-gray-900">{permission.name}</div>
                        <div className="text-xs text-gray-500">{permission.description}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
                <Button variant="outline" onClick={() => setSelectedUser(null)}>
                  Cancel
                </Button>
                <Button variant="primary" onClick={handleSaveUser}>
                  Save Changes
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};