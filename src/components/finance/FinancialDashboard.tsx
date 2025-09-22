import React, { useState } from 'react';
import { Card, Button, Badge, Modal } from '../ui';
import { useAuth } from '../../contexts/AuthContext';

interface FinancialRecord {
  id: string;
  studentName: string;
  studentId: string;
  amount: number;
  type: 'payment' | 'refund' | 'fee' | 'deposit';
  category: 'housing' | 'meal_plan' | 'late_fee' | 'damage' | 'deposit' | 'refund';
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled';
  date: string;
  dueDate?: string;
  description: string;
  paymentMethod?: 'credit_card' | 'bank_transfer' | 'check' | 'cash';
  building?: string;
  room?: string;
}

interface FinancialSummary {
  totalRevenue: number;
  totalPending: number;
  totalOverdue: number;
  monthlyRevenue: number;
  averagePayment: number;
  paymentSuccessRate: number;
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

const mockFinancialData: FinancialRecord[] = [
  {
    id: 'fin-001',
    studentName: 'Alex Johnson',
    studentId: 'B000123456',
    amount: 3200,
    type: 'payment',
    category: 'housing',
    status: 'completed',
    date: '2024-09-22T10:30:00Z',
    description: 'Fall Semester Housing Payment',
    paymentMethod: 'credit_card',
    building: 'Hinman Hall',
    room: '205A'
  },
  {
    id: 'fin-002',
    studentName: 'Maria Rodriguez',
    studentId: 'B000789012',
    amount: 2800,
    type: 'payment',
    category: 'housing',
    status: 'pending',
    date: '2024-09-20T14:15:00Z',
    dueDate: '2024-09-25T23:59:00Z',
    description: 'Fall Semester Housing Payment',
    building: 'Mountainview College',
    room: '314B'
  },
  {
    id: 'fin-003',
    studentName: 'David Chen',
    studentId: 'B000345678',
    amount: 4200,
    type: 'payment',
    category: 'housing',
    status: 'completed',
    date: '2024-09-18T09:45:00Z',
    description: 'Fall Semester Suite Payment',
    paymentMethod: 'bank_transfer',
    building: 'Susquehanna Community',
    room: 'Suite 12A'
  },
  {
    id: 'fin-004',
    studentName: 'Emily Davis',
    studentId: 'B000456789',
    amount: 150,
    type: 'fee',
    category: 'late_fee',
    status: 'completed',
    date: '2024-09-15T16:20:00Z',
    description: 'Late Payment Fee - August',
    paymentMethod: 'credit_card',
    building: 'Hinman Hall',
    room: '112C'
  },
  {
    id: 'fin-005',
    studentName: 'Michael Zhang',
    studentId: 'B000567890',
    amount: 500,
    type: 'deposit',
    category: 'deposit',
    status: 'completed',
    date: '2024-08-15T11:30:00Z',
    description: 'Housing Security Deposit',
    paymentMethod: 'bank_transfer',
    building: 'College-in-the-Woods',
    room: '201B'
  },
  {
    id: 'fin-006',
    studentName: 'Sarah Williams',
    studentId: 'B000678901',
    amount: 250,
    type: 'refund',
    category: 'refund',
    status: 'processing',
    date: '2024-09-22T13:15:00Z',
    description: 'Partial Housing Refund - Room Change',
    building: 'Hinman Hall',
    room: 'Former 308A'
  },
  {
    id: 'fin-007',
    studentName: 'James Thompson',
    studentId: 'B000789123',
    amount: 3600,
    type: 'payment',
    category: 'housing',
    status: 'failed',
    date: '2024-09-21T18:30:00Z',
    dueDate: '2024-09-25T23:59:00Z',
    description: 'Fall Semester Housing Payment',
    paymentMethod: 'credit_card',
    building: 'Susquehanna Community',
    room: 'Suite 8B'
  },
  {
    id: 'fin-008',
    studentName: 'Lisa Park',
    studentId: 'B000890234',
    amount: 75,
    type: 'fee',
    category: 'damage',
    status: 'pending',
    date: '2024-09-20T12:45:00Z',
    description: 'Room Damage Assessment - Wall Repair',
    building: 'Mountainview College',
    room: '205C'
  },
  {
    id: 'fin-009',
    studentName: 'Robert Wilson',
    studentId: 'B000111222',
    amount: 3400,
    type: 'payment',
    category: 'housing',
    status: 'pending',
    date: '2024-08-20T10:00:00Z',
    dueDate: '2024-09-01T23:59:00Z',
    description: 'Fall Semester Housing Payment - OVERDUE',
    building: 'Hinman Hall',
    room: '301B'
  },
  {
    id: 'fin-010',
    studentName: 'Jessica Martinez',
    studentId: 'B000333444',
    amount: 2900,
    type: 'payment',
    category: 'housing',
    status: 'failed',
    date: '2024-09-10T15:30:00Z',
    dueDate: '2024-09-15T23:59:00Z',
    description: 'Fall Semester Housing Payment - Payment Failed',
    building: 'College-in-the-Woods',
    room: '102A'
  },
  {
    id: 'fin-011',
    studentName: 'Tyler Brown',
    studentId: 'B000555666',
    amount: 200,
    type: 'fee',
    category: 'late_fee',
    status: 'pending',
    date: '2024-09-02T08:00:00Z',
    dueDate: '2024-09-10T23:59:00Z',
    description: 'Late Payment Fee - August Housing',
    building: 'Susquehanna Community',
    room: 'Suite 5A'
  }
];

const mockSummary: FinancialSummary = {
  totalRevenue: 2847500,
  totalPending: 156800,
  totalOverdue: 23450,
  monthlyRevenue: 847200,
  averagePayment: 3150,
  paymentSuccessRate: 94.2
};

export const FinancialDashboard: React.FC = () => {
  const { user } = useAuth();
  const [financialData, setFinancialData] = useState<FinancialRecord[]>(mockFinancialData);
  const [selectedRecord, setSelectedRecord] = useState<FinancialRecord | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isOverdueModalOpen, setIsOverdueModalOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterType, setFilterType] = useState<string>('all');
  const [selectedTab, setSelectedTab] = useState<'overview' | 'transactions' | 'reports' | 'settings'>('overview');
  const [selectedOverdueStudents, setSelectedOverdueStudents] = useState<string[]>([]);

