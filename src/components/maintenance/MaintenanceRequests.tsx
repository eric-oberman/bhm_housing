import React, { useState } from 'react';
import { Card, Button, Badge, Modal, FileUpload, DocumentGallery, UploadedFile } from '../ui';
import { useAuth } from '../../contexts/AuthContext';

interface MaintenanceRequest {
  id: string;
  title: string;
  description: string;
  category: 'plumbing' | 'electrical' | 'hvac' | 'appliance' | 'structural' | 'other';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'open' | 'assigned' | 'in-progress' | 'resolved' | 'closed';
  submittedBy: string;
  studentName: string;
  roomNumber: string;
  building: string;
  submittedAt: string;
  assignedTo?: string;
  estimatedCompletion?: string;
  completedAt?: string;
  notes?: string;
  images?: string[];
  attachments?: UploadedFile[];
}

const mockMaintenanceRequests: MaintenanceRequest[] = [
  {
    id: 'maint-001',
    title: 'Leaky Faucet in Bathroom',
    description: 'The bathroom sink faucet has been dripping constantly for the past week. It\'s getting worse and wasting a lot of water.',
    category: 'plumbing',
    priority: 'medium',
    status: 'assigned',
    submittedBy: 'student@binghamton.edu',
    studentName: 'Alex Johnson',
    roomNumber: '204A',
    building: 'Hinman Hall',
    submittedAt: '2024-09-18T10:30:00Z',
    assignedTo: 'Mike Rodriguez - Plumbing',
    estimatedCompletion: '2024-09-20T16:00:00Z',
    notes: 'Scheduled for Friday afternoon. Need to replace faucet cartridge.',
  },
  {
    id: 'maint-002',
    title: 'Air Conditioning Not Working',
    description: 'AC unit in room stopped working yesterday. Room is getting very hot and uncomfortable.',
    category: 'hvac',
    priority: 'high',
    status: 'in-progress',
    submittedBy: 'mrodriguez@binghamton.edu',
    studentName: 'Maria Rodriguez',
    roomNumber: '301B',
    building: 'Mountainview College',
    submittedAt: '2024-09-17T14:15:00Z',
    assignedTo: 'David Chen - HVAC',
    estimatedCompletion: '2024-09-19T12:00:00Z',
    notes: 'Technician on site. Replacing compressor unit.',
  },
  {
    id: 'maint-003',
    title: 'Broken Desk Lamp',
    description: 'Desk lamp stopped working. Checked bulb and it\'s fine, seems to be an electrical issue.',
    category: 'electrical',
    priority: 'low',
    status: 'open',
    submittedBy: 'dchen@binghamton.edu',
    studentName: 'David Chen',
    roomNumber: '156',
    building: 'College-in-the-Woods',
    submittedAt: '2024-09-16T20:45:00Z',
  },
  {
    id: 'maint-004',
    title: 'Microwave Making Strange Noises',
    description: 'Kitchen microwave is making loud buzzing noises when running. Sounds unsafe.',
    category: 'appliance',
    priority: 'medium',
    status: 'resolved',
    submittedBy: 'edavis@binghamton.edu',
    studentName: 'Emily Davis',
    roomNumber: '408',
    building: 'Susquehanna Community',
    submittedAt: '2024-09-15T11:20:00Z',
    assignedTo: 'Sarah Williams - Appliances',
    estimatedCompletion: '2024-09-17T10:00:00Z',
    completedAt: '2024-09-17T09:30:00Z',
    notes: 'Replaced microwave with new unit. Old unit had damaged magnetron.',
  },
  {
    id: 'maint-005',
    title: 'Window Won\'t Close Properly',
    description: 'Bedroom window is stuck halfway open. Can\'t close it completely, causing drafts.',
    category: 'structural',
    priority: 'medium',
    status: 'assigned',
    submittedBy: 'mzhang@binghamton.edu',
    studentName: 'Michael Zhang',
    roomNumber: '502',
    building: 'Hinman Hall',
    submittedAt: '2024-09-14T16:30:00Z',
    assignedTo: 'James Thompson - Maintenance',
    estimatedCompletion: '2024-09-21T14:00:00Z',
  },
  {
    id: 'maint-006',
    title: 'Internet Connection Issues',
    description: 'Ethernet port in room not working. WiFi is very slow. Need reliable internet for classes.',
    category: 'other',
    priority: 'high',
    status: 'open',
    submittedBy: 'swilliams@binghamton.edu',
    studentName: 'Sarah Williams',
    roomNumber: '203',
    building: 'College-in-the-Woods',
    submittedAt: '2024-09-19T08:15:00Z',
  },
  {
    id: 'maint-007',
    title: 'Shower Water Temperature Issues',
    description: 'Shower water is either scalding hot or freezing cold. No middle temperature setting works.',
    category: 'plumbing',
    priority: 'high',
    status: 'assigned',
    submittedBy: 'jthompson@binghamton.edu',
    studentName: 'James Thompson',
    roomNumber: '305A',
    building: 'Mountainview College',
    submittedAt: '2024-09-18T19:00:00Z',
    assignedTo: 'Mike Rodriguez - Plumbing',
    estimatedCompletion: '2024-09-20T11:00:00Z',
    notes: 'Mixing valve needs replacement. Parts ordered.',
  },
  {
    id: 'maint-008',
    title: 'Smoke Detector Chirping',
    description: 'Smoke detector has been chirping every few minutes for days. Extremely disruptive to sleep.',
    category: 'electrical',
    priority: 'urgent',
    status: 'in-progress',
    submittedBy: 'lpark@binghamton.edu',
    studentName: 'Lisa Park',
    roomNumber: '401',
    building: 'Susquehanna Community',
    submittedAt: '2024-09-19T02:30:00Z',
    assignedTo: 'Emergency Maintenance',
    estimatedCompletion: '2024-09-19T08:00:00Z',
    notes: 'Emergency call dispatched. Battery replacement in progress.',
  },
];

