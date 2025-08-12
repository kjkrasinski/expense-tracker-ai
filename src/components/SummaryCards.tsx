'use client';

import { ExpenseSummary } from '@/types/expense';
import { formatCurrency } from '@/utils/formatting';
import { DollarSign, TrendingUp, Tag, Hash } from 'lucide-react';

interface SummaryCardsProps {
  summary: ExpenseSummary;
}

export default function SummaryCards({ summary }: SummaryCardsProps) {
  const cards = [
    {
      title: 'Total Spent',
      value: formatCurrency(summary.totalSpent),
      icon: DollarSign,
      color: 'bg-blue-500',
    },
    {
      title: 'This Month',
      value: formatCurrency(summary.monthlySpent),
      icon: TrendingUp,
      color: 'bg-green-500',
    },
    {
      title: 'Top Category',
      value: summary.topCategory,
      icon: Tag,
      color: 'bg-purple-500',
    },
    {
      title: 'Total Expenses',
      value: summary.expenseCount.toString(),
      icon: Hash,
      color: 'bg-orange-500',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <div key={index} className="card">
            <div className="card-content">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">
                    {card.title}
                  </p>
                  <p className="text-2xl font-bold text-gray-900">
                    {card.value}
                  </p>
                </div>
                <div className={`p-3 rounded-full ${card.color}`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}