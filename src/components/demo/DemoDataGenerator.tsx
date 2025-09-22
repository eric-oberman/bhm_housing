import React, { useState } from 'react';
import { Button, Card } from '../ui';

interface DemoDataConfig {
  numStudents: number;
  numBuildings: number;
  numMaintenanceRequests: number;
  numApplications: number;
  occupancyRate: number;
  semesterStart: string;
  generateCrisis: boolean;
}

interface GeneratedData {
  students: any[];
  buildings: any[];
  maintenanceRequests: any[];
  applications: any[];
  analytics: any;
  timestamp: string;
}

const DemoDataGenerator: React.FC = () => {
  const [config, setConfig] = useState<DemoDataConfig>({
    numStudents: 500,
    numBuildings: 8,
    numMaintenanceRequests: 25,
    numApplications: 150,
    occupancyRate: 85,
    semesterStart: '2024-08-26',
    generateCrisis: false
  });

  const [generatedData, setGeneratedData] = useState<GeneratedData | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateRandomName = (): { first: string; last: string } => {
    const firstNames = [
      'Emma', 'Liam', 'Olivia', 'Noah', 'Ava', 'Ethan', 'Sophia', 'Mason', 'Isabella', 'William',
      'Mia', 'James', 'Charlotte', 'Benjamin', 'Amelia', 'Lucas', 'Harper', 'Henry', 'Evelyn', 'Alexander',
      'Abigail', 'Michael', 'Emily', 'Daniel', 'Elizabeth', 'Matthew', 'Sofia', 'Samuel', 'Avery', 'David',
      'Ella', 'Joseph', 'Madison', 'Carter', 'Scarlett', 'Owen', 'Victoria', 'Wyatt', 'Aria', 'John',
      'Grace', 'Jack', 'Chloe', 'Luke', 'Camila', 'Jayden', 'Penelope', 'Dylan', 'Riley', 'Grayson'
    ];
    const lastNames = [
      'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez',
      'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin',
      'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson',
      'Walker', 'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores',
      'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell', 'Carter', 'Roberts'
    ];

    return {
      first: firstNames[Math.floor(Math.random() * firstNames.length)],
      last: lastNames[Math.floor(Math.random() * lastNames.length)]
    };
  };

  const generateEmail = (firstName: string, lastName: string): string => {
    const domains = ['gmail.com', 'yahoo.com', 'outlook.com', 'binghamton.edu'];
    const variations = [
      `${firstName.toLowerCase()}.${lastName.toLowerCase()}`,
      `${firstName.toLowerCase()}${lastName.toLowerCase()}`,
      `${firstName.toLowerCase()}${lastName.charAt(0).toLowerCase()}`,
      `${firstName.charAt(0).toLowerCase()}${lastName.toLowerCase()}`
    ];

    const email = variations[Math.floor(Math.random() * variations.length)];
    const domain = domains[Math.floor(Math.random() * domains.length)];
    return `${email}@${domain}`;
  };

  const generatePhoneNumber = (): string => {
    const areaCodes = ['315', '607', '716', '518', '585', '845', '914'];
    const areaCode = areaCodes[Math.floor(Math.random() * areaCodes.length)];
    const exchange = Math.floor(Math.random() * 900) + 100;
    const number = Math.floor(Math.random() * 9000) + 1000;
    return `(${areaCode}) ${exchange}-${number}`;
  };

  const generateStudents = (count: number): any[] => {
    const students = [];
    const majors = [
      'Computer Science', 'Engineering', 'Business Administration', 'Psychology', 'Biology',
      'Mathematics', 'English', 'History', 'Political Science', 'Chemistry', 'Physics',
      'Art', 'Music', 'Education', 'Nursing', 'Economics', 'Philosophy', 'Sociology'
    ];
    const years = ['Freshman', 'Sophomore', 'Junior', 'Senior', 'Graduate'];
    const genders = ['Male', 'Female', 'Non-binary', 'Prefer not to say'];

    for (let i = 0; i < count; i++) {
      const name = generateRandomName();
      const student = {
        id: `STU${(1000 + i).toString()}`,
        firstName: name.first,
        lastName: name.last,
        email: generateEmail(name.first, name.last),
        phone: generatePhoneNumber(),
        year: years[Math.floor(Math.random() * years.length)],
        major: majors[Math.floor(Math.random() * majors.length)],
        gpa: (2.5 + Math.random() * 1.5).toFixed(2),
        gender: genders[Math.floor(Math.random() * genders.length)],
        dateOfBirth: new Date(2000 + Math.floor(Math.random() * 6), Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString().split('T')[0],
        emergencyContact: {
          name: generateRandomName().first + ' ' + generateRandomName().last,
          phone: generatePhoneNumber(),
          relationship: ['Parent', 'Guardian', 'Sibling', 'Spouse'][Math.floor(Math.random() * 4)]
        },
        housingPreferences: {
          roomType: ['Single', 'Double', 'Triple', 'Suite'][Math.floor(Math.random() * 4)],
          buildingPreference: Math.random() > 0.5 ? ['East Campus', 'West Campus', 'Downtown'][Math.floor(Math.random() * 3)] : null,
          smokingPreference: Math.random() > 0.9 ? 'Smoking' : 'Non-smoking',
          quietHours: Math.random() > 0.7
        },
        financialInfo: {
          accountBalance: -(Math.random() * 5000),
          paymentPlan: ['Semester', 'Monthly', 'Full Payment'][Math.floor(Math.random() * 3)],
          scholarships: Math.random() > 0.7 ? Math.floor(Math.random() * 15000) + 1000 : 0
        },
        roomAssignment: Math.random() > 0.15 ? {
          building: `Building ${String.fromCharCode(65 + Math.floor(Math.random() * 8))}`,
          room: `${Math.floor(Math.random() * 4) + 1}${Math.floor(Math.random() * 50) + 10}`,
          moveInDate: config.semesterStart,
          roommateIds: Math.random() > 0.6 ? [`STU${Math.floor(Math.random() * count) + 1000}`] : []
        } : null
      };
      students.push(student);
    }
    return students;
  };

  const generateBuildings = (count: number): any[] => {
    const buildings = [];
    const buildingTypes = ['Traditional', 'Suite Style', 'Apartment Style', 'Townhouse'];
    const amenities = ['Laundry', 'Study Lounge', 'Kitchen', 'Fitness Center', 'Game Room', 'Computer Lab'];

    for (let i = 0; i < count; i++) {
      const building = {
        id: `BLDG${String.fromCharCode(65 + i)}`,
        name: `Building ${String.fromCharCode(65 + i)}`,
        type: buildingTypes[Math.floor(Math.random() * buildingTypes.length)],
        address: `${Math.floor(Math.random() * 999) + 1} Campus Drive, Binghamton, NY 13902`,
        floors: Math.floor(Math.random() * 6) + 3,
        totalRooms: Math.floor(Math.random() * 150) + 50,
        occupiedRooms: 0, // Will be calculated
        capacity: Math.floor(Math.random() * 300) + 100,
        yearBuilt: 1960 + Math.floor(Math.random() * 60),
        amenities: amenities.filter(() => Math.random() > 0.5),
        maintenanceStatus: Math.random() > 0.8 ? 'Under Maintenance' : 'Operational',
        accessibilityFeatures: Math.random() > 0.7,
        internetSpeed: `${Math.floor(Math.random() * 500) + 100} Mbps`,
        securityFeatures: ['Key Card Access', 'Security Cameras', '24/7 Front Desk'].filter(() => Math.random() > 0.4)
      };
      buildings.push(building);
    }
    return buildings;
  };

  const generateMaintenanceRequests = (count: number, students: any[]): any[] => {
    const requests = [];
    const categories = ['Plumbing', 'Electrical', 'HVAC', 'Appliances', 'Cleaning', 'Security', 'Internet'];
    const priorities = ['Low', 'Medium', 'High', 'Emergency'];
    const statuses = ['Open', 'In Progress', 'Resolved', 'Closed'];
    const descriptions = {
      'Plumbing': ['Leaky faucet in bathroom', 'Clogged drain', 'No hot water', 'Toilet not flushing', 'Water pressure issues'],
      'Electrical': ['Light bulb out', 'Outlet not working', 'Circuit breaker tripped', 'Flickering lights', 'Power outage'],
      'HVAC': ['Heater not working', 'AC too cold', 'No airflow', 'Strange noise from vents', 'Temperature control issues'],
      'Appliances': ['Refrigerator not cooling', 'Microwave broken', 'Washer/dryer issues', 'Stove not working', 'Dishwasher leaking'],
      'Cleaning': ['Carpet stain removal', 'Window cleaning', 'Deep cleaning needed', 'Trash removal', 'Pest control'],
      'Security': ['Lock broken', 'Key card not working', 'Window latch broken', 'Door won\'t close', 'Security camera down'],
      'Internet': ['WiFi not working', 'Ethernet port dead', 'Slow connection', 'Can\'t connect to network', 'Modem issues']
    };

    for (let i = 0; i < count; i++) {
      const category = categories[Math.floor(Math.random() * categories.length)];
      const student = students[Math.floor(Math.random() * students.length)];
      const daysAgo = Math.floor(Math.random() * 30);
      const submitDate = new Date();
      submitDate.setDate(submitDate.getDate() - daysAgo);

      const request = {
        id: `REQ${(1000 + i).toString()}`,
        studentId: student.id,
        studentName: `${student.firstName} ${student.lastName}`,
        category: category,
        priority: config.generateCrisis && Math.random() < 0.1 ? 'Emergency' : priorities[Math.floor(Math.random() * priorities.length)],
        status: statuses[Math.floor(Math.random() * statuses.length)],
        description: (descriptions as any)[category][Math.floor(Math.random() * (descriptions as any)[category].length)],
        location: student.roomAssignment ? `${student.roomAssignment.building} Room ${student.roomAssignment.room}` : 'Common Area',
        submittedAt: submitDate.toISOString(),
        assignedTo: Math.random() > 0.3 ? ['John Smith', 'Jane Doe', 'Bob Wilson', 'Mary Johnson'][Math.floor(Math.random() * 4)] : null,
        estimatedCost: Math.floor(Math.random() * 500) + 50,
        photos: Math.random() > 0.7 ? [`photo${i}_1.jpg`, `photo${i}_2.jpg`] : [],
        notes: Math.random() > 0.6 ? 'Additional details provided by maintenance staff.' : ''
      };
      requests.push(request);
    }
    return requests;
  };

  const generateApplications = (count: number): any[] => {
    const applications = [];
    const statuses = ['Pending', 'Under Review', 'Approved', 'Rejected', 'Waitlisted'];
    const semesters = ['Fall 2024', 'Spring 2025', 'Fall 2025'];

    for (let i = 0; i < count; i++) {
      const name = generateRandomName();
      const daysAgo = Math.floor(Math.random() * 60);
      const submitDate = new Date();
      submitDate.setDate(submitDate.getDate() - daysAgo);

      const application = {
        id: `APP${(2000 + i).toString()}`,
        applicantName: `${name.first} ${name.last}`,
        email: generateEmail(name.first, name.last),
        phone: generatePhoneNumber(),
        studentId: `STU${(5000 + i).toString()}`,
        semester: semesters[Math.floor(Math.random() * semesters.length)],
        status: statuses[Math.floor(Math.random() * statuses.length)],
        submittedAt: submitDate.toISOString(),
        gpa: (2.5 + Math.random() * 1.5).toFixed(2),
        year: ['Freshman', 'Sophomore', 'Junior', 'Senior'][Math.floor(Math.random() * 4)],
        housingPreferences: {
          buildingPreference: Math.random() > 0.3 ? ['East Campus', 'West Campus', 'Downtown'][Math.floor(Math.random() * 3)] : 'No preference',
          roomType: ['Single', 'Double', 'Triple', 'Suite'][Math.floor(Math.random() * 4)],
          specialNeeds: Math.random() > 0.8 ? 'Accessibility accommodations required' : null
        },
        documents: {
          application: true,
          transcripts: Math.random() > 0.2,
          parentalConsent: Math.random() > 0.3,
          medicalForms: Math.random() > 0.4
        },
        priority: Math.floor(Math.random() * 10) + 1
      };
      applications.push(application);
    }
    return applications;
  };

  const generateAnalytics = (students: any[], buildings: any[], requests: any[], applications: any[]): any => {
    const occupiedRooms = students.filter(s => s.roomAssignment).length;
    const totalCapacity = buildings.reduce((sum, b) => sum + b.capacity, 0);

    return {
      occupancy: {
        current: Math.floor((occupiedRooms / totalCapacity) * 100),
        trend: Math.random() > 0.5 ? 'up' : 'down',
        byBuilding: buildings.map(b => ({
          name: b.name,
          occupied: Math.floor(b.capacity * (config.occupancyRate / 100 + (Math.random() - 0.5) * 0.2)),
          capacity: b.capacity
        }))
      },
      applications: {
        total: applications.length,
        pending: applications.filter(a => a.status === 'Pending').length,
        approved: applications.filter(a => a.status === 'Approved').length,
        rejectionRate: Math.floor(Math.random() * 15) + 5
      },
      maintenance: {
        openRequests: requests.filter(r => r.status === 'Open').length,
        averageResolutionTime: Math.floor(Math.random() * 5) + 2,
        totalCost: requests.reduce((sum, r) => sum + r.estimatedCost, 0),
        urgentRequests: requests.filter(r => r.priority === 'Emergency' || r.priority === 'High').length
      },
      financial: {
        totalRevenue: Math.floor(Math.random() * 2000000) + 5000000,
        outstandingBalance: Math.floor(Math.random() * 500000) + 100000,
        paymentComplianceRate: Math.floor(Math.random() * 20) + 80
      }
    };
  };

  const generateDemoData = async (): Promise<void> => {
    setIsGenerating(true);

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      const students = generateStudents(config.numStudents);
      const buildings = generateBuildings(config.numBuildings);
      const maintenanceRequests = generateMaintenanceRequests(config.numMaintenanceRequests, students);
      const applications = generateApplications(config.numApplications);
      const analytics = generateAnalytics(students, buildings, maintenanceRequests, applications);

      const data: GeneratedData = {
        students,
        buildings,
        maintenanceRequests,
        applications,
        analytics,
        timestamp: new Date().toISOString()
      };

      setGeneratedData(data);
    } catch (error) {
      console.error('Error generating demo data:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const exportData = (format: 'json' | 'csv'): void => {
    if (!generatedData) return;

    let content: string;
    let filename: string;
    let mimeType: string;

    if (format === 'json') {
      content = JSON.stringify(generatedData, null, 2);
      filename = `demo-data-${Date.now()}.json`;
      mimeType = 'application/json';
    } else {
      // Simple CSV export for students
      const headers = ['ID', 'First Name', 'Last Name', 'Email', 'Year', 'Major', 'GPA'];
      const rows = generatedData.students.map(s => [
        s.id, s.firstName, s.lastName, s.email, s.year, s.major, s.gpa
      ]);
      content = [headers.join(','), ...rows.map(row => row.join(','))].join('\n');
      filename = `demo-students-${Date.now()}.csv`;
      mimeType = 'text/csv';
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Demo Data Generator</h2>
        <div className="text-sm text-gray-500">
          Generate realistic test data for demonstrations
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Configuration Panel */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Configuration</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Number of Students
              </label>
              <input
                type="number"
                value={config.numStudents}
                onChange={(e) => setConfig(prev => ({ ...prev, numStudents: parseInt(e.target.value) || 0 }))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
                min="10"
                max="2000"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Number of Buildings
              </label>
              <input
                type="number"
                value={config.numBuildings}
                onChange={(e) => setConfig(prev => ({ ...prev, numBuildings: parseInt(e.target.value) || 0 }))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
                min="3"
                max="20"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Maintenance Requests
              </label>
              <input
                type="number"
                value={config.numMaintenanceRequests}
                onChange={(e) => setConfig(prev => ({ ...prev, numMaintenanceRequests: parseInt(e.target.value) || 0 }))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
                min="5"
                max="200"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Applications
              </label>
              <input
                type="number"
                value={config.numApplications}
                onChange={(e) => setConfig(prev => ({ ...prev, numApplications: parseInt(e.target.value) || 0 }))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
                min="10"
                max="500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Occupancy Rate (%)
              </label>
              <input
                type="number"
                value={config.occupancyRate}
                onChange={(e) => setConfig(prev => ({ ...prev, occupancyRate: parseInt(e.target.value) || 0 }))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
                min="0"
                max="100"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Semester Start Date
              </label>
              <input
                type="date"
                value={config.semesterStart}
                onChange={(e) => setConfig(prev => ({ ...prev, semesterStart: e.target.value }))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="generateCrisis"
                checked={config.generateCrisis}
                onChange={(e) => setConfig(prev => ({ ...prev, generateCrisis: e.target.checked }))}
                className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
              />
              <label htmlFor="generateCrisis" className="ml-2 text-sm text-gray-700">
                Include crisis scenarios (emergency maintenance, payment issues)
              </label>
            </div>
          </div>

          <div className="mt-6">
            <Button
              onClick={generateDemoData}
              disabled={isGenerating}
              className="w-full"
              variant="primary"
            >
              {isGenerating ? 'Generating Data...' : 'Generate Demo Data'}
            </Button>
          </div>
        </Card>

        {/* Results Panel */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Generated Data</h3>

          {!generatedData ? (
            <div className="text-center py-8 text-gray-500">
              <div className="text-6xl mb-4">📊</div>
              <p>Configure settings and generate demo data to get started</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">
                    {generatedData.students.length}
                  </div>
                  <div className="text-sm text-blue-800">Students</div>
                </div>

                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {generatedData.buildings.length}
                  </div>
                  <div className="text-sm text-green-800">Buildings</div>
                </div>

                <div className="bg-yellow-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600">
                    {generatedData.maintenanceRequests.length}
                  </div>
                  <div className="text-sm text-yellow-800">Maintenance Requests</div>
                </div>

                <div className="bg-purple-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">
                    {generatedData.applications.length}
                  </div>
                  <div className="text-sm text-purple-800">Applications</div>
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">Quick Analytics</h4>
                <div className="text-sm space-y-1">
                  <div>Occupancy Rate: <span className="font-medium">{generatedData.analytics.occupancy.current}%</span></div>
                  <div>Open Maintenance: <span className="font-medium">{generatedData.analytics.maintenance.openRequests}</span></div>
                  <div>Pending Applications: <span className="font-medium">{generatedData.analytics.applications.pending}</span></div>
                </div>
              </div>

              <div className="flex space-x-2">
                <Button
                  onClick={() => exportData('json')}
                  variant="outline"
                  size="sm"
                  className="flex-1"
                >
                  Export JSON
                </Button>
                <Button
                  onClick={() => exportData('csv')}
                  variant="outline"
                  size="sm"
                  className="flex-1"
                >
                  Export CSV
                </Button>
              </div>

              <div className="text-xs text-gray-500">
                Generated: {new Date(generatedData.timestamp).toLocaleString()}
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export { DemoDataGenerator };