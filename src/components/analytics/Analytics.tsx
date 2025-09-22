import React, { useState } from 'react';
import { Card, Button, Badge } from '../ui';
import { useAuth } from '../../contexts/AuthContext';

interface AnalyticsMetric {
  id: string;
  label: string;
  value: string | number;
  change?: string;
  trend: 'up' | 'down' | 'neutral';
  icon: string;
}

interface DateRange {
  label: string;
  value: string;
  startDate: Date;
  endDate: Date;
}

const mockAnalyticsData: AnalyticsMetric[] = [
  {
    id: 'occupancy',
    label: 'Overall Occupancy',
    value: '94.2%',
    change: '+2.1%',
    trend: 'up',
    icon: '🏠'
  },
  {
    id: 'applications',
    label: 'New Applications',
    value: 147,
    change: '+12',
    trend: 'up',
    icon: '📋'
  },
  {
    id: 'maintenance',
    label: 'Open Maintenance',
    value: 23,
    change: '-8',
    trend: 'down',
    icon: '🔧'
  },
  {
    id: 'satisfaction',
    label: 'Satisfaction Score',
    value: '4.7/5',
    change: '+0.2',
    trend: 'up',
    icon: '⭐'
  },
  {
    id: 'revenue',
    label: 'Monthly Revenue',
    value: '$2.8M',
    change: '+$156K',
    trend: 'up',
    icon: '💰'
  },
  {
    id: 'wait-list',
    label: 'Wait List',
    value: 89,
    change: '+15',
    trend: 'up',
    icon: '⏳'
  }
];

const dateRanges: DateRange[] = [
  {
    label: 'Last 7 Days',
    value: '7d',
    startDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    endDate: new Date()
  },
  {
    label: 'Last 30 Days',
    value: '30d',
    startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    endDate: new Date()
  },
  {
    label: 'Last 90 Days',
    value: '90d',
    startDate: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000),
    endDate: new Date()
  },
  {
    label: 'Academic Year',
    value: 'year',
    startDate: new Date('2024-08-01'),
    endDate: new Date('2025-05-31')
  }
];

const filterOptions = {
  buildings: ['Hinman Hall', 'College-in-the-Woods', 'Mountainview College', 'Susquehanna Community'],
  studentTypes: ['Undergraduate', 'Graduate', 'International', 'Transfer', 'Exchange'],
  studentYears: ['Freshman', 'Sophomore', 'Junior', 'Senior', 'Graduate'],
  roomTypes: ['Single', 'Double', 'Triple', 'Suite', 'Apartment'],
  applicationStatus: ['Pending', 'Under Review', 'Approved', 'Rejected'],
  maintenanceCategory: ['Plumbing', 'Electrical', 'HVAC', 'Carpentry', 'Cleaning', 'Other']
};

const availableWidgets = [
  { id: 'occupancy-chart', name: 'Occupancy Chart', icon: '📊', description: 'Building occupancy trends over time' },
  { id: 'occupancy-table', name: 'Occupancy Data Table', icon: '📋', description: 'Detailed occupancy data by building' },
  { id: 'application-stats', name: 'Application Statistics', icon: '📝', description: 'Application processing metrics' },
  { id: 'application-trends', name: 'Application Trends', icon: '📈', description: 'Application volume trends over time' },
  { id: 'maintenance-costs', name: 'Maintenance Costs', icon: '💰', description: 'Maintenance cost breakdown by category' },
  { id: 'maintenance-timeline', name: 'Maintenance Timeline', icon: '⏱️', description: 'Maintenance request timeline' },
  { id: 'financial-summary', name: 'Financial Summary', icon: '💼', description: 'Revenue and cost summary' },
  { id: 'student-demographics', name: 'Student Demographics', icon: '👥', description: 'Student population breakdown' },
  { id: 'satisfaction-scores', name: 'Satisfaction Scores', icon: '⭐', description: 'Student satisfaction ratings' },
  { id: 'key-metrics', name: 'Key Performance Metrics', icon: '🎯', description: 'Dashboard of key metrics' }
];

interface AnalyticsFilters {
  buildings: string[];
  studentTypes: string[];
  studentYears: string[];
  roomTypes: string[];
  applicationStatus: string[];
  maintenanceCategory: string[];
}

