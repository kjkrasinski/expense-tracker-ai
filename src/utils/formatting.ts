export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatDateForInput(date: Date = new Date()): string {
  return date.toISOString().split('T')[0];
}

export function getCategoryIcon(category: string): string {
  const icons: Record<string, string> = {
    Food: '🍔',
    Transportation: '🚗',
    Entertainment: '🎬',
    Shopping: '🛍️',
    Bills: '📄',
    Other: '📦',
  };
  return icons[category] || '📦';
}

export function exportToCSV(expenses: Array<{
  date: string;
  category: string;
  description: string;
  amount: number;
}>): string {
  const headers = ['Date', 'Category', 'Description', 'Amount'];
  const rows = expenses.map(expense => [
    expense.date,
    expense.category,
    `"${expense.description.replace(/"/g, '""')}"`,
    expense.amount.toString()
  ]);
  
  return [headers, ...rows].map(row => row.join(',')).join('\n');
}