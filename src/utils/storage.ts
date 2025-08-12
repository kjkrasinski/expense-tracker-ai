import { Expense, ExpenseFilters, ExpenseSummary, ExpenseCategory } from '@/types/expense';

const STORAGE_KEY = 'expense-tracker-expenses';

export const expenseStorage = {
  getExpenses(): Expense[] {
    if (typeof window === 'undefined') return [];
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error reading expenses from localStorage:', error);
      return [];
    }
  },

  saveExpenses(expenses: Expense[]): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
    } catch (error) {
      console.error('Error saving expenses to localStorage:', error);
    }
  },

  addExpense(expense: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>): Expense {
    const expenses = this.getExpenses();
    const newExpense: Expense = {
      ...expense,
      id: generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    expenses.push(newExpense);
    this.saveExpenses(expenses);
    return newExpense;
  },

  updateExpense(id: string, updates: Partial<Omit<Expense, 'id' | 'createdAt'>>): Expense | null {
    const expenses = this.getExpenses();
    const index = expenses.findIndex(expense => expense.id === id);
    
    if (index === -1) return null;
    
    expenses[index] = {
      ...expenses[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    
    this.saveExpenses(expenses);
    return expenses[index];
  },

  deleteExpense(id: string): boolean {
    const expenses = this.getExpenses();
    const filteredExpenses = expenses.filter(expense => expense.id !== id);
    
    if (filteredExpenses.length === expenses.length) return false;
    
    this.saveExpenses(filteredExpenses);
    return true;
  },

  filterExpenses(filters: ExpenseFilters): Expense[] {
    const expenses = this.getExpenses();
    
    return expenses.filter(expense => {
      if (filters.category && expense.category !== filters.category) return false;
      
      if (filters.startDate && expense.date < filters.startDate) return false;
      
      if (filters.endDate && expense.date > filters.endDate) return false;
      
      if (filters.searchTerm) {
        const searchLower = filters.searchTerm.toLowerCase();
        return expense.description.toLowerCase().includes(searchLower) ||
               expense.category.toLowerCase().includes(searchLower);
      }
      
      return true;
    });
  },

  getExpenseSummary(): ExpenseSummary {
    const expenses = this.getExpenses();
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    
    const monthlyExpenses = expenses.filter(expense => {
      const expenseDate = new Date(expense.date);
      return expenseDate.getMonth() === currentMonth && 
             expenseDate.getFullYear() === currentYear;
    });
    
    const totalSpent = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    const monthlySpent = monthlyExpenses.reduce((sum, expense) => sum + expense.amount, 0);
    
    const categoryTotals = expenses.reduce((acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
      return acc;
    }, {} as Record<string, number>);
    
    const topCategory = Object.entries(categoryTotals)
      .sort(([,a], [,b]) => b - a)[0]?.[0] || 'N/A';
    
    return {
      totalSpent,
      monthlySpent,
      topCategory,
      expenseCount: expenses.length,
      categoryTotals: categoryTotals as Record<ExpenseCategory, number>,
    };
  },
};

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}