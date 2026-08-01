import React from 'react';
import { formatCurrency, formatDate } from '../utils/formatters.js';
import { CATEGORY_COLORS } from '../data/categories.js';

export default function TransactionItem({ transaction, onEdit, onDelete }) {
  const { id, type, amount, category, description, date } = transaction;
  const color = CATEGORY_COLORS[category] || '#999';

  return (
    <li className="tx-item">
      <span
        className="tx-item__dot"
        style={{ backgroundColor: color }}
        aria-hidden="true"
      />
      <div className="tx-item__main">
        <p className="tx-item__category">{category}</p>
        {description && <p className="tx-item__description">{description}</p>}
      </div>
      <div className="tx-item__date">{formatDate(date)}</div>
      <div className={`tx-item__amount tx-item__amount--${type}`}>
        {type === 'income' ? '+' : '−'}
        {formatCurrency(amount)}
      </div>
      <div className="tx-item__actions">
        <button className="icon-btn" onClick={() => onEdit(transaction)} aria-label="Edit">
          ✎
        </button>
        <button className="icon-btn" onClick={() => onDelete(id)} aria-label="Delete">
          🗑
        </button>
      </div>
    </li>
  );
}
