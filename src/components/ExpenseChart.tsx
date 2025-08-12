'use client';

import { ExpenseSummary } from '@/types/expense';
import { formatCurrency } from '@/utils/formatting';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

interface ExpenseChartProps {
  summary: ExpenseSummary;
}

const COLORS = [
  '#0EA5E9', // Blue
  '#10B981', // Green
  '#8B5CF6', // Purple
  '#F59E0B', // Orange
  '#EF4444', // Red
  '#6B7280', // Gray
];

export default function ExpenseChart({ summary }: ExpenseChartProps) {
  const data = Object.entries(summary.categoryTotals)
    .filter(([, amount]) => amount > 0)
    .map(([category, amount]) => ({
      name: category,
      value: amount,
      formattedValue: formatCurrency(amount),
    }));

  if (data.length === 0) {
    return (
      <div className="card">
        <div className="card-header">
          <h3 className="text-lg font-medium text-gray-900">
            Spending by Category
          </h3>
        </div>
        <div className="card-content">
          <div className="flex items-center justify-center h-64 text-gray-500">
            No expenses to display
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="text-lg font-medium text-gray-900">
          Spending by Category
        </h3>
      </div>
      <div className="card-content">
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value: number) => formatCurrency(value)} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}