  const filteredData = financialData.filter(record => {
    const statusMatch = filterStatus === 'all' || record.status === filterStatus;
    const typeMatch = filterType === 'all' || record.type === filterType;
    return statusMatch && typeMatch;
  });

  // Calculate overdue payments
  const getOverduePayments = (): OverduePayment[] => {
    const today = new Date();
    return financialData
      .filter(record =>
        (record.status === 'pending' || record.status === 'failed') &&
        record.dueDate &&
        new Date(record.dueDate) < today
      )
      .map(record => {
        const dueDate = new Date(record.dueDate!);
        const daysOverdue = Math.floor((today.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24));

        return {
          id: record.id,
          studentName: record.studentName,
          studentId: record.studentId,
          email: `${record.studentName.toLowerCase().replace(' ', '.')}@binghamton.edu`,
          amount: record.amount,
          dueDate: record.dueDate!,
          daysOverdue,
          type: record.category as 'housing' | 'meal_plan' | 'late_fee' | 'damage',
          building: record.building,
          room: record.room,
          lastReminder: daysOverdue > 7 ? '2024-09-15T10:00:00Z' : undefined
        };
      })
      .sort((a, b) => b.daysOverdue - a.daysOverdue);
  };

  const overduePayments = getOverduePayments();

  const handleSendReminder = (studentIds: string[]) => {
    // Simulate sending payment reminders
    console.log('Sending payment reminders to:', studentIds);
    alert(`Payment reminders sent to ${studentIds.length} student(s)`);
    setSelectedOverdueStudents([]);
  };

