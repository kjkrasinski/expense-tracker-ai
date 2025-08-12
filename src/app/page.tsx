'use client';

import { useState, useEffect } from 'react';
import { Expense, ExpenseSummary } from '@/types/expense';
import { expenseStorage } from '@/utils/storage';
import SummaryCards from '@/components/SummaryCards';
import ExpenseChart from '@/components/ExpenseChart';
import ExpenseForm from '@/components/ExpenseForm';
import ExpenseList from '@/components/ExpenseList';
import ExportModal from '@/components/ExportModal';
import { Plus, Download } from 'lucide-react';

export default function HomePage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [summary, setSummary] = useState<ExpenseSummary>({
    totalSpent: 0,
    monthlySpent: 0,
    topCategory: 'N/A',
    expenseCount: 0,
    categoryTotals: {} as Record<string, number>,
  });
  const [showForm, setShowForm] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [showExportModal, setShowExportModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadExpenses();
  }, []);

  const loadExpenses = () => {
    setLoading(true);
    try {
      const loadedExpenses = expenseStorage.getExpenses();
      const expenseSummary = expenseStorage.getExpenseSummary();
      setExpenses(loadedExpenses);
      setSummary(expenseSummary);
    } catch (error) {
      console.error('Error loading expenses:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddExpense = () => {
    setEditingExpense(null);
    setShowForm(true);
  };

  const handleEditExpense = (expense: Expense) => {
    setEditingExpense(expense);
    setShowForm(true);
  };

  const handleFormSubmit = () => {
    setShowForm(false);
    setEditingExpense(null);
    loadExpenses();
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingExpense(null);
  };

  const handleDeleteExpense = (id: string) => {
    if (confirm('Are you sure you want to delete this expense?')) {
      expenseStorage.deleteExpense(id);
      loadExpenses();
    }
  };

  const handleOpenExportModal = () => {
    setShowExportModal(true);
  };

  const handleCloseExportModal = () => {
    setShowExportModal(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <SummaryCards summary={summary} />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <ExpenseChart summary={summary} />
        
        <div className="card">
          <div className="card-header">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-gray-900">
                Quick Actions
              </h3>
              <div className="flex items-center gap-3">
                <button
                  onClick={handleOpenExportModal}
                  disabled={expenses.length === 0}
                  className="btn-secondary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  title={expenses.length === 0 ? 'No data to export' : 'Advanced export options'}
                >
                  <Download className="h-4 w-4" />
                  Advanced Export
                </button>
                <button
                  onClick={handleAddExpense}
                  className="btn-primary flex items-center gap-2"
                >
                  <Plus className="h-4 w-4" />
                  Add Expense
                </button>
              </div>
            </div>
          </div>
          <div className="card-content">
            <p className="text-gray-600 mb-4">
              Track your expenses and manage your budget effectively.
            </p>
            <div className="space-y-2">
              <p className="text-sm text-gray-500">
                • Add new expenses with detailed categorization
              </p>
              <p className="text-sm text-gray-500">
                • View and filter your expense history
              </p>
              <p className="text-sm text-gray-500">
                • Advanced export with multiple formats (CSV, JSON, PDF)
              </p>
            </div>
          </div>
        </div>
      </div>

      <ExpenseList
        expenses={expenses}
        onEdit={handleEditExpense}
        onDelete={handleDeleteExpense}
      />

      {showForm && (
        <ExpenseForm
          expense={editingExpense}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
        />
      )}

      <ExportModal
        isOpen={showExportModal}
        onClose={handleCloseExportModal}
        expenses={expenses}
      />
    </div>
  );
}
