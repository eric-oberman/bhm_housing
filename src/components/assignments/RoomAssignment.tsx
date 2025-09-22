import React, { useState } from 'react';
import { Card, Badge, Button, Modal } from '../ui';

interface Student {
  id: string;
  name: string;
  email: string;
  year: string;
  major: string;
  preferences: {
    roomType: string;
    buildings: string[];
    roommate?: string;
  };
  compatibility: {
    studyHabits: string;
    cleanliness: string;
    socialLevel: string;
  };
  applicationDate: string;
}

interface Room {
  id: string;
  number: string;
  building: string;
  type: string;
  capacity: number;
  currentOccupancy: number;
  rent: number;
  amenities: string[];
  status: 'available' | 'partial' | 'full';
}

interface Assignment {
  id: string;
  studentId: string;
  roomId: string;
  assignedDate: string;
  type: 'automatic' | 'manual';
  matchScore?: number;
}

const mockStudents: Student[] = [
  {
    id: 'student-001',
    name: 'Alex Johnson',
    email: 'ajohnson@binghamton.edu',
    year: 'Sophomore',
    major: 'Computer Science',
    preferences: {
      roomType: 'Double',
      buildings: ['Hinman Hall', 'College-in-the-Woods'],
      roommate: 'mjohnson@binghamton.edu',
    },
    compatibility: {
      studyHabits: 'night-owl',
      cleanliness: 'moderate',
      socialLevel: 'social',
    },
    applicationDate: '2024-09-15',
  },
  {
    id: 'student-002',
    name: 'Maria Rodriguez',
    email: 'mrodriguez@binghamton.edu',
    year: 'Freshman',
    major: 'Biology',
    preferences: {
      roomType: 'Single',
      buildings: ['Mountainview College'],
    },
    compatibility: {
      studyHabits: 'early-bird',
      cleanliness: 'very-clean',
      socialLevel: 'quiet',
    },
    applicationDate: '2024-09-14',
  },
  {
    id: 'student-003',
    name: 'David Chen',
    email: 'dchen@binghamton.edu',
    year: 'Junior',
    major: 'Engineering',
    preferences: {
      roomType: 'Suite',
      buildings: ['Susquehanna Community'],
    },
    compatibility: {
      studyHabits: 'flexible',
      cleanliness: 'moderate',
      socialLevel: 'moderate',
    },
    applicationDate: '2024-09-13',
  },
];

const mockRooms: Room[] = [
  {
    id: 'room-001',
    number: '101',
    building: 'Hinman Hall',
    type: 'Double',
    capacity: 2,
    currentOccupancy: 0,
    rent: 1200,
    amenities: ['WiFi', 'Heating', 'Desk'],
    status: 'available',
  },
  {
    id: 'room-002',
    number: '102',
    building: 'Hinman Hall',
    type: 'Single',
    capacity: 1,
    currentOccupancy: 0,
    rent: 1400,
    amenities: ['WiFi', 'Heating', 'Desk'],
    status: 'available',
  },
  {
    id: 'room-003',
    number: 'A201',
    building: 'College-in-the-Woods',
    type: 'Suite',
    capacity: 4,
    currentOccupancy: 1,
    rent: 1600,
    amenities: ['WiFi', 'Heating', 'Kitchen', 'Living Room'],
    status: 'partial',
  },
];

