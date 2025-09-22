import React, { useState } from 'react';
import { Card, Button, Badge, Modal } from '../ui';
import { useAuth } from '../../contexts/AuthContext';

interface Message {
  id: string;
  type: 'email' | 'sms' | 'push' | 'system';
  recipient: string;
  recipientType: 'individual' | 'group' | 'building' | 'all';
  subject?: string;
  content: string;
  status: 'draft' | 'scheduled' | 'sent' | 'delivered' | 'failed';
  sentAt?: string;
  scheduledFor?: string;
  template?: string;
  priority: 'low' | 'normal' | 'high' | 'urgent';
  sender: string;
}

interface MessageTemplate {
  id: string;
  name: string;
  type: 'email' | 'sms' | 'push';
  category: 'maintenance' | 'application' | 'payment' | 'general' | 'emergency';
  subject?: string;
  content: string;
  variables: string[];
}

interface OverduePayment {
  id: string;
  studentName: string;
  studentId: string;
  email: string;
  amount: number;
  dueDate: string;
  daysOverdue: number;
  type: 'housing' | 'meal_plan' | 'late_fee' | 'damage';
  building?: string;
  room?: string;
  lastReminder?: string;
}

const mockMessages: Message[] = [
  {
    id: 'msg-001',
    type: 'email',
    recipient: 'All Hinman Hall Residents',
    recipientType: 'building',
    subject: 'Scheduled Maintenance - Hot Water',
    content: 'We will be performing scheduled maintenance on the hot water system in Hinman Hall tomorrow from 8 AM to 12 PM.',
    status: 'sent',
    sentAt: '2024-09-22T09:30:00Z',
    template: 'maintenance-notification',
    priority: 'high',
    sender: 'Housing Operations'
  },
  {
    id: 'msg-002',
    type: 'sms',
    recipient: 'Sarah Johnson',
    recipientType: 'individual',
    content: 'Your housing application has been approved! Check your email for next steps.',
    status: 'delivered',
    sentAt: '2024-09-22T14:15:00Z',
    template: 'application-approved',
    priority: 'normal',
    sender: 'Housing Office'
  },
  {
    id: 'msg-003',
    type: 'email',
    recipient: 'All Students',
    recipientType: 'all',
    subject: 'Housing Payment Due Reminder',
    content: 'Your housing payment for October is due in 5 days. Please visit the payment portal to complete your payment.',
    status: 'scheduled',
    scheduledFor: '2024-09-25T10:00:00Z',
    template: 'payment-reminder',
    priority: 'normal',
    sender: 'Housing Finance'
  },
  {
    id: 'msg-004',
    type: 'push',
    recipient: 'Maintenance Staff',
    recipientType: 'group',
    content: 'URGENT: Water leak reported in Mountainview College Room 205. Please respond immediately.',
    status: 'sent',
    sentAt: '2024-09-22T16:45:00Z',
    priority: 'urgent',
    sender: 'System Alert'
  },
  {
    id: 'msg-005',
    type: 'email',
    recipient: 'International Students',
    recipientType: 'group',
    subject: 'International Student Housing Workshop',
    content: 'Join us for a housing orientation workshop designed specifically for international students. Learn about campus resources, cultural integration, and housing policies.',
    status: 'draft',
    template: 'workshop-invitation',
    priority: 'normal',
    sender: 'International Student Services'
  }
];

