/* eslint-disable @typescript-eslint/no-unused-vars */
import { Expense } from '@/types/expense';

// Cloud service integration utilities
export interface CloudService {
  id: string;
  name: string;
  connected: boolean;
  lastSync?: string;
  status: 'connected' | 'disconnected' | 'syncing' | 'error';
}

export interface ShareableLink {
  id: string;
  type: 'dashboard' | 'download' | 'interactive';
  url: string;
  expiresAt: string;
  views: number;
  createdAt: string;
}

export interface ExportJob {
  id: string;
  templateId: string;
  destination: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  recordCount: number;
  fileSize?: string;
  createdAt: string;
  completedAt?: string;
  downloadUrl?: string;
}

// Simulated cloud service functions
export const cloudServices = {
  // Email Export
  async sendEmailExport(
    _expenses: Expense[],
    _email: string,
    _template: string,
    _subject: string
  ): Promise<{ success: boolean; jobId?: string; error?: string }> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Simulate 90% success rate
    if (Math.random() > 0.1) {
      return {
        success: true,
        jobId: `email_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      };
    } else {
      return {
        success: false,
        error: 'Failed to send email. Please try again.'
      };
    }
  },

  // Google Sheets Integration
  async syncToGoogleSheets(
    _expenses: Expense[],
    spreadsheetId: string,
    _sheetName: string
  ): Promise<{ success: boolean; sheetUrl?: string; error?: string }> {
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    if (Math.random() > 0.05) {
      return {
        success: true,
        sheetUrl: `https://docs.google.com/spreadsheets/d/${spreadsheetId}/edit#gid=0`
      };
    } else {
      return {
        success: false,
        error: 'Google Sheets API quota exceeded. Try again later.'
      };
    }
  },

  // Dropbox Integration
  async uploadToDropbox(
    _expenses: Expense[],
    filename: string,
    folder: string = '/ExpenseTracker'
  ): Promise<{ success: boolean; fileUrl?: string; error?: string }> {
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (Math.random() > 0.08) {
      return {
        success: true,
        fileUrl: `https://dropbox.com${folder}/${filename}`
      };
    } else {
      return {
        success: false,
        error: 'Dropbox upload failed. Check your connection.'
      };
    }
  },

  // Generate Shareable Link
  async generateShareableLink(
    _expenses: Expense[],
    type: 'dashboard' | 'download' | 'interactive',
    expirationDays: number = 7
  ): Promise<{ success: boolean; link?: ShareableLink; error?: string }> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (Math.random() > 0.02) {
      const id = `share_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      const expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + expirationDays);
      
      return {
        success: true,
        link: {
          id,
          type,
          url: `https://expense-tracker.app/shared/${id}`,
          expiresAt: expiresAt.toISOString(),
          views: 0,
          createdAt: new Date().toISOString()
        }
      };
    } else {
      return {
        success: false,
        error: 'Failed to generate shareable link'
      };
    }
  },

  // Generate QR Code (returns data URL)
  async generateQRCode(_url: string): Promise<{ success: boolean; qrCodeDataUrl?: string; error?: string }> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // For demo purposes, return a placeholder QR code data URL
    // In reality, this would use a QR code library
    const placeholderQR = `data:image/svg+xml;base64,${btoa(`
      <svg width="200" height="200" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="200" fill="white"/>
        <rect x="20" y="20" width="20" height="20" fill="black"/>
        <rect x="60" y="20" width="20" height="20" fill="black"/>
        <rect x="100" y="20" width="20" height="20" fill="black"/>
        <rect x="140" y="20" width="20" height="20" fill="black"/>
        <rect x="20" y="60" width="20" height="20" fill="black"/>
        <rect x="140" y="60" width="20" height="20" fill="black"/>
        <rect x="20" y="100" width="20" height="20" fill="black"/>
        <rect x="60" y="100" width="20" height="20" fill="black"/>
        <rect x="100" y="100" width="20" height="20" fill="black"/>
        <rect x="140" y="100" width="20" height="20" fill="black"/>
        <rect x="20" y="140" width="20" height="20" fill="black"/>
        <rect x="60" y="140" width="20" height="20" fill="black"/>
        <rect x="100" y="140" width="20" height="20" fill="black"/>
        <rect x="140" y="140" width="20" height="20" fill="black"/>
        <text x="100" y="190" text-anchor="middle" font-size="12" fill="gray">QR Code</text>
      </svg>
    `)}`;
    
    return {
      success: true,
      qrCodeDataUrl: placeholderQR
    };
  },

  // Webhook Management
  async createWebhook(_url: string, _events: string[]): Promise<{ success: boolean; webhookId?: string; error?: string }> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (Math.random() > 0.05) {
      return {
        success: true,
        webhookId: `webhook_${Date.now()}`
      };
    } else {
      return {
        success: false,
        error: 'Failed to create webhook. Invalid URL or server error.'
      };
    }
  },

  // Schedule Export Job
  async scheduleExport(
    _templateId: string,
    _destination: string,
    _frequency: 'daily' | 'weekly' | 'monthly',
    _time: string
  ): Promise<{ success: boolean; scheduleId?: string; error?: string }> {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    if (Math.random() > 0.03) {
      return {
        success: true,
        scheduleId: `schedule_${Date.now()}`
      };
    } else {
      return {
        success: false,
        error: 'Failed to create scheduled export'
      };
    }
  }
};

