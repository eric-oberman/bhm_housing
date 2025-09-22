import React, { useState } from 'react';
import { Card, Badge, Button, Modal } from '../ui';

interface Application {
  id: string;
  studentName: string;
  studentId: string;
  email: string;
  submittedAt: string;
  status: 'pending' | 'under-review' | 'approved' | 'rejected';
  roomType: string;
  buildings: string[];
  emergencyContact: string;
  roommateEmail?: string;
  specialNeeds?: string;
}

const mockApplications: Application[] = [
  {
    id: 'app-001',
    studentName: 'Alex Johnson',
    studentId: 'B000123456',
    email: 'ajohnson@binghamton.edu',
    submittedAt: '2024-09-15T10:30:00Z',
    status: 'pending',
    roomType: 'Double',
    buildings: ['Hinman Hall', 'College-in-the-Woods'],
    emergencyContact: 'Sarah Johnson - (607) 555-0123',
    roommateEmail: 'mjohnson@binghamton.edu',
  },
  {
    id: 'app-002',
    studentName: 'Maria Rodriguez',
    studentId: 'B000789012',
    email: 'mrodriguez@binghamton.edu',
    submittedAt: '2024-09-14T14:15:00Z',
    status: 'under-review',
    roomType: 'Single',
    buildings: ['Mountainview College'],
    emergencyContact: 'Carlos Rodriguez - (607) 555-0456',
    specialNeeds: 'Wheelchair accessible room required',
  },
  {
    id: 'app-003',
    studentName: 'David Chen',
    studentId: 'B000345678',
    email: 'dchen@binghamton.edu',
    submittedAt: '2024-09-13T09:45:00Z',
    status: 'approved',
    roomType: 'Suite',
    buildings: ['Susquehanna Community'],
    emergencyContact: 'Linda Chen - (607) 555-0789',
  },
  {
    id: 'app-004',
    studentName: 'Emily Davis',
    studentId: 'B000456789',
    email: 'edavis@binghamton.edu',
    submittedAt: '2024-09-16T08:20:00Z',
    status: 'pending',
    roomType: 'Double',
    buildings: ['Hinman Hall'],
    emergencyContact: 'Robert Davis - (607) 555-0234',
    roommateEmail: 'sjones@binghamton.edu',
  },
  {
    id: 'app-005',
    studentName: 'Michael Zhang',
    studentId: 'B000567890',
    email: 'mzhang@binghamton.edu',
    submittedAt: '2024-09-12T16:45:00Z',
    status: 'rejected',
    roomType: 'Single',
    buildings: ['College-in-the-Woods', 'Mountainview College'],
    emergencyContact: 'Wei Zhang - (607) 555-0345',
    specialNeeds: 'Food allergies - nut-free environment required',
  },
  {
    id: 'app-006',
    studentName: 'Sarah Williams',
    studentId: 'B000678901',
    email: 'swilliams@binghamton.edu',
    submittedAt: '2024-09-11T11:30:00Z',
    status: 'approved',
    roomType: 'Triple',
    buildings: ['Hinman Hall', 'College-in-the-Woods'],
    emergencyContact: 'Jennifer Williams - (607) 555-0456',
  },
  {
    id: 'app-007',
    studentName: 'James Thompson',
    studentId: 'B000789123',
    email: 'jthompson@binghamton.edu',
    submittedAt: '2024-09-17T13:15:00Z',
    status: 'pending',
    roomType: 'Suite',
    buildings: ['Susquehanna Community'],
    emergencyContact: 'Mark Thompson - (607) 555-0567',
    roommateEmail: 'bwilson@binghamton.edu',
  },
  {
    id: 'app-008',
    studentName: 'Lisa Park',
    studentId: 'B000890234',
    email: 'lpark@binghamton.edu',
    submittedAt: '2024-09-10T09:00:00Z',
    status: 'under-review',
    roomType: 'Single',
    buildings: ['Mountainview College'],
    emergencyContact: 'Kevin Park - (607) 555-0678',
    specialNeeds: 'Medical condition requiring private bathroom',
  },
];