const mockTemplates: MessageTemplate[] = [
  {
    id: 'maintenance-notification',
    name: 'Maintenance Notification',
    type: 'email',
    category: 'maintenance',
    subject: 'Scheduled Maintenance - {{MAINTENANCE_TYPE}}',
    content: 'We will be performing scheduled maintenance on {{MAINTENANCE_TYPE}} in {{BUILDING}} on {{DATE}} from {{START_TIME}} to {{END_TIME}}. Please plan accordingly.',
    variables: ['MAINTENANCE_TYPE', 'BUILDING', 'DATE', 'START_TIME', 'END_TIME']
  },
  {
    id: 'application-approved',
    name: 'Application Approved',
    type: 'sms',
    category: 'application',
    content: 'Congratulations {{STUDENT_NAME}}! Your housing application has been approved. Check your email for next steps.',
    variables: ['STUDENT_NAME']
  },
  {
    id: 'payment-reminder',
    name: 'Payment Reminder',
    type: 'email',
    category: 'payment',
    subject: 'Housing Payment Due - {{MONTH}}',
    content: 'Your housing payment for {{MONTH}} is due in {{DAYS_LEFT}} days. Amount due: {{AMOUNT}}. Please visit the payment portal to complete your payment.',
    variables: ['MONTH', 'DAYS_LEFT', 'AMOUNT']
  },
  {
    id: 'emergency-alert',
    name: 'Emergency Alert',
    type: 'push',
    category: 'emergency',
    content: 'EMERGENCY: {{EMERGENCY_TYPE}} in {{LOCATION}}. {{INSTRUCTIONS}}',
    variables: ['EMERGENCY_TYPE', 'LOCATION', 'INSTRUCTIONS']
  },
  {
    id: 'welcome-email',
    name: 'Welcome Email',
    type: 'email',
    category: 'general',
    subject: 'Welcome to {{BUILDING}} - {{STUDENT_NAME}}',
    content: 'Welcome to {{BUILDING}}, {{STUDENT_NAME}}! We are excited to have you as part of our housing community. Your room assignment is {{ROOM_NUMBER}}.',
    variables: ['BUILDING', 'STUDENT_NAME', 'ROOM_NUMBER']
  }
];

const recipientOptions = [
  { value: 'all', label: 'All Students', icon: '👥' },
  { value: 'hinman-hall', label: 'Hinman Hall Residents', icon: '🏠' },
  { value: 'college-woods', label: 'College-in-the-Woods', icon: '🌲' },
  { value: 'mountainview', label: 'Mountainview College', icon: '⛰️' },
  { value: 'susquehanna', label: 'Susquehanna Community', icon: '🏘️' },
  { value: 'maintenance-staff', label: 'Maintenance Staff', icon: '🔧' },
  { value: 'housing-staff', label: 'Housing Staff', icon: '👨‍💼' },
  { value: 'international', label: 'International Students', icon: '🌍' },
  { value: 'graduate', label: 'Graduate Students', icon: '🎓' },
  { value: 'undergraduate', label: 'Undergraduate Students', icon: '📚' }
];

