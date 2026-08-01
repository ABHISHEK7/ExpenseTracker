import React, { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { monthKey, monthLabel, formatCurrency } from '../utils/formatters.js';

export default function MonthlyBarChart({ transactions }) {
  const data = useMemo(() => {
    const byMonth = {};

    transactions.forEach((t) => {
      const key = monthKey(t.date);
      if (!byMonth[key]) {
        byMonth[key] = { key, label: monthLabel(key), income: 0, expense: 0 };
      }
      if (t.type === 'income') {
        byMonth[key].income += Number(t.amount);
      } else {
        byMonth[key].expense += Number(t.amount);
      }
    });

    return Object.values(byMonth).sort((a, b) => (a.key > b.key ? 1 : -1));
  }, [transactions]);

  if (data.length === 0) {
    return (
      <div className="chart-card">
        <h3>Income vs. Expenses</h3>
        <p className="chart-card__empty">Add transactions to see monthly trends.</p>
      </div>
    );
  }

  return (
    <div className="chart-card">
      <h3>Income vs. Expenses</h3>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e2dd" />
          <XAxis dataKey="label" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip formatter={(value) => formatCurrency(value)} />
          <Legend wrapperStyle={{ fontSize: '0.8rem' }} />
          <Bar dataKey="income" name="Income" fill="#4f8a6d" radius={[4, 4, 0, 0]} />
          <Bar dataKey="expense" name="Expense" fill="#d97757" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
