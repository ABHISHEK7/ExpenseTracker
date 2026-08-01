import React from 'react';
import { formatCurrency } from '../utils/formatters.js';

export default function SummaryCards({ totalIncome, totalExpense, balance }) {
  return (
    <div className="summary-cards">
      <div className="summary-card summary-card--income">
        <span className="summary-card__label">Total Income</span>
        <span className="summary-card__value">{formatCurrency(totalIncome)}</span>
      </div>
      <div className="summary-card summary-card--expense">
        <span className="summary-card__label">Total Expenses</span>
        <span className="summary-card__value">{formatCurrency(totalExpense)}</span>
      </div>
      <div className={`summary-card summary-card--balance ${balance < 0 ? 'summary-card--negative' : ''}`}>
        <span className="summary-card__label">Balance</span>
        <span className="summary-card__value">{formatCurrency(balance)}</span>
      </div>
    </div>
  );
}
