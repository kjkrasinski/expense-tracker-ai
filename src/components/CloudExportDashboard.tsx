'use client';

import { useState } from 'react';
import { Expense } from '@/types/expense';
import { 
  Cloud, 
  Mail, 
  Calendar, 
  Share2, 
  FileText, 
  Database,
  Settings,
  Zap,
  Download,
  CheckCircle,
  Clock,
  AlertCircle,
  QrCode,
  Link,
  Users,
  BarChart3,
  Webhook,
  Code,
  X
} from 'lucide-react';

interface CloudExportDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  expenses: Expense[];
}

type TabType = 'overview' | 'integrations' | 'templates' | 'history' | 'sharing' | 'automation' | 'analytics';

interface Integration {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  connected: boolean;
  description: string;
  status: 'connected' | 'disconnected' | 'syncing' | 'error';
}

interface ExportTemplate {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  format: string;
  lastUsed?: string;
  popular?: boolean;
}

interface ExportHistory {
  id: string;
  template: string;
  destination: string;
  timestamp: string;
  status: 'completed' | 'processing' | 'failed';
  records: number;
  size: string;
}

export default function CloudExportDashboard({ isOpen, onClose }: CloudExportDashboardProps) {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [integrations] = useState<Integration[]>([
    { 
      id: 'gmail', 
      name: 'Gmail', 
      icon: Mail, 
      connected: true, 
      description: 'Send exports directly via email',
      status: 'connected'
    },
    { 
      id: 'googlesheets', 
      name: 'Google Sheets', 
      icon: Database, 
      connected: false, 
      description: 'Sync data to Google Sheets automatically',
      status: 'disconnected'
    },
    { 
      id: 'dropbox', 
      name: 'Dropbox', 
      icon: Cloud, 
      connected: true, 
      description: 'Save exports to Dropbox',
      status: 'syncing'
    },
    { 
      id: 'slack', 
      name: 'Slack', 
      icon: Zap, 
      connected: false, 
      description: 'Get notifications about exports',
      status: 'disconnected'
    }
  ]);

  const [templates] = useState<ExportTemplate[]>([
    {
      id: 'tax-report',
      name: 'Tax Report',
      description: 'Formatted for tax preparation with all required fields',
      icon: FileText,
      format: 'PDF',
      popular: true,
      lastUsed: '2024-01-15'
    },
    {
      id: 'monthly-summary',
      name: 'Monthly Summary',
      description: 'Quick overview with category breakdowns',
      icon: BarChart3,
      format: 'CSV',
      lastUsed: '2024-01-10'
    },
    {
      id: 'budget-analysis',
      name: 'Budget Analysis',
      description: 'Detailed spending analysis with trends',
      icon: Database,
      format: 'JSON',
      popular: true
    }
  ]);

  const [exportHistory] = useState<ExportHistory[]>([
    {
      id: '1',
      template: 'Tax Report',
      destination: 'Gmail → tax@accountant.com',
      timestamp: '2024-01-15 14:30',
      status: 'completed',
      records: 156,
      size: '2.4 MB'
    },
    {
      id: '2',
      template: 'Monthly Summary',
      destination: 'Dropbox → /Reports/January/',
      timestamp: '2024-01-10 09:15',
      status: 'completed',
      records: 89,
      size: '1.2 MB'
    },
    {
      id: '3',
      template: 'Budget Analysis',
      destination: 'API Endpoint',
      timestamp: '2024-01-08 16:45',
      status: 'processing',
      records: 234,
      size: '3.1 MB'
    }
  ]);

  const tabs: { id: TabType; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'integrations', label: 'Integrations', icon: Zap },
    { id: 'templates', label: 'Templates', icon: FileText },
    { id: 'history', label: 'History', icon: Clock },
    { id: 'sharing', label: 'Sharing', icon: Share2 },
    { id: 'automation', label: 'Automation', icon: Settings },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected': return 'text-green-600 bg-green-50';
      case 'syncing': return 'text-blue-600 bg-blue-50';
      case 'error': return 'text-red-600 bg-red-50';
      case 'completed': return 'text-green-600 bg-green-50';
      case 'processing': return 'text-blue-600 bg-blue-50';
      case 'failed': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'connected':
      case 'completed':
        return <CheckCircle className="h-4 w-4" />;
      case 'syncing':
      case 'processing':
        return <Clock className="h-4 w-4 animate-spin" />;
      case 'error':
      case 'failed':
        return <AlertCircle className="h-4 w-4" />;
      default:
        return <AlertCircle className="h-4 w-4" />;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl max-w-7xl w-full max-h-[95vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white bg-opacity-20 rounded-lg">
                <Cloud className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-xl font-semibold">Cloud Export Hub</h2>
                <p className="text-blue-100 text-sm">Connect, Share, and Automate Your Data</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="border-b border-gray-200 px-6">
          <div className="flex space-x-8 -mb-px">
            {tabs.map(tab => {
              const IconComponent = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <IconComponent className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Area */}
        <div className="p-6 overflow-y-auto max-h-[calc(95vh-140px)]">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-600 text-sm font-medium">Total Exports</p>
                      <p className="text-2xl font-bold text-blue-900">127</p>
                    </div>
                    <Download className="h-8 w-8 text-blue-500" />
                  </div>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg border border-green-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-600 text-sm font-medium">Connected Services</p>
                      <p className="text-2xl font-bold text-green-900">4/8</p>
                    </div>
                    <Zap className="h-8 w-8 text-green-500" />
                  </div>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg border border-purple-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-600 text-sm font-medium">Scheduled Jobs</p>
                      <p className="text-2xl font-bold text-purple-900">12</p>
                    </div>
                    <Calendar className="h-8 w-8 text-purple-500" />
                  </div>
                </div>
                <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-lg border border-orange-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-orange-600 text-sm font-medium">Data Shared</p>
                      <p className="text-2xl font-bold text-orange-900">2.3K</p>
                    </div>
                    <Share2 className="h-8 w-8 text-orange-500" />
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Zap className="h-5 w-5 text-blue-500" />
                  Quick Actions
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors group">
                    <Mail className="h-8 w-8 text-gray-400 group-hover:text-blue-500 mx-auto mb-2" />
                    <p className="font-medium group-hover:text-blue-600">Email Report</p>
                    <p className="text-sm text-gray-500">Send to stakeholders</p>
                  </button>
                  <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors group">
                    <Database className="h-8 w-8 text-gray-400 group-hover:text-green-500 mx-auto mb-2" />
                    <p className="font-medium group-hover:text-green-600">Sync to Sheets</p>
                    <p className="text-sm text-gray-500">Real-time data sync</p>
                  </button>
                  <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-colors group">
                    <Share2 className="h-8 w-8 text-gray-400 group-hover:text-purple-500 mx-auto mb-2" />
                    <p className="font-medium group-hover:text-purple-600">Generate Link</p>
                    <p className="text-sm text-gray-500">Shareable dashboard</p>
                  </button>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Clock className="h-5 w-5 text-gray-500" />
                  Recent Activity
                </h3>
                <div className="space-y-3">
                  {exportHistory.slice(0, 3).map(item => (
                    <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-full ${getStatusColor(item.status)}`}>
                          {getStatusIcon(item.status)}
                        </div>
                        <div>
                          <p className="font-medium">{item.template}</p>
                          <p className="text-sm text-gray-500">{item.destination}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{item.records} records</p>
                        <p className="text-xs text-gray-500">{item.timestamp}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'integrations' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Service Integrations</h3>
                  <p className="text-gray-600">Connect your favorite tools and services</p>
                </div>
                <button className="btn-primary">Browse All Integrations</button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {integrations.map(integration => {
                  const IconComponent = integration.icon;
                  return (
                    <div key={integration.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-gray-100 rounded-lg">
                            <IconComponent className="h-6 w-6" />
                          </div>
                          <div>
                            <h4 className="font-semibold">{integration.name}</h4>
                            <p className="text-sm text-gray-600">{integration.description}</p>
                          </div>
                        </div>
                        <div className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusColor(integration.status)}`}>
                          {getStatusIcon(integration.status)}
                          {integration.status}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {integration.connected ? (
                          <>
                            <button className="btn-secondary text-sm">Configure</button>
                            <button className="btn-danger text-sm">Disconnect</button>
                          </>
                        ) : (
                          <button className="btn-primary text-sm">Connect</button>
                        )}
                        <button className="text-blue-600 hover:text-blue-700 text-sm">Learn More</button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Popular Integrations */}
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg border">
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <Zap className="h-5 w-5 text-blue-500" />
                  Popular Integrations
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {['Zapier', 'Webhooks', 'Microsoft Teams', 'Discord'].map(name => (
                    <button key={name} className="p-3 bg-white rounded-lg border border-gray-200 hover:border-blue-300 transition-colors">
                      <p className="font-medium text-sm">{name}</p>
                      <p className="text-xs text-gray-500">Coming Soon</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'templates' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Export Templates</h3>
                  <p className="text-gray-600">Pre-configured export formats for different use cases</p>
                </div>
                <button className="btn-primary">Create Template</button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {templates.map(template => {
                  const IconComponent = template.icon;
                  return (
                    <div key={template.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow relative">
                      {template.popular && (
                        <div className="absolute -top-2 -right-2 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full">
                          Popular
                        </div>
                      )}
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-blue-100 rounded-lg">
                          <IconComponent className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold">{template.name}</h4>
                          <p className="text-sm text-blue-600 font-medium">{template.format}</p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mb-4">{template.description}</p>
                      {template.lastUsed && (
                        <p className="text-xs text-gray-500 mb-4">Last used: {template.lastUsed}</p>
                      )}
                      <div className="flex items-center gap-2">
                        <button className="btn-primary text-sm flex-1">Use Template</button>
                        <button className="btn-secondary text-sm">Preview</button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'sharing' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">Share Your Data</h3>
                <p className="text-gray-600">Create shareable links, QR codes, and collaborative dashboards</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Generate Share Link */}
                <div className="border border-gray-200 rounded-lg p-6">
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <Link className="h-5 w-5 text-blue-500" />
                    Generate Share Link
                  </h4>
                  <div className="space-y-4">
                    <div>
                      <label className="form-label">Link Type</label>
                      <select className="form-input">
                        <option>View-only Dashboard</option>
                        <option>Download Access</option>
                        <option>Interactive Report</option>
                      </select>
                    </div>
                    <div>
                      <label className="form-label">Expiration</label>
                      <select className="form-input">
                        <option>24 hours</option>
                        <option>7 days</option>
                        <option>30 days</option>
                        <option>Never</option>
                      </select>
                    </div>
                    <button className="btn-primary w-full">Generate Link</button>
                  </div>
                </div>

                {/* QR Code Generator */}
                <div className="border border-gray-200 rounded-lg p-6">
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <QrCode className="h-5 w-5 text-green-500" />
                    QR Code Access
                  </h4>
                  <div className="text-center">
                    <div className="w-32 h-32 bg-gray-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
                      <QrCode className="h-16 w-16 text-gray-400" />
                    </div>
                    <p className="text-sm text-gray-600 mb-4">Generate a QR code for quick mobile access</p>
                    <button className="btn-secondary">Generate QR Code</button>
                  </div>
                </div>
              </div>

              {/* Active Shares */}
              <div className="border border-gray-200 rounded-lg p-6">
                <h4 className="font-semibold mb-4 flex items-center gap-2">
                  <Users className="h-5 w-5 text-purple-500" />
                  Active Shares
                </h4>
                <div className="space-y-3">
                  {[
                    { type: 'Dashboard Link', recipient: 'team@company.com', expires: '7 days', views: 24 },
                    { type: 'QR Code', recipient: 'Mobile Access', expires: 'Never', views: 8 },
                    { type: 'Download Link', recipient: 'client@partner.com', expires: '24 hours', views: 3 }
                  ].map((share, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium">{share.type}</p>
                        <p className="text-sm text-gray-600">{share.recipient}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{share.views} views</p>
                        <p className="text-xs text-gray-500">Expires in {share.expires}</p>
                      </div>
                      <button className="text-red-600 hover:text-red-700">
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Additional tabs would be implemented here */}
          {activeTab === 'history' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">Export History</h3>
                <p className="text-gray-600">Track all your exports and their status</p>
              </div>

              <div className="space-y-4">
                {exportHistory.map(item => (
                  <div key={item.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`p-2 rounded-full ${getStatusColor(item.status)}`}>
                          {getStatusIcon(item.status)}
                        </div>
                        <div>
                          <h4 className="font-medium">{item.template}</h4>
                          <p className="text-sm text-gray-600">{item.destination}</p>
                          <p className="text-xs text-gray-500">{item.timestamp}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{item.records} records</p>
                        <p className="text-sm text-gray-600">{item.size}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <button className="text-blue-600 hover:text-blue-700 text-sm">View</button>
                          <button className="text-gray-600 hover:text-gray-700 text-sm">Download</button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'automation' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">Automation & Scheduling</h3>
                <p className="text-gray-600">Set up automatic exports and notifications</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Scheduled Exports */}
                <div className="border border-gray-200 rounded-lg p-6">
                  <h4 className="font-semibold mb-4 flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-green-500" />
                    Scheduled Exports
                  </h4>
                  <div className="space-y-3">
                    {[
                      { name: 'Weekly Tax Report', frequency: 'Every Monday', destination: 'Gmail', status: 'active' },
                      { name: 'Monthly Summary', frequency: '1st of month', destination: 'Dropbox', status: 'active' },
                      { name: 'Budget Analysis', frequency: 'Every 2 weeks', destination: 'Slack', status: 'paused' }
                    ].map((schedule, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium">{schedule.name}</p>
                          <p className="text-sm text-gray-600">{schedule.frequency} → {schedule.destination}</p>
                        </div>
                        <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                          schedule.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {schedule.status}
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="btn-primary w-full mt-4">Create Schedule</button>
                </div>

                {/* Webhooks */}
                <div className="border border-gray-200 rounded-lg p-6">
                  <h4 className="font-semibold mb-4 flex items-center gap-2">
                    <Webhook className="h-5 w-5 text-purple-500" />
                    Webhooks & API
                  </h4>
                  <div className="space-y-4">
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-medium">Data Change Webhook</p>
                        <div className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                          Active
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 font-mono">https://api.example.com/webhook</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="btn-secondary text-sm">Add Webhook</button>
                      <button className="btn-secondary text-sm flex items-center gap-1">
                        <Code className="h-3 w-3" />
                        API Docs
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">Export Analytics</h3>
                <p className="text-gray-600">Track usage patterns and export performance</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Download className="h-5 w-5 text-blue-600" />
                    <p className="font-medium text-blue-900">Downloads</p>
                  </div>
                  <p className="text-2xl font-bold text-blue-900">1,247</p>
                  <p className="text-sm text-blue-700">+12% from last month</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="h-5 w-5 text-green-600" />
                    <p className="font-medium text-green-900">Unique Users</p>
                  </div>
                  <p className="text-2xl font-bold text-green-900">89</p>
                  <p className="text-sm text-green-700">+5% from last month</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Share2 className="h-5 w-5 text-purple-600" />
                    <p className="font-medium text-purple-900">Shares</p>
                  </div>
                  <p className="text-2xl font-bold text-purple-900">156</p>
                  <p className="text-sm text-purple-700">+8% from last month</p>
                </div>
              </div>

              {/* Popular Templates Chart Placeholder */}
              <div className="border border-gray-200 rounded-lg p-6">
                <h4 className="font-semibold mb-4">Most Popular Templates</h4>
                <div className="space-y-3">
                  {[
                    { name: 'Tax Report', usage: 85, color: 'bg-blue-500' },
                    { name: 'Monthly Summary', usage: 65, color: 'bg-green-500' },
                    { name: 'Budget Analysis', usage: 45, color: 'bg-purple-500' },
                    { name: 'Category Report', usage: 30, color: 'bg-orange-500' }
                  ].map((template, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <p className="w-32 text-sm font-medium">{template.name}</p>
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div className={`${template.color} h-2 rounded-full`} style={{ width: `${template.usage}%` }}></div>
                      </div>
                      <p className="text-sm text-gray-600">{template.usage}%</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}