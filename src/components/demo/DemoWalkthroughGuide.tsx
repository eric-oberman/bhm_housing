import React, { useState } from 'react';
import { Card, Button, Badge } from '../ui';

interface WalkthroughSection {
  id: string;
  title: string;
  duration: string;
  description: string;
  talkingPoints: string[];
  demoSteps: DemoStep[];
  tips: string[];
  commonQuestions: QnA[];
}

interface DemoStep {
  action: string;
  explanation: string;
  highlight: string;
  timing: string;
}

interface QnA {
  question: string;
  answer: string;
}

interface PresentationGuide {
  id: string;
  title: string;
  audience: 'technical' | 'business' | 'mixed' | 'executive';
  duration: string;
  description: string;
  sections: WalkthroughSection[];
  preparation: string[];
  materials: string[];
}

const presentationGuides: PresentationGuide[] = [
  {
    id: 'full-system-demo',
    title: 'Complete System Overview',
    audience: 'mixed',
    duration: '45 minutes',
    description: 'Comprehensive demonstration covering all major system features and workflows',
    preparation: [
      'Ensure demo environment is running and populated with realistic data',
      'Prepare backup scenarios in case of technical issues',
      'Review recent feature updates and known limitations',
      'Set up secondary monitor for presenter notes',
      'Test all demo user accounts (admin, staff, student)'
    ],
    materials: [
      'Demo environment access',
      'Presentation slides (optional)',
      'Sample documents for file uploads',
      'List of demo user credentials',
      'Contact information for technical support'
    ],
    sections: [
      {
        id: 'introduction',
        title: 'System Introduction',
        duration: '5 minutes',
        description: 'Overview of the housing management system and its benefits',
        talkingPoints: [
          'Welcome and introduce the Binghamton University Housing Management System',
          'Explain the problem this system solves - managing student housing efficiently',
          'Highlight key benefits: streamlined processes, better communication, data-driven decisions',
          'Overview of user roles: students, staff, and administrators',
          'Set expectations for the demo and encourage questions'
        ],
        demoSteps: [
          {
            action: 'Show login page with different user types',
            explanation: 'Demonstrate the secure login system with role-based access',
            highlight: 'Point out the clean, university-branded interface',
            timing: '30 seconds'
          },
          {
            action: 'Log in as admin user to show dashboard overview',
            explanation: 'The dashboard provides immediate insight into system health and key metrics',
            highlight: 'Emphasize real-time data and visual indicators',
            timing: '90 seconds'
          }
        ],
        tips: [
          'Keep energy high and engage the audience immediately',
          'Use specific numbers when discussing benefits (e.g., "reduce processing time by 60%")',
          'Ask if anyone has experience with housing management to build rapport'
        ],
        commonQuestions: [
          {
            question: 'How does this compare to our current system?',
            answer: 'This system provides integrated workflows, real-time reporting, and modern web interface compared to legacy systems that often require multiple tools and manual processes.'
          },
          {
            question: 'What about data security?',
            answer: 'The system includes role-based access control, secure authentication, audit trails, and follows FERPA compliance guidelines for student data protection.'
          }
        ]
      },
      {
        id: 'student-workflows',
        title: 'Student Experience',
        duration: '12 minutes',
        description: 'Demonstrate the student portal and key self-service features',
        talkingPoints: [
          'Students can handle most housing needs without calling or visiting the office',
          'Mobile-friendly design works on any device',
          'Clear guidance and status updates reduce confusion',
          'Integration with university systems provides seamless experience'
        ],
        demoSteps: [
          {
            action: 'Log in as student user',
            explanation: 'Show the student dashboard with personalized information',
            highlight: 'Point out room assignment, important dates, and quick actions',
            timing: '60 seconds'
          },
          {
            action: 'Submit housing application',
            explanation: 'Walk through the guided application process',
            highlight: 'Emphasize progress indicators and helpful prompts',
            timing: '3 minutes'
          },
          {
            action: 'Submit maintenance request',
            explanation: 'Demonstrate the simple maintenance request system',
            highlight: 'Show photo upload and priority selection features',
            timing: '2 minutes'
          },
          {
            action: 'Use student directory for roommate search',
            explanation: 'Show how students can find compatible roommates',
            highlight: 'Privacy controls and filtering options',
            timing: '2 minutes'
          },
          {
            action: 'View financial information',
            explanation: 'Display payment history and outstanding balances',
            highlight: 'Clear breakdown of charges and payment options',
            timing: '90 seconds'
          }
        ],
        tips: [
          'Emphasize ease of use - "any student can use this without training"',
          'Mention 24/7 availability for student convenience',
          'Highlight how this reduces phone calls and office visits'
        ],
        commonQuestions: [
          {
            question: 'What if students need help using the system?',
            answer: 'The interface includes contextual help, and staff can provide remote assistance. Most functions are intuitive enough to require minimal support.'
          },
          {
            question: 'Can parents access their student\'s information?',
            answer: 'Access is controlled by FERPA regulations. Students can grant specific permissions to parents, or parents can view limited information with proper authorization.'
          }
        ]
      },
      {
        id: 'staff-operations',
        title: 'Staff Operations',
        duration: '15 minutes',
        description: 'Show how staff manage daily operations and student services',
        talkingPoints: [
          'Staff can efficiently handle high volumes of applications and requests',
          'Automated workflows reduce manual tasks and errors',
          'Real-time information enables quick decision-making',
          'Integration eliminates duplicate data entry'
        ],
        demoSteps: [
          {
            action: 'Review pending applications',
            explanation: 'Show the application review interface with filtering and sorting',
            highlight: 'Bulk actions and automated scoring features',
            timing: '3 minutes'
          },
          {
            action: 'Assign room to student',
            explanation: 'Demonstrate the room assignment process',
            highlight: 'Visual room availability and student preference matching',
            timing: '2 minutes'
          },
          {
            action: 'Manage maintenance requests',
            explanation: 'Show prioritization, assignment, and tracking features',
            highlight: 'Cost tracking and vendor management',
            timing: '3 minutes'
          },
          {
            action: 'Send bulk communications',
            explanation: 'Create and send targeted messages to student groups',
            highlight: 'Templates, scheduling, and delivery tracking',
            timing: '2 minutes'
          },
          {
            action: 'Generate reports',
            explanation: 'Create custom reports for different stakeholders',
            highlight: 'Export options and automated scheduling',
            timing: '2 minutes'
          }
        ],
        tips: [
          'Emphasize time savings compared to manual processes',
          'Show specific metrics like "process 100 applications in 30 minutes instead of 2 days"',
          'Highlight error reduction through validation and automation'
        ],
        commonQuestions: [
          {
            question: 'How long does staff training take?',
            answer: 'Most staff become proficient within 1-2 days of training. The interface is designed to match familiar workflows with improved efficiency.'
          },
          {
            question: 'What happens if the system goes down?',
            answer: 'The system includes redundancy and backup procedures. Critical functions can continue offline with manual processes if needed.'
          }
        ]
      },
      {
        id: 'admin-oversight',
        title: 'Administrative Overview',
        duration: '10 minutes',
        description: 'Demonstrate executive dashboards and management capabilities',
        talkingPoints: [
          'Real-time visibility into operations and performance',
          'Data-driven insights for strategic planning',
          'Compliance monitoring and audit trails',
          'Cost management and optimization opportunities'
        ],
        demoSteps: [
          {
            action: 'Show executive dashboard',
            explanation: 'High-level metrics and key performance indicators',
            highlight: 'Trend analysis and predictive insights',
            timing: '2 minutes'
          },
          {
            action: 'Review analytics and reports',
            explanation: 'Detailed analysis of occupancy, financial, and operational metrics',
            highlight: 'Customizable views and drill-down capabilities',
            timing: '3 minutes'
          },
          {
            action: 'Demonstrate building management',
            explanation: 'Facility oversight and capacity planning tools',
            highlight: 'Maintenance scheduling and cost optimization',
            timing: '2 minutes'
          },
          {
            action: 'Show user management',
            explanation: 'Role-based access control and security features',
            highlight: 'Audit trails and compliance reporting',
            timing: '2 minutes'
          }
        ],
        tips: [
          'Focus on ROI and strategic benefits for executives',
          'Use concrete examples of cost savings and efficiency gains',
          'Highlight competitive advantages and student satisfaction improvements'
        ],
        commonQuestions: [
          {
            question: 'What\'s the return on investment?',
            answer: 'Typical implementations see 40-60% reduction in processing time, 30% fewer support calls, and improved student satisfaction scores within the first year.'
          },
          {
            question: 'How does this integrate with existing university systems?',
            answer: 'The system provides APIs and standard integrations with common student information systems, financial systems, and directory services.'
          }
        ]
      },
      {
        id: 'closing',
        title: 'Conclusion and Next Steps',
        duration: '3 minutes',
        description: 'Wrap up the demonstration and outline implementation process',
        talkingPoints: [
          'Summarize key benefits demonstrated',
          'Address any remaining questions',
          'Outline typical implementation timeline',
          'Provide contact information for follow-up',
          'Offer trial or pilot program options'
        ],
        demoSteps: [
          {
            action: 'Recap major features shown',
            explanation: 'Quick review of student, staff, and admin capabilities',
            highlight: 'Reinforce value proposition and benefits',
            timing: '90 seconds'
          },
          {
            action: 'Show implementation roadmap',
            explanation: 'Timeline for setup, training, and go-live phases',
            highlight: 'Support and training resources available',
            timing: '90 seconds'
          }
        ],
        tips: [
          'End on a positive, confident note',
          'Be specific about next steps and timelines',
          'Provide multiple ways to continue the conversation'
        ],
        commonQuestions: [
          {
            question: 'What does implementation involve?',
            answer: 'Typically 6-12 weeks including data migration, configuration, training, and gradual rollout. We provide dedicated support throughout the process.'
          },
          {
            question: 'Can we customize the system for our specific needs?',
            answer: 'Yes, the system includes extensive configuration options and custom development services for unique requirements.'
          }
        ]
      }
    ]
  },
  {
    id: 'technical-deep-dive',
    title: 'Technical Architecture Overview',
    audience: 'technical',
    duration: '30 minutes',
    description: 'Detailed technical demonstration for IT staff and developers',
    preparation: [
      'Set up development environment access',
      'Prepare architecture diagrams',
      'Review API documentation',
      'Test integration endpoints',
      'Gather performance metrics'
    ],
    materials: [
      'System architecture diagrams',
      'API documentation',
      'Code samples',
      'Performance benchmarks',
      'Security assessment reports'
    ],
    sections: [
      {
        id: 'architecture',
        title: 'System Architecture',
        duration: '10 minutes',
        description: 'Overview of technical architecture and technology stack',
        talkingPoints: [
          'Modern web architecture with React frontend and Node.js backend',
          'Microservices approach for scalability and maintainability',
          'Database design optimized for housing management workflows',
          'API-first design for integration flexibility',
          'Cloud-native deployment with containerization'
        ],
        demoSteps: [
          {
            action: 'Show system architecture diagram',
            explanation: 'Walk through the technical components and data flow',
            highlight: 'Scalability and security considerations',
            timing: '3 minutes'
          },
          {
            action: 'Demonstrate API endpoints',
            explanation: 'Show REST API structure and authentication',
            highlight: 'Developer-friendly documentation and testing tools',
            timing: '4 minutes'
          },
          {
            action: 'Review database schema',
            explanation: 'Explain data modeling and relationships',
            highlight: 'Performance optimization and indexing strategy',
            timing: '3 minutes'
          }
        ],
        tips: [
          'Focus on standards and best practices used',
          'Highlight scalability and performance considerations',
          'Emphasize security and compliance features'
        ],
        commonQuestions: [
          {
            question: 'What technologies are used?',
            answer: 'React/TypeScript frontend, Node.js/Express backend, PostgreSQL database, Redis for caching, Docker for containerization, and AWS for cloud infrastructure.'
          },
          {
            question: 'How does it handle high load?',
            answer: 'Horizontal scaling with load balancers, database read replicas, caching layers, and async processing for heavy operations.'
          }
        ]
      },
      {
        id: 'integrations',
        title: 'Integration Capabilities',
        duration: '10 minutes',
        description: 'Demonstrate integration options and data exchange',
        talkingPoints: [
          'RESTful APIs for all major functions',
          'Webhook support for real-time notifications',
          'Standard data formats (JSON, CSV, XML)',
          'Pre-built connectors for common university systems',
          'Custom integration development services'
        ],
        demoSteps: [
          {
            action: 'Show API documentation interface',
            explanation: 'Interactive API explorer with examples',
            highlight: 'Authentication, rate limiting, and error handling',
            timing: '3 minutes'
          },
          {
            action: 'Demonstrate webhook configuration',
            explanation: 'Set up real-time notifications for events',
            highlight: 'Event types and payload formats',
            timing: '2 minutes'
          },
          {
            action: 'Show data import/export',
            explanation: 'Bulk data operations and scheduling',
            highlight: 'Validation, error handling, and rollback capabilities',
            timing: '3 minutes'
          },
          {
            action: 'Review SSO integration',
            explanation: 'Single sign-on with university authentication',
            highlight: 'SAML, OAuth, and LDAP support',
            timing: '2 minutes'
          }
        ],
        tips: [
          'Emphasize ease of integration with existing systems',
          'Show concrete examples of data exchange',
          'Highlight security and compliance in integrations'
        ],
        commonQuestions: [
          {
            question: 'Can we integrate with our existing student information system?',
            answer: 'Yes, we provide standard connectors for major SIS platforms and can develop custom integrations for proprietary systems.'
          },
          {
            question: 'What about data synchronization?',
            answer: 'The system supports both real-time and scheduled synchronization with conflict resolution and audit logging.'
          }
        ]
      },
      {
        id: 'security',
        title: 'Security and Compliance',
        duration: '10 minutes',
        description: 'Security features and compliance considerations',
        talkingPoints: [
          'Multi-layered security approach',
          'FERPA compliance for student data protection',
          'Role-based access control with principle of least privilege',
          'Encryption at rest and in transit',
          'Comprehensive audit logging and monitoring'
        ],
        demoSteps: [
          {
            action: 'Show access control configuration',
            explanation: 'Role definitions and permission management',
            highlight: 'Granular permissions and inheritance',
            timing: '3 minutes'
          },
          {
            action: 'Demonstrate audit logging',
            explanation: 'Activity tracking and compliance reporting',
            highlight: 'Tamper-proof logs and search capabilities',
            timing: '2 minutes'
          },
          {
            action: 'Review security monitoring',
            explanation: 'Intrusion detection and anomaly alerts',
            highlight: 'Real-time threat detection and response',
            timing: '3 minutes'
          },
          {
            action: 'Show data encryption features',
            explanation: 'At-rest and in-transit encryption implementation',
            highlight: 'Key management and certification compliance',
            timing: '2 minutes'
          }
        ],
        tips: [
          'Address security concerns proactively',
          'Provide specific compliance certifications',
          'Offer security assessment and penetration testing results'
        ],
        commonQuestions: [
          {
            question: 'How do you ensure FERPA compliance?',
            answer: 'The system includes built-in FERPA controls, audit trails, consent management, and data retention policies with regular compliance reviews.'
          },
          {
            question: 'What about disaster recovery?',
            answer: 'Multi-region backups, automated failover, and documented recovery procedures with RTO/RPO targets meeting institutional requirements.'
          }
        ]
      }
    ]
  },
  {
    id: 'executive-overview',
    title: 'Executive Summary Presentation',
    audience: 'executive',
    duration: '20 minutes',
    description: 'High-level overview focused on business value and strategic benefits',
    preparation: [
      'Gather ROI data and case studies',
      'Prepare competitive analysis',
      'Review current pain points and challenges',
      'Create executive summary materials',
      'Schedule follow-up meetings'
    ],
    materials: [
      'Executive summary document',
      'ROI calculator',
      'Case studies and references',
      'Implementation timeline',
      'Pricing information'
    ],
    sections: [
      {
        id: 'business-case',
        title: 'Business Value Proposition',
        duration: '8 minutes',
        description: 'Strategic benefits and return on investment',
        talkingPoints: [
          'Modernize student services to meet contemporary expectations',
          'Reduce operational costs through automation and efficiency',
          'Improve student satisfaction and retention',
          'Enable data-driven decision making',
          'Future-proof housing operations with scalable technology'
        ],
        demoSteps: [
          {
            action: 'Show ROI calculator with institution-specific data',
            explanation: 'Projected cost savings and efficiency gains',
            highlight: 'Payback period and long-term benefits',
            timing: '3 minutes'
          },
          {
            action: 'Present case studies from similar institutions',
            explanation: 'Real-world success stories and measurable outcomes',
            highlight: 'Specific metrics and testimonials',
            timing: '3 minutes'
          },
          {
            action: 'Compare current vs. future state workflows',
            explanation: 'Visual representation of process improvements',
            highlight: 'Time savings and error reduction',
            timing: '2 minutes'
          }
        ],
        tips: [
          'Lead with financial benefits and cost savings',
          'Use peer institution examples for credibility',
          'Focus on strategic advantages over tactical features'
        ],
        commonQuestions: [
          {
            question: 'What\'s the total cost of ownership?',
            answer: 'TCO includes licensing, implementation, training, and ongoing support. Most institutions see positive ROI within 12-18 months through operational savings.'
          },
          {
            question: 'How does this support our strategic goals?',
            answer: 'The system enables digital transformation of student services, improves operational efficiency, and provides data insights for strategic planning.'
          }
        ]
      },
      {
        id: 'competitive-advantage',
        title: 'Competitive Positioning',
        duration: '6 minutes',
        description: 'How this solution compares to alternatives',
        talkingPoints: [
          'Modern architecture vs. legacy systems',
          'Integrated approach vs. point solutions',
          'User experience focus vs. administrative-only tools',
          'Proven track record with similar institutions',
          'Ongoing innovation and product development'
        ],
        demoSteps: [
          {
            action: 'Show competitive comparison matrix',
            explanation: 'Feature and capability comparison with alternatives',
            highlight: 'Unique differentiators and advantages',
            timing: '3 minutes'
          },
          {
            action: 'Demonstrate user experience advantage',
            explanation: 'Quick comparison of interface and usability',
            highlight: 'Student and staff satisfaction metrics',
            timing: '3 minutes'
          }
        ],
        tips: [
          'Focus on unique value propositions',
          'Use objective criteria for comparisons',
          'Highlight innovation and future roadmap'
        ],
        commonQuestions: [
          {
            question: 'Why not build this internally?',
            answer: 'Building and maintaining a comprehensive housing system requires significant ongoing investment. Our solution provides immediate value with lower risk and faster implementation.'
          },
          {
            question: 'What about vendor lock-in?',
            answer: 'The system provides standard APIs and data export capabilities. We believe in earning your business through continued value, not technical lock-in.'
          }
        ]
      },
      {
        id: 'implementation',
        title: 'Implementation and Timeline',
        duration: '6 minutes',
        description: 'Project planning and go-live process',
        talkingPoints: [
          'Proven implementation methodology',
          'Dedicated project management and support',
          'Phased rollout minimizes risk and disruption',
          'Comprehensive training and change management',
          'Ongoing support and continuous improvement'
        ],
        demoSteps: [
          {
            action: 'Review implementation timeline',
            explanation: 'Phase-by-phase rollout plan with milestones',
            highlight: 'Resource requirements and dependencies',
            timing: '3 minutes'
          },
          {
            action: 'Show training and support resources',
            explanation: 'Available training options and ongoing support',
            highlight: 'Success metrics and performance guarantees',
            timing: '3 minutes'
          }
        ],
        tips: [
          'Be realistic about timelines and resources needed',
          'Emphasize risk mitigation and success factors',
          'Provide clear next steps and decision points'
        ],
        commonQuestions: [
          {
            question: 'What resources do we need to commit?',
            answer: 'Typically requires a project manager, key users for testing, and IT support for integrations. We provide detailed resource planning as part of project scoping.'
          },
          {
            question: 'What if we need to make changes after go-live?',
            answer: 'The system is designed for flexibility with configuration options and custom development services available for unique requirements.'
          }
        ]
      }
    ]
  }
];

