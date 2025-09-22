import React, { useState, useMemo } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Card, Badge, Button, Modal, FileUpload } from '../ui';
import type { UploadedFile } from '../ui/FileUpload';

interface StudentRosterEntry {
  id: string;
  studentId: string;
  firstName: string;
  lastName: string;
  email: string;
  year: 'freshman' | 'sophomore' | 'junior' | 'senior' | 'graduate';
  major: string;
  gpa?: number;
  graduationYear: number;
  status: 'active' | 'inactive' | 'graduated' | 'suspended';
  housingStatus: 'assigned' | 'unassigned' | 'waitlist' | 'exempt';
  building?: string;
  room?: string;
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
    email: string;
  };
  preferences?: {
    roomType?: 'single' | 'double' | 'triple' | 'quad' | 'suite';
    quietHours?: boolean;
    smoking?: boolean;
    pets?: boolean;
    accessibility?: boolean;
  };
  lookingForRoommate?: boolean;
  bio?: string;
  interests?: string[];
  createdAt: string;
  updatedAt: string;
}

interface ImportResult {
  total: number;
  successful: number;
  failed: number;
  errors: string[];
  duplicates: number;
}

const mockStudents: StudentRosterEntry[] = [
  {
    id: 'student-001',
    studentId: 'B000123456',
    firstName: 'Alex',
    lastName: 'Johnson',
    email: 'ajohnson@binghamton.edu',
    year: 'sophomore',
    major: 'Computer Science',
    gpa: 3.7,
    graduationYear: 2026,
    status: 'active',
    housingStatus: 'assigned',
    building: 'Hinman Hall',
    room: '204A',
    emergencyContact: {
      name: 'Sarah Johnson',
      relationship: 'Mother',
      phone: '(607) 555-0123',
      email: 'sarah.johnson@email.com'
    },
    preferences: {
      roomType: 'double',
      quietHours: true,
      smoking: false,
      pets: false,
      accessibility: false
    },
    lookingForRoommate: false,
    bio: 'CS major interested in software development and gaming.',
    interests: ['Programming', 'Gaming', 'Basketball'],
    createdAt: '2024-08-15T10:00:00Z',
    updatedAt: '2024-09-15T14:30:00Z'
  },
  {
    id: 'student-002',
    studentId: 'B000234567',
    firstName: 'Maria',
    lastName: 'Rodriguez',
    email: 'mrodriguez@binghamton.edu',
    year: 'freshman',
    major: 'Biology',
    gpa: 3.9,
    graduationYear: 2027,
    status: 'active',
    housingStatus: 'unassigned',
    emergencyContact: {
      name: 'Carlos Rodriguez',
      relationship: 'Father',
      phone: '(607) 555-0456',
      email: 'carlos.rodriguez@email.com'
    },
    preferences: {
      roomType: 'single',
      quietHours: true,
      smoking: false,
      pets: false,
      accessibility: true
    },
    lookingForRoommate: false,
    bio: 'Pre-med student passionate about research and helping others.',
    interests: ['Research', 'Volunteering', 'Reading'],
    createdAt: '2024-08-20T09:15:00Z',
    updatedAt: '2024-09-10T11:45:00Z'
  },
  {
    id: 'student-003',
    studentId: 'B000345678',
    firstName: 'David',
    lastName: 'Chen',
    email: 'dchen@binghamton.edu',
    year: 'junior',
    major: 'Engineering',
    gpa: 3.5,
    graduationYear: 2025,
    status: 'active',
    housingStatus: 'assigned',
    building: 'Susquehanna Community',
    room: '312B',
    emergencyContact: {
      name: 'Linda Chen',
      relationship: 'Mother',
      phone: '(607) 555-0789',
      email: 'linda.chen@email.com'
    },
    preferences: {
      roomType: 'suite',
      quietHours: false,
      smoking: false,
      pets: false,
      accessibility: false
    },
    lookingForRoommate: true,
    bio: 'Engineering student looking for study-focused roommate.',
    interests: ['Engineering', 'Music', 'Hiking'],
    createdAt: '2024-08-10T08:30:00Z',
    updatedAt: '2024-09-12T16:20:00Z'
  },
  {
    id: 'student-004',
    studentId: 'B000456789',
    firstName: 'Emily',
    lastName: 'Davis',
    email: 'edavis@binghamton.edu',
    year: 'senior',
    major: 'Psychology',
    gpa: 3.8,
    graduationYear: 2024,
    status: 'active',
    housingStatus: 'assigned',
    building: 'College-in-the-Woods',
    room: '156C',
    emergencyContact: {
      name: 'Robert Davis',
      relationship: 'Father',
      phone: '(607) 555-0234',
      email: 'robert.davis@email.com'
    },
    preferences: {
      roomType: 'double',
      quietHours: true,
      smoking: false,
      pets: true,
      accessibility: false
    },
    lookingForRoommate: false,
    bio: 'Psychology major interested in clinical research.',
    interests: ['Psychology', 'Art', 'Yoga'],
    createdAt: '2024-08-05T12:00:00Z',
    updatedAt: '2024-09-08T10:15:00Z'
  },
  {
    id: 'student-005',
    studentId: 'B000567890',
    firstName: 'Michael',
    lastName: 'Zhang',
    email: 'mzhang@binghamton.edu',
    year: 'sophomore',
    major: 'Business',
    gpa: 3.4,
    graduationYear: 2026,
    status: 'active',
    housingStatus: 'waitlist',
    emergencyContact: {
      name: 'Wei Zhang',
      relationship: 'Father',
      phone: '(607) 555-0345',
      email: 'wei.zhang@email.com'
    },
    preferences: {
      roomType: 'double',
      quietHours: false,
      smoking: false,
      pets: false,
      accessibility: false
    },
    lookingForRoommate: true,
    bio: 'Business student with entrepreneurial aspirations.',
    interests: ['Business', 'Soccer', 'Travel'],
    createdAt: '2024-08-25T14:45:00Z',
    updatedAt: '2024-09-14T09:30:00Z'
  },
  {
    id: 'student-006',
    studentId: 'B000678901',
    firstName: 'Sarah',
    lastName: 'Williams',
    email: 'swilliams@binghamton.edu',
    year: 'graduate',
    major: 'Chemistry',
    graduationYear: 2025,
    status: 'active',
    housingStatus: 'exempt',
    emergencyContact: {
      name: 'Jennifer Williams',
      relationship: 'Mother',
      phone: '(607) 555-0456',
      email: 'jennifer.williams@email.com'
    },
    preferences: {
      roomType: 'single',
      quietHours: true,
      smoking: false,
      pets: false,
      accessibility: false
    },
    lookingForRoommate: false,
    bio: 'Graduate student in chemistry research program.',
    interests: ['Research', 'Chemistry', 'Photography'],
    createdAt: '2024-08-01T11:20:00Z',
    updatedAt: '2024-09-05T13:40:00Z'
  }
];

