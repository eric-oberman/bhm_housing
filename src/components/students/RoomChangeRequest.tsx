import React, { useState } from 'react';
import { Button, Input, Select, Badge } from '../ui';
import { BUILDINGS, SYSTEM_CONSTANTS } from '../../data/constants';

interface RoomChangeRequest {
  id: string;
  studentId: string;
  studentName: string;
  currentRoom: string;
  currentBuilding: string;
  requestedRoom?: string;
  requestedBuilding?: string;
  reason: string;
  urgency: 'low' | 'medium' | 'high';
  status: 'pending' | 'approved' | 'denied' | 'completed';
  requestDate: string;
  notes?: string;
  staffComments?: string;
}

const mockRequests: RoomChangeRequest[] = [
  {
    id: 'rcr-001',
    studentId: 'S12345',
    studentName: 'Sarah Johnson',
    currentRoom: 'Room 201',
    currentBuilding: 'Riverside Hall',
    requestedRoom: 'Room 305',
    requestedBuilding: 'Mountain View',
    reason: 'Medical accommodation needed - closer to elevator access',
    urgency: 'high',
    status: 'pending',
    requestDate: '2024-09-20',
    notes: 'Requires first floor or elevator access due to mobility issues'
  },
  {
    id: 'rcr-002',
    studentId: 'S12346',
    studentName: 'Marcus Chen',
    currentRoom: 'Room 150',
    currentBuilding: 'Pine Ridge',
    requestedBuilding: 'Lakeside Commons',
    reason: 'Roommate conflict - seeking quieter environment for studies',
    urgency: 'medium',
    status: 'approved',
    requestDate: '2024-09-18',
    staffComments: 'Approved for next available room in Lakeside Commons'
  },
  {
    id: 'rcr-003',
    studentId: 'S12347',
    studentName: 'Emily Rodriguez',
    currentRoom: 'Room 420',
    currentBuilding: 'Valley View',
    requestedRoom: 'Room 210',
    requestedBuilding: 'Riverside Hall',
    reason: 'Want to be closer to friends and academic buildings',
    urgency: 'low',
    status: 'denied',
    requestDate: '2024-09-15',
    staffComments: 'No available rooms in requested building at this time'
  }
];

const urgencyColors = {
  low: 'secondary' as const,
  medium: 'warning' as const,
  high: 'danger' as const
};

const statusColors = {
  pending: 'warning' as const,
  approved: 'success' as const,
  denied: 'danger' as const,
  completed: 'secondary' as const
};