export const MaintenanceRequests: React.FC = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState<MaintenanceRequest[]>(mockMaintenanceRequests);
  const [selectedRequest, setSelectedRequest] = useState<MaintenanceRequest | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [isNewRequestOpen, setIsNewRequestOpen] = useState(false);
  const [newRequestData, setNewRequestData] = useState({
    title: '',
    description: '',
    category: 'other' as MaintenanceRequest['category'],
    priority: 'medium' as MaintenanceRequest['priority'],
    roomNumber: '',
    building: '',
    attachments: [] as UploadedFile[]
  });

  const filteredRequests = requests.filter(request => {
    const statusMatch = filterStatus === 'all' || request.status === filterStatus;
    const priorityMatch = filterPriority === 'all' || request.priority === filterPriority;
    const userMatch = user?.role === 'student' ? request.submittedBy === user.email : true;
    return statusMatch && priorityMatch && userMatch;
  });

  const openRequestModal = (request: MaintenanceRequest) => {
    setSelectedRequest(request);
    setIsModalOpen(true);
  };

  const updateRequestStatus = (id: string, newStatus: MaintenanceRequest['status'], assignedTo?: string) => {
    setRequests(prev =>
      prev.map(request =>
        request.id === id
          ? {
              ...request,
              status: newStatus,
              assignedTo: assignedTo || request.assignedTo,
              completedAt: newStatus === 'resolved' || newStatus === 'closed' ? new Date().toISOString() : request.completedAt,
            }
          : request
      )
    );
    setIsModalOpen(false);
    setSelectedRequest(null);
  };

  const getPriorityBadge = (priority: MaintenanceRequest['priority']) => {
    switch (priority) {
      case 'low':
        return <Badge variant="secondary">Low</Badge>;
      case 'medium':
        return <Badge variant="warning">Medium</Badge>;
      case 'high':
        return <Badge variant="error">High</Badge>;
      case 'urgent':
        return <Badge variant="error" className="bg-red-600 text-white animate-pulse">Urgent</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const getStatusBadge = (status: MaintenanceRequest['status']) => {
    switch (status) {
      case 'open':
        return <Badge variant="warning">Open</Badge>;
      case 'assigned':
        return <Badge variant="info">Assigned</Badge>;
      case 'in-progress':
        return <Badge variant="primary">In Progress</Badge>;
      case 'resolved':
        return <Badge variant="success">Resolved</Badge>;
      case 'closed':
        return <Badge variant="secondary">Closed</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const getCategoryIcon = (category: MaintenanceRequest['category']) => {
    switch (category) {
      case 'plumbing':
        return '🔧';
      case 'electrical':
        return '⚡';
      case 'hvac':
        return '❄️';
      case 'appliance':
        return '📱';
      case 'structural':
        return '🏗️';
      case 'other':
        return '🔨';
      default:
        return '🔧';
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
          <h1 className="text-3xl font-bold text-gray-900">Maintenance Requests</h1>
          <p className="text-gray-600">
            {user?.role === 'student'
              ? 'Submit and track your maintenance requests'
              : 'Manage and assign maintenance requests'
            }
          </p>
        </div>
        <div className="flex space-x-3">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="input"
          >
            <option value="all">All Statuses</option>
            <option value="open">Open</option>
            <option value="assigned">Assigned</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>
          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="input"
          >
            <option value="all">All Priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>
          {user?.role === 'student' && (
            <Button
              variant="primary"
              onClick={() => setIsNewRequestOpen(true)}
            >
              New Request
            </Button>
          )}
        </div>
      </div>

      {/* Summary Cards - Compact horizontal layout */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="bg-warning rounded-lg p-2 text-white flex-shrink-0">📋</div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-gray-500 truncate">Open</p>
              <p className="text-lg font-bold text-gray-900">
                {filteredRequests.filter(req => req.status === 'open').length}
              </p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="bg-primary rounded-lg p-2 text-white flex-shrink-0">🔄</div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-gray-500 truncate">In Progress</p>
              <p className="text-lg font-bold text-gray-900">
                {filteredRequests.filter(req => req.status === 'in-progress' || req.status === 'assigned').length}
              </p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="bg-success rounded-lg p-2 text-white flex-shrink-0">✅</div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-gray-500 truncate">Resolved</p>
              <p className="text-lg font-bold text-gray-900">
                {filteredRequests.filter(req => req.status === 'resolved').length}
              </p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="bg-error rounded-lg p-2 text-white flex-shrink-0">🚨</div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-gray-500 truncate">Urgent</p>
              <p className="text-lg font-bold text-gray-900">
                {filteredRequests.filter(req => req.priority === 'urgent').length}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Requests List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredRequests.map((request) => (
          <Card
            key={request.id}
            hover
            className="cursor-pointer"
            onClick={() => openRequestModal(request)}
          >
            <Card.Header>
              <div className="flex justify-between items-start">
                <div className="flex items-start space-x-3">
                  <div className="text-2xl">{getCategoryIcon(request.category)}</div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{request.title}</h3>
                    <p className="text-sm text-gray-600">
                      {request.building} - Room {request.roomNumber}
                    </p>
                  </div>
                </div>
              </div>
            </Card.Header>
            <Card.Body>
              <p className="text-sm text-gray-700 mb-4 line-clamp-2">
                {request.description}
              </p>
              <div className="flex justify-between items-center">
                <div className="flex space-x-2">
                  {getPriorityBadge(request.priority)}
                  {getStatusBadge(request.status)}
                </div>
                <div className="text-xs text-gray-500">
                  {formatDate(request.submittedAt)}
                </div>
              </div>
              {request.assignedTo && (
                <div className="mt-2 text-xs text-gray-600">
                  <strong>Assigned to:</strong> {request.assignedTo}
                </div>
              )}
            </Card.Body>
          </Card>
        ))}
      </div>

      {filteredRequests.length === 0 && (
        <Card className="p-12 text-center">
          <div className="text-gray-400 text-6xl mb-4">🔧</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            No maintenance requests found
          </h3>
          <p className="text-gray-600">
            {user?.role === 'student'
              ? 'You haven\'t submitted any maintenance requests yet.'
              : 'No requests match your current filters.'
            }
          </p>
        </Card>
      )}

      {/* Request Detail Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={`Request #${selectedRequest?.id}`}
      >
        {selectedRequest && (
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="text-3xl">{getCategoryIcon(selectedRequest.category)}</div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {selectedRequest.title}
                </h3>
                <div className="flex space-x-3 mb-4">
                  {getPriorityBadge(selectedRequest.priority)}
                  {getStatusBadge(selectedRequest.status)}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Request Details</h4>
                <div className="space-y-2 text-sm">
                  <div><strong>Category:</strong> {selectedRequest.category}</div>
                  <div><strong>Student:</strong> {selectedRequest.studentName}</div>
                  <div><strong>Location:</strong> {selectedRequest.building} - Room {selectedRequest.roomNumber}</div>
                  <div><strong>Submitted:</strong> {formatDate(selectedRequest.submittedAt)}</div>
                  {selectedRequest.estimatedCompletion && (
                    <div><strong>Est. Completion:</strong> {formatDate(selectedRequest.estimatedCompletion)}</div>
                  )}
                  {selectedRequest.completedAt && (
                    <div><strong>Completed:</strong> {formatDate(selectedRequest.completedAt)}</div>
                  )}
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Assignment</h4>
                <div className="space-y-2 text-sm">
                  {selectedRequest.assignedTo ? (
                    <div><strong>Assigned to:</strong> {selectedRequest.assignedTo}</div>
                  ) : (
                    <div className="text-gray-500">Not yet assigned</div>
                  )}
                  {selectedRequest.notes && (
                    <div>
                      <strong>Notes:</strong>
                      <p className="mt-1 text-gray-700">{selectedRequest.notes}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium text-gray-900 mb-3">Description</h4>
              <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">
                {selectedRequest.description}
              </p>
            </div>

            {user?.role !== 'student' && (
              <div className="flex justify-end space-x-3 pt-4 border-t">
                <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                  Close
                </Button>
                {selectedRequest.status === 'open' && (
                  <Button
                    variant="primary"
                    onClick={() => updateRequestStatus(selectedRequest.id, 'assigned', 'Mike Rodriguez - Maintenance')}
                  >
                    Assign to Technician
                  </Button>
                )}
                {selectedRequest.status === 'assigned' && (
                  <Button
                    variant="primary"
                    onClick={() => updateRequestStatus(selectedRequest.id, 'in-progress')}
                  >
                    Mark In Progress
                  </Button>
                )}
                {selectedRequest.status === 'in-progress' && (
                  <Button
                    variant="success"
                    onClick={() => updateRequestStatus(selectedRequest.id, 'resolved')}
                  >
                    Mark Resolved
                  </Button>
                )}
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* New Request Modal */}
      <Modal
        isOpen={isNewRequestOpen}
        onClose={() => {
          setIsNewRequestOpen(false);
          setNewRequestData({
            title: '',
            description: '',
            category: 'other',
            priority: 'medium',
            roomNumber: '',
            building: '',
            attachments: []
          });
        }}
        title="Submit New Maintenance Request"
        size="lg"
      >
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Request Title *
              </label>
              <input
                type="text"
                className="input w-full"
                placeholder="Brief description of the issue"
                value={newRequestData.title}
                onChange={(e) => setNewRequestData(prev => ({ ...prev, title: e.target.value }))}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category *
              </label>
              <select
                className="input w-full"
                value={newRequestData.category}
                onChange={(e) => setNewRequestData(prev => ({ ...prev, category: e.target.value as MaintenanceRequest['category'] }))}
              >
                <option value="plumbing">Plumbing</option>
                <option value="electrical">Electrical</option>
                <option value="hvac">HVAC</option>
                <option value="appliance">Appliance</option>
                <option value="structural">Structural</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Priority *
              </label>
              <select
                className="input w-full"
                value={newRequestData.priority}
                onChange={(e) => setNewRequestData(prev => ({ ...prev, priority: e.target.value as MaintenanceRequest['priority'] }))}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Room Number *
              </label>
              <input
                type="text"
                className="input w-full"
                placeholder="e.g., 204A"
                value={newRequestData.roomNumber}
                onChange={(e) => setNewRequestData(prev => ({ ...prev, roomNumber: e.target.value }))}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Building *
              </label>
              <select
                className="input w-full"
                value={newRequestData.building}
                onChange={(e) => setNewRequestData(prev => ({ ...prev, building: e.target.value }))}
              >
                <option value="">Select Building</option>
                <option value="Hinman Hall">Hinman Hall</option>
                <option value="College-in-the-Woods">College-in-the-Woods</option>
                <option value="Mountainview College">Mountainview College</option>
                <option value="Susquehanna Community">Susquehanna Community</option>
                <option value="Dickinson Community">Dickinson Community</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              className="input w-full"
              rows={4}
              placeholder="Please provide detailed information about the issue, including when it started, how often it occurs, and any relevant details that will help our maintenance team."
              value={newRequestData.description}
              onChange={(e) => setNewRequestData(prev => ({ ...prev, description: e.target.value }))}
            />
          </div>

          <FileUpload
            onFilesUploaded={(files) => setNewRequestData(prev => ({ ...prev, attachments: files }))}
            acceptedTypes={['.jpg', '.jpeg', '.png', '.pdf', '.doc', '.docx']}
            maxFileSize={5 * 1024 * 1024} // 5MB
            maxFiles={3}
            label="Attach Photos or Documents (Optional)"
            description="Upload photos of the issue or any relevant documents to help us understand the problem better"
            existingFiles={newRequestData.attachments}
          />

          {newRequestData.attachments.length > 0 && (
            <DocumentGallery
              files={newRequestData.attachments}
              onRemoveFile={(fileId) => setNewRequestData(prev => ({
                ...prev,
                attachments: prev.attachments.filter(f => f.id !== fileId)
              }))}
              title="Attachments"
            />
          )}

          <div className="flex justify-end space-x-3 pt-4 border-t">
            <Button
              variant="outline"
              onClick={() => {
                setIsNewRequestOpen(false);
                setNewRequestData({
                  title: '',
                  description: '',
                  category: 'other',
                  priority: 'medium',
                  roomNumber: '',
                  building: '',
                  attachments: []
                });
              }}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                if (!newRequestData.title || !newRequestData.description || !newRequestData.roomNumber || !newRequestData.building) {
                  alert('Please fill in all required fields');
                  return;
                }

                const newRequest: MaintenanceRequest = {
                  id: `maint-${Date.now()}`,
                  title: newRequestData.title,
                  description: newRequestData.description,
                  category: newRequestData.category,
                  priority: newRequestData.priority,
                  status: 'open',
                  submittedBy: user?.email || 'current.user@binghamton.edu',
                  studentName: `${user?.firstName} ${user?.lastName}` || 'Current User',
                  roomNumber: newRequestData.roomNumber,
                  building: newRequestData.building,
                  submittedAt: new Date().toISOString(),
                  attachments: newRequestData.attachments
                };

                setRequests(prev => [newRequest, ...prev]);
                alert('Maintenance request submitted successfully!');
                setIsNewRequestOpen(false);
                setNewRequestData({
                  title: '',
                  description: '',
                  category: 'other',
                  priority: 'medium',
                  roomNumber: '',
                  building: '',
                  attachments: []
                });
              }}
              disabled={!newRequestData.title || !newRequestData.description || !newRequestData.roomNumber || !newRequestData.building}
            >
              Submit Request
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};