export const RoomAssignment: React.FC = () => {
  const [students] = useState<Student[]>(mockStudents);
  const [rooms] = useState<Room[]>(mockRooms);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'auto-assign' | 'manual-assign'>('auto-assign');
  const [autoAssignResults, setAutoAssignResults] = useState<any[]>([]);

  const calculateCompatibilityScore = (student: Student, room: Room): number => {
    let score = 0;

    // Room type preference
    if (student.preferences.roomType.toLowerCase() === room.type.toLowerCase()) {
      score += 40;
    }

    // Building preference
    if (student.preferences.buildings.includes(room.building)) {
      score += 30;
    }

    // Availability
    if (room.status === 'available') {
      score += 20;
    } else if (room.status === 'partial') {
      score += 10;
    }

    // Rent affordability (assuming preference for lower rent)
    if (room.rent <= 1300) {
      score += 10;
    }

    return Math.min(score, 100);
  };

  const runAutoAssignment = () => {
    const results = students.map(student => {
      const availableRooms = rooms.filter(room =>
        room.status === 'available' ||
        (room.status === 'partial' && room.currentOccupancy < room.capacity)
      );

      const scoredRooms = availableRooms.map(room => ({
        room,
        score: calculateCompatibilityScore(student, room),
      })).sort((a, b) => b.score - a.score);

      return {
        student,
        recommendedRoom: scoredRooms[0]?.room,
        score: scoredRooms[0]?.score || 0,
        alternatives: scoredRooms.slice(1, 4),
      };
    });

    setAutoAssignResults(results);
    setModalType('auto-assign');
    setIsModalOpen(true);
  };

  const assignStudentToRoom = (studentId: string, roomId: string, type: 'automatic' | 'manual') => {
    const newAssignment: Assignment = {
      id: `assignment-${Date.now()}`,
      studentId,
      roomId,
      assignedDate: new Date().toISOString(),
      type,
      matchScore: type === 'automatic' ? calculateCompatibilityScore(
        students.find(s => s.id === studentId)!,
        rooms.find(r => r.id === roomId)!
      ) : undefined,
    };

    setAssignments(prev => [...prev, newAssignment]);
    if (type === 'manual') {
      alert(`Student assigned successfully! Assignment type: ${type}`);
      setIsModalOpen(false);
    }
  };

  const openManualAssignment = (student: Student) => {
    setSelectedStudent(student);
    setModalType('manual-assign');
    setIsModalOpen(true);
  };

  const getStatusBadge = (status: Room['status']) => {
    switch (status) {
      case 'available':
        return <Badge variant="success">Available</Badge>;
      case 'partial':
        return <Badge variant="warning">Partial</Badge>;
      case 'full':
        return <Badge variant="error">Full</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const getAssignedRoom = (studentId: string) => {
    const assignment = assignments.find(a => a.studentId === studentId);
    if (!assignment) return null;
    return rooms.find(r => r.id === assignment.roomId);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Room Assignment</h1>
          <p className="text-gray-600">Assign students to rooms using automatic algorithms or manual selection</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="primary" onClick={runAutoAssignment}>
            Run Auto Assignment
          </Button>
          <Button variant="secondary">
            Export Assignments
          </Button>
        </div>
      </div>

      {/* Summary Cards - Compact horizontal layout */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="bg-primary rounded-lg p-2 text-white flex-shrink-0">👥</div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-gray-500 truncate">Students Waiting</p>
              <p className="text-lg font-bold text-gray-900">
                {students.filter(s => !getAssignedRoom(s.id)).length}
              </p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="bg-success rounded-lg p-2 text-white flex-shrink-0">🏠</div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-gray-500 truncate">Available Rooms</p>
              <p className="text-lg font-bold text-gray-900">
                {rooms.filter(r => r.status === 'available').length}
              </p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="bg-info rounded-lg p-2 text-white flex-shrink-0">✅</div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-gray-500 truncate">Assignments Made</p>
              <p className="text-lg font-bold text-gray-900">{assignments.length}</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="bg-warning rounded-lg p-2 text-white flex-shrink-0">🎯</div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-gray-500 truncate">Match Rate</p>
              <p className="text-lg font-bold text-gray-900">
                {assignments.length > 0
                  ? Math.round((assignments.filter(a => a.matchScore && a.matchScore > 70).length / assignments.length) * 100)
                  : 0}%
              </p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Students List */}
        <Card>
          <Card.Header>
            <h3 className="text-lg font-semibold text-gray-900">Students Awaiting Assignment</h3>
          </Card.Header>
          <Card.Body className="p-0">
            <div className="divide-y divide-gray-200">
              {students.filter(student => !getAssignedRoom(student.id)).map((student) => (
                <div key={student.id} className="p-4 hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{student.name}</div>
                          <div className="text-sm text-gray-500">{student.email}</div>
                        </div>
                      </div>
                      <div className="mt-2 flex space-x-4 text-xs text-gray-500">
                        <span>{student.year} • {student.major}</span>
                        <span>Applied: {student.applicationDate}</span>
                      </div>
                      <div className="mt-1 text-xs">
                        <span className="text-gray-600">Wants: </span>
                        <span className="font-medium">{student.preferences.roomType}</span>
                        {student.preferences.buildings.length > 0 && (
                          <>
                            <span className="text-gray-600"> in </span>
                            <span className="font-medium">{student.preferences.buildings.join(', ')}</span>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openManualAssignment(student)}
                      >
                        Manual Assign
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card.Body>
        </Card>

        {/* Available Rooms */}
        <Card>
          <Card.Header>
            <h3 className="text-lg font-semibold text-gray-900">Available Rooms</h3>
          </Card.Header>
          <Card.Body className="p-0">
            <div className="divide-y divide-gray-200">
              {rooms.filter(room => room.status === 'available' || room.status === 'partial').map((room) => (
                <div key={room.id} className="p-4 hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center space-x-3">
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {room.building} - Room {room.number}
                          </div>
                          <div className="text-sm text-gray-500">
                            {room.type} • ${room.rent}/month
                          </div>
                        </div>
                      </div>
                      <div className="mt-2 flex items-center space-x-4">
                        <span className="text-xs text-gray-500">
                          Occupancy: {room.currentOccupancy}/{room.capacity}
                        </span>
                        {getStatusBadge(room.status)}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card.Body>
        </Card>
      </div>

      {/* Recent Assignments */}
      {assignments.length > 0 && (
        <Card>
          <Card.Header>
            <h3 className="text-lg font-semibold text-gray-900">Recent Assignments</h3>
          </Card.Header>
          <Card.Body className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Room</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Match Score</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {assignments.map((assignment) => {
                    const student = students.find(s => s.id === assignment.studentId);
                    const room = rooms.find(r => r.id === assignment.roomId);
                    return (
                      <tr key={assignment.id}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {student?.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {room?.building} - {room?.number}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <Badge variant={assignment.type === 'automatic' ? 'primary' : 'secondary'}>
                            {assignment.type}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {assignment.matchScore ? `${assignment.matchScore}%` : 'N/A'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(assignment.assignedDate).toLocaleDateString()}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card.Body>
        </Card>
      )}

      {/* Auto Assignment Results Modal */}
      <Modal
        isOpen={isModalOpen && modalType === 'auto-assign'}
        onClose={() => setIsModalOpen(false)}
        title="Auto Assignment Results"
        size="lg"
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            Review the automatic assignment recommendations below. You can approve all assignments or review individual matches.
          </p>

          {autoAssignResults.map((result, index) => (
            <div key={index} className="border rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">{result.student.name}</div>
                  <div className="text-sm text-gray-500">{result.student.email}</div>
                </div>
                <div className="text-right">
                  {result.recommendedRoom ? (
                    <>
                      <div className="font-medium">
                        {result.recommendedRoom.building} - {result.recommendedRoom.number}
                      </div>
                      <div className="text-sm text-gray-500">
                        Match Score: {result.score}%
                      </div>
                    </>
                  ) : (
                    <div className="text-red-600">No suitable room found</div>
                  )}
                </div>
              </div>

              {result.recommendedRoom && (
                <div className="mt-3 flex justify-end space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => openManualAssignment(result.student)}
                  >
                    Manual Override
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      assignStudentToRoom(result.student.id, result.recommendedRoom.id, 'automatic');
                      alert(`${result.student.name} successfully assigned to ${result.recommendedRoom.building} - Room ${result.recommendedRoom.number}!`);
                    }}
                  >
                    Approve Assignment
                  </Button>
                </div>
              )}
            </div>
          ))}

          <div className="flex justify-end space-x-3 pt-4 border-t">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => {
              const successfulAssignments = autoAssignResults.filter(result => result.recommendedRoom);
              successfulAssignments.forEach(result => {
                if (result.recommendedRoom) {
                  assignStudentToRoom(result.student.id, result.recommendedRoom.id, 'automatic');
                }
              });
              setIsModalOpen(false);
              alert(`Successfully assigned ${successfulAssignments.length} students to rooms!`);
            }}>
              Approve All Assignments
            </Button>
          </div>
        </div>
      </Modal>

      {/* Manual Assignment Modal */}
      <Modal
        isOpen={isModalOpen && modalType === 'manual-assign'}
        onClose={() => setIsModalOpen(false)}
        title={`Manual Assignment - ${selectedStudent?.name}`}
      >
        {selectedStudent && (
          <div className="space-y-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-medium mb-2">Student Preferences</h4>
              <div className="text-sm space-y-1">
                <div><strong>Room Type:</strong> {selectedStudent.preferences.roomType}</div>
                <div><strong>Buildings:</strong> {selectedStudent.preferences.buildings.join(', ')}</div>
                {selectedStudent.preferences.roommate && (
                  <div><strong>Roommate Request:</strong> {selectedStudent.preferences.roommate}</div>
                )}
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-3">Available Rooms</h4>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {rooms.filter(room => room.status === 'available' || room.status === 'partial').map((room) => (
                  <div
                    key={room.id}
                    className={`border rounded-lg p-3 cursor-pointer hover:bg-gray-50 ${
                      selectedRoom?.id === room.id ? 'border-primary bg-primary-light' : ''
                    }`}
                    onClick={() => setSelectedRoom(room)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{room.building} - Room {room.number}</div>
                        <div className="text-sm text-gray-500">
                          {room.type} • ${room.rent}/month • {room.currentOccupancy}/{room.capacity} occupied
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium">
                          Match: {calculateCompatibilityScore(selectedStudent, room)}%
                        </div>
                        {getStatusBadge(room.status)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-4 border-t">
              <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                Cancel
              </Button>
              <Button
                variant="primary"
                disabled={!selectedRoom}
                onClick={() => {
                  if (selectedRoom && selectedStudent) {
                    assignStudentToRoom(selectedStudent.id, selectedRoom.id, 'manual');
                    setSelectedRoom(null);
                  }
                }}
              >
                Assign Student
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};