export const RoomChangeRequest: React.FC = () => {
  const [requests, setRequests] = useState<RoomChangeRequest[]>(mockRequests);
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [filterStatus, setFilterStatus] = useState('');
  const [filterUrgency, setFilterUrgency] = useState('');

  const [requestForm, setRequestForm] = useState({
    studentId: 'S12345', // Would normally come from auth context
    studentName: 'Current Student', // Would normally come from auth context
    currentRoom: 'Room 201',
    currentBuilding: 'Riverside Hall',
    requestedRoom: '',
    requestedBuilding: '',
    reason: '',
    urgency: 'medium' as 'low' | 'medium' | 'high',
    notes: ''
  });

  const filteredRequests = requests.filter(request => {
    if (filterStatus && request.status !== filterStatus) return false;
    if (filterUrgency && request.urgency !== filterUrgency) return false;
    return true;
  });

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault();

    const newRequest: RoomChangeRequest = {
      id: `rcr-${Date.now()}`,
      studentId: requestForm.studentId,
      studentName: requestForm.studentName,
      currentRoom: requestForm.currentRoom,
      currentBuilding: requestForm.currentBuilding,
      requestedRoom: requestForm.requestedRoom,
      requestedBuilding: requestForm.requestedBuilding,
      reason: requestForm.reason,
      urgency: requestForm.urgency,
      status: 'pending',
      requestDate: new Date().toISOString().split('T')[0],
      notes: requestForm.notes
    };

    setRequests([newRequest, ...requests]);
    setShowRequestForm(false);

    // Reset form
    setRequestForm({
      studentId: 'S12345',
      studentName: 'Current Student',
      currentRoom: 'Room 201',
      currentBuilding: 'Riverside Hall',
      requestedRoom: '',
      requestedBuilding: '',
      reason: '',
      urgency: 'medium',
      notes: ''
    });
  };

  const updateRequestStatus = (requestId: string, status: RoomChangeRequest['status'], staffComments?: string) => {
    setRequests(requests.map(request =>
      request.id === requestId
        ? { ...request, status, staffComments }
        : request
    ));
  };

  const availableRooms = [
    { room: 'Room 105', building: 'Riverside Hall' },
    { room: 'Room 210', building: 'Mountain View' },
    { room: 'Room 305', building: 'Lakeside Commons' },
    { room: 'Room 150', building: 'Pine Ridge' },
    { room: 'Room 420', building: 'Valley View' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Room Change Requests</h1>
          <p className="text-gray-600">Submit and manage room change requests</p>
        </div>
        <Button
          onClick={() => setShowRequestForm(true)}
          className="whitespace-nowrap"
        >
          + New Request
        </Button>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Filter Requests</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status
            </label>
            <Select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full"
            >
              <option value="">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="denied">Denied</option>
              <option value="completed">Completed</option>
            </Select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Urgency
            </label>
            <Select
              value={filterUrgency}
              onChange={(e) => setFilterUrgency(e.target.value)}
              className="w-full"
            >
              <option value="">All Urgency Levels</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </Select>
          </div>
        </div>
      </div>

      {/* Requests List */}
      <div className="space-y-4">
        {filteredRequests.map((request) => (
          <div key={request.id} className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">{request.studentName}</h3>
                  <Badge variant={statusColors[request.status]}>
                    {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                  </Badge>
                  <Badge variant={urgencyColors[request.urgency]}>
                    {request.urgency.charAt(0).toUpperCase() + request.urgency.slice(1)} Priority
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Current Assignment</h4>
                    <p className="text-sm text-gray-600">
                      {request.currentRoom}, {request.currentBuilding}
                    </p>
                    <p className="text-sm text-gray-600">Student ID: {request.studentId}</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Requested Assignment</h4>
                    <p className="text-sm text-gray-600">
                      {request.requestedRoom ? `${request.requestedRoom}, ` : ''}
                      {request.requestedBuilding || 'Any available room'}
                    </p>
                    <p className="text-sm text-gray-600">Requested: {request.requestDate}</p>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="font-medium text-gray-900 mb-2">Reason for Request</h4>
                  <p className="text-sm text-gray-600">{request.reason}</p>
                  {request.notes && (
                    <p className="text-sm text-gray-500 mt-1">
                      <span className="font-medium">Additional Notes:</span> {request.notes}
                    </p>
                  )}
                </div>

                {request.staffComments && (
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-1">Staff Comments</h4>
                    <p className="text-sm text-gray-600">{request.staffComments}</p>
                  </div>
                )}
              </div>

              {/* Admin Actions */}
              {request.status === 'pending' && (
                <div className="flex flex-col space-y-2">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => updateRequestStatus(request.id, 'approved', 'Request approved for next available room')}
                  >
                    Approve
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => updateRequestStatus(request.id, 'denied', 'Request denied - no available rooms at this time')}
                  >
                    Deny
                  </Button>
                </div>
              )}

              {request.status === 'approved' && (
                <Button
                  variant="success"
                  size="sm"
                  onClick={() => updateRequestStatus(request.id, 'completed', 'Room change completed successfully')}
                >
                  Mark Complete
                </Button>
              )}
            </div>
          </div>
        ))}

        {filteredRequests.length === 0 && (
          <div className="text-center py-8 bg-white rounded-lg border border-gray-200">
            <p className="text-gray-500">No room change requests found matching your criteria.</p>
          </div>
        )}
      </div>

      {/* Request Form Modal */}
      {showRequestForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  Submit Room Change Request
                </h2>
                <button
                  onClick={() => setShowRequestForm(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <form onSubmit={handleSubmitRequest} className="space-y-6">
                {/* Current Assignment */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Current Assignment</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Current Room
                      </label>
                      <Input
                        type="text"
                        value={requestForm.currentRoom}
                        onChange={(e) => setRequestForm({...requestForm, currentRoom: e.target.value})}
                        disabled
                        className="bg-gray-100"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Current Building
                      </label>
                      <Input
                        type="text"
                        value={requestForm.currentBuilding}
                        onChange={(e) => setRequestForm({...requestForm, currentBuilding: e.target.value})}
                        disabled
                        className="bg-gray-100"
                      />
                    </div>
                  </div>
                </div>

                {/* Requested Assignment */}
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Requested Assignment</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Preferred Building
                      </label>
                      <Select
                        value={requestForm.requestedBuilding}
                        onChange={(e) => setRequestForm({...requestForm, requestedBuilding: e.target.value})}
                        className="w-full"
                      >
                        <option value="">Any Building</option>
                        {BUILDINGS.map(building => (
                          <option key={building.id} value={building.name}>
                            {building.name}
                          </option>
                        ))}
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Specific Room (Optional)
                      </label>
                      <Select
                        value={requestForm.requestedRoom}
                        onChange={(e) => setRequestForm({...requestForm, requestedRoom: e.target.value})}
                        className="w-full"
                      >
                        <option value="">Any Available Room</option>
                        {availableRooms.map((room, index) => (
                          <option key={index} value={room.room}>
                            {room.room} - {room.building}
                          </option>
                        ))}
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Request Details */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Urgency Level *
                  </label>
                  <Select
                    required
                    value={requestForm.urgency}
                    onChange={(e) => setRequestForm({...requestForm, urgency: e.target.value as 'low' | 'medium' | 'high'})}
                    className="w-full"
                  >
                    <option value="low">Low - Preference/convenience</option>
                    <option value="medium">Medium - Important but not urgent</option>
                    <option value="high">High - Medical/emergency need</option>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Reason for Request *
                  </label>
                  <textarea
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    rows={4}
                    value={requestForm.reason}
                    onChange={(e) => setRequestForm({...requestForm, reason: e.target.value})}
                    placeholder="Please explain why you need to change rooms. Be specific about your circumstances..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Additional Notes
                  </label>
                  <textarea
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    rows={3}
                    value={requestForm.notes}
                    onChange={(e) => setRequestForm({...requestForm, notes: e.target.value})}
                    placeholder="Any additional information that might help with your request..."
                  />
                </div>

                {/* Important Notice */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-medium text-blue-900 mb-2">Important Information</h4>
                  <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
                    <li>Room change requests are processed in order of urgency and availability</li>
                    <li>Medical accommodations require documentation from Student Health Services</li>
                    <li>You will be notified via email when your request is reviewed</li>
                    <li>Room changes typically take 5-10 business days to process</li>
                  </ul>
                </div>

                <div className="flex justify-end space-x-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowRequestForm(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit">
                    Submit Request
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};