export const ApplicationReview: React.FC = () => {
  const [applications, setApplications] = useState<Application[]>(mockApplications);
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredApplications = applications.filter(app =>
    filterStatus === 'all' || app.status === filterStatus
  );

  const updateApplicationStatus = (id: string, newStatus: Application['status']) => {
    setApplications(prev =>
      prev.map(app => app.id === id ? { ...app, status: newStatus } : app)
    );
    setIsModalOpen(false);
    setSelectedApplication(null);
  };

  const openApplicationModal = (application: Application) => {
    setSelectedApplication(application);
    setIsModalOpen(true);
  };

  const getStatusBadge = (status: Application['status']) => {
    switch (status) {
      case 'pending':
        return <Badge variant="warning">Pending</Badge>;
      case 'under-review':
        return <Badge variant="info">Under Review</Badge>;
      case 'approved':
        return <Badge variant="success">Approved</Badge>;
      case 'rejected':
        return <Badge variant="error">Rejected</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Application Review</h1>
          <p className="text-gray-600">Review and manage housing applications</p>
        </div>
        <div className="flex space-x-3">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="input"
          >
            <option value="all">All Applications</option>
            <option value="pending">Pending</option>
            <option value="under-review">Under Review</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Summary Cards - Compact horizontal layout */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="bg-warning rounded-lg p-2 text-white flex-shrink-0">📝</div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-gray-500 truncate">Pending</p>
              <p className="text-lg font-bold text-gray-900">
                {applications.filter(app => app.status === 'pending').length}
              </p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="bg-info rounded-lg p-2 text-white flex-shrink-0">👀</div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-gray-500 truncate">Under Review</p>
              <p className="text-lg font-bold text-gray-900">
                {applications.filter(app => app.status === 'under-review').length}
              </p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="bg-success rounded-lg p-2 text-white flex-shrink-0">✅</div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-gray-500 truncate">Approved</p>
              <p className="text-lg font-bold text-gray-900">
                {applications.filter(app => app.status === 'approved').length}
              </p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="bg-danger rounded-lg p-2 text-white flex-shrink-0">❌</div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-gray-500 truncate">Rejected</p>
              <p className="text-lg font-bold text-gray-900">
                {applications.filter(app => app.status === 'rejected').length}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Applications Table */}
      <Card>
        <Card.Header>
          <h3 className="text-lg font-semibold text-gray-900">Applications</h3>
        </Card.Header>
        <Card.Body className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Student
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Room Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Submitted
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredApplications.map((application) => (
                  <tr key={application.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {application.studentName}
                        </div>
                        <div className="text-sm text-gray-500">
                          {application.email}
                        </div>
                        <div className="text-xs text-gray-400">
                          ID: {application.studentId}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{application.roomType}</div>
                      <div className="text-xs text-gray-500">
                        {application.buildings.join(', ')}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(application.submittedAt)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(application.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openApplicationModal(application)}
                      >
                        Review
                      </Button>
                      {application.status === 'pending' && (
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => updateApplicationStatus(application.id, 'under-review')}
                        >
                          Start Review
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card.Body>
      </Card>

      {/* Application Detail Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={`Application Review - ${selectedApplication?.studentName}`}
      >
        {selectedApplication && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Student Information</h4>
                <div className="space-y-2 text-sm">
                  <div><strong>Name:</strong> {selectedApplication.studentName}</div>
                  <div><strong>ID:</strong> {selectedApplication.studentId}</div>
                  <div><strong>Email:</strong> {selectedApplication.email}</div>
                  <div><strong>Emergency Contact:</strong> {selectedApplication.emergencyContact}</div>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Housing Preferences</h4>
                <div className="space-y-2 text-sm">
                  <div><strong>Room Type:</strong> {selectedApplication.roomType}</div>
                  <div><strong>Building Preferences:</strong> {selectedApplication.buildings.join(', ')}</div>
                  {selectedApplication.roommateEmail && (
                    <div><strong>Requested Roommate:</strong> {selectedApplication.roommateEmail}</div>
                  )}
                  {selectedApplication.specialNeeds && (
                    <div><strong>Special Accommodations:</strong> {selectedApplication.specialNeeds}</div>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-medium text-gray-900 mb-3">Application Status</h4>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-gray-600">Current Status:</div>
                  <div className="mt-1">{getStatusBadge(selectedApplication.status)}</div>
                </div>
                <div className="text-sm text-gray-500">
                  Submitted: {formatDate(selectedApplication.submittedAt)}
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3">
              <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                Cancel
              </Button>
              {selectedApplication.status !== 'rejected' && (
                <Button
                  variant="danger"
                  onClick={() => updateApplicationStatus(selectedApplication.id, 'rejected')}
                >
                  Reject Application
                </Button>
              )}
              {selectedApplication.status !== 'approved' && (
                <Button
                  variant="success"
                  onClick={() => updateApplicationStatus(selectedApplication.id, 'approved')}
                >
                  Approve Application
                </Button>
              )}
              {selectedApplication.status === 'pending' && (
                <Button
                  variant="primary"
                  onClick={() => updateApplicationStatus(selectedApplication.id, 'under-review')}
                >
                  Start Review
                </Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};