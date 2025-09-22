import React, { useState } from 'react';
import { Card, Button, Badge, Modal } from '../ui';
import { useAuth } from '../../contexts/AuthContext';
import { DemoDataGenerator } from './DemoDataGenerator';
import { DemoWalkthroughGuide } from './DemoWalkthroughGuide';

interface DemoScenario {
  id: string;
  title: string;
  description: string;
  category: 'workflow' | 'dashboard' | 'crisis' | 'routine';
  duration: string;
  steps: DemoStep[];
  learningObjectives: string[];
  userRole: 'admin' | 'staff' | 'student';
}

interface DemoStep {
  id: string;
  title: string;
  description: string;
  action: string;
  expectedOutcome: string;
  navigationPath: string;
  tips?: string[];
}

const demoScenarios: DemoScenario[] = [
  {
    id: 'emergency-maintenance',
    title: 'Emergency Maintenance Response',
    description: 'Handle a critical water leak emergency from initial report through resolution',
    category: 'crisis',
    duration: '8 minutes',
    userRole: 'staff',
    learningObjectives: [
      'Emergency communication protocols',
      'Maintenance prioritization system',
      'Real-time resident notifications',
      'Resource coordination'
    ],
    steps: [
      {
        id: 'step-1',
        title: 'Receive Emergency Report',
        description: 'Student reports major water leak in Mountainview College',
        action: 'Navigate to Maintenance → View new urgent ticket',
        expectedOutcome: 'See high-priority maintenance request with photos',
        navigationPath: '/maintenance',
        tips: ['Look for red urgent badges', 'Check timestamp for response time']
      },
      {
        id: 'step-2',
        title: 'Assess and Prioritize',
        description: 'Review damage photos and building schematics',
        action: 'Click maintenance ticket → Review details and priority',
        expectedOutcome: 'Understand scope: affects 20 rooms, main water line',
        navigationPath: '/maintenance',
        tips: ['Check affected residents count', 'Review building infrastructure']
      },
      {
        id: 'step-3',
        title: 'Coordinate Response Team',
        description: 'Assign maintenance staff and notify contractors',
        action: 'Assign ticket → Select emergency crew → Set ETA',
        expectedOutcome: 'Response team dispatched, 30-minute ETA confirmed',
        navigationPath: '/maintenance',
        tips: ['Use emergency contacts list', 'Set realistic timeframes']
      },
      {
        id: 'step-4',
        title: 'Mass Communication',
        description: 'Alert all affected residents about water outage',
        action: 'Navigate to Communications → Compose emergency notification',
        expectedOutcome: 'Send SMS/email to Mountainview residents',
        navigationPath: '/communications',
        tips: ['Use emergency template', 'Include ETA and alternatives']
      },
      {
        id: 'step-5',
        title: 'Monitor Resolution',
        description: 'Track repair progress and update residents',
        action: 'Update maintenance status → Send progress notifications',
        expectedOutcome: 'Residents informed of completion, water restored',
        navigationPath: '/maintenance',
        tips: ['Update status regularly', 'Confirm restoration with residents']
      }
    ]
  },
  {
    id: 'application-review-cycle',
    title: 'Housing Application Review Cycle',
    description: 'Process incoming housing applications from review through assignment',
    category: 'workflow',
    duration: '12 minutes',
    userRole: 'staff',
    learningObjectives: [
      'Application evaluation criteria',
      'Room assignment optimization',
      'Communication with applicants',
      'System integration workflow'
    ],
    steps: [
      {
        id: 'step-1',
        title: 'Review Pending Applications',
        description: 'Evaluate new housing applications for Fall semester',
        action: 'Navigate to Applications → Filter by pending status',
        expectedOutcome: 'See 15+ pending applications with various requirements',
        navigationPath: '/applications',
        tips: ['Sort by submission date', 'Check special accommodations']
      },
      {
        id: 'step-2',
        title: 'Evaluate Special Needs',
        description: 'Prioritize accessibility and medical accommodation requests',
        action: 'Review Maria Rodriguez application → Note wheelchair access need',
        expectedOutcome: 'Understand accessibility requirements for room assignment',
        navigationPath: '/applications',
        tips: ['Check building accessibility features', 'Coordinate with disability services']
      },
      {
        id: 'step-3',
        title: 'Check Room Availability',
        description: 'Use building management to find suitable accommodations',
        action: 'Navigate to Buildings → Check Mountainview accessibility rooms',
        expectedOutcome: 'Find available accessible room on ground floor',
        navigationPath: '/buildings',
        tips: ['Filter by accessibility features', 'Consider proximity to elevators']
      },
      {
        id: 'step-4',
        title: 'Process Room Assignment',
        description: 'Assign approved applicants to appropriate rooms',
        action: 'Navigate to Assignments → Create new assignment',
        expectedOutcome: 'Successfully assign Maria to accessible room 105',
        navigationPath: '/assignments',
        tips: ['Double-check room features match needs', 'Set move-in date']
      },
      {
        id: 'step-5',
        title: 'Generate Communications',
        description: 'Send approval notifications with move-in details',
        action: 'Navigate to Communications → Send approval template',
        expectedOutcome: 'Automated approval email with housing contract',
        navigationPath: '/communications',
        tips: ['Include housing contract link', 'Set calendar reminders']
      }
    ]
  },
  {
    id: 'payment-collection-workflow',
    title: 'Overdue Payment Collection',
    description: 'Identify and resolve overdue housing payments through systematic communication',
    category: 'routine',
    duration: '10 minutes',
    userRole: 'staff',
    learningObjectives: [
      'Financial monitoring and alerts',
      'Payment reminder automation',
      'Student financial support resources',
      'Collection escalation procedures'
    ],
    steps: [
      {
        id: 'step-1',
        title: 'Monitor Payment Dashboard',
        description: 'Review financial dashboard for overdue accounts',
        action: 'Navigate to Finance → Click overdue payments widget',
        expectedOutcome: 'See 4 students with overdue payments totaling $6,500',
        navigationPath: '/finance',
        tips: ['Check days overdue priority', 'Review payment history patterns']
      },
      {
        id: 'step-2',
        title: 'Analyze Student Situations',
        description: 'Review individual student payment history and circumstances',
        action: 'Review Robert Wilson - 21 days overdue, $3,400',
        expectedOutcome: 'Understand payment pattern and potential issues',
        navigationPath: '/finance',
        tips: ['Check for previous late payments', 'Look for financial aid status']
      },
      {
        id: 'step-3',
        title: 'Send Targeted Reminders',
        description: 'Use communication system for personalized payment reminders',
        action: 'Navigate to Communications → Payment Reminders tab',
        expectedOutcome: 'Send customized reminders based on overdue duration',
        navigationPath: '/communications',
        tips: ['Use appropriate tone for duration', 'Include payment portal links']
      },
      {
        id: 'step-4',
        title: 'Coordinate Support Services',
        description: 'Connect students with financial aid and support resources',
        action: 'Add financial counseling referral to follow-up',
        expectedOutcome: 'Students receive both payment reminder and support options',
        navigationPath: '/communications',
        tips: ['Include financial aid contact info', 'Mention payment plan options']
      },
      {
        id: 'step-5',
        title: 'Track Resolution',
        description: 'Monitor payment responses and follow-up actions',
        action: 'Schedule follow-up reminders and track responses',
        expectedOutcome: 'Clear escalation timeline for unresolved accounts',
        navigationPath: '/communications',
        tips: ['Set calendar reminders', 'Document all communication attempts']
      }
    ]
  },
  {
    id: 'student-roommate-search',
    title: 'Student Roommate Discovery',
    description: 'Student using the directory to find compatible roommates',
    category: 'workflow',
    duration: '6 minutes',
    userRole: 'student',
    learningObjectives: [
      'Directory search functionality',
      'Roommate compatibility factors',
      'Contact and communication features',
      'Housing preference matching'
    ],
    steps: [
      {
        id: 'step-1',
        title: 'Access Student Directory',
        description: 'Use directory to find potential roommates',
        action: 'Navigate to Directory → Search for roommate seekers',
        expectedOutcome: 'See list of students looking for roommates',
        navigationPath: '/directory',
        tips: ['Filter by graduation year', 'Look for compatible majors']
      },
      {
        id: 'step-2',
        title: 'Filter by Preferences',
        description: 'Narrow search by housing and lifestyle preferences',
        action: 'Filter by sophomore year, non-smoker, quiet hours',
        expectedOutcome: 'Refined list of compatible potential roommates',
        navigationPath: '/directory',
        tips: ['Consider study habits', 'Match housing type preferences']
      },
      {
        id: 'step-3',
        title: 'Review Profiles',
        description: 'Read student bios and interests for compatibility',
        action: 'Click on David Chen profile → Review interests and bio',
        expectedOutcome: 'Find engineering student with study-focused lifestyle',
        navigationPath: '/directory',
        tips: ['Look for shared interests', 'Consider schedule compatibility']
      },
      {
        id: 'step-4',
        title: 'Initiate Contact',
        description: 'Use built-in contact features to reach out',
        action: 'Click "Contact for Roommate" button',
        expectedOutcome: 'Message sent through secure housing system',
        navigationPath: '/directory',
        tips: ['Introduce yourself clearly', 'Mention specific shared interests']
      }
    ]
  },
  {
    id: 'analytics-reporting',
    title: 'Executive Analytics Review',
    description: 'Generate comprehensive reports for housing administration',
    category: 'dashboard',
    duration: '15 minutes',
    userRole: 'admin',
    learningObjectives: [
      'Data-driven decision making',
      'Trend analysis and forecasting',
      'Resource allocation insights',
      'Performance metric interpretation'
    ],
    steps: [
      {
        id: 'step-1',
        title: 'Review Occupancy Trends',
        description: 'Analyze current and historical occupancy rates',
        action: 'Navigate to Analytics → Review occupancy dashboard',
        expectedOutcome: 'See 94% current occupancy with seasonal trends',
        navigationPath: '/analytics',
        tips: ['Compare year-over-year trends', 'Identify peak/low periods']
      },
      {
        id: 'step-2',
        title: 'Application Analytics',
        description: 'Review application volume and conversion rates',
        action: 'Switch to Applications tab → Analyze submission patterns',
        expectedOutcome: 'Understand application timing and approval rates',
        navigationPath: '/analytics',
        tips: ['Note deadline rush patterns', 'Check demographic trends']
      },
      {
        id: 'step-3',
        title: 'Maintenance Cost Analysis',
        description: 'Review maintenance spending and efficiency metrics',
        action: 'Check Maintenance tab → Analyze cost per building',
        expectedOutcome: 'Identify buildings with higher maintenance costs',
        navigationPath: '/analytics',
        tips: ['Look for pattern in older buildings', 'Compare cost per square foot']
      },
      {
        id: 'step-4',
        title: 'Financial Performance',
        description: 'Generate financial reports and payment analysis',
        action: 'Navigate to Finance → Review revenue and payment trends',
        expectedOutcome: 'See payment success rates and revenue forecasts',
        navigationPath: '/finance',
        tips: ['Monitor collection efficiency', 'Track payment method preferences']
      },
      {
        id: 'step-5',
        title: 'Custom Report Generation',
        description: 'Create executive summary report for board meeting',
        action: 'Use Report Builder → Combine key metrics',
        expectedOutcome: 'Comprehensive report ready for presentation',
        navigationPath: '/analytics',
        tips: ['Include visual charts', 'Highlight key performance indicators']
      }
    ]
  }
];