  const exportOverdueList = () => {
    const headers = [
      'Student Name', 'Student ID', 'Email', 'Amount Owed', 'Due Date',
      'Days Overdue', 'Type', 'Building', 'Room'
    ];

    const csvData = overduePayments.map(payment => [
      payment.studentName,
      payment.studentId,
      payment.email,
      `$${payment.amount.toFixed(2)}`,
      new Date(payment.dueDate).toLocaleDateString(),
      payment.daysOverdue.toString(),
      payment.type,
      payment.building || '',
      payment.room || ''
    ]);

    const csvContent = [headers, ...csvData]
      .map(row => row.map(cell => `"${cell}"`).join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `overdue-payments-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const getStatusBadge = (status: FinancialRecord['status']) => {
    switch (status) {
      case 'completed':
        return <Badge variant="success">Completed</Badge>;
      case 'pending':
        return <Badge variant="warning">Pending</Badge>;
      case 'processing':
        return <Badge variant="info">Processing</Badge>;
      case 'failed':
        return <Badge variant="error">Failed</Badge>;
      case 'cancelled':
        return <Badge variant="secondary">Cancelled</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const getTypeIcon = (type: FinancialRecord['type']) => {
    switch (type) {
      case 'payment':
        return '💰';
      case 'refund':
        return '↩️';
      case 'fee':
        return '📋';
      case 'deposit':
        return '🔒';
      default:
        return '💳';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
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

  const openRecordModal = (record: FinancialRecord) => {
    setSelectedRecord(record);
    setIsModalOpen(true);
  };

  const processPayment = async (recordId: string) => {
    setFinancialData(prev =>
      prev.map(record =>
        record.id === recordId
          ? { ...record, status: 'processing' as const }
          : record
      )
    );

    // Simulate payment processing
    setTimeout(() => {
      setFinancialData(prev =>
        prev.map(record =>
          record.id === recordId
            ? {
                ...record,
                status: Math.random() > 0.1 ? 'completed' as const : 'failed' as const,
                paymentMethod: 'credit_card' as const,
                date: new Date().toISOString()
              }
            : record
        )
      );
      alert('Payment processing completed!');
    }, 2000);
  };

  if (user?.role === 'student') {
    return (
      <div className="space-y-6">
        <div className="text-center py-12">
          <div className="text-6xl mb-4">💳</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Financial Dashboard
          </h2>
          <p className="text-gray-600">
            Financial features are available to staff and administrators only.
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
          <h1 className="text-3xl font-bold text-gray-900">Financial Dashboard</h1>
          <p className="text-gray-600">Track payments, manage billing, and monitor financial performance</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline">📊 Export Report</Button>
          <Button variant="primary">💳 Process Payments</Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'overview', label: 'Overview', icon: '📊' },
            { id: 'transactions', label: 'Transactions', icon: '💰' },
            { id: 'reports', label: 'Reports', icon: '📈' },
            { id: 'settings', label: 'Settings', icon: '⚙️' }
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

      {/* Overview Tab */}
      {selectedTab === 'overview' && (
        <div className="space-y-6">
          {/* Summary Cards - Horizontal Layout */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <Card className="p-4 md:col-span-2">
              <div className="flex items-center space-x-3">
                <div className="bg-success rounded-lg p-2 text-white flex-shrink-0">💰</div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-gray-500 truncate">Total Revenue</p>
                  <p className="text-lg font-bold text-gray-900">{formatCurrency(mockSummary.totalRevenue)}</p>
                  <p className="text-xs text-success">↗️ +8.2% this month</p>
                </div>
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex items-center space-x-3">
                <div className="bg-warning rounded-lg p-2 text-white flex-shrink-0">⏳</div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-gray-500 truncate">Pending</p>
                  <p className="text-lg font-bold text-gray-900">{formatCurrency(mockSummary.totalPending)}</p>
                </div>
              </div>
            </Card>
            <Card
              className="p-4 cursor-pointer hover:bg-gray-50 transition-colors"
              onClick={() => setIsOverdueModalOpen(true)}
            >
              <div className="flex items-center space-x-3">
                <div className="bg-danger rounded-lg p-2 text-white flex-shrink-0">⚠️</div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-gray-500 truncate">Overdue</p>
                  <p className="text-lg font-bold text-gray-900">{formatCurrency(overduePayments.reduce((sum, p) => sum + p.amount, 0))}</p>
                  <p className="text-xs text-gray-400">{overduePayments.length} student(s)</p>
                </div>
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex items-center space-x-3">
                <div className="bg-primary rounded-lg p-2 text-white flex-shrink-0">📊</div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-gray-500 truncate">Success Rate</p>
                  <p className="text-lg font-bold text-gray-900">{mockSummary.paymentSuccessRate}%</p>
                </div>
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex items-center space-x-3">
                <div className="bg-info rounded-lg p-2 text-white flex-shrink-0">💳</div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-gray-500 truncate">Avg Payment</p>
                  <p className="text-lg font-bold text-gray-900">{formatCurrency(mockSummary.averagePayment)}</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Charts and Analytics */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Revenue Breakdown */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue by Category</h3>
              <div className="space-y-4">
                {[
                  { category: 'Housing Payments', amount: 2456000, percentage: 86, color: 'bg-primary' },
                  { category: 'Security Deposits', amount: 234500, percentage: 8, color: 'bg-info' },
                  { category: 'Late Fees', amount: 98000, percentage: 4, color: 'bg-warning' },
                  { category: 'Damage Fees', amount: 59000, percentage: 2, color: 'bg-danger' }
                ].map((item) => (
                  <div key={item.category} className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-700">{item.category}</span>
                      <div className="flex items-center space-x-2">
                        <span className="font-medium">{formatCurrency(item.amount)}</span>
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

            {/* Payment Methods */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Methods</h3>
              <div className="space-y-4">
                {[
                  { method: 'Credit Card', count: 1842, percentage: 67, icon: '💳' },
                  { method: 'Bank Transfer', count: 623, percentage: 23, icon: '🏦' },
                  { method: 'Check', count: 189, percentage: 7, icon: '📝' },
                  { method: 'Cash', count: 89, percentage: 3, icon: '💵' }
                ].map((item) => (
                  <div key={item.method} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="text-lg">{item.icon}</span>
                      <div>
                        <div className="font-medium text-gray-900 text-sm">{item.method}</div>
                        <div className="text-xs text-gray-500">{item.count} transactions</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium text-gray-900">{item.percentage}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* Transactions Tab */}
      {selectedTab === 'transactions' && (
        <div className="space-y-6">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="input"
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="failed">Failed</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="input"
            >
              <option value="all">All Types</option>
              <option value="payment">Payments</option>
              <option value="refund">Refunds</option>
              <option value="fee">Fees</option>
              <option value="deposit">Deposits</option>
            </select>
          </div>

          {/* Transactions Table */}
          <Card>
            <Card.Header>
              <h3 className="text-lg font-semibold text-gray-900">
                Financial Transactions ({filteredData.length})
              </h3>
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
                        Transaction
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Amount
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
                    {filteredData.map((record) => (
                      <tr key={record.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">
                              {record.studentName}
                            </div>
                            <div className="text-sm text-gray-500">
                              {record.studentId}
                            </div>
                            {record.building && (
                              <div className="text-xs text-gray-400">
                                {record.building} {record.room}
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-2">
                            <span className="text-lg">{getTypeIcon(record.type)}</span>
                            <div>
                              <div className="text-sm text-gray-900">{record.description}</div>
                              <div className="text-xs text-gray-500">
                                {formatDate(record.date)}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className={`text-sm font-medium ${
                            record.type === 'refund' ? 'text-red-600' : 'text-green-600'
                          }`}>
                            {record.type === 'refund' ? '-' : '+'}{formatCurrency(record.amount)}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getStatusBadge(record.status)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => openRecordModal(record)}
                          >
                            View
                          </Button>
                          {record.status === 'pending' && record.type === 'payment' && (
                            <Button
                              variant="primary"
                              size="sm"
                              onClick={() => processPayment(record.id)}
                            >
                              Process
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
        </div>
      )}

      {/* Reports Tab */}
      {selectedTab === 'reports' && (
        <div className="space-y-6">
          <h3 className="text-lg font-semibold text-gray-900">Financial Reports</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Monthly Revenue Report',
                description: 'Detailed breakdown of revenue by month and category',
                icon: '📊',
                action: 'Generate Report'
              },
              {
                title: 'Outstanding Payments',
                description: 'List of all pending and overdue payments',
                icon: '⏳',
                action: 'View Report'
              },
              {
                title: 'Payment Analytics',
                description: 'Success rates, trends, and payment method analysis',
                icon: '📈',
                action: 'View Analytics'
              },
              {
                title: 'Refund Report',
                description: 'All refunds processed with reasons and amounts',
                icon: '↩️',
                action: 'Generate Report'
              },
              {
                title: 'Fee Analysis',
                description: 'Breakdown of late fees and damage assessments',
                icon: '📋',
                action: 'View Analysis'
              },
              {
                title: 'Deposit Tracking',
                description: 'Security deposits collected and returned',
                icon: '🔒',
                action: 'Track Deposits'
              }
            ].map((report) => (
              <Card key={report.title} className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="text-3xl">{report.icon}</div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 mb-2">{report.title}</h4>
                    <p className="text-sm text-gray-500 mb-4">{report.description}</p>
                    <Button variant="outline" size="sm" className="w-full">
                      {report.action}
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Settings Tab */}
      {selectedTab === 'settings' && (
        <div className="space-y-6">
          <h3 className="text-lg font-semibold text-gray-900">Financial Settings</h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6">
              <h4 className="font-medium text-gray-900 mb-4">Payment Processing</h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Auto-process payments</span>
                  <input type="checkbox" defaultChecked className="toggle" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Send payment confirmations</span>
                  <input type="checkbox" defaultChecked className="toggle" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Enable payment reminders</span>
                  <input type="checkbox" defaultChecked className="toggle" />
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h4 className="font-medium text-gray-900 mb-4">Fee Configuration</h4>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Late Fee Amount</label>
                  <input type="number" defaultValue="150" className="input" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Grace Period (days)</label>
                  <input type="number" defaultValue="7" className="input" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Security Deposit</label>
                  <input type="number" defaultValue="500" className="input" />
                </div>
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* Transaction Detail Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Transaction Details"
        size="lg"
      >
        {selectedRecord && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="text-2xl">{getTypeIcon(selectedRecord.type)}</div>
                <div>
                  <h3 className="font-semibold text-gray-900">{selectedRecord.description}</h3>
                  <p className="text-sm text-gray-500">{selectedRecord.studentName}</p>
                </div>
              </div>
              <div className="text-right">
                <div className={`text-xl font-bold ${
                  selectedRecord.type === 'refund' ? 'text-red-600' : 'text-green-600'
                }`}>
                  {selectedRecord.type === 'refund' ? '-' : '+'}{formatCurrency(selectedRecord.amount)}
                </div>
                {getStatusBadge(selectedRecord.status)}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium text-gray-900">Student ID:</span>
                <p className="text-gray-600">{selectedRecord.studentId}</p>
              </div>
              <div>
                <span className="font-medium text-gray-900">Transaction Type:</span>
                <p className="text-gray-600 capitalize">{selectedRecord.type}</p>
              </div>
              <div>
                <span className="font-medium text-gray-900">Category:</span>
                <p className="text-gray-600 capitalize">{selectedRecord.category.replace('_', ' ')}</p>
              </div>
              <div>
                <span className="font-medium text-gray-900">Date:</span>
                <p className="text-gray-600">{formatDate(selectedRecord.date)}</p>
              </div>
              {selectedRecord.building && (
                <>
                  <div>
                    <span className="font-medium text-gray-900">Building:</span>
                    <p className="text-gray-600">{selectedRecord.building}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-900">Room:</span>
                    <p className="text-gray-600">{selectedRecord.room}</p>
                  </div>
                </>
              )}
              {selectedRecord.paymentMethod && (
                <div>
                  <span className="font-medium text-gray-900">Payment Method:</span>
                  <p className="text-gray-600 capitalize">{selectedRecord.paymentMethod.replace('_', ' ')}</p>
                </div>
              )}
              {selectedRecord.dueDate && (
                <div>
                  <span className="font-medium text-gray-900">Due Date:</span>
                  <p className="text-gray-600">{formatDate(selectedRecord.dueDate)}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>

      {/* Overdue Payments Modal */}
      <Modal
        isOpen={isOverdueModalOpen}
        onClose={() => {
          setIsOverdueModalOpen(false);
          setSelectedOverdueStudents([]);
        }}
        title="Overdue Payments"
      >
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-600">
                {overduePayments.length} students with overdue payments totaling{' '}
                <span className="font-semibold text-red-600">
                  {formatCurrency(overduePayments.reduce((sum, p) => sum + p.amount, 0))}
                </span>
              </p>
            </div>
            <div className="flex space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={exportOverdueList}
                disabled={overduePayments.length === 0}
              >
                Export CSV
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => handleSendReminder(selectedOverdueStudents)}
                disabled={selectedOverdueStudents.length === 0}
              >
                Send Reminders ({selectedOverdueStudents.length})
              </Button>
            </div>
          </div>

          {overduePayments.length > 0 ? (
            <div className="overflow-x-auto max-h-96">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 sticky top-0">
                  <tr>
                    <th className="px-3 py-2 text-left">
                      <input
                        type="checkbox"
                        checked={selectedOverdueStudents.length === overduePayments.length}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedOverdueStudents(overduePayments.map(p => p.id));
                          } else {
                            setSelectedOverdueStudents([]);
                          }
                        }}
                        className="rounded border-gray-300"
                      />
                    </th>
                    <th className="px-3 py-2 text-left font-medium text-gray-900">Student</th>
                    <th className="px-3 py-2 text-left font-medium text-gray-900">Amount</th>
                    <th className="px-3 py-2 text-left font-medium text-gray-900">Days Overdue</th>
                    <th className="px-3 py-2 text-left font-medium text-gray-900">Type</th>
                    <th className="px-3 py-2 text-left font-medium text-gray-900">Housing</th>
                    <th className="px-3 py-2 text-left font-medium text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {overduePayments.map((payment) => (
                    <tr
                      key={payment.id}
                      className={`hover:bg-gray-50 ${
                        selectedOverdueStudents.includes(payment.id) ? 'bg-blue-50' : ''
                      }`}
                    >
                      <td className="px-3 py-2">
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
                      <td className="px-3 py-2">
                        <div>
                          <div className="font-medium text-gray-900">{payment.studentName}</div>
                          <div className="text-xs text-gray-500">{payment.studentId}</div>
                          <div className="text-xs text-gray-500">{payment.email}</div>
                        </div>
                      </td>
                      <td className="px-3 py-2">
                        <span className="font-semibold text-red-600">
                          {formatCurrency(payment.amount)}
                        </span>
                        <div className="text-xs text-gray-500">
                          Due: {new Date(payment.dueDate).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="px-3 py-2">
                        <Badge
                          variant={payment.daysOverdue > 30 ? 'error' : payment.daysOverdue > 14 ? 'warning' : 'info'}
                        >
                          {payment.daysOverdue} days
                        </Badge>
                      </td>
                      <td className="px-3 py-2">
                        <span className="capitalize text-gray-700">
                          {payment.type.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="px-3 py-2">
                        {payment.building ? (
                          <div className="text-sm">
                            <div className="text-gray-900">{payment.building}</div>
                            <div className="text-xs text-gray-500">{payment.room}</div>
                          </div>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </td>
                      <td className="px-3 py-2">
                        <div className="flex space-x-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-xs"
                            onClick={() => handleSendReminder([payment.id])}
                          >
                            Send Reminder
                          </Button>
                        </div>
                        {payment.lastReminder && (
                          <div className="text-xs text-gray-400 mt-1">
                            Last: {new Date(payment.lastReminder).toLocaleDateString()}
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <div className="text-4xl mb-2">✅</div>
              <p>No overdue payments found</p>
            </div>
          )}

          <div className="flex justify-end space-x-3">
            <Button
              variant="outline"
              onClick={() => {
                setIsOverdueModalOpen(false);
                setSelectedOverdueStudents([]);
              }}
            >
              Close
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};