// Export Analytics (simulated data)
export const exportAnalytics = {
  getTotalExports: () => 1247 + Math.floor(Math.random() * 50),
  getUniqueUsers: () => 89 + Math.floor(Math.random() * 10),
  getTotalShares: () => 156 + Math.floor(Math.random() * 20),
  getPopularTemplates: () => [
    { name: 'Tax Report', usage: 85 + Math.floor(Math.random() * 10) },
    { name: 'Monthly Summary', usage: 65 + Math.floor(Math.random() * 15) },
    { name: 'Budget Analysis', usage: 45 + Math.floor(Math.random() * 20) },
    { name: 'Category Report', usage: 30 + Math.floor(Math.random() * 25) }
  ],
  getMonthlyGrowth: () => ({
    downloads: 12 + Math.floor(Math.random() * 8),
    users: 5 + Math.floor(Math.random() * 10),
    shares: 8 + Math.floor(Math.random() * 12)
  })
};

// Storage for demo data
export const demoStorage = {
  getExportHistory: (): ExportJob[] => {
    const destinations = ['Gmail', 'Dropbox', 'Google Sheets', 'API Endpoint', 'Webhook'];
    const statuses: ('completed' | 'processing' | 'failed')[] = ['completed', 'completed', 'completed', 'processing', 'failed'];
    
    return Array.from({ length: 15 }, (_, i) => ({
      id: `job_${i + 1}`,
      templateId: `template_${i % 4}`,
      destination: destinations[i % destinations.length],
      status: statuses[i % statuses.length],
      recordCount: 50 + Math.floor(Math.random() * 200),
      fileSize: `${(0.5 + Math.random() * 3).toFixed(1)} MB`,
      createdAt: new Date(Date.now() - (i * 24 * 60 * 60 * 1000) - Math.random() * 24 * 60 * 60 * 1000).toISOString(),
      completedAt: statuses[i % statuses.length] === 'completed' 
        ? new Date(Date.now() - (i * 24 * 60 * 60 * 1000)).toISOString() 
        : undefined,
      downloadUrl: statuses[i % statuses.length] === 'completed' 
        ? `https://downloads.expense-tracker.app/exports/job_${i + 1}.csv` 
        : undefined
    }));
  },

  getSharedLinks: (): ShareableLink[] => {
    const types: ('dashboard' | 'download' | 'interactive')[] = ['dashboard', 'download', 'interactive'];
    
    return Array.from({ length: 8 }, (_, i) => ({
      id: `share_${i + 1}`,
      type: types[i % types.length],
      url: `https://expense-tracker.app/shared/share_${i + 1}`,
      expiresAt: new Date(Date.now() + (7 * 24 * 60 * 60 * 1000)).toISOString(),
      views: Math.floor(Math.random() * 50),
      createdAt: new Date(Date.now() - (i * 2 * 24 * 60 * 60 * 1000)).toISOString()
    }));
  }
};