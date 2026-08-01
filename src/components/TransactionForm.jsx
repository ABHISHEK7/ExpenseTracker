import React, { useEffect, useState } from 'react';
import { useTransactions } from '../context/TransactionContext.jsx';
import { categoriesForType } from '../data/categories.js';
import { validateTransaction, hasErrors } from '../utils/validation.js';
import { todayISO } from '../utils/formatters.js';

const emptyForm = {
  type: 'expense',
  amount: '',
  category: '',
  description: '',
  date: todayISO()
};

export default function TransactionForm({ editingTransaction, onDoneEditing }) {
  const { addTransaction, updateTransaction } = useTransactions();
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [justSaved, setJustSaved] = useState(false);

  const isEditing = Boolean(editingTransaction);

  useEffect(() => {
    if (editingTransaction) {
      setForm({
        type: editingTransaction.type,
        amount: String(editingTransaction.amount),
        category: editingTransaction.category,
        description: editingTransaction.description || '',
        date: editingTransaction.date
      });
      setErrors({});
      setTouched({});
    }
  }, [editingTransaction]);

  const availableCategories = categoriesForType(form.type);

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => {
      // Reset category when switching type since the category list changes
      if (field === 'type') {
        return { ...prev, type: value, category: '' };
      }
      return { ...prev, [field]: value };
    });
  };

  const handleBlur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validateTransaction(form));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateTransaction(form);
    setErrors(validationErrors);
    setTouched({ type: true, amount: true, category: true, date: true, description: true });

    if (hasErrors(validationErrors)) return;

    const payload = {
      type: form.type,
      amount: Number(form.amount),
      category: form.category,
      description: form.description.trim(),
      date: form.date
    };

    if (isEditing) {
      updateTransaction({ id: editingTransaction.id, ...payload });
      onDoneEditing?.();
    } else {
      addTransaction(payload);
    }

    setForm(emptyForm);
    setErrors({});
    setTouched({});
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2000);
  };

  const handleCancel = () => {
    setForm(emptyForm);
    setErrors({});
    setTouched({});
    onDoneEditing?.();
  };

  const showError = (field) => touched[field] && errors[field];

  return (
    <form className="tx-form" onSubmit={handleSubmit} noValidate>
      <h2>{isEditing ? 'Edit Transaction' : 'Add Transaction'}</h2>

      <div className="tx-form__type-toggle">
        <button
          type="button"
          className={`type-btn type-btn--expense ${form.type === 'expense' ? 'type-btn--active' : ''}`}
          onClick={() => handleChange('type')({ target: { value: 'expense' } })}
        >
          Expense
        </button>
        <button
          type="button"
          className={`type-btn type-btn--income ${form.type === 'income' ? 'type-btn--active' : ''}`}
          onClick={() => handleChange('type')({ target: { value: 'income' } })}
        >
          Income
        </button>
      </div>

      <div className="form-row">
        <label htmlFor="amount">Amount ($)</label>
        <input
          id="amount"
          type="number"
          step="0.01"
          placeholder="0.00"
          value={form.amount}
          onChange={handleChange('amount')}
          onBlur={handleBlur('amount')}
          className={showError('amount') ? 'input-error' : ''}
        />
        {showError('amount') && <span className="field-error">{errors.amount}</span>}
      </div>

      <div className="form-row">
        <label htmlFor="category">Category</label>
        <select
          id="category"
          value={form.category}
          onChange={handleChange('category')}
          onBlur={handleBlur('category')}
          className={showError('category') ? 'input-error' : ''}
        >
          <option value="">Select a category…</option>
          {availableCategories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        {showError('category') && <span className="field-error">{errors.category}</span>}
      </div>

      <div className="form-row">
        <label htmlFor="date">Date</label>
        <input
          id="date"
          type="date"
          value={form.date}
          max={todayISO()}
          onChange={handleChange('date')}
          onBlur={handleBlur('date')}
          className={showError('date') ? 'input-error' : ''}
        />
        {showError('date') && <span className="field-error">{errors.date}</span>}
      </div>

      <div className="form-row">
        <label htmlFor="description">Description (optional)</label>
        <input
          id="description"
          type="text"
          placeholder="e.g. Weekly groceries"
          value={form.description}
          onChange={handleChange('description')}
          onBlur={handleBlur('description')}
          maxLength={120}
          className={showError('description') ? 'input-error' : ''}
        />
        {showError('description') && <span className="field-error">{errors.description}</span>}
      </div>

      <div className="tx-form__actions">
        <button type="submit" className="btn btn--primary">
          {isEditing ? 'Save Changes' : 'Add Transaction'}
        </button>
        {isEditing && (
          <button type="button" className="btn btn--secondary" onClick={handleCancel}>
            Cancel
          </button>
        )}
      </div>

      {justSaved && !isEditing && (
        <p className="tx-form__success">Transaction added ✓</p>
      )}
    </form>
  );
}
