'use client';

import { useState, useEffect } from 'react';
import { Expense, ExpenseCategory, EXPENSE_CATEGORIES } from '@/types/expense';
import { X, Download, Calendar, Filter, FileText, Database, File, Eye, Loader2 } from 'lucide-react';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  expenses: Expense[];
}

export type ExportFormat = 'csv' | 'json' | 'pdf';

interface ExportFilters {
  startDate: string;
  endDate: string;
  categories: ExpenseCategory[];
}

interface ExportConfig {
  format: ExportFormat;
  filename: string;
  filters: ExportFilters;
}

export default function ExportModal({ isOpen, onClose, expenses }: ExportModalProps) {
  const [config, setConfig] = useState<ExportConfig>({
    format: 'csv',
    filename: `expense-export-${new Date().toISOString().split('T')[0]}`,
    filters: {
      startDate: '',
      endDate: '',
      categories: [...EXPENSE_CATEGORIES],
    },
  });

  const [showPreview, setShowPreview] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [filteredExpenses, setFilteredExpenses] = useState<Expense[]>([]);

  useEffect(() => {
    if (isOpen) {
      const today = new Date().toISOString().split('T')[0];
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      
      setConfig(prev => ({
        ...prev,
        filters: {
          ...prev.filters,
          startDate: thirtyDaysAgo.toISOString().split('T')[0],
          endDate: today,
        },
      }));
    }
  }, [isOpen]);

  useEffect(() => {
    const filtered = expenses.filter(expense => {
      const expenseDate = expense.date;
      const inDateRange = (!config.filters.startDate || expenseDate >= config.filters.startDate) &&
                          (!config.filters.endDate || expenseDate <= config.filters.endDate);
      const inCategories = config.filters.categories.length === 0 || 
                          config.filters.categories.includes(expense.category);
      return inDateRange && inCategories;
    });
    setFilteredExpenses(filtered);
  }, [expenses, config.filters]);

  const formatOptions = [
    { value: 'csv' as ExportFormat, label: 'CSV', icon: FileText, description: 'Comma-separated values for Excel' },
    { value: 'json' as ExportFormat, label: 'JSON', icon: Database, description: 'Structured data format' },
    { value: 'pdf' as ExportFormat, label: 'PDF', icon: File, description: 'Formatted document for printing' },
  ];

  const handleCategoryToggle = (category: ExpenseCategory) => {
    setConfig(prev => ({
      ...prev,
      filters: {
        ...prev.filters,
        categories: prev.filters.categories.includes(category)
          ? prev.filters.categories.filter(c => c !== category)
          : [...prev.filters.categories, category],
      },
    }));
  };

  const handleSelectAllCategories = () => {
    setConfig(prev => ({
      ...prev,
      filters: {
        ...prev.filters,
        categories: [...EXPENSE_CATEGORIES],
      },
    }));
  };

  const handleDeselectAllCategories = () => {
    setConfig(prev => ({
      ...prev,
      filters: {
        ...prev.filters,
        categories: [],
      },
    }));
  };

  const handleExport = async () => {
    setIsExporting(true);
    try {
      // Import the export utilities dynamically
      const { exportToCSV } = await import('@/utils/exportUtils');
      const { exportToJSON } = await import('@/utils/exportUtils');
      const { exportToPDF } = await import('@/utils/exportUtils');

      const exportFunctions = {
        csv: exportToCSV,
        json: exportToJSON,
        pdf: exportToPDF,
      };

      await exportFunctions[config.format](filteredExpenses, config.filename);
      onClose();
    } catch (error) {
      console.error('Export failed:', error);
      alert('Export failed. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  if (!isOpen) return null;

  const totalAmount = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
            <Download className="h-5 w-5" />
            Advanced Data Export
          </h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto max-h-[calc(90vh-120px)]">
          <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column - Configuration */}
            <div className="space-y-6">
              {/* Export Format */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-3 flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  Export Format
                </h3>
                <div className="space-y-2">
                  {formatOptions.map(option => {
                    const IconComponent = option.icon;
                    return (
                      <label
                        key={option.value}
                        className={`flex items-center p-3 border rounded-lg cursor-pointer transition-colors ${
                          config.format === option.value
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                      >
                        <input
                          type="radio"
                          name="format"
                          value={option.value}
                          checked={config.format === option.value}
                          onChange={(e) => setConfig(prev => ({ ...prev, format: e.target.value as ExportFormat }))}
                          className="sr-only"
                        />
                        <IconComponent className="h-5 w-5 mr-3" />
                        <div>
                          <div className="font-medium text-gray-900">{option.label}</div>
                          <div className="text-sm text-gray-500">{option.description}</div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Date Range */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-3 flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Date Range
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="form-label">Start Date</label>
                    <input
                      type="date"
                      value={config.filters.startDate}
                      onChange={(e) => setConfig(prev => ({
                        ...prev,
                        filters: { ...prev.filters, startDate: e.target.value }
                      }))}
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="form-label">End Date</label>
                    <input
                      type="date"
                      value={config.filters.endDate}
                      onChange={(e) => setConfig(prev => ({
                        ...prev,
                        filters: { ...prev.filters, endDate: e.target.value }
                      }))}
                      className="form-input"
                    />
                  </div>
                </div>
              </div>

              {/* Categories */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-3 flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  Categories
                </h3>
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <button
                      onClick={handleSelectAllCategories}
                      className="text-sm text-blue-600 hover:text-blue-700"
                    >
                      Select All
                    </button>
                    <span className="text-gray-400">•</span>
                    <button
                      onClick={handleDeselectAllCategories}
                      className="text-sm text-blue-600 hover:text-blue-700"
                    >
                      Deselect All
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {EXPENSE_CATEGORIES.map(category => (
                      <label
                        key={category}
                        className="flex items-center p-2 border rounded cursor-pointer hover:bg-gray-50"
                      >
                        <input
                          type="checkbox"
                          checked={config.filters.categories.includes(category)}
                          onChange={() => handleCategoryToggle(category)}
                          className="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-sm">{category}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Filename */}
              <div>
                <label className="form-label">Custom Filename</label>
                <input
                  type="text"
                  value={config.filename}
                  onChange={(e) => setConfig(prev => ({ ...prev, filename: e.target.value }))}
                  placeholder="expense-export"
                  className="form-input"
                />
                <p className="text-sm text-gray-500 mt-1">
                  File extension will be added automatically
                </p>
              </div>
            </div>

            {/* Right Column - Preview & Summary */}
            <div className="space-y-6">
              {/* Export Summary */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-lg font-medium text-gray-900 mb-3">Export Summary</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Records to export:</span>
                    <span className="font-medium">{filteredExpenses.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total amount:</span>
                    <span className="font-medium">${totalAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Categories included:</span>
                    <span className="font-medium">{config.filters.categories.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Format:</span>
                    <span className="font-medium uppercase">{config.format}</span>
                  </div>
                </div>
              </div>

              {/* Data Preview */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-medium text-gray-900 flex items-center gap-2">
                    <Eye className="h-4 w-4" />
                    Data Preview
                  </h3>
                  <button
                    onClick={() => setShowPreview(!showPreview)}
                    className="text-sm text-blue-600 hover:text-blue-700"
                  >
                    {showPreview ? 'Hide' : 'Show'} Preview
                  </button>
                </div>

                {showPreview && (
                  <div className="border rounded-lg overflow-hidden">
                    <div className="max-h-64 overflow-y-auto">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50 sticky top-0">
                          <tr>
                            <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Date
                            </th>
                            <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Category
                            </th>
                            <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Amount
                            </th>
                            <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Description
                            </th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {filteredExpenses.slice(0, 10).map((expense, index) => (
                            <tr key={expense.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                              <td className="px-3 py-2 text-sm text-gray-900">{expense.date}</td>
                              <td className="px-3 py-2 text-sm text-gray-900">{expense.category}</td>
                              <td className="px-3 py-2 text-sm text-gray-900">${expense.amount.toFixed(2)}</td>
                              <td className="px-3 py-2 text-sm text-gray-900 truncate max-w-32">
                                {expense.description}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      {filteredExpenses.length > 10 && (
                        <div className="px-3 py-2 text-sm text-gray-500 bg-gray-50 text-center">
                          ... and {filteredExpenses.length - 10} more records
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {filteredExpenses.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <Filter className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p>No expenses match your filters</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
          <button
            onClick={onClose}
            className="btn-secondary"
          >
            Cancel
          </button>
          <button
            onClick={handleExport}
            disabled={filteredExpenses.length === 0 || isExporting}
            className="btn-primary flex items-center gap-2"
          >
            {isExporting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Download className="h-4 w-4" />
            )}
            {isExporting ? 'Exporting...' : 'Export Data'}
          </button>
        </div>
      </div>
    </div>
  );
}