import React from 'react';
import { ALL_CATEGORIES } from '../data/categories.js';

export default function Filters({ filters, onChange, onReset }) {
  const handleField = (field) => (e) => {
    onChange({ ...filters, [field]: e.target.value });
  };

  const isActive =
    filters.type !== 'all' ||
    filters.category !== 'All' ||
    filters.startDate ||
    filters.endDate;

  return (
    <div className="filters">
      <div className="filters__row">
        <div className="filter-field">
          <label htmlFor="filter-type">Type</label>
          <select id="filter-type" value={filters.type} onChange={handleField('type')}>
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>

        <div className="filter-field">
          <label htmlFor="filter-category">Category</label>
          <select
            id="filter-category"
            value={filters.category}
            onChange={handleField('category')}
          >
            <option value="All">All Categories</option>
            {ALL_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-field">
          <label htmlFor="filter-start">From</label>
          <input
            id="filter-start"
            type="date"
            value={filters.startDate}
            onChange={handleField('startDate')}
          />
        </div>

        <div className="filter-field">
          <label htmlFor="filter-end">To</label>
          <input
            id="filter-end"
            type="date"
            value={filters.endDate}
            onChange={handleField('endDate')}
          />
        </div>

        {isActive && (
          <button type="button" className="btn btn--text" onClick={onReset}>
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
}