export const CommunicationsCenter: React.FC = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [selectedTab, setSelectedTab] = useState<'inbox' | 'compose' | 'templates' | 'payment-reminders' | 'analytics'>('inbox');
  const [selectedOverdueStudents, setSelectedOverdueStudents] = useState<string[]>([]);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [isMessageModalOpen, setIsMessageModalOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterType, setFilterType] = useState<string>('all');

  // Compose form state
  const [composeType, setComposeType] = useState<'email' | 'sms' | 'push'>('email');
  const [composeRecipient, setComposeRecipient] = useState<string>('');
  const [composeSubject, setComposeSubject] = useState<string>('');
  const [composeContent, setComposeContent] = useState<string>('');
  const [composePriority, setComposePriority] = useState<'low' | 'normal' | 'high' | 'urgent'>('normal');
  const [composeScheduled, setComposeScheduled] = useState<boolean>(false);
  const [composeScheduleDate, setComposeScheduleDate] = useState<string>('');
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');

  // Mock overdue payments data (shared with finance page)
  const mockOverduePayments: OverduePayment[] = [
    {
      id: 'fin-009',
      studentName: 'Robert Wilson',
      studentId: 'B000111222',
      email: 'robert.wilson@binghamton.edu',
      amount: 3400,
      dueDate: '2024-09-01T23:59:00Z',
      daysOverdue: 21,
      type: 'housing',
      building: 'Hinman Hall',
      room: '301B',
      lastReminder: '2024-09-15T10:00:00Z'
    },
    {
      id: 'fin-010',
      studentName: 'Jessica Martinez',
      studentId: 'B000333444',
      email: 'jessica.martinez@binghamton.edu',
      amount: 2900,
      dueDate: '2024-09-15T23:59:00Z',
      daysOverdue: 7,
      type: 'housing',
      building: 'College-in-the-Woods',
      room: '102A'
    },
    {
      id: 'fin-011',
      studentName: 'Tyler Brown',
      studentId: 'B000555666',
      email: 'tyler.brown@binghamton.edu',
      amount: 200,
      dueDate: '2024-09-10T23:59:00Z',
      daysOverdue: 12,
      type: 'late_fee',
      building: 'Susquehanna Community',
      room: 'Suite 5A'
    }
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const handleSendPaymentReminder = (studentIds: string[]) => {
    // Simulate sending payment reminders using the existing template system
    const reminderMessage: Message = {
      id: `reminder-${Date.now()}`,
      type: 'email',
      recipient: `${studentIds.length} student(s)`,
      recipientType: studentIds.length === 1 ? 'individual' : 'group',
      subject: 'Payment Reminder - Housing Fees',
      content: 'This is a reminder that your housing payment is overdue. Please submit payment as soon as possible.',
      status: 'sent',
      sentAt: new Date().toISOString(),
      template: 'payment-reminder',
      priority: 'high',
      sender: 'Housing Finance'
    };

    setMessages(prev => [reminderMessage, ...prev]);
    console.log('Payment reminders sent to:', studentIds);
    alert(`Payment reminders sent to ${studentIds.length} student(s)`);
    setSelectedOverdueStudents([]);
  };

  const filteredMessages = messages.filter(message => {
    const statusMatch = filterStatus === 'all' || message.status === filterStatus;
    const typeMatch = filterType === 'all' || message.type === filterType;
    return statusMatch && typeMatch;
  });

  const getStatusBadge = (status: Message['status']) => {
    switch (status) {
      case 'draft':
        return <Badge variant="secondary">Draft</Badge>;
      case 'scheduled':
        return <Badge variant="warning">Scheduled</Badge>;
      case 'sent':
        return <Badge variant="info">Sent</Badge>;
      case 'delivered':
        return <Badge variant="success">Delivered</Badge>;
      case 'failed':
        return <Badge variant="error">Failed</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const getPriorityBadge = (priority: Message['priority']) => {
    switch (priority) {
      case 'urgent':
        return <Badge variant="error" className="text-xs">URGENT</Badge>;
      case 'high':
        return <Badge variant="warning" className="text-xs">High</Badge>;
      case 'normal':
        return null;
      case 'low':
        return <Badge variant="secondary" className="text-xs">Low</Badge>;
      default:
        return null;
    }
  };

  const getTypeIcon = (type: Message['type']) => {
    switch (type) {
      case 'email':
        return '📧';
      case 'sms':
        return '💬';
      case 'push':
        return '🔔';
      case 'system':
        return '⚙️';
      default:
        return '📄';
    }
  };

  const openMessageModal = (message: Message) => {
    setSelectedMessage(message);
    setIsMessageModalOpen(true);
  };

  const applyTemplate = (templateId: string) => {
    const template = mockTemplates.find(t => t.id === templateId);
    if (template) {
      setComposeType(template.type);
      setComposeSubject(template.subject || '');
      setComposeContent(template.content);
      setSelectedTemplate(templateId);
    }
  };

  const sendMessage = async () => {
    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      type: composeType,
      recipient: recipientOptions.find(r => r.value === composeRecipient)?.label || composeRecipient,
      recipientType: 'group',
      subject: composeSubject,
      content: composeContent,
      status: composeScheduled ? 'scheduled' : 'sent',
      sentAt: composeScheduled ? undefined : new Date().toISOString(),
      scheduledFor: composeScheduled ? composeScheduleDate : undefined,
      template: selectedTemplate || undefined,
      priority: composePriority,
      sender: `${user?.firstName} ${user?.lastName}`
    };

    setMessages(prev => [newMessage, ...prev]);

    // Reset form
    setComposeRecipient('');
    setComposeSubject('');
    setComposeContent('');
    setComposePriority('normal');
    setComposeScheduled(false);
    setComposeScheduleDate('');
    setSelectedTemplate('');
    setSelectedTab('inbox');

    alert(`Message ${composeScheduled ? 'scheduled' : 'sent'} successfully!`);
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

  if (user?.role === 'student') {
    return (
      <div className="space-y-6">
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📬</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Communications Center
          </h2>
          <p className="text-gray-600">
            Communication features are available to staff and administrators only.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Communications Center</h1>
          <p className="text-gray-600">Send messages, manage templates, and track communications</p>
        </div>
        <Button
          variant="primary"
          onClick={() => setSelectedTab('compose')}
        >
          📝 Compose Message
        </Button>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'inbox', label: 'Messages', icon: '📬' },
            { id: 'compose', label: 'Compose', icon: '✏️' },
            { id: 'templates', label: 'Templates', icon: '📝' },
            { id: 'payment-reminders', label: 'Payment Reminders', icon: '💳' },
            { id: 'analytics', label: 'Analytics', icon: '📊' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedTab(tab.id as any)}
              className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm ${
                selectedTab === tab.id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {selectedTab === 'inbox' && (
        <div className="space-y-6">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="input"
            >
              <option value="all">All Status</option>
              <option value="draft">Draft</option>
              <option value="scheduled">Scheduled</option>
              <option value="sent">Sent</option>
              <option value="delivered">Delivered</option>
              <option value="failed">Failed</option>
            </select>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="input"
            >
              <option value="all">All Types</option>
              <option value="email">Email</option>
              <option value="sms">SMS</option>
              <option value="push">Push</option>
              <option value="system">System</option>
            </select>
          </div>

          {/* Messages List */}
          <Card>
            <Card.Header>
              <h3 className="text-lg font-semibold text-gray-900">
                Messages ({filteredMessages.length})
              </h3>
            </Card.Header>
            <Card.Body className="p-0">
              <div className="divide-y divide-gray-200">
                {filteredMessages.map((message) => (
                  <div
                    key={message.id}
                    className="p-6 hover:bg-gray-50 cursor-pointer transition-colors"
                    onClick={() => openMessageModal(message)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4">
                        <div className="text-2xl">{getTypeIcon(message.type)}</div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-1">
                            <h4 className="font-medium text-gray-900">
                              {message.subject || `${message.type.toUpperCase()} to ${message.recipient}`}
                            </h4>
                            {getPriorityBadge(message.priority)}
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{message.recipient}</p>
                          <p className="text-sm text-gray-500 line-clamp-2">{message.content}</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end space-y-2">
                        {getStatusBadge(message.status)}
                        <span className="text-xs text-gray-500">
                          {message.sentAt ? formatDate(message.sentAt) :
                           message.scheduledFor ? `Scheduled: ${formatDate(message.scheduledFor)}` : 'Draft'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>
        </div>
      )}

      {/* Compose Tab */}
      {selectedTab === 'compose' && (
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Compose New Message</h3>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Compose Form */}
              <div className="lg:col-span-2 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">Message Type</label>
                    <select
                      value={composeType}
                      onChange={(e) => setComposeType(e.target.value as any)}
                      className="input"
                    >
                      <option value="email">📧 Email</option>
                      <option value="sms">💬 SMS</option>
                      <option value="push">🔔 Push Notification</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">Priority</label>
                    <select
                      value={composePriority}
                      onChange={(e) => setComposePriority(e.target.value as any)}
                      className="input"
                    >
                      <option value="low">Low</option>
                      <option value="normal">Normal</option>
                      <option value="high">High</option>
                      <option value="urgent">🚨 Urgent</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Recipients</label>
                  <select
                    value={composeRecipient}
                    onChange={(e) => setComposeRecipient(e.target.value)}
                    className="input"
                    required
                  >
                    <option value="">Select recipients...</option>
                    {recipientOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.icon} {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                {composeType === 'email' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">Subject</label>
                    <input
                      type="text"
                      value={composeSubject}
                      onChange={(e) => setComposeSubject(e.target.value)}
                      className="input"
                      placeholder="Enter email subject..."
                      required={composeType === 'email'}
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Message Content</label>
                  <textarea
                    value={composeContent}
                    onChange={(e) => setComposeContent(e.target.value)}
                    className="input h-32 resize-none"
                    placeholder={`Enter your ${composeType} message...`}
                    required
                  />
                  <div className="mt-1 text-xs text-gray-500">
                    {composeType === 'sms' && `${composeContent.length}/160 characters`}
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={composeScheduled}
                      onChange={(e) => setComposeScheduled(e.target.checked)}
                      className="rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <span className="text-sm text-gray-700">Schedule for later</span>
                  </label>
                  {composeScheduled && (
                    <input
                      type="datetime-local"
                      value={composeScheduleDate}
                      onChange={(e) => setComposeScheduleDate(e.target.value)}
                      className="input"
                      min={new Date().toISOString().slice(0, 16)}
                    />
                  )}
                </div>

                <div className="flex justify-between">
                  <Button variant="ghost" onClick={() => setSelectedTab('inbox')}>
                    Cancel
                  </Button>
                  <div className="flex space-x-3">
                    <Button
                      variant="outline"
                      onClick={() => {
                        // Save as draft logic
                        alert('Message saved as draft!');
                      }}
                    >
                      Save Draft
                    </Button>
                    <Button
                      variant="primary"
                      onClick={sendMessage}
                      disabled={!composeRecipient || !composeContent || (composeType === 'email' && !composeSubject)}
                    >
                      {composeScheduled ? '📅 Schedule' : '📤 Send'} Message
                    </Button>
                  </div>
                </div>
              </div>

              {/* Templates Sidebar */}
              <div>
                <h4 className="text-sm font-medium text-gray-900 mb-4">Quick Templates</h4>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {mockTemplates
                    .filter(template => template.type === composeType)
                    .map((template) => (
                    <div
                      key={template.id}
                      className="p-3 border rounded-lg cursor-pointer hover:border-primary hover:bg-primary-light transition-colors"
                      onClick={() => applyTemplate(template.id)}
                    >
                      <div className="font-medium text-sm text-gray-900">{template.name}</div>
                      <div className="text-xs text-gray-500 capitalize mt-1">{template.category}</div>
                      <div className="text-xs text-gray-400 mt-1 line-clamp-2">
                        {template.subject || template.content}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Templates Tab */}
      {selectedTab === 'templates' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-900">Message Templates</h3>
            <Button variant="primary">➕ New Template</Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockTemplates.map((template) => (
              <Card key={template.id} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="font-medium text-gray-900">{template.name}</h4>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge variant="outline" className="text-xs">
                        {getTypeIcon(template.type)} {template.type.toUpperCase()}
                      </Badge>
                      <Badge variant="secondary" className="text-xs capitalize">
                        {template.category}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex space-x-1">
                    <Button variant="ghost" size="sm" className="text-gray-400 hover:text-primary">
                      ✏️
                    </Button>
                    <Button variant="ghost" size="sm" className="text-gray-400 hover:text-red-600">
                      🗑️
                    </Button>
                  </div>
                </div>

                {template.subject && (
                  <div className="mb-3">
                    <div className="text-xs font-medium text-gray-500 mb-1">Subject:</div>
                    <div className="text-sm text-gray-700">{template.subject}</div>
                  </div>
                )}

                <div className="mb-4">
                  <div className="text-xs font-medium text-gray-500 mb-1">Content:</div>
                  <div className="text-sm text-gray-700 line-clamp-3">{template.content}</div>
                </div>

                {template.variables.length > 0 && (
                  <div className="mb-4">
                    <div className="text-xs font-medium text-gray-500 mb-2">Variables:</div>
                    <div className="flex flex-wrap gap-1">
                      {template.variables.map((variable) => (
                        <Badge key={variable} variant="outline" className="text-xs">
                          {variable}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => {
                    applyTemplate(template.id);
                    setSelectedTab('compose');
                  }}
                >
                  Use Template
                </Button>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Payment Reminders Tab */}
      {selectedTab === 'payment-reminders' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Payment Reminders</h3>
              <p className="text-sm text-gray-600">
                {mockOverduePayments.length} students with overdue payments totaling{' '}
                <span className="font-semibold text-red-600">
                  {formatCurrency(mockOverduePayments.reduce((sum, p) => sum + p.amount, 0))}
                </span>
              </p>
            </div>
            <Button
              variant="primary"
              onClick={() => handleSendPaymentReminder(selectedOverdueStudents)}
              disabled={selectedOverdueStudents.length === 0}
            >
              Send Reminders ({selectedOverdueStudents.length})
            </Button>
          </div>

          {mockOverduePayments.length > 0 ? (
            <Card>
              <Card.Body className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left">
                          <input
                            type="checkbox"
                            checked={selectedOverdueStudents.length === mockOverduePayments.length}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedOverdueStudents(mockOverduePayments.map(p => p.id));
                              } else {
                                setSelectedOverdueStudents([]);
                              }
                            }}
                            className="rounded border-gray-300"
                          />
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Student
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Amount Owed
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Days Overdue
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Housing
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Last Reminder
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {mockOverduePayments.map((payment) => (
                        <tr
                          key={payment.id}
                          className={`hover:bg-gray-50 ${
                            selectedOverdueStudents.includes(payment.id) ? 'bg-blue-50' : ''
                          }`}
                        >
                          <td className="px-6 py-4">
                            <input
                              type="checkbox"
                              checked={selectedOverdueStudents.includes(payment.id)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedOverdueStudents([...selectedOverdueStudents, payment.id]);
                                } else {
                                  setSelectedOverdueStudents(selectedOverdueStudents.filter(id => id !== payment.id));
                                }
                              }}
                              className="rounded border-gray-300"
                            />
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div>
                              <div className="text-sm font-medium text-gray-900">{payment.studentName}</div>
                              <div className="text-sm text-gray-500">{payment.email}</div>
                              <div className="text-xs text-gray-400">ID: {payment.studentId}</div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-semibold text-red-600">
                              {formatCurrency(payment.amount)}
                            </div>
                            <div className="text-xs text-gray-500">
                              Due: {new Date(payment.dueDate).toLocaleDateString()}
                            </div>
                            <div className="text-xs text-gray-500 capitalize">
                              {payment.type.replace('_', ' ')}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <Badge
                              variant={payment.daysOverdue > 30 ? 'error' : payment.daysOverdue > 14 ? 'warning' : 'info'}
                            >
                              {payment.daysOverdue} days
                            </Badge>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {payment.building ? (
                              <div className="text-sm">
                                <div className="text-gray-900">{payment.building}</div>
                                <div className="text-xs text-gray-500">{payment.room}</div>
                              </div>
                            ) : (
                              <span className="text-gray-400">-</span>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {payment.lastReminder ? (
                              new Date(payment.lastReminder).toLocaleDateString()
                            ) : (
                              <span className="text-gray-400">Never</span>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleSendPaymentReminder([payment.id])}
                            >
                              Send Reminder
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card.Body>
            </Card>
          ) : (
            <div className="text-center py-12">
              <div className="text-4xl mb-4">✅</div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Overdue Payments</h3>
              <p className="text-gray-500">All students are up to date with their payments!</p>
            </div>
          )}

          {/* Quick Actions */}
          <Card>
            <Card.Header>
              <h4 className="font-medium text-gray-900">Quick Actions</h4>
            </Card.Header>
            <Card.Body>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button
                  variant="outline"
                  className="flex items-center justify-center space-x-2"
                  onClick={() => setSelectedTemplate('payment-reminder')}
                >
                  <span>📝</span>
                  <span>Use Payment Template</span>
                </Button>
                <Button
                  variant="outline"
                  className="flex items-center justify-center space-x-2"
                  onClick={() => {
                    const highPriority = mockOverduePayments.filter(p => p.daysOverdue > 14);
                    setSelectedOverdueStudents(highPriority.map(p => p.id));
                  }}
                >
                  <span>⚠️</span>
                  <span>Select High Priority</span>
                </Button>
                <Button
                  variant="outline"
                  className="flex items-center justify-center space-x-2"
                  onClick={() => setSelectedTab('compose')}
                >
                  <span>✏️</span>
                  <span>Compose Custom Message</span>
                </Button>
              </div>
            </Card.Body>
          </Card>
        </div>
      )}

      {/* Analytics Tab */}
      {selectedTab === 'analytics' && (
        <div className="space-y-6">
          <h3 className="text-lg font-semibold text-gray-900">Communication Analytics</h3>

          {/* Summary Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="p-4">
              <div className="flex items-center space-x-3">
                <div className="bg-primary rounded-lg p-2 text-white flex-shrink-0">📤</div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-gray-500 truncate">Messages Sent</p>
                  <p className="text-lg font-bold text-gray-900">2,847</p>
                  <p className="text-xs text-success">↗️ +12% this month</p>
                </div>
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex items-center space-x-3">
                <div className="bg-success rounded-lg p-2 text-white flex-shrink-0">✅</div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-gray-500 truncate">Delivery Rate</p>
                  <p className="text-lg font-bold text-gray-900">98.4%</p>
                  <p className="text-xs text-success">↗️ +2.1%</p>
                </div>
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex items-center space-x-3">
                <div className="bg-info rounded-lg p-2 text-white flex-shrink-0">👀</div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-gray-500 truncate">Open Rate</p>
                  <p className="text-lg font-bold text-gray-900">76.8%</p>
                  <p className="text-xs text-warning">↘️ -1.2%</p>
                </div>
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex items-center space-x-3">
                <div className="bg-warning rounded-lg p-2 text-white flex-shrink-0">⏱️</div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-gray-500 truncate">Avg Response</p>
                  <p className="text-lg font-bold text-gray-900">2.4h</p>
                  <p className="text-xs text-success">↗️ 15min faster</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Charts and Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6">
              <h4 className="text-lg font-medium text-gray-900 mb-4">Message Volume by Type</h4>
              <div className="space-y-4">
                {[
                  { type: 'Email', count: 1634, percentage: 57, icon: '📧', color: 'bg-primary' },
                  { type: 'SMS', count: 892, percentage: 31, icon: '💬', color: 'bg-info' },
                  { type: 'Push', count: 321, percentage: 12, icon: '🔔', color: 'bg-warning' }
                ].map((item) => (
                  <div key={item.type} className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <div className="flex items-center space-x-2">
                        <span>{item.icon}</span>
                        <span className="text-gray-700">{item.type}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="font-medium">{item.count}</span>
                        <span className="text-gray-500">({item.percentage}%)</span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`${item.color} h-2 rounded-full transition-all`}
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h4 className="text-lg font-medium text-gray-900 mb-4">Popular Templates</h4>
              <div className="space-y-3">
                {[
                  { name: 'Payment Reminder', uses: 342, category: 'payment' },
                  { name: 'Maintenance Notification', uses: 186, category: 'maintenance' },
                  { name: 'Welcome Email', uses: 124, category: 'general' },
                  { name: 'Application Approved', uses: 89, category: 'application' },
                  { name: 'Emergency Alert', uses: 12, category: 'emergency' }
                ].map((template) => (
                  <div key={template.name} className="flex justify-between items-center py-2">
                    <div>
                      <div className="font-medium text-gray-900 text-sm">{template.name}</div>
                      <div className="text-xs text-gray-500 capitalize">{template.category}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium text-gray-900">{template.uses}</div>
                      <div className="text-xs text-gray-500">uses</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* Message Detail Modal */}
      <Modal
        isOpen={isMessageModalOpen}
        onClose={() => setIsMessageModalOpen(false)}
        title="Message Details"
        size="lg"
      >
        {selectedMessage && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="text-2xl">{getTypeIcon(selectedMessage.type)}</div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {selectedMessage.subject || `${selectedMessage.type.toUpperCase()} Message`}
                  </h3>
                  <p className="text-sm text-gray-500">To: {selectedMessage.recipient}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {getPriorityBadge(selectedMessage.priority)}
                {getStatusBadge(selectedMessage.status)}
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <div className="whitespace-pre-wrap text-gray-800">{selectedMessage.content}</div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium text-gray-900">Sender:</span>
                <p className="text-gray-600">{selectedMessage.sender}</p>
              </div>
              <div>
                <span className="font-medium text-gray-900">Type:</span>
                <p className="text-gray-600 capitalize">{selectedMessage.type}</p>
              </div>
              <div>
                <span className="font-medium text-gray-900">Status:</span>
                <div className="mt-1">{getStatusBadge(selectedMessage.status)}</div>
              </div>
              <div>
                <span className="font-medium text-gray-900">Date:</span>
                <p className="text-gray-600">
                  {selectedMessage.sentAt ? formatDate(selectedMessage.sentAt) :
                   selectedMessage.scheduledFor ? `Scheduled: ${formatDate(selectedMessage.scheduledFor)}` : 'Draft'}
                </p>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};