const DemoWalkthroughGuide: React.FC = () => {
  const [selectedGuide, setSelectedGuide] = useState<PresentationGuide | null>(null);
  const [selectedSection, setSelectedSection] = useState<string | null>(null);
  const [showPreparation, setShowPreparation] = useState(false);

  const getAudienceBadge = (audience: PresentationGuide['audience']) => {
    switch (audience) {
      case 'technical':
        return <Badge variant="info">Technical</Badge>;
      case 'business':
        return <Badge variant="success">Business</Badge>;
      case 'mixed':
        return <Badge variant="primary">Mixed</Badge>;
      case 'executive':
        return <Badge variant="warning">Executive</Badge>;
      default:
        return <Badge variant="secondary">General</Badge>;
    }
  };

  if (selectedGuide && selectedSection) {
    const section = selectedGuide.sections.find(s => s.id === selectedSection);
    if (!section) return null;

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <button
              onClick={() => setSelectedSection(null)}
              className="text-primary hover:text-primary-hover font-medium mb-2"
            >
              ← Back to {selectedGuide.title}
            </button>
            <h2 className="text-2xl font-bold text-gray-900">{section.title}</h2>
            <p className="text-gray-600">{section.description} • {section.duration}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Talking Points */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">🎤 Talking Points</h3>
            <ul className="space-y-2">
              {section.talkingPoints.map((point, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <span className="text-primary font-medium text-sm mt-0.5">{index + 1}.</span>
                  <span className="text-sm text-gray-700">{point}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Demo Steps */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">🖥️ Demo Steps</h3>
            <div className="space-y-4">
              {section.demoSteps.map((step, index) => (
                <div key={index} className="border-l-4 border-primary pl-4">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-medium text-gray-900">{step.action}</h4>
                    <Badge variant="secondary" className="text-xs">{step.timing}</Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{step.explanation}</p>
                  <p className="text-xs text-primary font-medium">💡 {step.highlight}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Tips */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">💡 Presentation Tips</h3>
            <ul className="space-y-2">
              {section.tips.map((tip, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <span className="text-yellow-500 mt-0.5">●</span>
                  <span className="text-sm text-gray-700">{tip}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Common Questions */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">❓ Common Q&A</h3>
            <div className="space-y-4">
              {section.commonQuestions.map((qa, index) => (
                <div key={index} className="border-b border-gray-200 pb-3 last:border-b-0">
                  <h4 className="font-medium text-gray-900 mb-1">Q: {qa.question}</h4>
                  <p className="text-sm text-gray-600">A: {qa.answer}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    );
  }

  if (selectedGuide) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <button
              onClick={() => setSelectedGuide(null)}
              className="text-primary hover:text-primary-hover font-medium mb-2"
            >
              ← Back to Guides
            </button>
            <h2 className="text-2xl font-bold text-gray-900">{selectedGuide.title}</h2>
            <p className="text-gray-600">{selectedGuide.description}</p>
          </div>
          <div className="flex space-x-3">
            {getAudienceBadge(selectedGuide.audience)}
            <Badge variant="secondary">{selectedGuide.duration}</Badge>
          </div>
        </div>

        {/* Preparation Checklist */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">📋 Preparation Checklist</h3>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowPreparation(!showPreparation)}
            >
              {showPreparation ? 'Hide' : 'Show'} Details
            </Button>
          </div>
          {showPreparation && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Preparation Steps</h4>
                <ul className="space-y-1">
                  {selectedGuide.preparation.map((item, index) => (
                    <li key={index} className="flex items-start space-x-2 text-sm">
                      <input type="checkbox" className="mt-1" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Required Materials</h4>
                <ul className="space-y-1">
                  {selectedGuide.materials.map((item, index) => (
                    <li key={index} className="flex items-start space-x-2 text-sm">
                      <span className="text-primary mt-1">•</span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </Card>

        {/* Section Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {selectedGuide.sections.map((section) => (
            <Card
              key={section.id}
              className="p-4 hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => setSelectedSection(section.id)}
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-gray-900">{section.title}</h3>
                <Badge variant="secondary" className="text-xs">{section.duration}</Badge>
              </div>
              <p className="text-sm text-gray-600 mb-3">{section.description}</p>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>{section.talkingPoints.length} talking points</span>
                <span>{section.demoSteps.length} demo steps</span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Demo Walkthrough Guides</h2>
          <p className="text-gray-600">Comprehensive presentation guides for different audiences and scenarios</p>
        </div>
      </div>

      {/* Guide Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {presentationGuides.map((guide) => (
          <Card
            key={guide.id}
            className="hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => setSelectedGuide(guide)}
          >
            <Card.Header>
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-semibold text-gray-900">{guide.title}</h3>
                <div className="flex space-x-1">
                  {getAudienceBadge(guide.audience)}
                </div>
              </div>
              <p className="text-sm text-gray-600">{guide.description}</p>
            </Card.Header>
            <Card.Body>
              <div className="space-y-3">
                <div className="flex items-center text-sm text-gray-500">
                  <span className="mr-2">⏱️</span>
                  <span>{guide.duration}</span>
                  <span className="mx-2">•</span>
                  <span>{guide.sections.length} sections</span>
                </div>

                <div className="space-y-1">
                  {guide.sections.slice(0, 3).map((section, index) => (
                    <div key={section.id} className="text-xs text-gray-600">
                      {index + 1}. {section.title} ({section.duration})
                    </div>
                  ))}
                  {guide.sections.length > 3 && (
                    <div className="text-xs text-gray-500">
                      +{guide.sections.length - 3} more sections
                    </div>
                  )}
                </div>
              </div>
            </Card.Body>
            <Card.Footer>
              <Button variant="outline" size="sm" className="w-full">
                View Guide
              </Button>
            </Card.Footer>
          </Card>
        ))}
      </div>

      {/* Quick Tips */}
      <Card className="p-6 bg-blue-50 border-blue-200">
        <h3 className="text-lg font-semibold text-blue-900 mb-3">🎯 General Presentation Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-800">
          <ul className="space-y-1">
            <li>• Know your audience and tailor the message accordingly</li>
            <li>• Practice the demo beforehand to ensure smooth flow</li>
            <li>• Prepare for technical issues with backup plans</li>
            <li>• Encourage questions throughout the presentation</li>
          </ul>
          <ul className="space-y-1">
            <li>• Use real-world scenarios relevant to the audience</li>
            <li>• Focus on benefits and outcomes, not just features</li>
            <li>• Keep energy high and maintain engagement</li>
            <li>• End with clear next steps and follow-up actions</li>
          </ul>
        </div>
      </Card>
    </div>
  );
};

export { DemoWalkthroughGuide };