export const Analytics: React.FC = () => {
  const { user } = useAuth();
  const [selectedDateRange, setSelectedDateRange] = useState<string>('30d');
  const [selectedMetric, setSelectedMetric] = useState<string>('occupancy');
  const [chartTimeframe, setChartTimeframe] = useState<string>('30d');
  const [isExporting, setIsExporting] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [showReportBuilder, setShowReportBuilder] = useState(false);
  const [filters, setFilters] = useState<AnalyticsFilters>({
    buildings: [],
    studentTypes: [],
    studentYears: [],
    roomTypes: [],
    applicationStatus: [],
    maintenanceCategory: []
  });
  const [reportWidgets, setReportWidgets] = useState<string[]>([]);
  const [reportTitle, setReportTitle] = useState('Custom Report');
  const [reportDescription, setReportDescription] = useState('');

  const getTrendIcon = (trend: 'up' | 'down' | 'neutral') => {
    switch (trend) {
      case 'up':
        return '↗️';
      case 'down':
        return '↘️';
      default:
        return '➡️';
    }
  };

  const getTrendColor = (trend: 'up' | 'down' | 'neutral') => {
    switch (trend) {
      case 'up':
        return 'text-success';
      case 'down':
        return 'text-danger';
      default:
        return 'text-gray-500';
    }
  };

  const updateFilter = (category: keyof AnalyticsFilters, value: string) => {
    setFilters(prev => ({
      ...prev,
      [category]: prev[category].includes(value)
        ? prev[category].filter(v => v !== value)
        : [...prev[category], value]
    }));
  };

  const clearAllFilters = () => {
    setFilters({
      buildings: [],
      studentTypes: [],
      studentYears: [],
      roomTypes: [],
      applicationStatus: [],
      maintenanceCategory: []
    });
  };

  const getActiveFilterCount = () => {
    return Object.values(filters).flat().length;
  };

  const addWidgetToReport = (widgetId: string) => {
    if (!reportWidgets.includes(widgetId)) {
      setReportWidgets(prev => [...prev, widgetId]);
    }
  };

  const removeWidgetFromReport = (widgetId: string) => {
    setReportWidgets(prev => prev.filter(id => id !== widgetId));
  };

  const generateReport = async () => {
    setIsExporting(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    alert(`📊 Custom Report Generated!\n\nReport: "${reportTitle}"\nDescription: ${reportDescription || 'No description'}\nWidgets: ${reportWidgets.length}\nFilters Applied: ${getActiveFilterCount()}\n\nIncludes:\n${reportWidgets.map(id => `• ${availableWidgets.find(w => w.id === id)?.name}`).join('\n')}\n\nWould download PDF report with all selected widgets and current filters applied.`);
    setIsExporting(false);
  };

  if (user?.role === 'student') {
    return (
      <div className="space-y-6">
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📊</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Analytics Dashboard
          </h2>
          <p className="text-gray-600">
            Analytics features are available to staff and administrators only.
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
          <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
          <p className="text-gray-600">Housing system insights and performance metrics</p>
        </div>
        <div className="flex flex-col lg:flex-row items-start lg:items-center space-y-3 lg:space-y-0 lg:space-x-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-3">
            <select
              value={selectedDateRange}
              onChange={(e) => setSelectedDateRange(e.target.value)}
              className="input"
            >
              {dateRanges.map((range) => (
                <option key={range.value} value={range.value}>
                  {range.label}
                </option>
              ))}
            </select>
            <Button
              variant={showFilters ? 'outline' : 'ghost'}
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className="relative"
            >
              🔍 Filters
              {getActiveFilterCount() > 0 && (
                <Badge
                  variant="primary"
                  className="absolute -top-2 -right-2 text-xs min-w-0 w-5 h-5 rounded-full flex items-center justify-center p-0"
                >
                  {getActiveFilterCount()}
                </Badge>
              )}
            </Button>
            {getActiveFilterCount() > 0 && (
              <Button variant="ghost" size="sm" onClick={clearAllFilters}>
                Clear All ({getActiveFilterCount()})
              </Button>
            )}
          </div>
          <div className="flex space-x-2">
            <Button
              variant="primary"
              size="sm"
              onClick={() => setShowReportBuilder(!showReportBuilder)}
              className="relative"
            >
              🛠️ Report Builder
              {reportWidgets.length > 0 && (
                <Badge
                  variant="secondary"
                  className="absolute -top-2 -right-2 text-xs min-w-0 w-5 h-5 rounded-full flex items-center justify-center p-0 bg-white text-primary"
                >
                  {reportWidgets.length}
                </Badge>
              )}
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={isExporting}
              onClick={async () => {
                setIsExporting(true);
                await new Promise(resolve => setTimeout(resolve, 2000));
                alert(`📄 Analytics Report Generated!\n\nReport Details:\n• Date Range: ${dateRanges.find(r => r.value === selectedDateRange)?.label}\n• Generated: ${new Date().toLocaleString()}\n• Active Filters: ${getActiveFilterCount()}\n• Pages: 24\n• File Size: 2.8 MB\n\nWould download comprehensive PDF with:\n• Executive Summary\n• Occupancy Analytics\n• Financial Overview\n• Maintenance Reports\n• Trend Analysis\n• Recommendations`);
                setIsExporting(false);
              }}
            >
              {isExporting ? '⏳ Generating...' : '📄 Export PDF'}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              disabled={isExporting}
              onClick={async () => {
                setIsExporting(true);
                await new Promise(resolve => setTimeout(resolve, 1500));
                alert(`📊 Data Export Complete!\n\nFiles Generated:\n• occupancy_data_${selectedDateRange}.csv (1.2 MB)\n• applications_data_${selectedDateRange}.csv (856 KB)\n• maintenance_costs_${selectedDateRange}.csv (423 KB)\n• analytics_summary_${selectedDateRange}.json (89 KB)\n\nTotal: 2.5 MB in 4 files\nFilters Applied: ${getActiveFilterCount()}\n\nReady for download to your Downloads folder.`);
                setIsExporting(false);
              }}
            >
              {isExporting ? '⏳ Processing...' : '📊 Export Data'}
            </Button>
          </div>
        </div>
      </div>

      {/* Advanced Filters Panel */}
      {showFilters && (
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Advanced Filters</h3>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500">
                {getActiveFilterCount()} filter{getActiveFilterCount() !== 1 ? 's' : ''} active
              </span>
              <Button variant="ghost" size="sm" onClick={() => setShowFilters(false)}>
                ✕
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Building Filter */}
            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-3">Buildings</h4>
              <div className="space-y-2">
                {filterOptions.buildings.map(building => (
                  <label key={building} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={filters.buildings.includes(building)}
                      onChange={() => updateFilter('buildings', building)}
                      className="rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <span className="text-sm text-gray-700">{building}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Student Types Filter */}
            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-3">Student Types</h4>
              <div className="space-y-2">
                {filterOptions.studentTypes.map(type => (
                  <label key={type} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={filters.studentTypes.includes(type)}
                      onChange={() => updateFilter('studentTypes', type)}
                      className="rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <span className="text-sm text-gray-700">{type}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Student Years Filter */}
            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-3">Student Years</h4>
              <div className="space-y-2">
                {filterOptions.studentYears.map(year => (
                  <label key={year} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={filters.studentYears.includes(year)}
                      onChange={() => updateFilter('studentYears', year)}
                      className="rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <span className="text-sm text-gray-700">{year}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Room Types Filter */}
            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-3">Room Types</h4>
              <div className="space-y-2">
                {filterOptions.roomTypes.map(type => (
                  <label key={type} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={filters.roomTypes.includes(type)}
                      onChange={() => updateFilter('roomTypes', type)}
                      className="rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <span className="text-sm text-gray-700">{type}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Application Status Filter */}
            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-3">Application Status</h4>
              <div className="space-y-2">
                {filterOptions.applicationStatus.map(status => (
                  <label key={status} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={filters.applicationStatus.includes(status)}
                      onChange={() => updateFilter('applicationStatus', status)}
                      className="rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <span className="text-sm text-gray-700">{status}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Maintenance Categories Filter */}
            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-3">Maintenance Categories</h4>
              <div className="space-y-2">
                {filterOptions.maintenanceCategory.map(category => (
                  <label key={category} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={filters.maintenanceCategory.includes(category)}
                      onChange={() => updateFilter('maintenanceCategory', category)}
                      className="rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <span className="text-sm text-gray-700">{category}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Active Filters Summary */}
          {getActiveFilterCount() > 0 && (
            <div className="mt-6 pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-gray-900">Active Filters:</span>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(filters).map(([category, values]) =>
                      values.map((value: string) => (
                        <Badge
                          key={`${category}-${value}`}
                          variant="outline"
                          className="text-xs cursor-pointer hover:bg-red-50 hover:text-red-700 hover:border-red-300"
                          onClick={() => updateFilter(category as keyof AnalyticsFilters, value)}
                        >
                          {value} ✕
                        </Badge>
                      ))
                    )}
                  </div>
                </div>
                <Button variant="ghost" size="sm" onClick={clearAllFilters}>
                  Clear All
                </Button>
              </div>
            </div>
          )}
        </Card>
      )}

      {/* Report Builder Panel */}
      {showReportBuilder && (
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Custom Report Builder</h3>
              <p className="text-gray-600 text-sm mt-1">Build your own reports with drag-and-drop widgets</p>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setShowReportBuilder(false)}>
              ✕
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Report Configuration */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Report Title</label>
                <input
                  type="text"
                  value={reportTitle}
                  onChange={(e) => setReportTitle(e.target.value)}
                  className="input w-full"
                  placeholder="Enter report title..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Description (Optional)</label>
                <textarea
                  value={reportDescription}
                  onChange={(e) => setReportDescription(e.target.value)}
                  className="input w-full h-20 resize-none"
                  placeholder="Brief description of your report..."
                />
              </div>
              <div className="border rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-3">Report Summary</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Widgets:</span>
                    <span className="font-medium">{reportWidgets.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Active Filters:</span>
                    <span className="font-medium">{getActiveFilterCount()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date Range:</span>
                    <span className="font-medium">{dateRanges.find(r => r.value === selectedDateRange)?.label}</span>
                  </div>
                </div>
                {reportWidgets.length > 0 && (
                  <Button
                    variant="primary"
                    size="sm"
                    className="w-full mt-4"
                    onClick={generateReport}
                    disabled={isExporting}
                  >
                    {isExporting ? '⏳ Generating...' : '📊 Generate Report'}
                  </Button>
                )}
              </div>
            </div>

            {/* Available Widgets */}
            <div>
              <h4 className="text-lg font-medium text-gray-900 mb-4">Available Widgets</h4>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {availableWidgets.map((widget) => (
                  <div
                    key={widget.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-all hover:shadow-sm ${
                      reportWidgets.includes(widget.id)
                        ? 'border-primary bg-primary-light'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => {
                      if (reportWidgets.includes(widget.id)) {
                        removeWidgetFromReport(widget.id);
                      } else {
                        addWidgetToReport(widget.id);
                      }
                    }}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="text-2xl">{widget.icon}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h5 className="font-medium text-gray-900 text-sm">{widget.name}</h5>
                          {reportWidgets.includes(widget.id) && (
                            <div className="text-primary">✓</div>
                          )}
                        </div>
                        <p className="text-xs text-gray-500 mt-1">{widget.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Selected Widgets Preview */}
            <div>
              <h4 className="text-lg font-medium text-gray-900 mb-4">
                Selected Widgets ({reportWidgets.length})
              </h4>
              {reportWidgets.length === 0 ? (
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <div className="text-4xl mb-2">📋</div>
                  <p className="text-gray-500 text-sm">No widgets selected</p>
                  <p className="text-gray-400 text-xs mt-1">Click widgets from the left to add them</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {reportWidgets.map((widgetId, index) => {
                    const widget = availableWidgets.find(w => w.id === widgetId);
                    if (!widget) return null;

                    return (
                      <div
                        key={widgetId}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                      >
                        <div className="flex items-center space-x-3">
                          <div className="text-sm font-medium text-gray-500">#{index + 1}</div>
                          <div className="text-lg">{widget.icon}</div>
                          <div>
                            <div className="font-medium text-gray-900 text-sm">{widget.name}</div>
                            <div className="text-xs text-gray-500">{widget.description}</div>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeWidgetFromReport(widgetId)}
                          className="text-gray-400 hover:text-red-600 p-1"
                        >
                          ✕
                        </Button>
                      </div>
                    );
                  })}
                </div>
              )}

              {reportWidgets.length > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setReportWidgets([])}
                    className="w-full text-gray-600 hover:text-red-600"
                  >
                    Clear All Widgets
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Quick Templates */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h4 className="text-lg font-medium text-gray-900 mb-4">Quick Templates</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button
                variant="outline"
                className="p-4 h-auto flex-col space-y-2 text-left"
                onClick={() => {
                  setReportTitle('Executive Dashboard');
                  setReportDescription('High-level overview of key performance indicators');
                  setReportWidgets(['key-metrics', 'occupancy-chart', 'financial-summary', 'satisfaction-scores']);
                }}
              >
                <div className="font-medium">📊 Executive Dashboard</div>
                <div className="text-xs text-gray-500">Key metrics, occupancy, financials, satisfaction</div>
              </Button>

              <Button
                variant="outline"
                className="p-4 h-auto flex-col space-y-2 text-left"
                onClick={() => {
                  setReportTitle('Operations Report');
                  setReportDescription('Detailed operational metrics and maintenance tracking');
                  setReportWidgets(['occupancy-table', 'maintenance-costs', 'maintenance-timeline', 'application-stats']);
                }}
              >
                <div className="font-medium">🔧 Operations Report</div>
                <div className="text-xs text-gray-500">Occupancy data, maintenance, applications</div>
              </Button>

              <Button
                variant="outline"
                className="p-4 h-auto flex-col space-y-2 text-left"
                onClick={() => {
                  setReportTitle('Student Analytics');
                  setReportDescription('Student-focused metrics and demographic analysis');
                  setReportWidgets(['student-demographics', 'application-trends', 'satisfaction-scores', 'occupancy-chart']);
                }}
              >
                <div className="font-medium">👥 Student Analytics</div>
                <div className="text-xs text-gray-500">Demographics, applications, satisfaction, occupancy</div>
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Key Metrics - Horizontal Compact Layout */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {mockAnalyticsData.map((metric) => (
          <Card
            key={metric.id}
            className={`p-4 cursor-pointer transition-all hover:shadow-md ${
              selectedMetric === metric.id ? 'ring-2 ring-primary' : ''
            }`}
            onClick={() => setSelectedMetric(metric.id)}
          >
            <div className="flex items-center space-x-3">
              <div className="text-2xl">{metric.icon}</div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-gray-500 truncate">
                  {metric.label}
                </p>
                <p className="text-lg font-bold text-gray-900">
                  {metric.value}
                </p>
                {metric.change && (
                  <div className={`flex items-center space-x-1 text-xs ${getTrendColor(metric.trend)}`}>
                    <span>{getTrendIcon(metric.trend)}</span>
                    <span>{metric.change}</span>
                  </div>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Chart Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <Card className="p-6 lg:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-gray-900">
              {mockAnalyticsData.find(m => m.id === selectedMetric)?.label} Trends
            </h3>
            <div className="flex space-x-2">
              <Button
                variant={chartTimeframe === '7d' ? 'outline' : 'ghost'}
                size="sm"
                onClick={() => setChartTimeframe('7d')}
              >
                7D
              </Button>
              <Button
                variant={chartTimeframe === '30d' ? 'outline' : 'ghost'}
                size="sm"
                onClick={() => setChartTimeframe('30d')}
              >
                30D
              </Button>
              <Button
                variant={chartTimeframe === '90d' ? 'outline' : 'ghost'}
                size="sm"
                onClick={() => setChartTimeframe('90d')}
              >
                90D
              </Button>
            </div>
          </div>
          {selectedMetric === 'occupancy' ? (
            <div className="space-y-4">
              <div className="h-48 bg-gradient-to-br from-primary-light to-primary rounded-lg p-4 text-white relative overflow-hidden">
                <div className="absolute top-4 left-4">
                  <h4 className="text-lg font-semibold">Overall Occupancy</h4>
                  <p className="text-3xl font-bold mt-2">94.2%</p>
                  <p className="text-sm opacity-90 mt-1">↗️ +2.1% from last month</p>
                </div>
                <div className="absolute bottom-4 right-4 opacity-30">
                  <div className="text-6xl">🏠</div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-black bg-opacity-10 flex items-center justify-center">
                  <div className={`grid gap-1 w-full max-w-xs ${
                    chartTimeframe === '7d' ? 'grid-cols-7' :
                    chartTimeframe === '30d' ? 'grid-cols-15' :
                    'grid-cols-30'
                  }`}>
                    {(chartTimeframe === '7d'
                      ? [96, 94, 95, 93, 97, 94, 98]
                      : chartTimeframe === '30d'
                        ? [96, 94, 95, 93, 97, 94, 98, 95, 93, 96, 94, 98, 95, 92, 94]
                        : [96, 94, 95, 93, 97, 94, 98, 95, 93, 96, 94, 98, 95, 92, 94, 96, 95, 93, 97, 94, 95, 93, 96, 98, 94, 95, 97, 93, 94, 96]
                    ).map((value, i) => (
                      <div
                        key={i}
                        className="bg-white bg-opacity-50 rounded hover:bg-opacity-80 transition-all cursor-pointer"
                        style={{ height: `${value/3}px` }}
                        title={`Day ${i + 1}: ${value}% occupancy`}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-2xl font-bold text-gray-900">1,847</div>
                  <div className="text-sm text-gray-600">Total Occupied Beds</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-2xl font-bold text-gray-900">113</div>
                  <div className="text-sm text-gray-600">Available Beds</div>
                </div>
              </div>
            </div>
          ) : selectedMetric === 'applications' ? (
            <div className="space-y-4">
              <div className="h-48 bg-gradient-to-br from-info-light to-info rounded-lg p-4 text-white relative overflow-hidden">
                <div className="absolute top-4 left-4">
                  <h4 className="text-lg font-semibold">New Applications</h4>
                  <p className="text-3xl font-bold mt-2">147</p>
                  <p className="text-sm opacity-90 mt-1">↗️ +12 from last period</p>
                </div>
                <div className="absolute bottom-4 right-4 opacity-30">
                  <div className="text-6xl">📋</div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-black bg-opacity-10 flex items-center justify-center">
                  <div className="grid grid-cols-7 gap-1 w-full max-w-xs">
                    {[42, 38, 45, 41, 52, 47, 49].map((value, i) => (
                      <div key={i} className="bg-white bg-opacity-50 rounded" style={{ height: `${value * 2}px` }} />
                    ))}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-2xl font-bold text-gray-900">89</div>
                  <div className="text-sm text-gray-600">Approved This Month</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-2xl font-bold text-gray-900">76%</div>
                  <div className="text-sm text-gray-600">Approval Rate</div>
                </div>
              </div>
            </div>
          ) : selectedMetric === 'maintenance' ? (
            <div className="space-y-4">
              <div className="h-48 bg-gradient-to-br from-warning-light to-warning rounded-lg p-4 text-white relative overflow-hidden">
                <div className="absolute top-4 left-4">
                  <h4 className="text-lg font-semibold">Open Maintenance</h4>
                  <p className="text-3xl font-bold mt-2">23</p>
                  <p className="text-sm opacity-90 mt-1">↘️ -8 from last week</p>
                </div>
                <div className="absolute bottom-4 right-4 opacity-30">
                  <div className="text-6xl">🔧</div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-black bg-opacity-10 flex items-center justify-center">
                  <div className="grid grid-cols-7 gap-1 w-full max-w-xs">
                    {[31, 28, 25, 29, 26, 24, 23].map((value, i) => (
                      <div key={i} className="bg-white bg-opacity-50 rounded" style={{ height: `${value * 3}px` }} />
                    ))}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-2xl font-bold text-gray-900">4</div>
                  <div className="text-sm text-gray-600">Urgent Requests</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-2xl font-bold text-gray-900">2.1</div>
                  <div className="text-sm text-gray-600">Avg Days to Close</div>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl mb-2">📈</div>
                <p className="text-gray-600">Chart visualization for {mockAnalyticsData.find(m => m.id === selectedMetric)?.label}</p>
                <p className="text-sm text-gray-500 mt-1">
                  Detailed analytics coming soon
                </p>
              </div>
            </div>
          )}
        </Card>

        {/* Dynamic Insights Panel */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            {selectedMetric === 'occupancy' ? 'Occupancy Insights' :
             selectedMetric === 'applications' ? 'Application Insights' :
             selectedMetric === 'maintenance' ? 'Maintenance Insights' : 'Insights'}
          </h3>
          <div className="space-y-4">
            {selectedMetric === 'occupancy' && (
              <>
                <div className="bg-success-light rounded-lg p-3">
                  <div className="flex items-center space-x-2">
                    <div className="text-success">✅</div>
                    <div>
                      <div className="font-medium text-success text-sm">Peak Capacity</div>
                      <div className="text-xs text-gray-600">Hinman Hall at 98%</div>
                    </div>
                  </div>
                </div>
                <div className="bg-warning-light rounded-lg p-3">
                  <div className="flex items-center space-x-2">
                    <div className="text-warning">⚠️</div>
                    <div>
                      <div className="font-medium text-warning text-sm">Low Availability</div>
                      <div className="text-xs text-gray-600">Only 113 beds remaining</div>
                    </div>
                  </div>
                </div>
                <div className="bg-info-light rounded-lg p-3">
                  <div className="flex items-center space-x-2">
                    <div className="text-info">📊</div>
                    <div>
                      <div className="font-medium text-info text-sm">Trending Up</div>
                      <div className="text-xs text-gray-600">+2.1% over 30 days</div>
                    </div>
                  </div>
                </div>
                <div className="pt-3 border-t border-gray-200">
                  <div className="text-sm font-medium text-gray-900 mb-2">Quick Stats</div>
                  <div className="space-y-2 text-xs text-gray-600">
                    <div className="flex justify-between">
                      <span>Average per building:</span>
                      <span className="font-medium">93.8%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Year-over-year:</span>
                      <span className="font-medium text-success">+5.2%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Waitlist conversion:</span>
                      <span className="font-medium">76%</span>
                    </div>
                  </div>
                </div>
              </>
            )}
            {selectedMetric === 'applications' && (
              <>
                <div className="bg-success-light rounded-lg p-3">
                  <div className="flex items-center space-x-2">
                    <div className="text-success">📈</div>
                    <div>
                      <div className="font-medium text-success text-sm">Strong Growth</div>
                      <div className="text-xs text-gray-600">+12 new applications</div>
                    </div>
                  </div>
                </div>
                <div className="bg-info-light rounded-lg p-3">
                  <div className="flex items-center space-x-2">
                    <div className="text-info">⚡</div>
                    <div>
                      <div className="font-medium text-info text-sm">Fast Processing</div>
                      <div className="text-xs text-gray-600">Avg 3.2 days review time</div>
                    </div>
                  </div>
                </div>
                <div className="bg-warning-light rounded-lg p-3">
                  <div className="flex items-center space-x-2">
                    <div className="text-warning">⏳</div>
                    <div>
                      <div className="font-medium text-warning text-sm">Pending Review</div>
                      <div className="text-xs text-gray-600">47 applications waiting</div>
                    </div>
                  </div>
                </div>
                <div className="pt-3 border-t border-gray-200">
                  <div className="text-sm font-medium text-gray-900 mb-2">Quick Stats</div>
                  <div className="space-y-2 text-xs text-gray-600">
                    <div className="flex justify-between">
                      <span>Approval rate:</span>
                      <span className="font-medium text-success">76%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Peak application day:</span>
                      <span className="font-medium">Thursdays</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Most popular room:</span>
                      <span className="font-medium">Double</span>
                    </div>
                  </div>
                </div>
              </>
            )}
            {selectedMetric === 'maintenance' && (
              <>
                <div className="bg-success-light rounded-lg p-3">
                  <div className="flex items-center space-x-2">
                    <div className="text-success">👍</div>
                    <div>
                      <div className="font-medium text-success text-sm">Trending Down</div>
                      <div className="text-xs text-gray-600">-8 requests this week</div>
                    </div>
                  </div>
                </div>
                <div className="bg-danger-light rounded-lg p-3">
                  <div className="flex items-center space-x-2">
                    <div className="text-danger">🚨</div>
                    <div>
                      <div className="font-medium text-danger text-sm">Urgent Items</div>
                      <div className="text-xs text-gray-600">4 requiring immediate attention</div>
                    </div>
                  </div>
                </div>
                <div className="bg-info-light rounded-lg p-3">
                  <div className="flex items-center space-x-2">
                    <div className="text-info">⚡</div>
                    <div>
                      <div className="font-medium text-info text-sm">Quick Response</div>
                      <div className="text-xs text-gray-600">2.1 day avg resolution</div>
                    </div>
                  </div>
                </div>
                <div className="pt-3 border-t border-gray-200">
                  <div className="text-sm font-medium text-gray-900 mb-2">Quick Stats</div>
                  <div className="space-y-2 text-xs text-gray-600">
                    <div className="flex justify-between">
                      <span>Most common:</span>
                      <span className="font-medium">Plumbing (35%)</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Peak request time:</span>
                      <span className="font-medium">Monday 9AM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Satisfaction rate:</span>
                      <span className="font-medium text-success">4.7/5</span>
                    </div>
                  </div>
                </div>
              </>
            )}
            {!['occupancy', 'applications', 'maintenance'].includes(selectedMetric) && (
              <div className="text-center py-8">
                <div className="text-4xl mb-2">📊</div>
                <p className="text-gray-600">Insights for {mockAnalyticsData.find(m => m.id === selectedMetric)?.label}</p>
                <p className="text-sm text-gray-500 mt-1">Coming soon</p>
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Detailed Analytics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Occupancy Breakdown */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Occupancy by Building</h3>
            <Badge variant="primary">Live Data</Badge>
          </div>
          <div className="space-y-3">
            {[
              { name: 'Hinman Hall', occupancy: 98, capacity: 450, status: 'high', trend: '+1%' },
              { name: 'College-in-the-Woods', occupancy: 92, capacity: 380, status: 'normal', trend: '+3%' },
              { name: 'Mountainview College', occupancy: 96, capacity: 320, status: 'high', trend: '-1%' },
              { name: 'Susquehanna Community', occupancy: 89, capacity: 280, status: 'normal', trend: '+5%' }
            ].map((building) => (
              <div
                key={building.name}
                className="space-y-2 cursor-pointer hover:bg-gray-50 rounded-lg p-2 -m-2 transition-colors"
                onClick={() => {
                  alert(`Building Details: ${building.name}\n\n` +
                    `Occupancy: ${building.occupancy}%\n` +
                    `Capacity: ${building.capacity} beds\n` +
                    `Occupied: ${Math.round(building.capacity * building.occupancy / 100)} beds\n` +
                    `Available: ${building.capacity - Math.round(building.capacity * building.occupancy / 100)} beds\n\n` +
                    `Recent Trends:\n` +
                    `• ${building.trend} change this month\n` +
                    `• Average satisfaction: 4.6/5\n` +
                    `• Current waitlist: ${building.name === 'Hinman Hall' ? '15' : building.name === 'College-in-the-Woods' ? '8' : building.name === 'Mountainview College' ? '12' : '5'} students\n\n` +
                    `Click for detailed floor-by-floor breakdown...`
                  );
                }}
                title="Click for detailed building analytics"
              >
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-600">{building.name}</span>
                    {building.status === 'high' && (
                      <div className="w-2 h-2 bg-warning rounded-full" title="High occupancy" />
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="font-medium">{building.occupancy}%</span>
                    <span className="text-xs text-success">{building.trend}</span>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      building.occupancy >= 95 ? 'bg-warning' :
                      building.occupancy >= 90 ? 'bg-primary' : 'bg-success'
                    }`}
                    style={{ width: `${building.occupancy}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>{Math.round(building.capacity * building.occupancy / 100)} / {building.capacity} beds</span>
                  <span>{building.capacity - Math.round(building.capacity * building.occupancy / 100)} available</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <div className="text-lg font-bold text-gray-900">1,960</div>
                <div className="text-xs text-gray-500">Total Capacity</div>
              </div>
              <div>
                <div className="text-lg font-bold text-success">94.2%</div>
                <div className="text-xs text-gray-500">Avg Occupancy</div>
              </div>
            </div>
          </div>
        </Card>

        {/* Application Status */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Application Status</h3>
            <Button variant="ghost" size="sm">View All</Button>
          </div>
          <div className="space-y-3">
            {[
              { status: 'Pending Review', count: 47, color: 'bg-warning' },
              { status: 'Under Review', count: 23, color: 'bg-info' },
              { status: 'Approved', count: 89, color: 'bg-success' },
              { status: 'Rejected', count: 12, color: 'bg-danger' }
            ].map((item) => (
              <div key={item.status} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${item.color}`} />
                  <span className="text-sm text-gray-600">{item.status}</span>
                </div>
                <span className="font-medium">{item.count}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Maintenance Overview with Cost Tracking */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Maintenance & Costs</h3>
            <Button variant="ghost" size="sm">Details</Button>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-gray-900">23</div>
                <div className="text-sm text-gray-500">Open Requests</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-success">$12.4K</div>
                <div className="text-sm text-gray-500">Monthly Budget</div>
              </div>
            </div>
            <div className="space-y-2">
              {[
                { category: 'Plumbing', count: 8, urgent: 2, cost: '$3,240', avgCost: '$405' },
                { category: 'Electrical', count: 5, urgent: 1, cost: '$1,875', avgCost: '$375' },
                { category: 'HVAC', count: 6, urgent: 0, cost: '$2,100', avgCost: '$350' },
                { category: 'Other', count: 4, urgent: 1, cost: '$960', avgCost: '$240' }
              ].map((item) => (
                <div key={item.category} className="space-y-1">
                  <div className="flex justify-between items-center text-sm">
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-600">{item.category}</span>
                      {item.urgent > 0 && (
                        <div className="w-2 h-2 bg-danger rounded-full" title={`${item.urgent} urgent`} />
                      )}
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="font-medium">{item.count}</span>
                      <span className="text-xs text-gray-500">{item.cost}</span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1">
                    <div
                      className="bg-warning h-1 rounded-full"
                      style={{ width: `${(item.count / 23) * 100}%` }}
                    />
                  </div>
                  <div className="text-xs text-gray-400 text-right">
                    Avg: {item.avgCost}
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-3 border-t border-gray-200">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Budget Used:</span>
                <span className="font-medium text-warning">67% ($8.2K)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                <div className="bg-warning h-2 rounded-full" style={{ width: '67%' }} />
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
          <Button variant="ghost" size="sm">View All</Button>
        </div>
        <div className="space-y-3">
          {[
            {
              type: 'application',
              message: 'New housing application submitted',
              user: 'Sarah Johnson',
              time: '2 minutes ago',
              icon: '📋'
            },
            {
              type: 'maintenance',
              message: 'Maintenance request completed',
              user: 'Mike Rodriguez',
              time: '15 minutes ago',
              icon: '✅'
            },
            {
              type: 'assignment',
              message: 'Room assignment updated',
              user: 'Admin System',
              time: '1 hour ago',
              icon: '🏠'
            },
            {
              type: 'application',
              message: 'Application approved',
              user: 'Lisa Chen',
              time: '2 hours ago',
              icon: '✅'
            }
          ].map((activity, index) => (
            <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <div className="text-xl">{activity.icon}</div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">{activity.message}</p>
                <p className="text-xs text-gray-500">{activity.user} • {activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};