export const DemoScenarios: React.FC = () => {
  const { user } = useAuth();
  const [selectedScenario, setSelectedScenario] = useState<DemoScenario | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'scenarios' | 'data-generator' | 'walkthrough-guide'>('scenarios');

  const filteredScenarios = demoScenarios.filter(scenario => {
    const categoryMatch = filterCategory === 'all' || scenario.category === filterCategory;
    const roleMatch = scenario.userRole === user?.role || user?.role === 'admin';
    return categoryMatch && roleMatch;
  });

  const getCategoryBadge = (category: DemoScenario['category']) => {
    switch (category) {
      case 'workflow':
        return <Badge variant="primary">Workflow</Badge>;
      case 'dashboard':
        return <Badge variant="info">Dashboard</Badge>;
      case 'crisis':
        return <Badge variant="error">Crisis</Badge>;
      case 'routine':
        return <Badge variant="success">Routine</Badge>;
      default:
        return <Badge variant="secondary">Other</Badge>;
    }
  };

  const getRoleBadge = (role: DemoScenario['userRole']) => {
    switch (role) {
      case 'admin':
        return <Badge variant="warning">Admin</Badge>;
      case 'staff':
        return <Badge variant="info">Staff</Badge>;
      case 'student':
        return <Badge variant="success">Student</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const startScenario = (scenario: DemoScenario) => {
    setSelectedScenario(scenario);
    setCurrentStep(0);
    setIsModalOpen(true);
  };

  const nextStep = () => {
    if (selectedScenario && currentStep < selectedScenario.steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Demo Center</h1>
          <p className="text-gray-600">Interactive demonstrations and testing tools for housing management</p>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('scenarios')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'scenarios'
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Demo Scenarios
          </button>
          <button
            onClick={() => setActiveTab('data-generator')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'data-generator'
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Data Generator
          </button>
          <button
            onClick={() => setActiveTab('walkthrough-guide')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'walkthrough-guide'
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Walkthrough Guide
          </button>
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'scenarios' && (
        <>
          <div className="flex justify-between items-center">
            <p className="text-gray-600">Interactive demonstrations of key housing management workflows</p>
            <div className="flex space-x-3">
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="input"
              >
                <option value="all">All Categories</option>
                <option value="workflow">Workflow</option>
                <option value="dashboard">Dashboard</option>
                <option value="crisis">Crisis</option>
                <option value="routine">Routine</option>
              </select>
            </div>
          </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="bg-primary rounded-lg p-2 text-white flex-shrink-0">🎯</div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-gray-500 truncate">Available Scenarios</p>
              <p className="text-lg font-bold text-gray-900">{filteredScenarios.length}</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="bg-success rounded-lg p-2 text-white flex-shrink-0">⚡</div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-gray-500 truncate">Quick Start</p>
              <p className="text-lg font-bold text-gray-900">5-8 min</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="bg-info rounded-lg p-2 text-white flex-shrink-0">📚</div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-gray-500 truncate">Learning Paths</p>
              <p className="text-lg font-bold text-gray-900">4</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="bg-warning rounded-lg p-2 text-white flex-shrink-0">👥</div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-gray-500 truncate">Your Role</p>
              <p className="text-lg font-bold text-gray-900 capitalize">{user?.role}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Scenarios Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredScenarios.map((scenario) => (
          <Card key={scenario.id} className="hover:shadow-lg transition-shadow">
            <Card.Header>
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-semibold text-gray-900">{scenario.title}</h3>
                <div className="flex space-x-1">
                  {getCategoryBadge(scenario.category)}
                  {getRoleBadge(scenario.userRole)}
                </div>
              </div>
              <p className="text-sm text-gray-600">{scenario.description}</p>
            </Card.Header>
            <Card.Body>
              <div className="space-y-3">
                <div className="flex items-center text-sm text-gray-500">
                  <span className="mr-2">⏱️</span>
                  <span>{scenario.duration}</span>
                  <span className="mx-2">•</span>
                  <span>{scenario.steps.length} steps</span>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-1">Learning Objectives:</h4>
                  <ul className="text-xs text-gray-600 space-y-1">
                    {scenario.learningObjectives.slice(0, 3).map((objective, index) => (
                      <li key={index}>• {objective}</li>
                    ))}
                    {scenario.learningObjectives.length > 3 && (
                      <li className="text-gray-400">+ {scenario.learningObjectives.length - 3} more...</li>
                    )}
                  </ul>
                </div>

                <Button
                  variant="primary"
                  className="w-full"
                  onClick={() => startScenario(scenario)}
                >
                  Start Demo
                </Button>
              </div>
            </Card.Body>
          </Card>
        ))}
      </div>

      {filteredScenarios.length === 0 && (
        <div className="text-center py-12">
          <div className="text-4xl mb-4">🔍</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Scenarios Found</h3>
          <p className="text-gray-500">Try adjusting your filters or check back later for new scenarios.</p>
        </div>
      )}
        </>
      )}

      {/* Data Generator Tab */}
      {activeTab === 'data-generator' && (
        <DemoDataGenerator />
      )}

      {/* Walkthrough Guide Tab */}
      {activeTab === 'walkthrough-guide' && (
        <DemoWalkthroughGuide />
      )}

      {/* Demo Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedScenario ? `${selectedScenario.title} - Step ${currentStep + 1}` : 'Demo'}
      >
        {selectedScenario && (
          <div className="space-y-6">
            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentStep + 1) / selectedScenario.steps.length) * 100}%` }}
              ></div>
            </div>

            {/* Current Step */}
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {selectedScenario.steps[currentStep].title}
                </h3>
                <p className="text-gray-600">{selectedScenario.steps[currentStep].description}</p>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-medium text-blue-900 mb-2">Action Required:</h4>
                <p className="text-blue-800">{selectedScenario.steps[currentStep].action}</p>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h4 className="font-medium text-green-900 mb-2">Expected Outcome:</h4>
                <p className="text-green-800">{selectedScenario.steps[currentStep].expectedOutcome}</p>
              </div>

              {selectedScenario.steps[currentStep].tips && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h4 className="font-medium text-yellow-900 mb-2">💡 Tips:</h4>
                  <ul className="text-yellow-800 space-y-1">
                    {selectedScenario.steps[currentStep].tips!.map((tip, index) => (
                      <li key={index}>• {tip}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-2">Navigation:</h4>
                <code className="text-sm text-gray-700 bg-white px-2 py-1 rounded">
                  {selectedScenario.steps[currentStep].navigationPath}
                </code>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center">
              <Button
                variant="outline"
                onClick={prevStep}
                disabled={currentStep === 0}
              >
                Previous
              </Button>

              <span className="text-sm text-gray-500">
                Step {currentStep + 1} of {selectedScenario.steps.length}
              </span>

              {currentStep < selectedScenario.steps.length - 1 ? (
                <Button
                  variant="primary"
                  onClick={nextStep}
                >
                  Next Step
                </Button>
              ) : (
                <Button
                  variant="success"
                  onClick={() => setIsModalOpen(false)}
                >
                  Complete Demo
                </Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};