export const StudentRoster: React.FC = () => {
  const { user } = useAuth();
  const [students, setStudents] = useState<StudentRosterEntry[]>(mockStudents);
  const [selectedStudent, setSelectedStudent] = useState<StudentRosterEntry | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [yearFilter, setYearFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [housingStatusFilter, setHousingStatusFilter] = useState<string>('all');
  const [roommateFilter, setRoommateFilter] = useState<boolean | null>(null);
  const [importResult, setImportResult] = useState<ImportResult | null>(null);

  const isStaffOrAdmin = user?.role === 'admin' || user?.role === 'staff';

  // Filter students based on role and search criteria
  const filteredStudents = useMemo(() => {
    let filtered = students;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(student =>
        student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.major.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply filters
    if (yearFilter !== 'all') {
      filtered = filtered.filter(student => student.year === yearFilter);
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(student => student.status === statusFilter);
    }

    if (housingStatusFilter !== 'all') {
      filtered = filtered.filter(student => student.housingStatus === housingStatusFilter);
    }

    if (roommateFilter !== null) {
      filtered = filtered.filter(student => student.lookingForRoommate === roommateFilter);
    }

    // For students, only show active students who are looking for roommates or public info
    if (!isStaffOrAdmin) {
      filtered = filtered.filter(student =>
        student.status === 'active' &&
        (student.lookingForRoommate || roommateFilter === false)
      );
    }

    return filtered;
  }, [students, searchTerm, yearFilter, statusFilter, housingStatusFilter, roommateFilter, isStaffOrAdmin]);

  const openStudentModal = (student: StudentRosterEntry) => {
    setSelectedStudent(student);
    setIsModalOpen(true);
  };

  const getStatusBadge = (status: StudentRosterEntry['status']) => {
    switch (status) {
      case 'active':
        return <Badge variant="success">Active</Badge>;
      case 'inactive':
        return <Badge variant="warning">Inactive</Badge>;
      case 'graduated':
        return <Badge variant="info">Graduated</Badge>;
      case 'suspended':
        return <Badge variant="error">Suspended</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getHousingStatusBadge = (status: StudentRosterEntry['housingStatus']) => {
    switch (status) {
      case 'assigned':
        return <Badge variant="success">Assigned</Badge>;
      case 'unassigned':
        return <Badge variant="warning">Unassigned</Badge>;
      case 'waitlist':
        return <Badge variant="info">Waitlist</Badge>;
      case 'exempt':
        return <Badge variant="secondary">Exempt</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const formatGPA = (gpa?: number) => {
    return gpa ? gpa.toFixed(2) : 'N/A';
  };

  const exportToCSV = () => {
    const headers = [
      'Student ID', 'First Name', 'Last Name', 'Email', 'Year', 'Major', 'GPA',
      'Graduation Year', 'Status', 'Housing Status', 'Building', 'Room',
      'Emergency Contact', 'Phone', 'Looking for Roommate'
    ];

    const csvData = filteredStudents.map(student => [
      student.studentId,
      student.firstName,
      student.lastName,
      student.email,
      student.year,
      student.major,
      formatGPA(student.gpa),
      student.graduationYear,
      student.status,
      student.housingStatus,
      student.building || '',
      student.room || '',
      student.emergencyContact.name,
      student.emergencyContact.phone,
      student.lookingForRoommate ? 'Yes' : 'No'
    ]);

    const csvContent = [headers, ...csvData]
      .map(row => row.map(cell => `"${cell}"`).join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `student-roster-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (files: UploadedFile[]) => {
    // Simulate import processing
    setTimeout(() => {
      const result: ImportResult = {
        total: Math.floor(Math.random() * 50) + 20,
        successful: Math.floor(Math.random() * 40) + 15,
        failed: Math.floor(Math.random() * 10),
        errors: [
          'Row 5: Invalid email format',
          'Row 12: Missing required field "major"',
          'Row 23: Invalid graduation year'
        ],
        duplicates: Math.floor(Math.random() * 5)
      };
      setImportResult(result);
    }, 2000);
  };

  const pageTitle = isStaffOrAdmin ? 'Student Roster Management' : 'Student Directory';
  const pageDescription = isStaffOrAdmin
    ? 'Manage student records, import/export data, and track housing assignments'
    : 'Connect with other students and find potential roommates';

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{pageTitle}</h1>
          <p className="text-gray-600">{pageDescription}</p>
        </div>
        {isStaffOrAdmin && (
          <div className="flex space-x-3">
            <Button
              variant="outline"
              onClick={() => setIsImportModalOpen(true)}
            >
              Import Students
            </Button>
            <Button
              variant="primary"
              onClick={exportToCSV}
            >
              Export CSV
            </Button>
          </div>
        )}
      </div>

      {/* Summary Cards */}
      {isStaffOrAdmin && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="p-4">
            <div className="flex items-center space-x-3">
              <div className="bg-primary rounded-lg p-2 text-white flex-shrink-0">👥</div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-gray-500 truncate">Total Students</p>
                <p className="text-lg font-bold text-gray-900">{students.length}</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center space-x-3">
              <div className="bg-success rounded-lg p-2 text-white flex-shrink-0">🏠</div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-gray-500 truncate">Assigned</p>
                <p className="text-lg font-bold text-gray-900">
                  {students.filter(s => s.housingStatus === 'assigned').length}
                </p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center space-x-3">
              <div className="bg-warning rounded-lg p-2 text-white flex-shrink-0">⏳</div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-gray-500 truncate">Unassigned</p>
                <p className="text-lg font-bold text-gray-900">
                  {students.filter(s => s.housingStatus === 'unassigned').length}
                </p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center space-x-3">
              <div className="bg-info rounded-lg p-2 text-white flex-shrink-0">🤝</div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-gray-500 truncate">Seeking Roommates</p>
                <p className="text-lg font-bold text-gray-900">
                  {students.filter(s => s.lookingForRoommate).length}
                </p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Search and Filters */}
      <Card>
        <Card.Header>
          <h3 className="text-lg font-semibold text-gray-900">Search & Filters</h3>
        </Card.Header>
        <Card.Body className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Name, email, ID, major..."
                className="input w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
              <select
                value={yearFilter}
                onChange={(e) => setYearFilter(e.target.value)}
                className="input w-full"
              >
                <option value="all">All Years</option>
                <option value="freshman">Freshman</option>
                <option value="sophomore">Sophomore</option>
                <option value="junior">Junior</option>
                <option value="senior">Senior</option>
                <option value="graduate">Graduate</option>
              </select>
            </div>
            {isStaffOrAdmin && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="input w-full"
                >
                  <option value="all">All Statuses</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="graduated">Graduated</option>
                  <option value="suspended">Suspended</option>
                </select>
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {isStaffOrAdmin ? 'Housing Status' : 'Looking for Roommate'}
              </label>
              {isStaffOrAdmin ? (
                <select
                  value={housingStatusFilter}
                  onChange={(e) => setHousingStatusFilter(e.target.value)}
                  className="input w-full"
                >
                  <option value="all">All Housing</option>
                  <option value="assigned">Assigned</option>
                  <option value="unassigned">Unassigned</option>
                  <option value="waitlist">Waitlist</option>
                  <option value="exempt">Exempt</option>
                </select>
              ) : (
                <select
                  value={roommateFilter === null ? 'all' : roommateFilter.toString()}
                  onChange={(e) => {
                    const value = e.target.value;
                    setRoommateFilter(value === 'all' ? null : value === 'true');
                  }}
                  className="input w-full"
                >
                  <option value="all">All Students</option>
                  <option value="true">Looking for Roommate</option>
                  <option value="false">Not Looking</option>
                </select>
              )}
            </div>
          </div>
        </Card.Body>
      </Card>

      {/* Students Table */}
      <Card>
        <Card.Header>
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-900">
              Students ({filteredStudents.length})
            </h3>
          </div>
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
                    Academic Info
                  </th>
                  {isStaffOrAdmin && (
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Housing
                    </th>
                  )}
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {student.firstName} {student.lastName}
                        </div>
                        <div className="text-sm text-gray-500">{student.email}</div>
                        <div className="text-xs text-gray-400">ID: {student.studentId}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{student.major}</div>
                      <div className="text-sm text-gray-500">
                        {student.year.charAt(0).toUpperCase() + student.year.slice(1)} • Class of {student.graduationYear}
                      </div>
                      {isStaffOrAdmin && student.gpa && (
                        <div className="text-xs text-gray-400">GPA: {formatGPA(student.gpa)}</div>
                      )}
                    </td>
                    {isStaffOrAdmin && (
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {student.building ? `${student.building} ${student.room}` : 'Unassigned'}
                        </div>
                        <div className="text-xs text-gray-500">{getHousingStatusBadge(student.housingStatus)}</div>
                      </td>
                    )}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="space-y-1">
                        {getStatusBadge(student.status)}
                        {student.lookingForRoommate && (
                          <Badge variant="info" className="block w-fit">Seeking Roommate</Badge>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openStudentModal(student)}
                      >
                        View Details
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card.Body>
      </Card>

      {/* Student Detail Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedStudent ? `${selectedStudent.firstName} ${selectedStudent.lastName}` : ''}
      >
        {selectedStudent && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Student Information</h4>
                <div className="space-y-2 text-sm">
                  <div><strong>Name:</strong> {selectedStudent.firstName} {selectedStudent.lastName}</div>
                  <div><strong>ID:</strong> {selectedStudent.studentId}</div>
                  <div><strong>Email:</strong> {selectedStudent.email}</div>
                  <div><strong>Year:</strong> {selectedStudent.year.charAt(0).toUpperCase() + selectedStudent.year.slice(1)}</div>
                  <div><strong>Major:</strong> {selectedStudent.major}</div>
                  {isStaffOrAdmin && selectedStudent.gpa && (
                    <div><strong>GPA:</strong> {formatGPA(selectedStudent.gpa)}</div>
                  )}
                  <div><strong>Graduation:</strong> {selectedStudent.graduationYear}</div>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Status & Housing</h4>
                <div className="space-y-2 text-sm">
                  <div><strong>Status:</strong> {getStatusBadge(selectedStudent.status)}</div>
                  <div><strong>Housing:</strong> {getHousingStatusBadge(selectedStudent.housingStatus)}</div>
                  {selectedStudent.building && (
                    <div><strong>Assignment:</strong> {selectedStudent.building} {selectedStudent.room}</div>
                  )}
                  <div><strong>Looking for Roommate:</strong> {selectedStudent.lookingForRoommate ? 'Yes' : 'No'}</div>
                </div>
              </div>
            </div>

            {/* Student Bio and Interests */}
            {selectedStudent.bio && (
              <div>
                <h4 className="font-medium text-gray-900 mb-3">About</h4>
                <p className="text-sm text-gray-700">{selectedStudent.bio}</p>
              </div>
            )}

            {selectedStudent.interests && selectedStudent.interests.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Interests</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedStudent.interests.map((interest, index) => (
                    <Badge key={index} variant="secondary">{interest}</Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Emergency Contact (staff/admin only) */}
            {isStaffOrAdmin && (
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Emergency Contact</h4>
                <div className="space-y-2 text-sm">
                  <div><strong>Name:</strong> {selectedStudent.emergencyContact.name}</div>
                  <div><strong>Relationship:</strong> {selectedStudent.emergencyContact.relationship}</div>
                  <div><strong>Phone:</strong> {selectedStudent.emergencyContact.phone}</div>
                  <div><strong>Email:</strong> {selectedStudent.emergencyContact.email}</div>
                </div>
              </div>
            )}

            <div className="flex justify-end space-x-3">
              <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                Close
              </Button>
              {!isStaffOrAdmin && selectedStudent.lookingForRoommate && (
                <Button variant="primary">
                  Contact for Roommate
                </Button>
              )}
            </div>
          </div>
        )}
      </Modal>

      {/* Import Modal */}
      {isStaffOrAdmin && (
        <Modal
          isOpen={isImportModalOpen}
          onClose={() => {
            setIsImportModalOpen(false);
            setImportResult(null);
          }}
          title="Import Students"
        >
          <div className="space-y-6">
            {!importResult ? (
              <>
                <div>
                  <p className="text-sm text-gray-600 mb-4">
                    Upload a CSV file containing student information. The file should include columns for
                    Student ID, First Name, Last Name, Email, Year, Major, and other relevant fields.
                  </p>
                </div>
                <FileUpload
                  onFilesUploaded={handleImport}
                  acceptedTypes={['.csv', '.xlsx']}
                  maxFiles={1}
                  label="Upload Student Data"
                  description="Drag and drop CSV or Excel file here"
                />
              </>
            ) : (
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">Import Results</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-3 rounded">
                    <div className="text-sm font-medium text-gray-500">Total Records</div>
                    <div className="text-lg font-bold text-gray-900">{importResult.total}</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded">
                    <div className="text-sm font-medium text-green-600">Successful</div>
                    <div className="text-lg font-bold text-green-900">{importResult.successful}</div>
                  </div>
                  <div className="bg-red-50 p-3 rounded">
                    <div className="text-sm font-medium text-red-600">Failed</div>
                    <div className="text-lg font-bold text-red-900">{importResult.failed}</div>
                  </div>
                  <div className="bg-yellow-50 p-3 rounded">
                    <div className="text-sm font-medium text-yellow-600">Duplicates</div>
                    <div className="text-lg font-bold text-yellow-900">{importResult.duplicates}</div>
                  </div>
                </div>
                {importResult.errors.length > 0 && (
                  <div>
                    <h5 className="font-medium text-gray-900 mb-2">Errors:</h5>
                    <ul className="text-sm text-red-600 space-y-1">
                      {importResult.errors.map((error, index) => (
                        <li key={index}>• {error}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            <div className="flex justify-end space-x-3">
              <Button
                variant="outline"
                onClick={() => {
                  setIsImportModalOpen(false);
                  setImportResult(null);
                }}
              >
                {importResult ? 'Done' : 'Cancel'}
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};